# Discord Staff Evaluation Bot

## Overview

This is a Discord bot designed to automatically monitor staff role changes and create evaluation messages for community feedback. The bot tracks when members receive or lose staff roles and manages evaluation processes through Discord reactions.

## User Preferences

Default configuration ready for deployment.
Clean setup without any sensitive information.

## System Architecture

### Backend Architecture
- **Node.js Application**: Single-process Discord bot using discord.js v14
- **Event-Driven Architecture**: Responds to Discord guild member updates
- **In-Memory Storage**: Uses JavaScript Maps for temporary evaluation tracking
- **Modular Design**: Separated into config, events, and utility modules

### Key Design Decisions
- **Problem**: Need to monitor staff role changes and gather community feedback
- **Solution**: Event-driven bot that listens to role changes and creates evaluation messages
- **Alternatives**: Database-backed solution, webhook-based approach
- **Pros**: Simple, lightweight, real-time response
- **Cons**: Data loss on restart, limited to single server instance

## Key Components

### Core Modules
1. **Main Application** (`index.js`)
   - Discord client initialization
   - Event handler registration
   - Error handling and graceful shutdown

2. **Configuration Management** (`config.js`)
   - Environment variable handling
   - Bot settings and templates
   - Permission and role configurations

3. **Event Handler** (`events/guildMemberUpdate.js`)
   - Monitors guild member role changes
   - Filters exempt users (bots, admins)
   - Triggers evaluation processes

4. **Evaluation Manager** (`utils/evaluationManager.js`)
   - In-memory tracking of active evaluations
   - Statistics collection
   - Evaluation lifecycle management

5. **Logging System** (`utils/logger.js`)
   - Configurable log levels
   - Formatted console output
   - Debug and production logging

### Permission System
- **Exempt Permissions**: Administrator, ManageGuild, ManageRoles
- **Exempt Roles**: Configurable via environment variables
- **Bot Filtering**: Automatically excludes bot accounts

## Data Flow

1. **Role Change Detection**: Discord fires `GuildMemberUpdate` event
2. **Filtering**: Check if user is exempt or if it's staff role change
3. **Evaluation Creation**: Generate evaluation message with reactions
4. **Tracking**: Store evaluation metadata in memory
5. **Cleanup**: Remove evaluations when staff role is removed

## External Dependencies

### Discord.js Library
- **Version**: 14.21.0
- **Purpose**: Discord API interaction
- **Intents**: Guilds, GuildMembers, GuildMessageReactions

### Node.js Built-ins
- Process management for graceful shutdown
- Environment variable access
- Console logging

## Deployment Strategy

### Environment Variables Required
- `DISCORD_BOT_TOKEN`: Bot authentication token
- `GUILD_ID`: Target Discord server ID
- `STAFF_ROLE_ID`: Role ID to monitor
- `EVALUATION_CHANNEL_ID`: Channel for evaluation messages
- `EXEMPT_ROLE_IDS`: Comma-separated exempt role IDs (optional)
- `LOG_LEVEL`: Logging verbosity (optional)
- `ENABLE_CONSOLE_LOGGING`: Enable/disable console output (optional)

### Runtime Requirements
- Node.js 16.11.0 or higher
- Single-process deployment
- Persistent connection to Discord Gateway

### Limitations
- **No Database**: All evaluation data stored in memory
- **Single Server**: Designed for one Discord server
- **No Persistence**: Data lost on application restart
- **No Web Interface**: Pure Discord bot functionality

### Scaling Considerations
- Currently designed for single-instance deployment
- Would require database integration for multi-instance scaling
- In-memory storage limits concurrent evaluation tracking