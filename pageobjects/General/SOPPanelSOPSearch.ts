import { Page, Locator } from '@playwright/test';
import { appendToLogFile } from '../../tests/testlogs';

class SOPPanelSOPSearch {
    page: Page;
    SOPsbutton: Locator;
    yourSOPs: Locator;
    ALLSOPs: Locator;
    Filter: Locator;
    expandbutton: Locator;
    SOPname: Locator;

    constructor(page: Page) {
        this.page = page;
        this.SOPsbutton = page.locator("button[title='SOPs']");
        this.yourSOPs = page.locator("//*[contains(text(),'Your SOP Tasks')]");
        this.ALLSOPs = page.locator(".div-onetab-all_sops.tab-container-tab");
        this.Filter = page.locator("input[placeholder='Filter']");
        this.expandbutton = page.locator("//*[contains(@class,'expander-wrapper')]//button").first();
        this.SOPname = page.locator("div[class='flex-row flex-align-center sop-workflow-card-header sop-instance-card-header'] h4");
    }

    public async SOPPanelSOPSearch(Incident_ID: string, SOP_to_Search: string): Promise<void> {
        if (!SOP_to_Search) {
            appendToLogFile("Fail: Please provide an SOP to Search");
            return; // Exit early if no SOP to search
        }

        await this.SOPsbutton.click();
        await this.ALLSOPs.click();
        await this.Filter.fill(Incident_ID);
        await this.page.waitForTimeout(2000);

        // Expand if needed
        const expander = await this.expandbutton.getAttribute('title');
        if (expander === 'Expand') {
            await this.expandbutton.click();
        }
        await this.checkSOPMatch(SOP_to_Search);
    }


    public async checkSOPMatch(SOP_to_Search: string): Promise<void> {
        const elements = await this.page.$$(`//div[@class='flex-row flex-align-center sop-workflow-card-header sop-instance-card-header']//h4`);
        const AllSOPs: string[] = []; // Array to store SOP names

        for (const element of elements) {
            const sop = await element.textContent(); // Extract text content from each element
            if (sop) {
                AllSOPs.push(sop.trim()); // Trim whitespace and add to the array
            }
        }

        // Check if the SOP_to_Search exists in the list of SOPs
        if (AllSOPs.includes(SOP_to_Search)) {
            appendToLogFile(`Pass: SOP searched : '${SOP_to_Search}' is available in SOP Panel`);
        } else {
            appendToLogFile(`Fail: SOP searched : '${SOP_to_Search}' is not available in SOP Panel`);
        }
    }

    public async yourSOPtasksvalidation(Incident_ID: string): Promise<boolean> {
        await this.yourSOPs.click();

        if (await this.Filter.isVisible()) {
            await this.Filter.fill(Incident_ID);
            await this.page.waitForTimeout(2000);

            const expander = await this.expandbutton.getAttribute('title');
            if (expander === 'Expand') {
                await this.expandbutton.click();
            }
        }

        const firstSOPLocator = this.page.locator(`//*[@class="sop-list showing-sort-controls"]//*[@class="sop-expandable-event-card"]`).first();

        if (await firstSOPLocator.isVisible()) {
            console.log('SOP is available under your SOPs section')
            return true
            // const sopFound = await firstSOPLocator.textContent();
            // console.log(`SOP found: ${SOPname}`);

            // if (sopFound?.trim() === SOPname) {
            //     console.log(`SOP provided matches under Your SOPs section`);
            //     return true;
            // } else {
            //     console.log(`SOP provided does NOT match under Your SOPs section`);
            //     return false;
            // }
        } else {
            console.log(`SOP not available`);
            return false;
        }
    }

}
export { SOPPanelSOPSearch }