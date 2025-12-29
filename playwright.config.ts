import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Enterprise Playwright Test Configuration
 * 
 * This configuration supports:
 * - Multiple browsers (Chromium, Firefox, WebKit)
 * - Parallel execution
 * - Multiple reporters (HTML, JSON, JUnit)
 * - Screenshot/video on failure
 * - Test retry logic
 * - Environment-based configuration
 */
export default defineConfig({
    // Test directory
    testDir: './tests',

    // Maximum time one test can run
    timeout: 30 * 1000,

    // Test execution settings
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 1,
    workers: process.env.CI ? 4 : undefined,

    // Reporter configuration
    reporter: [
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['list'],
    ],

    // Shared settings for all projects
    use: {
        // Base URL from environment
        baseURL: process.env.BASE_URL || 'http://localhost:3000',

        // Browser context options
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',

        // Navigation timeout
        navigationTimeout: 30 * 1000,

        // Action timeout
        actionTimeout: 10 * 1000,

        // Viewport size
        viewport: { width: 1280, height: 720 },

        // Ignore HTTPS errors (for dev/staging environments)
        ignoreHTTPSErrors: true,

        // Extra HTTP headers
        extraHTTPHeaders: {
            'Accept-Language': 'en-US,en;q=0.9',
        },
    },

    // Configure projects for major browsers
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                // Channel: 'chrome', // Uncomment to use installed Chrome
            },
        },

        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },

        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },

        // Mobile browsers
        {
            name: 'Mobile Chrome',
            use: { ...devices['Pixel 5'] },
        },
        {
            name: 'Mobile Safari',
            use: { ...devices['iPhone 12'] },
        },

        // API testing project
        {
            name: 'api',
            testMatch: /.*\.api\.spec\.ts/,
            use: {
                baseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
            },
        },
    ],

    // Global setup/teardown
    globalSetup: require.resolve('./src/hooks/global.setup.ts'),
    globalTeardown: require.resolve('./src/hooks/global.teardown.ts'),

    // Output folder for test artifacts
    outputDir: 'test-results',
});
