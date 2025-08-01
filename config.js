/**
 * Discord Staff Evaluation Bot - Configuration Module
 * Professional configuration management system
 * 
 * Dev by Lord - Comprehensive bot configuration with validation
 * Handles all environment variables, validation, and settings management
 */

const logger = require('./utils/logger');

/**
 * Main configuration object with environment variable fallbacks
 * Dev by Lord - Structured configuration for production deployment
 */
const config = {
    // Discord Bot Configuration
    bot: {
        token: process.env.DISCORD_BOT_TOKEN || '',
    },
    
    // Server Configuration
    server: {
        guildId: process.env.GUILD_ID || '',
        staffRoleId: process.env.STAFF_ROLE_ID || '',
        evaluationChannelId: process.env.EVALUATION_CHANNEL_ID || '',
    },
    
    // Evaluation Configuration
    evaluation: {
        // Reactions to add to evaluation messages
        reactions: ['✅', '❌'],
        
        // Message template for staff evaluations
        messageTemplate: (user) => `📋 **Staff Evaluation**\n\n👤 **Member:** ${user}\n\n**Instructions:** React with ✅ to approve or ❌ to disapprove this staff member.`,
        
        // Embed color (optional)
        embedColor: 0x3498db,
    },
    
    /**
     * Permissions Configuration - Advanced user exemption system
     * Dev by Lord - Intelligent filtering to prevent evaluation of privileged users
     */
    permissions: {
        // Permissions that exempt users from evaluation (server admins/owners)
        exemptPermissions: [
            'Administrator',
            'ManageGuild',
            'ManageRoles'
        ],
        
        // Role IDs that exempt users from evaluation (optional)
        exemptRoleIds: process.env.EXEMPT_ROLE_IDS ? process.env.EXEMPT_ROLE_IDS.split(',') : [],
    },
    
    // Logging Configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        enableConsole: process.env.ENABLE_CONSOLE_LOGGING !== 'false',
    }
};

/**
 * Configuration validation function
 * Dev by Lord - Comprehensive validation system for deployment safety
 */
function validateConfig() {
    const requiredFields = [
        { key: 'bot.token', value: config.bot.token, name: 'DISCORD_BOT_TOKEN' },
        { key: 'server.guildId', value: config.server.guildId, name: 'GUILD_ID' },
        { key: 'server.staffRoleId', value: config.server.staffRoleId, name: 'STAFF_ROLE_ID' },
        { key: 'server.evaluationChannelId', value: config.server.evaluationChannelId, name: 'EVALUATION_CHANNEL_ID' }
    ];
    
    const missingFields = requiredFields.filter(field => !field.value);
    
    if (missingFields.length > 0) {
        logger.error('❌ Missing required environment variables:');
        missingFields.forEach(field => {
            logger.error(`   - ${field.name} (${field.key})`);
        });
        return false;
    }
    
    return true;
}

// Initialize logger with configuration
logger.initialize(config);

// Validate configuration on module load
if (!validateConfig()) {
    logger.error('❌ Configuration validation failed. Please check your environment variables.');
    process.exit(1);
}

logger.info('✅ Configuration loaded successfully');

module.exports = config;
