import { Page, Locator } from 'playwright';
import { appendToLogFile } from '../../tests/testlogs';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { GetUnitFilterResults } from './GetUnitFilterResults';
import { DatabaseValidations } from '../General/DatabaseValidations';

class ClearUnit {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    GetUnitFilterResultspage: GetUnitFilterResults;
    DatabaseValidationspage: DatabaseValidations;
    UnitsTab: Locator;
    unitiddropdown: Locator;
    incidentidfield: Locator;
    resolutiondropdown: Locator;
    commentInput: Locator;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.GetUnitFilterResultspage = new GetUnitFilterResults(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.UnitsTab = page.locator("li[title='Units']");
        this.unitiddropdown = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,"select__dropdown")]`).first()
        this.incidentidfield = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'hxgn-inner-select__single-value')]`).nth(1)
        this.resolutiondropdown = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,"k-widget k-multiselect")]`)
        this.commentInput = page.locator(`//*[contains(@class,'main-command-dialog-container')]//input`).last()
        this.SubmitBtn = page.locator("//*[contains(@class,'btn btn-primary submit-btn cd')]");
    }

    async ClearUnit(UnitId: string , Incident_ID?: string, Resolution?: string, Comment?: string ): Promise<string | boolean> {
        // Navigate to Units Tab
        await this.UnitsTab.click();

        // Get Unit status
        const unitstatus = await this.GetUnitFilterResultspage.getUnitStatus(UnitId);
        if (unitstatus === 'Available') {
            console.log(`Unit: ${UnitId} is already available. Skipping Clear Unit step.`);
            return UnitId; // Return the UnitId since no action is needed
        } else {
            // Open Clear Unit dialog
            await this.DialogOpenpage.DialogOpen(`Clear Unit`, 'CLEAR UNIT');

            // Select Unit ID
            await this.unitiddropdown.click()
            await this.page.waitForTimeout(1000);
            await this.page.locator(`//*[text()='Clear Unit']/ancestor::*[contains(@class,'main-command-dialog-container')]//*[(text()='${UnitId}')]`).first().click();
            await this.page.waitForTimeout(1000);
            // await this.CommonUtilspage.SelectDropdownValue('(LBL_CLRUNIT_UNITID)', UnitId);

            // Validate Incident ID if provided
            if (Incident_ID) {
                const incidentid_CLR = await this.incidentidfield.textContent();
                if (incidentid_CLR === Incident_ID) {
                    console.log(`IncidentID which is assigned to the Unit is automatically selected.`);
                } else {
                    console.log(`IncidentID which is assigned to the Unit is NOT automatically selected.`);
                }
            }

            // Select Resolution if provided
            if (Resolution) {
                // await this.CommonUtilspage.SelectDropdownValue('(LBL_CLRUNIT_RESOLUTION)', Resolution);
                await this.resolutiondropdown.click()
                await this.page.waitForTimeout(1000);
                await this.page.locator(`//*[(text()='${Resolution}')]`).first().click();
                await this.page.waitForTimeout(1000);

            }

            // Enter Comment if provided
            if (Comment) {
               await this.commentInput.fill(Comment)
            }

            // Submit the Clear Unit action
            await this.SubmitBtn.click();
            await this.page.waitForTimeout(5000);

            // Check whether the dialog closed and validate unit status
            if (!(await this.DialogOpenpage.DialogOpen('Clear Unit', null))) {
                console.log(`Clear Unit dialog closed successfully`);

                // Validate Unit status in the database
                const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(UnitId);
                console.log(DB_statuscode, DB_Incident_ID);

                if (DB_statuscode == '0' && DB_Incident_ID == null) {
                    console.log(`Pass: Unit '${UnitId}' successfully cleared.`);
                    appendToLogFile(`Pass: Unit '${UnitId}' successfully cleared.`)
                    return UnitId;
                } else {
                    console.log(`Fail: Unit '${UnitId}' NOT cleared.`);
                    appendToLogFile(`Fail: Unit '${UnitId}' NOT cleared.`)
                    return false;
                }
            } else {
                console.log(`Fail: Clear Unit dialog NOT closed successfully.`);
                return false;
            }
        }
    }
}

export { ClearUnit };