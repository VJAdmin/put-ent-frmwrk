import { Page, Locator } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import Logger from './logger.util';

/**
 * Screenshot utility for custom screenshot scenarios
 * Note: Basic screenshot/video on failure is configured in playwright.config.ts
 */
export class ScreenshotUtil {
    private page: Page;
    private screenshotsDir: string;

    constructor(page: Page, testName?: string) {
        this.page = page;
        this.screenshotsDir = path.join(process.cwd(), 'test-results', 'screenshots');

        if (testName) {
            this.screenshotsDir = path.join(this.screenshotsDir, this.sanitizeFileName(testName));
        }

        this.ensureDirectoryExists(this.screenshotsDir);
    }

    /**
     * Sanitize filename
     */
    private sanitizeFileName(name: string): string {
        return name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    }

    /**
     * Ensure directory exists
     */
    private ensureDirectoryExists(dir: string): void {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    /**
     * Generate timestamp for filename
     */
    private getTimestamp(): string {
        return new Date().toISOString().replace(/[:.]/g, '-');
    }

    /**
     * Take full page screenshot
     */
    async takeFullPageScreenshot(name: string): Promise<string> {
        const filename = `${name}_${this.getTimestamp()}.png`;
        const filepath = path.join(this.screenshotsDir, filename);

        await this.page.screenshot({
            path: filepath,
            fullPage: true,
        });

        Logger.info(`Full page screenshot saved: ${filepath}`);
        return filepath;
    }

    /**
     * Take viewport screenshot
     */
    async takeViewportScreenshot(name: string): Promise<string> {
        const filename = `${name}_${this.getTimestamp()}.png`;
        const filepath = path.join(this.screenshotsDir, filename);

        await this.page.screenshot({
            path: filepath,
            fullPage: false,
        });

        Logger.info(`Viewport screenshot saved: ${filepath}`);
        return filepath;
    }

    /**
     * Take element screenshot
     */
    async takeElementScreenshot(locator: Locator, name: string): Promise<string> {
        const filename = `${name}_${this.getTimestamp()}.png`;
        const filepath = path.join(this.screenshotsDir, filename);

        await locator.screenshot({
            path: filepath,
        });

        Logger.info(`Element screenshot saved: ${filepath}`);
        return filepath;
    }

    /**
     * Take screenshot with custom options
     */
    async takeScreenshot(name: string, options?: {
        fullPage?: boolean;
        clip?: { x: number; y: number; width: number; height: number };
        quality?: number;
        type?: 'png' | 'jpeg';
    }): Promise<string> {
        const extension = options?.type || 'png';
        const filename = `${name}_${this.getTimestamp()}.${extension}`;
        const filepath = path.join(this.screenshotsDir, filename);

        await this.page.screenshot({
            path: filepath,
            ...options,
        });

        Logger.info(`Screenshot saved: ${filepath}`);
        return filepath;
    }

    /**
     * Compare screenshots (basic implementation)
     * For advanced comparison, consider using @playwright/test's toHaveScreenshot
     */
    async compareScreenshots(baseline: string, current: string): Promise<boolean> {
        // This is a placeholder for screenshot comparison
        // In practice, you would use Playwright's built-in visual comparison
        // or integrate with a third-party tool
        Logger.info(`Comparing screenshots: ${baseline} vs ${current}`);

        const baselineExists = fs.existsSync(baseline);
        const currentExists = fs.existsSync(current);

        if (!baselineExists || !currentExists) {
            Logger.warn('One or both screenshots do not exist for comparison');
            return false;
        }

        // For actual comparison, use Playwright's expect(page).toHaveScreenshot()
        return true;
    }
}

export default ScreenshotUtil;
