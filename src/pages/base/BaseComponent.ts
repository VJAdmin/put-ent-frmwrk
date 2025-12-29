import { Page, Locator } from '@playwright/test';
import Logger from '../../utils/logger.util';

/**
 * Base Component class for reusable UI components
 * Components are smaller, reusable pieces of UI that can be used across multiple pages
 */
export abstract class BaseComponent {
    protected page: Page;
    protected root: Locator;

    constructor(page: Page, root: Locator) {
        this.page = page;
        this.root = root;
    }

    /**
     * Wait for component to be visible
     */
    async waitForVisible(timeout?: number): Promise<void> {
        await this.root.waitFor({ state: 'visible', timeout });
    }

    /**
     * Wait for component to be hidden
     */
    async waitForHidden(timeout?: number): Promise<void> {
        await this.root.waitFor({ state: 'hidden', timeout });
    }

    /**
     * Check if component is visible
     */
    async isVisible(): Promise<boolean> {
        return await this.root.isVisible();
    }

    /**
     * Click element within component
     */
    async click(locator: Locator, description?: string): Promise<void> {
        Logger.step(`Clicking ${description || 'element'} in component`);
        await locator.click();
    }

    /**
     * Fill input within component
     */
    async fill(locator: Locator, value: string, description?: string): Promise<void> {
        Logger.step(`Filling ${description || 'field'} with value in component`);
        await locator.fill(value);
    }

    /**
     * Get text from element within component
     */
    async getText(locator: Locator): Promise<string> {
        return await locator.textContent() || '';
    }

    /**
     * Wait for element within component
     */
    async waitForElement(locator: Locator, timeout?: number): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }
}

export default BaseComponent;
