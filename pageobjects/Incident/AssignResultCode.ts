import { Page, Locator, expect } from '@playwright/test';
import { PageObjects } from '../../pageobjectsJS/PageObjects';
import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';

class AssignResultCode {
    page: Page;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    assignResultCode_dialog: Locator;
    minmiseARCDialog_button: Locator;
    closeARCDialog_button: Locator;
    incidentID_dropdown: Locator;
    LOIAvailableTime_datetimepicker: Locator;
    LOIDay_datepicker: Locator;
    LOIMonth_datepicker: Locator;
    LOIYear_datepicker: Locator;
    LOIHour_datepicker: Locator;
    LOIMinute_datepicker: Locator;
    LOIBackYear_button: Locator;
    LOIBackMonth_button: Locator;
    LOIForwardYear_button: Locator;
    LOIForwardMonth_button: Locator;
    currentDateSelect_button: Locator;
    resultCode_dropdown: Locator;
    resultClassification_dropdown: Locator;
    qualifier_dropdown: Locator;
    resolution_dropdown: Locator;
    incidentSearchTag_searchbox: Locator;
    incidentSearchTagCancel_button: Locator;
    showOnlySelected_toggle: Locator;
    cancel_button: Locator;
    submit_button: Locator;

    constructor(page:Page){
        this.page =page;
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.assignResultCode_dialog = page.getByRole('button', { name: 'Assign Result Code – ×' });
        this.minmiseARCDialog_button = page.getByRole('button', { name: '–', exact: true });
        this.closeARCDialog_button = page.getByRole('button', { name: '×', exact: true });
        this.incidentID_dropdown = page.locator("//div[@class='hxgn-inner-select__value-container hxgn-inner-select__value-container--has-value css-1hwfws3']").first();
        this.LOIAvailableTime_datetimepicker = page.locator("//div[contains(@class,'react-datetime-picker__inputGroup')]");
        this.LOIDay_datepicker = page.locator('input[name="day"]');
        this.LOIMonth_datepicker = page.locator('input[name="month"]');
        this.LOIYear_datepicker = page.getByPlaceholder('----');
        this.LOIHour_datepicker = page.locator('input[name="hour24"]');
        this.LOIMinute_datepicker = page.locator('input[name="minute"]');
        //||
        //==>
            this.LOIBackYear_button = page.getByRole('button', { name: '«', exact: true });
            this.LOIBackMonth_button = page.getByRole('button', { name: '‹', exact: true });
            this.LOIForwardYear_button = page.getByRole('button', { name: '«', exact: true });
            this.LOIForwardMonth_button = page.getByRole('button', { name: '»', exact: true });
            //TODO - change this locator to be parameterised
            this.currentDateSelect_button = page.getByRole('button', { name: 'October 2019', exact: true });

        this.resultCode_dropdown = this.page.locator(`//div[contains(@generated-ui-id,'(LBL__AssignResultCode_ResultCode)')]//span[contains(@class,'k-select')]`);
        this.resultClassification_dropdown = this.page.locator(`//div[@generated-ui-id='(LBL__AssignResultCode_ResultClassification)']//virtualized-selector//div[contains(@class,'hxgn-inner-select__indicators')]`);
        this.qualifier_dropdown = this.page.locator(`//div[contains(@generated-ui-id,'(LBL__AssignResultCode_Qualifier)')]//span[contains(@class,'k-select')]`);
        this.resolution_dropdown = this.page.locator(`//div[contains(@generated-ui-id,'(LBL__AssignResultCode_Resolution)')]//span[contains(@class,'k-select')]`);

        this.incidentSearchTag_searchbox = page.getByRole('searchbox', { name: 'Search Tags...' });
        this.incidentSearchTagCancel_button = page.locator('#ASSIGN-RESULT-CODE').getByRole('button').filter({ hasText: /^$/ }).first();
        this.showOnlySelected_toggle = page.locator('#ASSIGN-RESULT-CODE').getByRole('button').filter({ hasText: /^$/ });
        //TODO - parameterise the ARC TAg buttons.
        this.cancel_button = page.getByRole('button', { name: 'Cancel', exact: true });
        this.submit_button = page.getByRole('button', { name: 'Submit', exact: true });
    
}

    ARCTag_button(value: string): Locator {
        return this.page.locator(`//*[contains(@class,"close-event-tags")]//*[text()='${value}']`);
    }

    // Function to be used on ARC dialog ONLY
    async AssignResultCodes(incidentID: string, resultCode: string, resultClassification: string, qualifier: string, resolution: string): Promise<void> {
        await this.DialogOpenpage.DialogOpen('Assign Result Code', `ASSIGN RESULT CODES -e ${incidentID}`);
        await expect (this.assignResultCode_dialog).toBeVisible();
        await expect (this.incidentID_dropdown).toContainText(incidentID);
        
        const ResultCodeOption = this.page.locator(`//*[starts-with(text(),'${resultCode}')]`).first();
        const ResultClassificationOption = this.page.locator(`//*[starts-with(text(),'${resultClassification}')]`).first();
        const QualifierOption = this.page.locator(`//*[starts-with(text(),'${qualifier}')]`).first();
        const ResolutionOption = this.page.locator(`//*[starts-with(text(),'${resolution}')]`).first();

        await this.resultCode_dropdown.click();
        await this.page.waitForTimeout(1000);
        await ResultCodeOption.click();
        console.log(`Selected '${resultCode}' from Dropdown Result Code`);
        await this.page.waitForTimeout(1000);
        await this.resultClassification_dropdown.click();
        await this.page.waitForTimeout(1000);
        await ResultClassificationOption.click();
        console.log(`Selected '${resultClassification}' from Dropdown Result Classification`);
        await this.page.waitForTimeout(1000);
        await this.qualifier_dropdown.click();
        await this.page.waitForTimeout(1000);
        await QualifierOption.click();
        console.log(`Selected '${qualifier}' from Dropdown Qualifier`);
        await this.resolution_dropdown.click();
        await this.page.waitForTimeout(1000);
        await ResolutionOption.click();
        console.log(`Selected '${resolution}' from Dropdown Resolution`);
        await this.page.waitForTimeout(1000);

        await this.ARCTag_button("Supervisor - Ready to Close").click();
        await this.submit_button.click();
    }
}

export { AssignResultCode };