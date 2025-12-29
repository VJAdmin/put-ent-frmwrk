import { test, expect } from '../../src/fixtures/test.fixtures';
import { TestUsers } from '../../src/testdata/users.data';
import Logger from '../../src/utils/logger.util';

/**
 * Login Tests
 * Demonstrates UI testing using Page Object Model
 */
test.describe('Login Functionality', () => {
    test.beforeEach(async ({ page }) => {
        Logger.testStart('Login Test');
        // Navigate to base URL - login page will handle navigation to /login
    });

    test.afterEach(async ({ page }, testInfo) => {
        const status = testInfo.status === 'passed' ? 'PASSED' :
            testInfo.status === 'failed' ? 'FAILED' : 'SKIPPED';
        Logger.testEnd(testInfo.title, status);
    });


    test('google search', async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
        await page.getByRole('combobox', { name: 'Search' }).fill('AI quantum');
        // await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3DAI%2Bquantum%26sca_esv%3D2ffdd22b7c7c052b%26source%3Dhp%26ei%3Di-1RaaL0JOH1g8UPg5-xgQU%26iflsig%3DAOw8s4IAAAAAaVH7m8HXMne9hv0QmplwC28mkE7d89DK%26ved%3D0ahUKEwji5Z335eGRAxXh-qACHYNPLFAQ4dUDCBU%26uact%3D5%26oq%3DAI%2Bquantum%26gs_lp%3DEgdnd3Mtd2l6IgpBSSBxdWFudHVtMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABEiQTVAAWPFKcAB4AJABAJgBrAGgAesMqgEEMC4xMLgBA8gBAPgBAZgCCqACnQ3CAg4QLhiABBixAxjRAxjHAcICBRAuGIAEwgIOEC4YgAQYsQMYgwEYigXCAggQABiABBixA8ICCxAAGIAEGLEDGIoFwgILEAAYgAQYsQMYgwHCAhEQLhiABBixAxjRAxiDARjHAcICDhAuGIAEGMcBGI4FGK8BwgIOEAAYgAQYsQMYgwEYigWYAwCSBwQwLjEwoAfzP7IHBDAuMTC4B50NwgcHMS4zLjUuMcgHIIAIAA%26sclient%3Dgws-wiz%26sei%3Dme1Raa-OEIvx4-EPlO_p4Qc&q=EhAkBQIBwAm4T4yFhpQicwxFGJnbx8oGIjB_5EwzVBEiXhJ9UcpmBSJPR_Z5uuCB3NMx9Bel5YSkQZ3C4vMJ7RV45i5aJ9oVRjYyAVJaAUM');
        // await page.locator('iframe[name="a-3i9zmfn0pggg"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
        // await page.locator('iframe[name="a-3i9zmfn0pggg"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="14"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="9"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="11"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="6"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="5"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="10"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="13"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().locator('[id="7"]').click();
        // await page.locator('iframe[name="c-3i9zmfn0pggg"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
        await page.getByRole('link', { name: 'Quantum-Ai Trading App India' }).click();
    });
});
