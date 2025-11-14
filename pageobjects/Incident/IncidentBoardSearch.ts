import { Page } from '@playwright/test'; // Import Playwright types
import { appendToLogFile } from '../../tests/testlogs';

class IncidentBoardSearch {
    page: Page;
    IncidentTab: any;
    SearchIncidents: any;
    searchresult: any;

    constructor(page: Page) {
        this.page = page;
        this.IncidentTab = page.locator(`//li[@title='Incidents']`);
        this.SearchIncidents = page.locator("input[placeholder='Search Incidents...']");
        this.searchresult = page.locator("//span[@class='results-title']");
    }

    /**
     * Searches for an incident on the Incident Board.
     * @param Tabname - The name of the tab to search within (optional).
     * @param Incident_ID - The ID of the incident to search for.
     * @returns The status of the incident if found, or `false` if not found.
     */
    async incidentboardsearch(Tabname: string | null, Incident_ID: string): Promise<string | false> {
        // Ensure the page is open
        if (this.page.isClosed()) {
            throw new Error("The page is closed. Cannot perform the operation.");
        }

        // Wait for the page to load
        await this.page.waitForLoadState("domcontentloaded");

        // Ensure the IncidentTab is available
        await this.page.waitForSelector("your-incident-tab-selector", { timeout: 5000 });

        // Click on the "Incidents" tab

        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                await this.IncidentTab.click();


        //await this.IncidentTab.click();
        try {

                await this.IncidentTab.click();

            await this.IncidentTab.click();

                break; // Exit loop if successful
            } catch (error) {
                console.error(`Attempt ${attempt + 1} to click IncidentTab failed: ${error}`);
                if (attempt === 2) throw error; // Re-throw after 3 attempts
            }
        

        } catch (error) {
            console.error('Error clicking IncidentTab:', error);
            // You can also log the error or perform any other error handling here
        }

    }
        // If a specific tab name is provided, navigate to that tab
        if (Tabname) {
            // Check if the desired tab is already active
            const activeTab = await this.page
                .locator("//div[contains(@class, 'tab-active')]")
                .getAttribute("title");

            if (activeTab === Tabname) {
                console.log(`Tab '${Tabname}' is already selected.`);
            } else {
                // If not active, click the desired tab
                await this.page.waitForTimeout(3000); // Wait for the tab to load
                await this.page.locator(`//div[@title='${Tabname}']`).click();
                console.log(`Navigated to Tab '${Tabname}'`);
            }
        }

        // Search for the incident by ID
        await this.SearchIncidents.fill(Incident_ID);

        // Get the search result text
        const result = await this.searchresult.textContent();

        // Check if the incident is found
        if (result && result.includes(`Showing 1 results for "${Incident_ID}"`)) {
            console.log(`Pass: '${Incident_ID}' incident is available in the Incident Board`);

            const Incidentgroups: string[] = [];
            const elements = await this.page.$$("//h4[@class='group-title']");

            // Collect all incident group titles
            for (const element of elements) {
                const text = await element.textContent();
                if (text) {
                    Incidentgroups.push(text);
                }
            }

            // Determine the incident status
            let IncidentStatus: string | undefined;
            for (const Incidentgroup of Incidentgroups) {
                if (Incidentgroup.includes("1")) {
                    // Regex to remove the number present beside the incident status
                    IncidentStatus = Incidentgroup.replace(/\s*\(\d+\)$/, "");
                }
            }

            console.log(`IncidentStatus: ${IncidentStatus}`);
            return IncidentStatus || false; // Return the status or `false` if not found
        } else {
            console.log(`Fail: '${Incident_ID}' incident is NOT available in the Incident Board`);
            return false;
        }
    }
}

export { IncidentBoardSearch };