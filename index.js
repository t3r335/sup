/**
 * Discord Staff Evaluation Bot
 * Main Application Entry Point
 * 
 * Developed by Lord - Professional Discord Bot Developer
 * This bot automates staff evaluation processes through intelligent role monitoring
 * and community-based voting mechanisms using Discord reactions.
 */

// Load environment variables from .env file if it exists
try {
    require('dotenv').config();
} catch (error) {
    // dotenv not installed, continue without it
}

const { Client, GatewayIntentBits, Events } = require('discord.js');
const config = require('./config');
const logger = require('./utils/logger');

/**
 * Create Discord client with necessary intents
 * Dev by Lord - Ensuring proper gateway connections and event handling
 */
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessageReactions
    ]
});

// Import event handlers
const guildMemberUpdateHandler = require('./events/guildMemberUpdate');
const messageReactionAddHandler = require('./events/messageReactionAdd');

/**
 * Bot ready event - Initialize and verify configuration
 * Dev by Lord - Comprehensive startup validation and logging
 */
client.once(Events.ClientReady, () => {
    logger.info(`✅ Bot is ready! Logged in as ${client.user.tag}`);
    logger.info(`📊 Monitoring ${client.guilds.cache.size} server(s)`);
    
    // Debug: Check if we can find the configured guild
    const targetGuild = client.guilds.cache.get(config.server.guildId);
    if (targetGuild) {
        logger.info(`🎯 Found target guild: ${targetGuild.name} (${targetGuild.id})`);
        const targetRole = targetGuild.roles.cache.get(config.server.staffRoleId);
        if (targetRole) {
            logger.info(`📝 Found staff role: ${targetRole.name} (${targetRole.id})`);
        } else {
            logger.warn(`⚠️ Staff role not found: ${config.server.staffRoleId}`);
        }
        const targetChannel = targetGuild.channels.cache.get(config.server.evaluationChannelId);
        if (targetChannel) {
            logger.info(`💬 Found evaluation channel: ${targetChannel.name} (${targetChannel.id})`);
        } else {
            logger.warn(`⚠️ Evaluation channel not found: ${config.server.evaluationChannelId}`);
        }
    } else {
        logger.error(`❌ Target guild not found: ${config.server.guildId}`);
    }
});

/**
 * Register event handlers for role monitoring and reaction management
 * Dev by Lord - Professional event-driven architecture implementation
 */
client.on(Events.GuildMemberUpdate, (oldMember, newMember) => {
    guildMemberUpdateHandler(oldMember, newMember);
});

client.on(Events.MessageReactionAdd, async (reaction, user) => {
    await messageReactionAddHandler.execute(reaction, user);
});

// Error handling
client.on(Events.Error, (error) => {
    logger.error('Discord client error:', error);
});

process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    logger.info('Received SIGINT, shutting down gracefully...');
    client.destroy();
    process.exit(0);
});

process.on('SIGTERM', () => {
    logger.info('Received SIGTERM, shutting down gracefully...');
    client.destroy();
    process.exit(0);
});

// Start the bot
const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
    logger.error('❌ DISCORD_BOT_TOKEN environment variable is required');
    process.exit(1);
}

client.login(token)
    .then(() => {
        logger.info('🤖 Bot login successful');
    })
    .catch((error) => {
        logger.error('❌ Failed to login:', error);
        process.exit(1);
    });

module.exports = client;
