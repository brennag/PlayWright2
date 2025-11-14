import { Page, Locator } from '@playwright/test';

class LogoffUnit {
    page: Page;
    CommandLine: Locator;
    InputCommand: Locator;
    UnitSelect: Locator;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
        this.UnitSelect = page.locator("div[name='(LBL_LogoffUnit_UnitID)'] input").first();
        this.SubmitBtn = page.locator("//button[@class='btn btn-primary submit-btn cd-tabbable ng-binding']");
    }

    async logoffUnit(UnitId: string): Promise<void> {
        // Open the Command Line
        await this.CommandLine.click();

        // Input the logoff command
        await this.InputCommand.fill('LOGOFF UNIT');
        await this.page.keyboard.press('Enter');

        // Input the Unit ID
        await this.UnitSelect.fill(UnitId);
        await this.page.waitForTimeout(2000);

        // Confirm the logoff action
        await this.page.keyboard.press('Enter');
        await this.SubmitBtn.click();
    }
}

export { LogoffUnit };