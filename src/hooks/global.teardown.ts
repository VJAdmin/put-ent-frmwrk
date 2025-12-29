import Logger from '../utils/logger.util';

/**
 * Global teardown - runs once after all tests
 */
async function globalTeardown() {
    Logger.info('Cleaning up test resources...');

    // Add any global teardown logic here
    // Examples:
    // - Database cleanup
    // - Close external connections
    // - Generate final reports
    // - Upload artifacts

    Logger.info('Global teardown completed');
}

export default globalTeardown;
