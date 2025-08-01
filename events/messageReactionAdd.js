/**
 * Message Reaction Add Event Handler
 * Manages evaluation reaction controls and prevents duplicate voting
 * 
 * Dev by Lord - Advanced reaction management system for evaluation voting
 * Ensures users can only select one option (approve or disapprove) at a time
 */

const { Events } = require('discord.js');
const logger = require('../utils/logger');
const evaluationManager = require('../utils/evaluationManager');

module.exports = {
    name: Events.MessageReactionAdd,
    async execute(reaction, user) {
        // Ignore bot reactions
        if (user.bot) return;
        
        // Handle partial reactions
        if (reaction.partial) {
            try {
                await reaction.fetch();
            } catch (error) {
                logger.error('Failed to fetch reaction:', error);
                return;
            }
        }

        // Check if this is an evaluation message
        const evaluation = evaluationManager.getEvaluationByMessageId(reaction.message.id);
        if (!evaluation) return;

        const messageId = reaction.message.id;
        const userId = user.id;
        const emoji = reaction.emoji.name;

        // Only handle our evaluation reactions
        if (!['✅', '❌'].includes(emoji)) return;

        try {
            // Get all reactions on this message
            const message = reaction.message;
            const approveReaction = message.reactions.cache.get('✅');
            const disapproveReaction = message.reactions.cache.get('❌');

            // Check if user has reacted with the opposite emoji
            const oppositeEmoji = emoji === '✅' ? '❌' : '✅';
            const oppositeReaction = emoji === '✅' ? disapproveReaction : approveReaction;

            if (oppositeReaction && oppositeReaction.users.cache.has(userId)) {
                // Remove the opposite reaction
                await oppositeReaction.users.remove(userId);
                logger.info(`Removed ${oppositeEmoji} reaction from ${user.username} and kept ${emoji} reaction`);
            }

            logger.info(`User ${user.username} reacted with ${emoji} to evaluation for ${evaluation.userName}`);

        } catch (error) {
            logger.error(`Error handling reaction for evaluation ${messageId}:`, error);
        }
    }
};