import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { GetUnitFilterResults } from './GetUnitFilterResults';
import { appendToLogFile } from '../../tests/testlogs';
import { DatabaseValidations } from '../General/DatabaseValidations';
import { Page, Locator } from 'playwright';

class EnrouteUnit {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    GetUnitFilterResultspage: GetUnitFilterResults;
    DatabaseValidationspage: DatabaseValidations;
    UnitsTab: Locator;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.GetUnitFilterResultspage = new GetUnitFilterResults(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.UnitsTab = page.locator("li[title='Units']");
        this.SubmitBtn = page.locator("//*[contains(@class,'btn btn-primary submit-btn cd')]");
    }

    async enrouteUnit(UnitId: string | null, Incident_Id: string, Mileage: string | null, Comment: string | null): Promise<string | boolean> {
        // Click on the Units Tab
        await this.UnitsTab.click();

        // Open the Enroute Unit dialog
        await this.DialogOpenpage.DialogOpen(`Enroute Unit`, 'ENROUTE UNIT');

        // Check if UnitId is provided
        if (UnitId) {
            // Select the Unit ID from the dropdown
            await this.CommonUtilspage.SelectDropdownValueinDialog('Enroute Unit','(LBL_ENROUTEUNIT_UNITID)', UnitId);

            // Fetch the Incident ID associated with the Unit
            const incidentid_ENR = await this.page.locator(`//*[@label="(LBL_ENROUTEUNIT_INCIDENTID)"]//*[contains(@class,'hxgn-inner-select__single-value')]`).textContent();

            if (incidentid_ENR === Incident_Id) {
                console.log(`IncidentID which is assigned to the Unit is automatically selected.`);
            } else {
                console.log(`IncidentID which is assigned to the Unit is NOT automatically selected.`);
            }

            // Enter Mileage if provided
            if (Mileage) {
                await this.CommonUtilspage.EnterText(`LBL_ENROUTEUNIT_MILEAGE`, Mileage);
            }

            // Enter Comment if provided
            if (Comment) {
                await this.CommonUtilspage.EnterText(`LBL_ENROUTEUNIT_COMMENT`, Comment);
            }

            // Click on the Submit button
            await this.SubmitBtn.click();

            // Wait for a short duration to ensure the dialog processes
            await this.page.waitForTimeout(5000);

            // Check whether the dialog is closed and validate unit status
            if (!(await this.DialogOpenpage.DialogOpen('Enroute Unit', null))) {
                console.log(`Enroute Unit dialog closed successfully`);

                // Validate the Unit status in the database
                const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(UnitId);
                console.log(DB_statuscode, DB_Incident_ID);

                if (DB_statuscode == '8' && DB_Incident_ID == Incident_Id) {
                    appendToLogFile(`Pass: Unit '${UnitId}' Enrouted successfully for incident '${Incident_Id}'`);
                    return UnitId;
                } else {
                    console.log(`Fail: Unit '${UnitId}' NOT Enrouted`);
                    return false;
                }
            } else {
                appendToLogFile(`Fail: Enroute Unit dialog NOT closed successfully`);
                return false;
            }
        }

        // If UnitId is not provided
        if (!UnitId) {
            console.log(`Unit ID not provided to Enroute`);
        }

        return false;
    }

}
export{ EnrouteUnit }
