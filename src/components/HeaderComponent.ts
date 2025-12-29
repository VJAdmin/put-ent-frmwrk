import { Page, Locator } from '@playwright/test';
import { BaseComponent } from '../pages/base/BaseComponent';

/**
 * Header Component
 * Example reusable component that appears across multiple pages
 */
export class HeaderComponent extends BaseComponent {
    private readonly logo: Locator;
    private readonly navigationMenu: Locator;
    private readonly userMenu: Locator;
    private readonly logoutButton: Locator;
    private readonly searchInput: Locator;
    private readonly notificationsIcon: Locator;

    constructor(page: Page) {
        const root = page.locator('[data-testid="header"], header, .header').first();
        super(page, root);

        // Initialize locators relative to root
        this.logo = this.root.locator('[data-testid="logo"], .logo').first();
        this.navigationMenu = this.root.locator('[data-testid="nav-menu"], nav').first();
        this.userMenu = this.root.locator('[data-testid="user-menu"], .user-menu').first();
        this.logoutButton = this.root.locator('[data-testid="logout"], button:has-text("Logout")').first();
        this.searchInput = this.root.locator('[data-testid="search"], input[type="search"]').first();
        this.notificationsIcon = this.root.locator('[data-testid="notifications"], .notifications-icon').first();
    }

    /**
     * Click logo
     */
    async clickLogo(): Promise<void> {
        await this.click(this.logo, 'logo');
    }

    /**
     * Navigate to menu item
     */
    async navigateToMenuItem(menuItem: string): Promise<void> {
        const menuItemLocator = this.navigationMenu.locator(`a:has-text("${menuItem}")`).first();
        await this.click(menuItemLocator, `menu item: ${menuItem}`);
    }

    /**
     * Open user menu
     */
    async openUserMenu(): Promise<void> {
        await this.click(this.userMenu, 'user menu');
    }

    /**
     * Logout
     */
    async logout(): Promise<void> {
        await this.openUserMenu();
        await this.click(this.logoutButton, 'logout button');
    }

    /**
     * Search
     */
    async search(query: string): Promise<void> {
        await this.fill(this.searchInput, query, 'search input');
        await this.page.keyboard.press('Enter');
    }

    /**
     * Click notifications
     */
    async clickNotifications(): Promise<void> {
        await this.click(this.notificationsIcon, 'notifications icon');
    }

    /**
     * Verify header is visible
     */
    async verifyHeaderVisible(): Promise<void> {
        await this.waitForVisible();
    }
}

export default HeaderComponent;
