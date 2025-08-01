/**
 * Professional Logging System for Discord Staff Evaluation Bot
 * Dev by Lord - Advanced logging utility with different log levels
 * Provides comprehensive logging capabilities for debugging and monitoring
 */
class Logger {
    constructor() {
        this.levels = {
            error: 0,
            warn: 1,
            info: 2,
            debug: 3
        };
        
        // Initialize with default values, will be updated later
        this.currentLevel = this.levels.info;
        this.enableConsole = true;
    }
    
    /**
     * Format log message with timestamp and level
     * @param {string} level - Log level
     * @param {Array} args - Arguments to log
     * @returns {string} - Formatted message
     */
    format(level, args) {
        const timestamp = new Date().toISOString();
        const levelStr = level.toUpperCase().padEnd(5);
        const message = args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        
        return `[${timestamp}] ${levelStr} ${message}`;
    }
    
    /**
     * Log at error level
     * @param {...any} args - Arguments to log
     */
    error(...args) {
        if (this.currentLevel >= this.levels.error && this.enableConsole) {
            console.error(this.format('error', args));
        }
    }
    
    /**
     * Log at warn level
     * @param {...any} args - Arguments to log
     */
    warn(...args) {
        if (this.currentLevel >= this.levels.warn && this.enableConsole) {
            console.warn(this.format('warn', args));
        }
    }
    
    /**
     * Log at info level
     * @param {...any} args - Arguments to log
     */
    info(...args) {
        if (this.currentLevel >= this.levels.info && this.enableConsole) {
            console.log(this.format('info', args));
        }
    }
    
    /**
     * Log at debug level
     * @param {...any} args - Arguments to log
     */
    debug(...args) {
        if (this.currentLevel >= this.levels.debug && this.enableConsole) {
            console.log(this.format('debug', args));
        }
    }
    
    /**
     * Set log level
     * @param {string} level - New log level
     */
    setLevel(level) {
        if (this.levels.hasOwnProperty(level)) {
            this.currentLevel = this.levels[level];
            this.info(`Log level set to: ${level}`);
        } else {
            this.warn(`Invalid log level: ${level}. Valid levels: ${Object.keys(this.levels).join(', ')}`);
        }
    }
    
    /**
     * Initialize logger with configuration
     * @param {Object} config - Configuration object
     */
    initialize(config) {
        if (config && config.logging) {
            this.currentLevel = this.levels[config.logging.level] || this.levels.info;
            this.enableConsole = config.logging.enableConsole !== false;
        }
    }
    
    /**
     * Get current log level
     * @returns {string} - Current log level name
     */
    getLevel() {
        return Object.keys(this.levels).find(key => this.levels[key] === this.currentLevel);
    }
}

// Create and export singleton instance
const logger = new Logger();

module.exports = logger;
