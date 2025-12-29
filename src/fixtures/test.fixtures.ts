import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HeaderComponent } from '../components/HeaderComponent';
import { ApiUtil } from '../utils/api.util';
import Logger from '../utils/logger.util';

/**
 * Extended test fixtures with page objects and utilities
 */
type CustomFixtures = {
    loginPage: LoginPage;
    headerComponent: HeaderComponent;
    apiUtil: ApiUtil;
};

// Re-export Page type from Playwright to ensure proper typing
export type { Page } from '@playwright/test';

/**
 * Extend Playwright test with custom fixtures
 */
export const test = base.extend<CustomFixtures>({
    /**
     * Login Page fixture
     */
    loginPage: async ({ page }, use) => {
        Logger.info('Initializing LoginPage fixture');
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    /**
     * Header Component fixture
     */
    headerComponent: async ({ page }, use) => {
        Logger.info('Initializing HeaderComponent fixture');
        const headerComponent = new HeaderComponent(page);
        await use(headerComponent);
    },

    /**
     * API Utility fixture
     */
    apiUtil: async ({ }, use) => {
        Logger.info('Initializing ApiUtil fixture');
        const apiUtil = new ApiUtil();
        await apiUtil.init();
        await use(apiUtil);
        await apiUtil.dispose();
    },
});

export { expect } from '@playwright/test';
