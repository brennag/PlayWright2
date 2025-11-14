import { Page, Locator } from '@playwright/test';

class GetUnitStatus {
    page: Page;
    UnitsTab: Locator;
    SearchUnit: Locator;
    status: Locator;

    constructor(page: Page) {
        this.page = page;
        this.UnitsTab = page.locator("li[title='Units']");
        this.SearchUnit = page.locator("input[placeholder='Search Units...']");
        this.status = page.locator("div[data-automation='header=Status']");
    }

    async getUnitStatus(UnitId: string): Promise<string | null> {
        // Navigate to the Units tab
        await this.UnitsTab.click();

        // Search for the unit by ID
        await this.SearchUnit.fill(UnitId);
        await this.page.waitForTimeout(2000);

        // Retrieve the unit's status
        const UnitStatus = await this.status.textContent();
        console.log(UnitStatus);

        return UnitStatus;
    }
}

export { GetUnitStatus };