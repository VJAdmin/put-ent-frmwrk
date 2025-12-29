import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Environment types supported by the framework
 */
export type Environment = 'development' | 'staging' | 'production';

/**
 * Environment configuration interface
 */
export interface EnvironmentConfig {
    env: Environment;
    baseUrl: string;
    apiBaseUrl: string;
    timeout: {
        default: number;
        api: number;
    };
    retry: {
        maxRetries: number;
        retryDelay: number;
    };
    features: {
        enableApiTests: boolean;
        enableDatabaseTests: boolean;
    };
    logging: {
        level: string;
        logToFile: boolean;
    };
}

/**
 * Get current environment
 */
export const getCurrentEnvironment = (): Environment => {
    const env = process.env.NODE_ENV as Environment;
    return env || 'development';
};

/**
 * Environment configuration object
 */
export const config: EnvironmentConfig = {
    env: getCurrentEnvironment(),
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000/api',
    timeout: {
        default: parseInt(process.env.DEFAULT_TIMEOUT || '30000'),
        api: parseInt(process.env.API_TIMEOUT || '10000'),
    },
    retry: {
        maxRetries: parseInt(process.env.MAX_RETRIES || '3'),
        retryDelay: parseInt(process.env.RETRY_DELAY || '1000'),
    },
    features: {
        enableApiTests: process.env.ENABLE_API_TESTS === 'true',
        enableDatabaseTests: process.env.ENABLE_DATABASE_TESTS === 'true',
    },
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        logToFile: process.env.LOG_TO_FILE === 'true',
    },
};

/**
 * Validate required environment variables
 */
export const validateEnvironment = (): void => {
    const required = ['BASE_URL'];
    const missing = required.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        console.warn(`Warning: Missing environment variables: ${missing.join(', ')}`);
        console.warn('Using default values. Please check .env.example for reference.');
    }
};

// Validate on import
validateEnvironment();

export default config;
