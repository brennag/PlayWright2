import { Page, Locator, expect } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';

class TransferIncident {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.SubmitBtn = page.locator("//*[text()='Submit']");
    }

    /**
     * Selects a value from a dropdown identified by its label.
     * @param label - The label of the dropdown.
     * @param value - The value to select from the dropdown.
     */
    async SelectDropdownValue(label: string, value: string): Promise<void> {
        const clickingOnDropdowns = this.page.locator(`//*[@label="${label}"]//*[contains(@class,"select__dropdown")]`);
        await clickingOnDropdowns.click();
        await this.page.waitForTimeout(1000);
        await this.page.locator(`//*[text()='${value}']`).first().click();
        await this.page.waitForTimeout(1000);
    }

    /**
     * Transfers an incident to a specified agency, dispatch group, sector, and optionally a ward, with comments.
     * @param Incident_ID - The ID of the incident to transfer.
     * @param AgencyID - The ID of the agency to transfer the incident to.
     * @param DGroup - The dispatch group to transfer the incident to.
     * @param Sector - The sector to transfer the incident to.
     * @param Ward - The ward to transfer the incident to (optional).
     * @param Comment - Comments for the transfer (optional).
     */
    async TransferIncident(
        Incident_ID: string,
        AgencyID: string,
        DGroup: string,
        Sector: string,
        Ward: string|null,
        Comment: string|null
    ): Promise<void> {
        await this.DialogOpenpage.DialogOpen('Transfer Incident', 'Transfer Incident');
        await this.SelectDropdownValue('(LBL_Transfer_IncidentID)', Incident_ID);
        await this.page.waitForTimeout(2000);
        await this.SelectDropdownValue('(LBL_Transfer_AgencyID)', AgencyID);
        await this.page.waitForTimeout(2000);
        await this.SelectDropdownValue('(LBL_Transfer_DispatchGroup)', DGroup);
        await this.page.waitForTimeout(2000);
        await this.SelectDropdownValue('(LBL_Transfer_Sector)', Sector);
        await this.page.waitForTimeout(2000);

        if (Ward) {
            await this.SelectDropdownValue('(LBL_Transfer_Ward)', Ward);
        } else {
            console.log("Ward information is not provided.");
        }

        if (Comment) {
            await this.CommonUtilspage.EnterText("LBL_Transfer_Remark", Comment);
        } else {
            console.log("Transfer comments are not provided.");
        }

        await this.page.waitForTimeout(2000);
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(2000);

        if (!await this.DialogOpenpage.DialogOpen('Transfer Incident', null)) {
            console.log(`Transfer Incident dialog closed successfully`);
        }
    }
}

export { TransferIncident };