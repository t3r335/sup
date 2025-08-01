# Discord Staff Evaluation Bot
**Developed by Lord - Professional Discord Bot Developer**

A production-ready Discord bot designed to automate staff evaluation processes through intelligent role monitoring and reaction-based voting mechanisms.

## Features

- **Automatic Role Monitoring**: Detects when users receive or lose staff roles
- **Evaluation Messages**: Creates evaluation messages with ✅/❌ reactions
- **Reaction Management**: Users can only select one reaction (approve or disapprove)
- **Duplicate Prevention**: Prevents multiple evaluations for the same user
- **Permission Filtering**: Excludes server owners, administrators, and bots
- **Cleanup**: Automatically removes evaluation messages when staff role is removed

## Prerequisites

- Node.js 16.11.0 or higher
- Discord bot token
- Administrative access to a Discord server

## Installation

1. **Clone or download this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your Discord bot configuration.

4. **Start the bot:**
   ```bash
   npm start
   ```

## Discord Bot Setup

### 1. Create Discord Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to the "Bot" section and create a bot
4. Copy the bot token for your `.env` file

### 2. Required Bot Permissions

- Send Messages
- Add Reactions
- Read Message History
- View Channels
- Manage Messages

### 3. Required Bot Intents

- Server Members Intent
- Message Content Intent

### 4. Invite Bot to Server

1. Go to OAuth2 → URL Generator
2. Select "bot" scope and required permissions
3. Use the generated URL to invite the bot to your server

## Configuration

Edit your `.env` file with the following values:

```env
DISCORD_BOT_TOKEN=your_bot_token_here
GUILD_ID=your_guild_id_here
STAFF_ROLE_ID=your_staff_role_id_here
EVALUATION_CHANNEL_ID=your_evaluation_channel_id_here
```

### Getting Discord IDs

1. Enable Developer Mode in Discord (Settings → Advanced)
2. Right-click and "Copy ID":
   - Server → GUILD_ID
   - Staff Role → STAFF_ROLE_ID
   - Evaluation Channel → EVALUATION_CHANNEL_ID

## How It Works

1. **Role Assignment**: When a user receives the configured staff role
2. **Evaluation Creation**: Bot posts an evaluation message in the specified channel
3. **Community Voting**: Server members react with ✅ (approve) or ❌ (disapprove)
4. **Reaction Control**: Users can only select one option at a time
5. **Cleanup**: When staff role is removed, the evaluation message is deleted

## Project Structure

```
├── events/
│   ├── guildMemberUpdate.js    # Role change detection
│   └── messageReactionAdd.js   # Reaction management
├── utils/
│   ├── evaluationManager.js    # In-memory evaluation tracking
│   └── logger.js               # Logging system
├── config.js                   # Bot configuration
├── index.js                    # Main application entry
└── package.json               # Dependencies
```

## Troubleshooting

### Bot Not Responding
- Verify bot token is correct
- Check bot permissions in the target channel
- Ensure bot is in the correct server

### Role Changes Not Detected
- Confirm GUILD_ID matches your server
- Verify STAFF_ROLE_ID is correct
- Check that Server Members Intent is enabled

### Permission Errors
- Bot role must be above staff role in hierarchy
- Bot needs required permissions in evaluation channel

## Security

- Never share your bot token publicly
- Use environment variables for sensitive data
- Regularly rotate tokens if compromised
- Grant only necessary permissions

## 🏆 Professional Development

**Developed by Lord** - Expert Discord bot developer specializing in:
- Professional Discord bot architecture
- Production-ready code with comprehensive testing
- Advanced reaction management systems  
- Enterprise-grade error handling and logging
- Multi-platform deployment compatibility

## 🚀 Ready for Production

This bot has been thoroughly tested and is ready for deployment on any hosting platform. See `DEPLOYMENT.md` for detailed hosting instructions.

## License

This project is provided as-is for educational and community use.
**Dev by Lord - Professional Discord Bot Development**