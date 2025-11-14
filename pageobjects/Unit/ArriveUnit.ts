import { Page, Locator } from 'playwright';
import { appendToLogFile } from '../../tests/testlogs';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { GetUnitFilterResults } from './GetUnitFilterResults';
import { DatabaseValidations } from '../General/DatabaseValidations';
import { stringify } from 'querystring';

class ArriveUnit {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    unitdropdown : Locator;
    Incidentdropdown: Locator;
    incidentid: Locator;
    GetUnitFilterResultspage: GetUnitFilterResults;
    DatabaseValidationspage: DatabaseValidations;
    UnitsTab: Locator;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.unitdropdown = page.locator(`//*[contains(@class,'main-command-dialog')]//*[contains(@class,"select__dropdown")]`).nth(0)
        this.Incidentdropdown = page.locator(`//*[contains(@class,'main-command-dialog')]//*[contains(@class,"select__dropdown")]`).nth(1)
        this.incidentid = page.locator(`//*[contains(@class,'main-command-dialog')]//*[contains(@class,'hxgn-inner-select__single-value')]`).nth(1)
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.GetUnitFilterResultspage = new GetUnitFilterResults(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.UnitsTab = page.locator("li[title='Units']");
        this.SubmitBtn = page.locator("//*[contains(@class,'btn btn-primary submit-btn cd')]");
    }

    async ArriveUnit(UnitId: string , IncidentId: string): Promise< string | boolean >{
        // Navigate to Units Tab
        await this.UnitsTab.click();

        // Open Arrive Unit dialog
        await this.DialogOpenpage.DialogOpen('At Incident',`ARVU`);
        await this.unitdropdown.click()
        await this.page.waitForTimeout(1000);
        await this.page.locator(`//*[text()='At Incident']/ancestor::*[contains(@class,'main-command-dialog-container')]//*[(text()='${UnitId}')]`).first().click();
        
        // Select Incident ID
        if(IncidentId)
        {
            const incidentid_arr = await this.incidentid.textContent();

            if (incidentid_arr === IncidentId) {
                console.log(`IncidentID which is assigned to the Unit is automatically selected.`);
            } else {
                console.log(`IncidentID which is assigned to the Unit is NOT automatically selected.`);
            }
        }
        
        // Submit the Arrive Unit action
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(5000);

        // Check whether the dialog closed
        if (!(await this.DialogOpenpage.DialogOpen('At Incident', null))) {
            console.log(`Arrive Unit dialog closed successfully`);

            // Validate Unit status in the database
            const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(UnitId); // UnitId is guaranteed to be non-null at this point
            console.log(DB_statuscode, DB_Incident_ID);

            if (DB_statuscode == '9' && DB_Incident_ID == IncidentId) {
                if(UnitId === null)
                {
                    throw new Error('UnitId cannot be null');
                }
                else
                {
                appendToLogFile(`Pass: Unit '${UnitId}' arrived successfully at incident '${IncidentId}'`);
                return UnitId;}
                 } 
            else {
                console.log(`Fail: Unit '${UnitId}' NOT arrived`);
                return false;
            }
        } else {
            appendToLogFile(`Fail: At Incident dialog NOT closed successfully`);
            return false;
        }
    }
}

export { ArriveUnit };