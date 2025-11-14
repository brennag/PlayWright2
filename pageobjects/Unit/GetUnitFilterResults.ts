import { Page, Locator } from 'playwright';
import { UnitFilters } from './UnitFilters';

class GetUnitFilterResults {
    page: Page;
    UnitFilterspage: UnitFilters;

    constructor(page: Page) {
        this.page = page;
        this.UnitFilterspage = new UnitFilters(page);
    }

    async getUnitStatus(Unit_Id: string): Promise<string | null> {
        // Apply filter for Unit ID
        await this.UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'], [[Unit_Id]]);
        await this.page.waitForTimeout(2000);

        // Get the unit status
        const unitstatus = await this.page.locator(`//div[@data-automation='header=Status']`).textContent();
        return unitstatus;
    }

    async getAvailableUnits(): Promise<string[]> {
        // Apply filter for Available units
        await this.UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'], [['Available']]);

        // Extract the number of available results
        const regex = /Showing (\d+) results/;
        const textLocator = await this.page.locator(`//*[@class="UnitsSearch_resultsText__PZhlr"]`).textContent();
        const match = textLocator?.match(regex);
        const noOfRows = match ? Number(match[1]) : 0;

        // Scroll to the top of the page
        await this.page.evaluate(() => window.scrollTo(0, 0));

        let AvailableUnits: string[] = [];
        const unitLocator = this.page.locator(`//*[@data-Automation='header=Unit ID']`);

        // Fetch available units
        if (AvailableUnits.length < noOfRows) {
            for (let i = 0; i < await unitLocator.count(); i++) {
                const text = await unitLocator.nth(i).textContent();
                if (text && !AvailableUnits.includes(text)) {
                    AvailableUnits.push(text);
                }
            }
        }

        console.log(AvailableUnits);
        return AvailableUnits;
    }
}

export { GetUnitFilterResults };