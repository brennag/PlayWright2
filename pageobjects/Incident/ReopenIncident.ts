import { Page, Locator } from '@playwright/test';
import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';

class ReopenIncident {
    page: Page;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.SubmitBtn = page.locator("//*[contains(@class,'btn btn-primary submit-btn cd')]");
    }

    /**
     * Reopens an incident by providing the Incident ID and Remarks.f
     * @param Incident_ID - The ID of the incident to be reopened.
     * @param Remarks - The remarks for reopening the incident.
     */
    async ReopenIncident(Incident_ID: string, Remarks: string): Promise<void> {
        //await this.DialogOpenpage.DialogOpen('Reopen Incident', 'Reopen Incident');
        await this.DialogOpenpage.DialogOpen('Reopen Incident', 'Reopen Incident');
        await this.CommonUtilspage.EnterText('LBL_ReOpen_IncidentID', Incident_ID);
        await this.CommonUtilspage.EnterText('LBL_ReOpen_Remarks', Remarks);
        await this.SubmitBtn.click();

        const isDialogStillOpen = await this.DialogOpenpage.DialogOpen('Reopen Incident', null);

        if (!isDialogStillOpen) {
            console.log(`Reopen Incident dialog closed successfully`);
        }
    }
}

export { ReopenIncident };