import winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';
import config from '../config/environment.config';

// Create logs directory if it doesn't exist
const logsDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

/**
 * Custom log format
 */
const logFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.printf(({ timestamp, level, message, stack }) => {
        let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;
        if (stack) {
            log += `\n${stack}`;
        }
        return log;
    })
);

/**
 * Console format with colors
 */
const consoleFormat = winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: 'HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message }) => {
        return `${timestamp} ${level}: ${message}`;
    })
);

/**
 * Create transports based on configuration
 */
const transports: winston.transport[] = [
    new winston.transports.Console({
        format: consoleFormat,
    }),
];

// Add file transport if enabled
if (config.logging.logToFile) {
    transports.push(
        new winston.transports.File({
            filename: path.join(logsDir, 'error.log'),
            level: 'error',
            format: logFormat,
        }),
        new winston.transports.File({
            filename: path.join(logsDir, 'combined.log'),
            format: logFormat,
        })
    );
}

/**
 * Logger instance
 */
const logger = winston.createLogger({
    level: config.logging.level,
    format: logFormat,
    transports,
    exitOnError: false,
});

/**
 * Logger utility class with convenience methods
 */
export class Logger {
    /**
     * Log info message
     */
    static info(message: string, ...meta: any[]): void {
        logger.info(message, ...meta);
    }

    /**
     * Log warning message
     */
    static warn(message: string, ...meta: any[]): void {
        logger.warn(message, ...meta);
    }

    /**
     * Log error message
     */
    static error(message: string, error?: Error | any): void {
        if (error instanceof Error) {
            logger.error(message, { error: error.message, stack: error.stack });
        } else {
            logger.error(message, error);
        }
    }

    /**
     * Log debug message
     */
    static debug(message: string, ...meta: any[]): void {
        logger.debug(message, ...meta);
    }

    /**
     * Log test step
     */
    static step(message: string): void {
        logger.info(`📍 STEP: ${message}`);
    }

    /**
     * Log test start
     */
    static testStart(testName: string): void {
        logger.info(`🧪 TEST START: ${testName}`);
    }

    /**
     * Log test end
     */
    static testEnd(testName: string, status: 'PASSED' | 'FAILED' | 'SKIPPED'): void {
        const emoji = status === 'PASSED' ? '✅' : status === 'FAILED' ? '❌' : '⏭️';
        logger.info(`${emoji} TEST END: ${testName} - ${status}`);
    }

    /**
     * Log API request
     */
    static apiRequest(method: string, url: string): void {
        logger.info(`🌐 API ${method}: ${url}`);
    }

    /**
     * Log API response
     */
    static apiResponse(status: number, url: string): void {
        logger.info(`📥 API Response [${status}]: ${url}`);
    }

    /**
     * Log database query
     */
    static dbQuery(query: string): void {
        logger.debug(`🗄️  DB Query: ${query}`);
    }
}

export default Logger;
