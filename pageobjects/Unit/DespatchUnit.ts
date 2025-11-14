import { Page, Locator } from 'playwright';
import { appendToLogFile } from '../../tests/testlogs';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { GetUnitFilterResults } from './GetUnitFilterResults';
import { DatabaseValidations } from '../General/DatabaseValidations';
import { stringify } from 'querystring';

class DespatchUnit {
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

    async DespatchUnit(UnitId: string | null, IncidentId: string): Promise< string | boolean >{
        // Navigate to Units Tab
        await this.UnitsTab.click();

        // Open Despatch Unit dialog
        await this.DialogOpenpage.DialogOpen(`Despatch Unit`, 'DESPATCH UNIT');

        // Select Unit ID
        //Despatch unit dialog the option to select unit dropdown not automatically shown. so adding logic to click on '+' icon to add unit
        if(await this.page.locator(`//*[@label="(lbl_despatch_unit_units)"]//*[contains(@class,"select__dropdown")]`).isHidden()){
            await this.page.locator(`//h5[text()='Units']/parent::*//button`).click()
            await this.page.waitForTimeout(2000)
        }

        if (UnitId) {
            await this.CommonUtilspage.SelectDropdownValue('(lbl_despatch_unit_units)', UnitId);
        } else {
            // Select the first available unit if UnitId is not provided
            await this.page.locator(`//*[@label="(lbl_despatch_unit_units)"]//*[contains(@class,"select__dropdown")]`).click();
            await this.page.locator(`(//*[contains(@id,"-option-0")])[1]`).click();
            await this.page.waitForTimeout(1000);
            UnitId = await this.page.locator(`//*[@label="(lbl_despatch_unit_units)"]//*[contains(@class,'hxgn-inner-select__single-value')]`).textContent();
        }

        // Select Incident ID
        await this.CommonUtilspage.SelectDropdownValue('(lbl_despatch_unit_incident_id)', IncidentId);

        // Select Despatch Type
        await this.CommonUtilspage.SelectDropdownValue('(lbl_despatch_unit_despatch_type)', 'Normal');

        // Submit the Despatch Unit action
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(5000);

        // Check whether the dialog closed
        if (!(await this.DialogOpenpage.DialogOpen('Despatch Unit', null))) {
            console.log(`Despatch Unit dialog closed successfully`);

            // Validate Unit status in the database
            const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(UnitId!); // UnitId is guaranteed to be non-null at this point
            console.log(DB_statuscode, DB_Incident_ID);

            if (DB_statuscode == '7' && DB_Incident_ID == IncidentId) {
                if(UnitId === null)
                {
                    throw new Error('UnitId cannot be null');
                }
                else
                {
                console.log(`Unit '${UnitId}' despatched successfully for incident '${IncidentId}'`);
                return UnitId;}
                 } else {
                console.log(`Fail: Unit '${UnitId}' NOT despatched`);
                return false;
            }
        } else {
            console.log(`Fail: Despatch Unit dialog NOT closed successfully`);
            return false;
        }
    }
}

export { DespatchUnit };