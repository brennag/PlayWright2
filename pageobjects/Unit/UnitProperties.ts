import { Page, Locator } from '@playwright/test';

class UnitProperties {
    page: Page;
    //UnitsTab: Locator;
    FilterButton: Locator;
    ClearAllFiltersButton: Locator;

    constructor(page: Page) {
        this.page = page;
        //this.UnitsTab = page.locator("li[title='Units']");
        this.FilterButton = page.locator(`//*[@title="Filters"]`);
        this.ClearAllFiltersButton = page.locator(`//*[@data-testid="unitBoardFilterPopoverFormClearFiltersButton"]`);
    }

    // Locator for tab names in filters
    public UnitTabs = (tabName: string): Locator =>
        this.page.locator(`//*[contains(@class, 'tab-navigation-tab') and normalize-space(text())="${tabName}"]`);

       
}
export { UnitProperties };
