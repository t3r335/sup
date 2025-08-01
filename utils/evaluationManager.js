/**
 * Evaluation Manager - Professional evaluation tracking system
 * Dev by Lord - In-memory storage for active staff evaluations
 * Handles evaluation lifecycle, statistics, and duplicate prevention
 */

const logger = require('./logger');

/**
 * In-memory storage for active staff evaluations
 * Dev by Lord - Advanced evaluation management with comprehensive tracking
 * Structure: Map<userId, { messageId, channelId, timestamp }>
 */
class EvaluationManager {
    constructor() {
        this.evaluations = new Map();
        this.stats = {
            created: 0,
            removed: 0,
            startTime: Date.now()
        };
    }
    
    /**
     * Add a new evaluation to tracking
     * @param {string} userId - Discord user ID
     * @param {string} messageId - Evaluation message ID
     * @param {string} channelId - Channel ID where the message was sent
     */
    addEvaluation(userId, messageId, channelId) {
        const evaluation = {
            messageId,
            channelId,
            timestamp: Date.now()
        };
        
        this.evaluations.set(userId, evaluation);
        this.stats.created++;
        
        logger.debug(`Added evaluation tracking for user ${userId}`);
    }
    
    /**
     * Remove an evaluation from tracking
     * @param {string} userId - Discord user ID
     * @returns {boolean} - Whether the evaluation was found and removed
     */
    removeEvaluation(userId) {
        const existed = this.evaluations.has(userId);
        if (existed) {
            this.evaluations.delete(userId);
            this.stats.removed++;
            logger.debug(`Removed evaluation tracking for user ${userId}`);
        }
        return existed;
    }
    
    /**
     * Get evaluation data for a user
     * @param {string} userId - Discord user ID
     * @returns {Object|null} - Evaluation data or null if not found
     */
    getEvaluation(userId) {
        return this.evaluations.get(userId) || null;
    }
    
    /**
     * Check if a user has an active evaluation
     * @param {string} userId - Discord user ID
     * @returns {boolean} - Whether the user has an active evaluation
     */
    hasActiveEvaluation(userId) {
        return this.evaluations.has(userId);
    }
    
    /**
     * Get all active evaluations
     * @returns {Map} - Map of all active evaluations
     */
    getAllEvaluations() {
        return new Map(this.evaluations);
    }
    
    /**
     * Get evaluation statistics
     * @returns {Object} - Statistics about evaluations
     */
    getStats() {
        return {
            ...this.stats,
            active: this.evaluations.size,
            uptime: Date.now() - this.stats.startTime
        };
    }
    
    /**
     * Clear all evaluations (for cleanup/reset)
     */
    clearAll() {
        const count = this.evaluations.size;
        this.evaluations.clear();
        logger.info(`Cleared ${count} evaluation(s) from memory`);
    }
    
    /**
     * Clean up old evaluations (optional maintenance function)
     * @param {number} maxAge - Maximum age in milliseconds (default: 30 days)
     */
    cleanupOld(maxAge = 30 * 24 * 60 * 60 * 1000) {
        const now = Date.now();
        let cleaned = 0;
        
        for (const [userId, evaluation] of this.evaluations.entries()) {
            if (now - evaluation.timestamp > maxAge) {
                this.evaluations.delete(userId);
                cleaned++;
            }
        }
        
        if (cleaned > 0) {
            logger.info(`Cleaned up ${cleaned} old evaluation(s)`);
        }
        
        return cleaned;
    }
    
    /**
     * Get evaluation by message ID (useful for reaction handling)
     * @param {string} messageId - Message ID to search for
     * @returns {Object|null} - { userId, evaluation } or null if not found
     */
    getEvaluationByMessageId(messageId) {
        for (const [userId, evaluation] of this.evaluations.entries()) {
            if (evaluation.messageId === messageId) {
                return { userId, evaluation };
            }
        }
        return null;
    }
    
    /**
     * Log current status for debugging
     */
    logStatus() {
        const stats = this.getStats();
        logger.info('Evaluation Manager Status:');
        logger.info(`  Active evaluations: ${stats.active}`);
        logger.info(`  Total created: ${stats.created}`);
        logger.info(`  Total removed: ${stats.removed}`);
        logger.info(`  Uptime: ${Math.floor(stats.uptime / 1000)}s`);
    }
}

// Create and export singleton instance
const evaluationManager = new EvaluationManager();

// Optional: Set up periodic cleanup (every 24 hours)
setInterval(() => {
    evaluationManager.cleanupOld();
}, 24 * 60 * 60 * 1000);

// Optional: Log status every hour in debug mode
if (process.env.LOG_LEVEL === 'debug') {
    setInterval(() => {
        evaluationManager.logStatus();
    }, 60 * 60 * 1000);
}

/**
 * Export both singleton instance and class for testing
 * Dev by Lord - Flexible module exports for production and testing
 */
module.exports = evaluationManager;
module.exports.EvaluationManager = EvaluationManager;
