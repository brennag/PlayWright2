import { Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { appendToLogFile } from '../../tests/testlogs';

class AddRemarks {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    AddCommentsCheckbox: Locator;
    IncidentDropdown: Locator;
    RemarksDropdown: Locator;
    SubmitBtn: Locator;
    ClearExistingValue: Locator;
    SelectedIncidentID: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        
        this.AddCommentsCheckbox = page.locator(`//input[@label=("Add comment to linked incidents")]`);
        this.IncidentDropdown = page.locator(`//*[contains(@class, "event-select")]//*[contains(@class, "hxgn-inner-select__dropdown-indicator")]`);
        this.ClearExistingValue = page.locator(`//*[contains(@class, "hxgn-inner-select__clear-indicator")]`)
        this.RemarksDropdown = page.locator(`//*[@label="Remarks"]/ancestor::*[@class="flex-row"][2]//*[contains(@class, "hxgn-inner-select__dropdown-indicator")]`);
        this.SubmitBtn = page.locator("//*[text()='Submit']");
        this.SelectedIncidentID = page.locator(`//*[@component="event-select"]//*[contains(@class, "hxgn-inner-select__value-container")]`)
    }

    async AddRemarks(IncidentIDs: string[], LinkedIncidents: string|null, Remarks: string): Promise<void> {
        if (!(await this.DialogOpenpage.DialogOpen("Add Remarks To Multiple Incidents", null))) {
            await this.DialogOpenpage.DialogOpen("Add Remarks To Multiple Incidents", "CREEXEC -R RemarksToIncidents");
        }
        const SelectedIncidentID = await this.page.locator(`//*[@component="event-select"]//*[contains(@class, "hxgn-inner-select__value-container")]`).textContent();
        console.log(SelectedIncidentID)
        /*if (SelectedIncidentID && SelectedIncidentID.textContent()){
            //if (SelectedIncidentID.textContent()) {
            await this.ClearExistingValue.click();
        } else {*/
      for (let k = 0; k < IncidentIDs.length; k++)
            {
            await this.IncidentDropdown.click();
            await this.page.waitForTimeout(500);
            await this.page.locator(`//*[starts-with(text(),'${IncidentIDs[k]}')]`).last().click();
            await this.page.waitForTimeout(500);
            // Set the incident value in the dropdown
            // await this.CommonUtilspage.SelectDropdownValue("", IncidentID);
        }

        /*if (await this.ClearExistingValue.isVisible()) {
            await this.ClearExistingValue.click();
        }
        for (let k = 0; k < IncidentIDs.length; k++) {
           
            await this.IncidentDropdown.click();
            await this.page.waitForTimeout(500);
            await this.page.locator(`//*[starts-with(text(),'${IncidentIDs[k]}')]`).last().click();
            await this.page.waitForTimeout(500);
        }*/
        console.log("IncidentIDs are selected");

        if (LinkedIncidents) {
            if (await this.AddCommentsCheckbox.isChecked()) {
                console.log("Checkbox is already checked");
            } else {
                await this.AddCommentsCheckbox.check();
            }
        }

        await this.RemarksDropdown.click();
        await this.page.waitForTimeout(500);
        await this.page.locator(`//*[text()='${Remarks}']`).first().click();
        await this.page.waitForTimeout(500);
        await this.SubmitBtn.click();

        if (await this.DialogOpenpage.DialogOpen("Add Remarks To Multiple Incidents", null)) {
            if (await this.page.locator(`//*[contains(@label, "${Remarks}")]`).isVisible()) {
                await this.page.locator(`//button[text()="Yes"]`).click();
                appendToLogFile(`Pass: Clicked on confirmation message to add the Remarks to linked incidents.`);
            } else {
                appendToLogFile("No confirmation dialog is opened.");
            }
        }
    }

    async AddRemarksToSingleIncident(IncidentID: string, UnitID: string|null, Remarks: string): Promise<void> {
        if (!await this.DialogOpenpage.DialogOpen("Add Remark", null)) {
            await this.DialogOpenpage.DialogOpen("Add Remark","EVC");
        }

        // Read dropdown value in incident ID dropdown
        /*const SelectedIncidentID = await this.page.locator(`//*[@component="event-select"]//*[contains(@class, "hxgn-inner-select__value-container")]`).textContent();
        console.log(SelectedIncidentID)
        if (SelectedIncidentID && SelectedIncidentID.includes(IncidentID)) {
            console.log(`IncidentID ${IncidentID} is already selected in the dropdown`);
        } else {*/
            await this.IncidentDropdown.click();
            await this.page.waitForTimeout(500);
            await this.page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[starts-with(text(),'${IncidentID}')]`).first().click();
            await this.page.waitForTimeout(500);
            // Set the incident value in the dropdown
            // await this.CommonUtilspage.SelectDropdownValue("", IncidentID);
        

        await this.CommonUtilspage.EnterText("LBL_AddRemark_FreeText", Remarks);
        await this.SubmitBtn.click();
    }
}

export { AddRemarks };