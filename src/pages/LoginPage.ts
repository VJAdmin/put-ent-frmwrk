import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import Logger from '../utils/logger.util';

/**
 * Login Page Object
 * Example implementation of Page Object Model
 */
export class LoginPage extends BasePage {
    protected pageUrl = '/login';

    // Locators
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;
    private readonly forgotPasswordLink: Locator;
    private readonly signUpLink: Locator;
    private readonly rememberMeCheckbox: Locator;

    constructor(page: Page) {
        super(page);

        // Initialize locators
        this.emailInput = page.locator('[data-testid="email-input"], #email, input[type="email"]').first();
        this.passwordInput = page.locator('[data-testid="password-input"], #password, input[type="password"]').first();
        this.loginButton = page.locator('[data-testid="login-button"], button[type="submit"]').first();
        this.errorMessage = page.locator('[data-testid="error-message"], .error-message, .alert-error').first();
        this.forgotPasswordLink = page.locator('[data-testid="forgot-password"], a:has-text("Forgot Password")').first();
        this.signUpLink = page.locator('[data-testid="signup-link"], a:has-text("Sign Up")').first();
        this.rememberMeCheckbox = page.locator('[data-testid="remember-me"], input[type="checkbox"]').first();
    }

    /**
     * Enter email
     */
    async enterEmail(email: string): Promise<void> {
        Logger.step(`Entering email: ${email}`);
        await this.fill(this.emailInput, email, 'email field');
    }

    /**
     * Enter password
     */
    async enterPassword(password: string): Promise<void> {
        Logger.step('Entering password');
        await this.fill(this.passwordInput, password, 'password field');
    }

    /**
     * Click login button
     */
    async clickLogin(): Promise<void> {
        await this.click(this.loginButton, 'login button');
    }

    /**
     * Login with credentials
     */
    async login(email: string, password: string): Promise<void> {
        Logger.step(`Logging in with email: ${email}`);
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    /**
     * Check remember me
     */
    async checkRememberMe(): Promise<void> {
        await this.check(this.rememberMeCheckbox);
    }

    /**
     * Click forgot password
     */
    async clickForgotPassword(): Promise<void> {
        await this.click(this.forgotPasswordLink, 'forgot password link');
    }

    /**
     * Click sign up
     */
    async clickSignUp(): Promise<void> {
        await this.click(this.signUpLink, 'sign up link');
    }

    /**
     * Get error message
     */
    async getErrorMessage(): Promise<string> {
        await this.waitForElement(this.errorMessage);
        return await this.getText(this.errorMessage);
    }

    /**
     * Verify error message is displayed
     */
    async verifyErrorMessage(expectedMessage: string): Promise<void> {
        await this.verifyElementVisible(this.errorMessage, 'error message');
        await this.verifyContainsText(this.errorMessage, expectedMessage);
    }

    /**
     * Verify login page is loaded
     */
    async verifyLoginPageLoaded(): Promise<void> {
        await this.verifyElementVisible(this.emailInput, 'email input');
        await this.verifyElementVisible(this.passwordInput, 'password input');
        await this.verifyElementVisible(this.loginButton, 'login button');
    }
}

export default LoginPage;
