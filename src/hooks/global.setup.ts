import Logger from '../utils/logger.util';
import config from '../config/environment.config';

/**
 * Global setup - runs once before all tests
 */
async function globalSetup() {
    Logger.info('='.repeat(80));
    Logger.info('GLOBAL SETUP - Starting test execution');
    Logger.info('='.repeat(80));
    Logger.info(`Environment: ${config.env}`);
    Logger.info(`Base URL: ${config.baseUrl}`);
    Logger.info(`API Base URL: ${config.apiBaseUrl}`);
    Logger.info('='.repeat(80));

    // Add any global setup logic here
    // Examples:
    // - Database initialization
    // - Test data setup
    // - Authentication token generation
    // - External service setup

    return async () => {
        // This function will be called after all tests complete (global teardown)
        Logger.info('='.repeat(80));
        Logger.info('GLOBAL TEARDOWN - Test execution completed');
        Logger.info('='.repeat(80));
    };
}

export default globalSetup;
