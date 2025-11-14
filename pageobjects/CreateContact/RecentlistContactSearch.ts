import { expect, Page, Locator } from '@playwright/test';
import {appendToLogFile } from '../../tests/testlogs';

class RecentlistContactSearch{
    page: Page;
    tab: Locator;
    searchbar: Locator;
    searchresult: Locator;
    foundcontact: Locator;
    
    constructor(page: Page){
        this.page=page;
        this.tab = page.locator("div[title='Recent List']")
        this.searchbar =page.locator("input[placeholder='Search Incidents...']")
        this.searchresult = page.locator("//*[@class='results-title']")
        this.foundcontact = page.locator(`//*[contains(@class,'event-search-result-details')]`)
    }
    
    async recentlistcontactsearch(Incident_ID: string): Promise<boolean> {
        await this.tab.click();
        await this.searchbar.fill(Incident_ID);
        await this.page.waitForTimeout(3000);
        const incidentsearch = await this.searchresult.textContent();
        if (incidentsearch && incidentsearch.includes(`Showing 1 results for "${Incident_ID}"`)) {
            await this.foundcontact.click()
            appendToLogFile(`Pass: contact:${Incident_ID} appears on Recent list`);
            return true;
        } else if (incidentsearch && incidentsearch.includes(`Showing 0 results for "${Incident_ID}"`)) {
            appendToLogFile(`Fail: contact:${Incident_ID} NOT Displayed in Recent list`);
            return false;
        }
        return false;
    }
}
export {RecentlistContactSearch}