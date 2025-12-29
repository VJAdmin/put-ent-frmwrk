import { Page, Locator, expect } from '@playwright/test';
import Logger from '../../utils/logger.util';
import ScreenshotUtil from '../../utils/screenshot.util';

/**
 * Base Page class with common methods for all page objects
 * Implements Page Object Model pattern
 */
export abstract class BasePage {
    protected page: Page;
    protected screenshotUtil: ScreenshotUtil;
    protected abstract pageUrl: string;

    constructor(page: Page) {
        this.page = page;
        this.screenshotUtil = new ScreenshotUtil(page);
    }

    /**
     * Navigate to page
     */
    async navigate(): Promise<void> {
        Logger.step(`Navigating to ${this.pageUrl}`);
        await this.page.goto(this.pageUrl);
        await this.waitForPageLoad();
    }

    /**
     * Wait for page to load
     */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Get page title
     */
    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Get current URL
     */
    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    /**
     * Wait for element to be visible
     */
    async waitForElement(locator: Locator, timeout?: number): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }

    /**
     * Click element with logging
     */
    async click(locator: Locator, description?: string): Promise<void> {
        Logger.step(`Clicking ${description || 'element'}`);
        await locator.click();
    }

    /**
     * Fill input field with logging
     */
    async fill(locator: Locator, value: string, description?: string): Promise<void> {
        Logger.step(`Filling ${description || 'field'} with value`);
        await locator.fill(value);
    }

    /**
     * Type into input field with delay
     */
    async type(locator: Locator, value: string, delay?: number): Promise<void> {
        await locator.type(value, { delay: delay || 50 });
    }

    /**
     * Select option from dropdown
     */
    async selectOption(locator: Locator, value: string | { label: string } | { value: string }): Promise<void> {
        await locator.selectOption(value);
    }

    /**
     * Check checkbox
     */
    async check(locator: Locator): Promise<void> {
        await locator.check();
    }

    /**
     * Uncheck checkbox
     */
    async uncheck(locator: Locator): Promise<void> {
        await locator.uncheck();
    }

    /**
     * Get text content
     */
    async getText(locator: Locator): Promise<string> {
        return await locator.textContent() || '';
    }

    /**
     * Get inner text
     */
    async getInnerText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }

    /**
     * Get attribute value
     */
    async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
        return await locator.getAttribute(attribute);
    }

    /**
     * Check if element is visible
     */
    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    /**
     * Check if element is enabled
     */
    async isEnabled(locator: Locator): Promise<boolean> {
        return await locator.isEnabled();
    }

    /**
     * Check if element is checked
     */
    async isChecked(locator: Locator): Promise<boolean> {
        return await locator.isChecked();
    }

    /**
     * Wait for element to be hidden
     */
    async waitForHidden(locator: Locator, timeout?: number): Promise<void> {
        await locator.waitFor({ state: 'hidden', timeout });
    }

    /**
     * Scroll element into view
     */
    async scrollIntoView(locator: Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }

    /**
     * Hover over element
     */
    async hover(locator: Locator): Promise<void> {
        await locator.hover();
    }

    /**
     * Double click element
     */
    async doubleClick(locator: Locator): Promise<void> {
        await locator.dblclick();
    }

    /**
     * Right click element
     */
    async rightClick(locator: Locator): Promise<void> {
        await locator.click({ button: 'right' });
    }

    /**
     * Press key
     */
    async pressKey(key: string): Promise<void> {
        await this.page.keyboard.press(key);
    }

    /**
     * Wait for navigation
     */
    async waitForNavigation(action: () => Promise<void>): Promise<void> {
        await Promise.all([
            this.page.waitForNavigation(),
            action(),
        ]);
    }

    /**
     * Reload page
     */
    async reload(): Promise<void> {
        Logger.step('Reloading page');
        await this.page.reload();
    }

    /**
     * Go back
     */
    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    /**
     * Go forward
     */
    async goForward(): Promise<void> {
        await this.page.goForward();
    }

    /**
     * Take screenshot
     */
    async takeScreenshot(name: string): Promise<string> {
        return await this.screenshotUtil.takeFullPageScreenshot(name);
    }

    /**
     * Wait for timeout
     */
    async wait(ms: number): Promise<void> {
        await this.page.waitForTimeout(ms);
    }

    /**
     * Execute JavaScript
     */
    async evaluate<T>(pageFunction: (arg?: any) => T | Promise<T>, arg?: any): Promise<T> {
        return await this.page.evaluate(pageFunction, arg);
    }

    /**
     * Get element count
     */
    async getElementCount(locator: Locator): Promise<number> {
        return await locator.count();
    }

    /**
     * Verify element is visible
     */
    async verifyElementVisible(locator: Locator, description?: string): Promise<void> {
        Logger.step(`Verifying ${description || 'element'} is visible`);
        await expect(locator).toBeVisible();
    }

    /**
     * Verify text content
     */
    async verifyText(locator: Locator, expectedText: string): Promise<void> {
        await expect(locator).toHaveText(expectedText);
    }

    /**
     * Verify element contains text
     */
    async verifyContainsText(locator: Locator, text: string): Promise<void> {
        await expect(locator).toContainText(text);
    }

    /**
     * Verify URL
     */
    async verifyUrl(expectedUrl: string | RegExp): Promise<void> {
        await expect(this.page).toHaveURL(expectedUrl);
    }

    /**
     * Verify title
     */
    async verifyTitle(expectedTitle: string | RegExp): Promise<void> {
        await expect(this.page).toHaveTitle(expectedTitle);
    }
}

export default BasePage;
