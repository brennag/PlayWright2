import { Page, Locator } from 'playwright';
import { CommonUtils } from '../../pageobjects/CommonUtils';
import { DialogOpen } from './DialogOpen';
import { Contactform } from '../CreateContact/Contactform';

class AMSDialog {
    page: Page;
    Contactformpage: Contactform;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    SearchButton: Locator;
    SubmitButton: Locator;
    minimiseAlarmDialog_button: Locator;
    closeAlarmsAlarmDialog_button: Locator;
    URNEmpty_dialog: Locator;
    URNEmptyOK_button: Locator;
    mismatchedAddress_button: Locator;
    unknownURN_button: Locator;
    URNID_textbox: Locator;
    alarmType_textbox: Locator;
    alarmStatus_textbox: Locator;
    alarmAddress_textbox: Locator;
    ARCSuppliedAlarmType_dropdown: Locator;
    ARCSuppliedAlarmType_selection1: Locator;
    companyName_textbox: Locator;
    mobile_textbox: Locator;
    number_textbox: Locator;
    telephone_textbox: Locator;
    email_textbox: Locator;
    fax_textbox: Locator;
    AMSDialogCancel_button: Locator;
    AMSDialogSubmit_button: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Contactformpage = new Contactform(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);

        this.SearchButton = page.locator('//button[@title="Search"]');
        this.SubmitButton = page.locator('//*[text()="Submit"]');
        this.minimiseAlarmDialog_button = page.getByRole('button', { name: '–', exact: true });
        this.closeAlarmsAlarmDialog_button = page.getByRole('button', { name: '×', exact: true });
        this.URNEmpty_dialog = page.getByRole('button', { name: 'URN Not Provided – ×' });
        this.URNEmptyOK_button = page.getByRole('button', { name: 'OK', exact: true });
        this.mismatchedAddress_button = page.getByRole('button', { name: 'Mismatched Address', exact: true });
        this.unknownURN_button = page.getByRole('button', { name: 'Unknown URN', exact: true });
        this.URNID_textbox = page.locator('input[name="\\(LBL_URN_ID\\)"]');
        this.alarmType_textbox = page.locator('input[name="\\(LBL_URN_ALARM_TYPE\\)"]');
        this.alarmStatus_textbox = page.locator('input[name="\\(LBL_URN_ALARM_STATUS\\)"]');
        this.alarmAddress_textbox = page.locator('input[name="\\(LBL_URN_ALARM_ADDRESS\\)"]');
        this.ARCSuppliedAlarmType_dropdown = page.locator("(//div[contains(@class,'hxgn-inner-select__value-container css-1hwfws3')])[2]");
        this.ARCSuppliedAlarmType_selection1 = page.locator("//div[@id='react-select-28-option-0']");
        this.companyName_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_COMPANY\\)"]');
        this.mobile_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_MOB\\)"]');
        this.number_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_NO\\)"]');
        this.telephone_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_TELEPHONE\\)"]');
        this.email_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_EMAIL\\)"]');
        this.fax_textbox = page.locator('input[name="\\(LBL_URN_CONTACT_FAX\\)"]');
        this.AMSDialogCancel_button = page.getByRole('button', { name: 'Cancel', exact: true });
        this.AMSDialogSubmit_button = page.getByRole('button', { name: 'Submit', exact: true });
    }

    URNButton = (value: string): Locator => {
        return this.page.locator(`//button[@title='Select if provided Alarm Type is ${value}']`);
    }
     
    async SelectAlarm(AlarmID: string, AlarmType: string): Promise<void> {
        // Click on the AMS URN Search button
        await this.Contactformpage.AMSURNSearch.click();
    
        // Wait for 1 second to simulate a delay
        await this.page.waitForTimeout(1000);
    
        // Check if the dialog is open
        const isdialogopen = await this.DialogOpenpage.DialogOpen('AMS Matched URN Details', null);
        console.log(isdialogopen);
    
        if (isdialogopen) {
            // Enter the Alarm ID in the search field
            await this.CommonUtilspage.EnterText("LBL_URN_SEARCH_ID", AlarmID);
    
            // Click the Search button
            await this.SearchButton.click();
    
            // Click the URN button corresponding to the provided Alarm Type
            await this.URNButton(AlarmType).click();
    
            // Select the Alarm Type in the dropdown
            await this.CommonUtilspage.SelectDropdownValue('(LBL_URN_ALARM_TYPE)', AlarmType);
    
            // Click the Submit button
            await this.SubmitButton.click();
    
            // Wait for 1 second to simulate a delay
            await this.page.waitForTimeout(1000);
    
            // Log a confirmation message
            console.log("clicked on AMS Dialog");
        } else {
            // Log a message if the dialog is not opened
            console.log("AMS dialog not opened");
        }
    }
}
export { AMSDialog }

