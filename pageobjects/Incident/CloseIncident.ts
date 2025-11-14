import { IncidentAdvSearch } from './IncidentAdvSearch';
import { DialogOpen } from '../General/DialogOpen';
import { Page, Locator, expect } from '@playwright/test';

class CloseIncident {
    page: Page;
    DialogOpenpage: DialogOpen;
    incidentid: Locator;
    resultcode: Locator;
    resultclassification: Locator;
    qualifier: Locator;
    resolution: Locator;
    showonlyselected: Locator;
    submitBtn: Locator;


    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.incidentid = page.locator(`//*[@label='(LBL_CloseIncident_IncidentID)']`);
        this.resultcode = page.locator(`//*[@label='(LBL_CloseIncident_ResultCode)']//input[@type='text']`);
        this.resultclassification = page.locator(`//*[@label='(LBL_CloseIncident_ResultClassification)']//input[@type='text']`).first();
        this.qualifier = page.locator(`//*[@label='(LBL_CloseIncident_Qualifier)']//input[@type='text']`);
        // this.resolution = page.locator(`//*[@label='(LBL_CloseIncident_Resolution)']//input[@type='text']`);
        this.resolution = page.locator(`//*[text()='Resolution']/ancestor::*[@class='flex-row'][1]/following-sibling::*//input`).nth(2)
        this.showonlyselected = page.locator(`//*[@label="(LBL_CloseIncident_SearchTags)"]//*[@class="toggle-button"]`);
        this.submitBtn = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[text()='Submit']`);

    }

    async closeIncident(
        Incident_ID: string,
        Result_Code: string,
        Result_Classification: string,
        Qualifier: string,
        Resolution: string,
        tag: string
    ): Promise<boolean> {
        const IncidentAdvSearchpage = new IncidentAdvSearch(this.page);
        let found = true;

        await this.DialogOpenpage.DialogOpen('Close Incident', `CLOSE -e ${Incident_ID}`);
        console.log((await this.incidentid.textContent())?.trim());
        await expect(this.incidentid).toContainText(Incident_ID);

        if ((await this.resultcode.inputValue()).includes(Result_Code)) {
            console.log(`Result code: ${Result_Code} matched in Close Incident dialog`);
        } else {
            console.log(`Result code: ${Result_Code} NOT matched in Close Incident dialog`);
            found = false;
        }

        if ((await this.resultclassification.inputValue()).includes(Result_Classification)) {
            console.log(`Result Classification: ${Result_Classification} matched in Close Incident dialog`);
        } else {
            console.log(`Result Classification: ${Result_Classification} NOT matched in Close Incident dialog`);
            found = false;
        }

        if ((await this.qualifier.inputValue()).includes(Qualifier)) {
            console.log(`Qualifier: ${Qualifier} matched in Close Incident dialog`);
        } else {
            console.log(`Qualifier: ${Qualifier} NOT matched in Close Incident dialog`);
            found = false;
        }

        if ((await this.resolution.inputValue()).includes(Resolution)) {
            console.log(`Resolution: ${Resolution} matched in Close Incident dialog`);
        } else {
            console.log(`Resolution: ${Resolution} NOT matched in Close Incident dialog`);
            found = false;
        }

        const selectedTags = await this.selectedTags();
        console.log(selectedTags);

        if (selectedTags.includes(tag)) {
            console.log(`Tag: ${tag} correctly selected in Close Incident dialog`);
        } else {
            console.log(`Tag: ${tag} NOT selected in Close Incident dialog`);
            found = false;
        }

        if (found) {
            console.log(`Pass: All details correctly shown in close incident`);
        } else {
            console.log(`Fail: All details NOT correctly shown in close incident`);
        }

        await this.submitBtn.click();
        await this.page.waitForTimeout(10000);

        if (await this.page.locator(`//*[contains(text(),'Incident ${Incident_ID} was unable to close')]`).isVisible()) {
            await this.submitBtn.click();
            await this.page.waitForTimeout(2000);
            await this.submitBtn.click();
        }

        const Incident_status = await IncidentAdvSearchpage.incidentAdvSearch(null, Incident_ID, null);

        if (Incident_status === 'Closed') {
            console.log(`Pass: Incident ${Incident_ID} is closed successfully`);
            return true;
        } else {
            console.log(`Fail: Incident ${Incident_ID} is NOT closed successfully`);
            return false;
        }
    }

    async selectedTags(): Promise<string[]> {
        await this.showonlyselected.click();
        const allSelectedTags: string[] = [];
        const tags = this.page.locator(`//*[@class="tag selected"]`);

        for (let i = 0; i < (await tags.count()); i++) {
            const tagText = await tags.nth(i).textContent();
            if (tagText) {
                allSelectedTags.push(tagText.trim());
            }
        }
        return allSelectedTags;
    }
}

export { CloseIncident };