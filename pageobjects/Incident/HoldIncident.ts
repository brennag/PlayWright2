import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';

class HoldIncident {
    page: any;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    holdminutesduration: any;
    SubmitBtn: any;

    constructor(page: any) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.holdminutesduration = page.locator(`//*[@id="holdMinuteInput"]`);
        this.SubmitBtn = page.locator("//*[contains(@class,'btn btn-primary submit-btn cd')]");
    }

    async HoldIncident(Incident_ID: string, duration: string|null, Unit_Id: string|null, Unit_Type: string|null, remark: string|null): Promise<boolean> {
        await this.DialogOpenpage.DialogOpen('Hold Incident', `HOLD INCIDENT -e ${Incident_ID}`);

        // Fill in the duration if provided
        if (duration) {
            await this.holdminutesduration.fill(duration);
        } else {
            console.log(`Hold Minute duration not provided. Default value selected.`);
        }

        // Select Unit ID if provided
        if (Unit_Id) {
            await this.CommonUtilspage.SelectDropdownValue('(lbl_HoldIncident_Unit)', Unit_Id);
        } else {
            console.log(`Hold Incident Unit Id not provided.`);
        }

        // Select Unit Type if provided
        if (Unit_Type) {
            await this.CommonUtilspage.SelectDropdownValue('(lbl_HoldIncident_UnitType)', Unit_Type);
        }

        // Enter remark if provided, otherwise use default
        if (remark) {
            await this.CommonUtilspage.EnterText('lbl_HoldIncident_Remark', remark);
        } else {
            await this.CommonUtilspage.EnterText('lbl_HoldIncident_Remark', 'holding incident for test');
        }

        // Submit the form
        await this.SubmitBtn.click();

        // Wait for some time to ensure the dialog closes
        await this.page.waitForTimeout(3000);

        // Check if the dialog is still open
        if (!await this.DialogOpenpage.DialogOpen('Hold Incident', null)) {
            console.log(`Hold Incident is executed successfully for ${Incident_ID}`);
            return true;
        } else {
            console.log(`Hold Incident is NOT executed successfully for ${Incident_ID}`);
            return false;
        }
    }
}

export { HoldIncident };