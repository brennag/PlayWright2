import { Page, Locator, expect } from '@playwright/test'; // Import Playwright types and expect
import { appendToLogFile } from '../../tests/testlogs'; // Import the appendToLogFile function

class Logout {
    public page: Page;
    public menubutton: Locator;
    public logoutbutton: Locator;
    public logoutpopup: Locator;
    public logoutconfirmation: Locator;

    constructor(page: Page) {
        this.page = page;
        this.menubutton = page.locator("//button[@class='oc-navbar-toggle']");
        this.logoutbutton = page.locator("button[title='Log Out']");
        this.logoutpopup = page.locator("//button[normalize-space()='Yes']");
        this.logoutconfirmation = page.locator("//div[@class='logout-message']");
    }

    public async logout(): Promise<void> {
        await this.menubutton.click();
        await this.page.waitForTimeout(5000);
        await this.logoutbutton.click();
        await this.logoutpopup.click();
        await this.page.waitForTimeout(3000);

        // Check if the logout confirmation message contains the expected text
        const logoutmessage = await this.logoutconfirmation.textContent();
        if (logoutmessage && logoutmessage.includes('you have been logged out.')) {
            console.log('Pass: Logout is successful');
        } else {
            console.log('Fail: Logout is unsuccessful');
        }
    }
}
export{Logout}