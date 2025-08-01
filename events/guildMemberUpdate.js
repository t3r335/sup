/**
 * Guild Member Update Event Handler
 * Monitors role changes and manages staff evaluations
 * 
 * Dev by Lord - Professional event-driven architecture for role monitoring
 * Handles staff role assignment/removal with intelligent filtering and validation
 */

const { PermissionFlagsBits } = require('discord.js');
const config = require('../config');
const evaluationManager = require('../utils/evaluationManager');
const logger = require('../utils/logger');

/**
 * Handles guild member updates to monitor role changes
 * Dev by Lord - Advanced role change detection and processing system
 * @param {GuildMember} oldMember - Member before the update
 * @param {GuildMember} newMember - Member after the update
 */
async function handleGuildMemberUpdate(oldMember, newMember) {
    try {
        logger.debug(`Guild member update detected for: ${newMember.user.tag} in guild: ${newMember.guild.name} (${newMember.guild.id})`);
        
        // Skip if not the configured guild
        if (newMember.guild.id !== config.server.guildId) {
            logger.debug(`Skipping guild ${newMember.guild.name} - not the configured guild`);
            return;
        }
        
        // Skip if member is a bot
        if (newMember.user.bot) {
            logger.debug(`Skipping bot user: ${newMember.user.tag}`);
            return;
        }
        
        // Skip if member has exempt permissions
        if (hasExemptPermissions(newMember)) {
            logger.debug(`Skipping exempt user: ${newMember.user.tag}`);
            return;
        }
        
        // Skip if member has exempt roles
        if (hasExemptRoles(newMember)) {
            logger.debug(`Skipping user with exempt role: ${newMember.user.tag}`);
            return;
        }
        
        const staffRoleId = config.server.staffRoleId;
        const hadStaffRole = oldMember.roles.cache.has(staffRoleId);
        const hasStaffRole = newMember.roles.cache.has(staffRoleId);
        
        logger.debug(`Role check for ${newMember.user.tag}: had staff role: ${hadStaffRole}, has staff role: ${hasStaffRole}, staff role ID: ${staffRoleId}`);
        
        // Staff role was added
        if (!hadStaffRole && hasStaffRole) {
            logger.info(`Staff role added to: ${newMember.user.tag} (${newMember.id})`);
            await handleStaffRoleAdded(newMember);
        }
        
        // Staff role was removed
        if (hadStaffRole && !hasStaffRole) {
            logger.info(`Staff role removed from: ${newMember.user.tag} (${newMember.id})`);
            await handleStaffRoleRemoved(newMember);
        }
        
        // No role change detected
        if (hadStaffRole === hasStaffRole) {
            logger.debug(`No staff role change detected for: ${newMember.user.tag}`);
        }
        
    } catch (error) {
        logger.error('Error in guildMemberUpdate handler:', error);
    }
}

/**
 * Checks if a member has permissions that exempt them from evaluation
 * @param {GuildMember} member - The guild member to check
 * @returns {boolean} - Whether the member has exempt permissions
 */
function hasExemptPermissions(member) {
    // Check if member is server owner
    if (member.guild.ownerId === member.id) {
        return true;
    }
    
    // Check if member has any exempt permissions
    const exemptPerms = config.permissions.exemptPermissions.map(perm => PermissionFlagsBits[perm]);
    return member.permissions.any(exemptPerms);
}

/**
 * Checks if a member has roles that exempt them from evaluation
 * @param {GuildMember} member - The guild member to check
 * @returns {boolean} - Whether the member has exempt roles
 */
function hasExemptRoles(member) {
    const exemptRoleIds = config.permissions.exemptRoleIds;
    return exemptRoleIds.some(roleId => member.roles.cache.has(roleId));
}

/**
 * Handles when a staff role is added to a member
 * Dev by Lord - Comprehensive evaluation message creation with duplicate prevention
 * @param {GuildMember} member - The member who received the staff role
 */
async function handleStaffRoleAdded(member) {
    try {
        // Check if evaluation already exists
        if (evaluationManager.hasActiveEvaluation(member.id)) {
            logger.warn(`⚠️ Duplicate evaluation attempt blocked for: ${member.user.tag}`);
            return;
        }
        
        logger.info(`🔄 Processing new staff evaluation for: ${member.user.tag}`);
        
        // Add a small delay to prevent race conditions
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Double-check after delay
        if (evaluationManager.hasActiveEvaluation(member.id)) {
            logger.warn(`⚠️ Race condition detected - evaluation already created for: ${member.user.tag}`);
            return;
        }
        
        // Get the evaluation channel
        const channel = await member.guild.channels.fetch(config.server.evaluationChannelId);
        if (!channel) {
            logger.error(`Evaluation channel not found: ${config.server.evaluationChannelId}`);
            return;
        }
        
        // Create evaluation message
        const messageContent = config.evaluation.messageTemplate(member.user);
        logger.info(`Sending evaluation message for: ${member.user.tag} to channel: ${channel.name}`);
        const message = await channel.send(messageContent);
        
        // Add reactions
        for (const reaction of config.evaluation.reactions) {
            await message.react(reaction);
        }
        
        // Store evaluation in memory
        evaluationManager.addEvaluation(member.id, message.id, channel.id);
        
        logger.info(`Created evaluation for: ${member.user.tag} (Message ID: ${message.id})`);
        
    } catch (error) {
        logger.error(`Failed to create evaluation for ${member.user.tag}:`, error);
    }
}

/**
 * Handles when a staff role is removed from a member
 * @param {GuildMember} member - The member who lost the staff role
 */
async function handleStaffRoleRemoved(member) {
    try {
        const evaluation = evaluationManager.getEvaluation(member.id);
        if (!evaluation) {
            logger.debug(`No evaluation found for: ${member.user.tag}`);
            return;
        }
        
        // Get the channel and delete the message
        const channel = await member.guild.channels.fetch(evaluation.channelId);
        if (channel) {
            try {
                const message = await channel.messages.fetch(evaluation.messageId);
                await message.delete();
                logger.info(`Deleted evaluation message for: ${member.user.tag} (Message ID: ${evaluation.messageId})`);
            } catch (messageError) {
                // Message might already be deleted
                logger.warn(`Could not delete evaluation message for ${member.user.tag}:`, messageError.message);
            }
        }
        
        // Remove evaluation from memory
        evaluationManager.removeEvaluation(member.id);
        
    } catch (error) {
        logger.error(`Failed to remove evaluation for ${member.user.tag}:`, error);
    }
}

module.exports = handleGuildMemberUpdate;
