import { Page, Locator } from '@playwright/test';

class UnitProperties_old {
    page: Page;
    UnitsTab: Locator;
    SearchUnit: Locator;
    selectUnit: Locator;
    CommandLine: Locator;
    InputCommand: Locator;

    constructor(page: Page) {
        this.page = page;
        this.UnitsTab = page.locator("li[title='Units']");
        this.SearchUnit = page.locator("input[placeholder='Search Units...']");
        this.selectUnit = page.locator(".grid-select-row-checkbox").nth(1);
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
    }

    async unitProperties_old(UnitId: string): Promise<void> {
        // Navigate to the Units tab
        await this.UnitsTab.click();

        // Search for the Unit ID
        await this.SearchUnit.fill(UnitId);
        await this.page.waitForTimeout(2000);

        // Select the desired unit
        await this.selectUnit.click();

        // Open the Command Line
        await this.CommandLine.click();

        // Input the "Unit Properties" command
        await this.InputCommand.fill("Unit Properties");
        await this.page.keyboard.press('Enter');
    }
}

export { UnitProperties_old };