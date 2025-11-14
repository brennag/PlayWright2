import { Page, Locator, expect } from '@playwright/test';
import { DialogOpen } from '../General/DialogOpen';
import { RemoveNewline } from '../General/RemoveNewline';
import {appendToLogFile} from '../../tests/testlogs'

class IncidentChronology {
    page: Page;
    Incident: Locator;
    submitbutton: Locator;
    representation: Locator;
    RemoveNewlinepage: RemoveNewline;
    closedialogbutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Incident = page.locator(`//*[@class="event-search-bar"]//input`);
        this.submitbutton = page.locator("//*[contains(@class,'ui-button sub-btn')]");
        this.representation = page.locator("//div[@role='row'] //div[@role='gridcell'][5]");
        this.RemoveNewlinepage = new RemoveNewline();
        this.closedialogbutton = page.locator(`//*[@id="event-chronology"]//*[text()='Close']`);
    }

    /**
     * Opens the incident chronology dialog and verifies the resolution.
     * @param Contact_ID - The contact ID to search for.
     * @param Resolution - The resolution text to verify.
     * @returns A promise that resolves when the process is complete.
     */
    async incidentchronology(Contact_ID: string, Resolution: string, closeDialog?: boolean): Promise<boolean> {
        await this.page.setViewportSize({width:1920,height:1080})
        let result = false;
        try {
            const DialogOpenPage = new DialogOpen(this.page);
            const DialogName = 'Chronology';

            // Open the dialog
            //await DialogOpenPage.DialogOpen(DialogName, `INCIDENT CHRONOLOGY -e ${Contact_ID}`);
            await DialogOpenPage.DialogOpen(DialogName, `Incident CHRONOLOGY -e ${Contact_ID}`)
            await expect(this.Incident).toHaveValue(Contact_ID);
            console.log(`Pass: Incident Chronology dialog opened for ${Contact_ID}`);

            // Submit the form
            await this.submitbutton.click();

            // Remove newline characters from the resolution
            Resolution = await this.RemoveNewlinepage.removenewline(Resolution);

            // Wait for the representation elements to be visible
            // await this.page.locator("//span[@title='Representation']").waitFor();
            await this.page.locator("//span[@title='Details']").waitFor();
            const max: number = await this.representation.count();

            // let result = false;

            // Iterate over the representation elements to find the resolution
            for (let i = 0; i < max; i++) {
                let representation = await this.representation.nth(i).textContent();
                if (representation) {
                    representation = await this.RemoveNewlinepage.removenewline(representation);

                    if (representation && representation.includes(Resolution)) {
                       appendToLogFile(`Pass: Searched Resolution '${Resolution}' found`);
                        result = true;
                        break;
                    }
                }
            }

            if (!result) {
                appendToLogFile(`Fail: Searched Resolution '${Resolution}' not found`);
            }

            // Close the dialog
            if(closeDialog == true || closeDialog == undefined){
                await this.closedialogbutton.click();
            }
            
            // return result
        } 
        catch (error: any) {
            appendToLogFile(
                `Error: Failed to complete the incident chronology process for ${Contact_ID}. Details: ${error.message}`
            );
        }
        return result
    }
}

export { IncidentChronology };