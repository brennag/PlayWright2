import { expect, Page, Locator } from '@playwright/test';
import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';
import { MenuNavigation } from '../General/MenuNavigation'
import { appendToLogFile } from '../../tests/testlogs';
import { DatabaseValidations } from '../General/DatabaseValidations'

export class WelfareChecks {
    page: Page;
    
    TabLocator: Locator;
    TabNameLocator: Locator;
    TabNumberLocator: Locator;
    ColumnHeaderLocator: Locator;
    WarningMsg: Locator;
     CloseBtn: Locator;
    Row: Locator;
    priorityWarningMsg: Locator;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    MenuNavigationpage: MenuNavigation;
    DatabaseValidationspage: DatabaseValidations;
    //OKBtn: Locator;
  
    //Column: Locator;
    //rownum: number
    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page)
        this.CommonUtilspage = new CommonUtils(page)
        this.MenuNavigationpage = new MenuNavigation(page)
        this.DatabaseValidationspage = new DatabaseValidations(page)
        this.TabLocator = page.locator('[data-testid="tab-button"]')
        this.TabNameLocator = page.locator('//*[contains(@class, "TabButton_tabName")]')
        this.TabNumberLocator = page.locator('//*[contains(@class, "TabButton_tabNumber")]')
        this.ColumnHeaderLocator = page.locator('//*[contains(@class, "EventsListColumn_title")]')
        //this.CWC_Btns = page.locator(`//*[@id='CONFIG-WELFARE-CHECKS-INCIDENT-TYPE-SUBTYPE']//*[@title='Add Record']`)
        this.WarningMsg = page.locator(`//*[contains(@class,'dialog-header')]//*[contains(text(),  'already exists')]`)
        this.priorityWarningMsg = page.locator(`//*[@title ='Question']`)
        //this.OKBtn = page.locator(`//button[text()='OK']`)
        //this.CloseBtn = page.locator(`//button[contains(text(),  'Close')]`).nth(1)
        this.CloseBtn = page.locator(`//*[contains(text(), 'Configure Welfare Checks')]/following-sibling::*//*[@title= 'Close']`)
        this.Row = page.locator(`//*[contains(@class, 'ReactVirtualized__Table__row ReactVirtualized__Table__row')]`)
        //this.Column = page.locator(`//*[contains(@class, 'ReactVirtualized__Table__row ReactVirtualized__Table__row')][${ronnum}]//*[contains(@class, 'ReactVirtualized__Table__rowColumn')]`)

    }
    ClickBtn = (BtnName: string) => this.page.locator(`//*[@id='CONFIG-WELFARE-CHECKS-INCIDENT-TYPE-SUBTYPE']//*[@title='${BtnName}']`).click()
    DialogBtn = (BtnName: string) => this.page.locator(`//button[text()='${BtnName}']`).click()
    Column = (RowNum: number, ColNum: number) => this.page.locator(`(//*[contains(@class, 'ReactVirtualized__Table__row ReactVirtualized__Table__row')][${RowNum}]//*[contains(@class, 'ReactVirtualized__Table__rowColumn')][${ColNum}])`)



    async AddWelfareChecks(IncidentType: string,
        IncidentSubType: string,
        Priority: any,
        TimeInterval: number
    ): Promise<string | boolean | void> {
        //await this.DialogOpenpage.DialogOpen()
        if (!(await this.DialogOpenpage.DialogOpen(`Configure Welfare Checks for Incident Type/SubType`, null))) {
            await this.MenuNavigationpage.NavigatingToOptionsInMenu('Actions', 'Incident', 'Automated Welfare Checks', 'Configure Welfare Checks (Incident Type/SubType)');
            await this.page.waitForTimeout(2000)
        }
        await this.CommonUtilspage.SelectDropdownValue('(LBL_CWC_IncidentType)', IncidentType)
        await this.CommonUtilspage.SelectDropdownValue('(LBL_CWC_IncidentSubType)', IncidentSubType)

        await this.CommonUtilspage.SelectDropdownValueAWC('(LBL_CWC_Priority)', Priority)
        await this.CommonUtilspage.SelectDropdownValueAWC('(LBL_CWC_Interval)', TimeInterval)

        // await this.CommonUtilspage.SelectDropdownValueinDialog('Configure Welfare Checks for Incident Type/SubType','(LBL_CWC_Priority)', Priority)
        // await this.CommonUtilspage.SelectDropdownValueinDialog('Configure Welfare Checks for Incident Type/SubType','(LBL_CWC_Interval)', TimeInterval)
        await this.ClickBtn('Add Record')
        //Check for duplicate addition of welfare checks. Before that if the priority is different there is one more dialog to chk that

        if (await this.WarningMsg.isVisible()) {
            console.log('Welfare Check was already added')
            appendToLogFile('Welfarecheck details are already added')
            await this.DialogBtn('OK')
        }
        if (await this.priorityWarningMsg.isVisible()) {
            await this.DialogBtn('Yes')
            console.log('Priority is different.')
        }
        if (await this.DialogOpenpage.DialogOpen('Automated Welfare Checks', null)) {
            await this.DialogBtn('Yes')
        }
        const result = await this.ValidateWelfareChecks(IncidentType, IncidentSubType, Priority, TimeInterval);

        if (typeof result == 'number') {
            console.log("Record added successfully.");
            appendToLogFile('Welfare check details are added.')
            return true; // addition was successful
        } else {
            console.warn("Record was not added. Validation failed.");
            return false; // addition failed
        }
        //need to add db validation
    }

    async ModifyWelfareChecks(
    IncidentType: string,
    IncidentSubType: string,
    Priority: number,
    TimeInterval: number,
    NewTimeInterval: number
): Promise<boolean> {
    // Step 1: Select the welfare check
    const isSelected = await this.SelectWelfareChecks(IncidentType, IncidentSubType, Priority, TimeInterval);
    if (!isSelected) {
        console.warn("Failed to select welfare check. Cannot proceed with modification.");
        return false;
    }

    // Step 2: Click the "Update Record" button
    await this.ClickBtn('Update Record');

    // Step 3: Check if the dialog is open
    const isDialogOpen = await this.DialogOpenpage.DialogOpen(`Update Welfare Configurations`, null);
    if (!isDialogOpen) {
        await this.page.waitForTimeout(2000);
        console.log('Update Welfare Configurations dialog is not opened.');
        appendToLogFile('Fail: Update Welfare Configurations dialog is not opened.');
        return false;
    }

    // Step 4: Retrieve the existing welfare interval value
    const element = this.page.locator(`//*[@label="(LBL_UWC_WelfareInterval)"]//*[contains(@class,"single-value")]`);
    let ExistingTI = await element.innerText();

    // Handle null or empty welfare interval value
    if (ExistingTI === null || ExistingTI.trim() === '') {
        console.warn("Failed to retrieve welfare interval text. Element may be empty.");
        return false;
    }

    // Step 5: Validate and convert the welfare interval to a number
    if (!isNaN(Number(ExistingTI))) {
        const ExistingTINumber = Number(ExistingTI);
        console.log(NewTimeInterval)
        console.log(ExistingTINumber)
        // Step 6: Compare the existing welfare interval with the new welfare interval
        if (NewTimeInterval == ExistingTINumber) {
            console.log('Both the Time Intervals are the same.');
            await this.CommonUtilspage.SelectDropdownValueAWC('(LBL_UWC_WelfareInterval)', ExistingTINumber + 5);
        } else {
            await this.CommonUtilspage.SelectDropdownValueAWC('(LBL_UWC_WelfareInterval)', NewTimeInterval);
        }

        // Step 7: Submit the dialog
        await this.DialogBtn("Submit");

        // Step 8: Handle warning messages
        if (await this.WarningMsg.isVisible()) {
            console.log('Welfare Check was already added.');
            appendToLogFile('Welfare check details are already added.');
            await this.DialogBtn('OK');
        }

        if (await this.priorityWarningMsg.isVisible()) {
            console.log('Priority is different.');
            await this.DialogBtn('Yes');
        }

        if (await this.DialogOpenpage.DialogOpen('Configure Welfare Checks for Incident Type/SubType', null)) {
            //await this.DialogBtn('Yes');
            await this.CloseBtn.click();
        }

        // Step 9: Validate the welfare checks
        const result = await this.ValidateWelfareChecks(IncidentType, IncidentSubType, Priority, NewTimeInterval);

        if (typeof result === 'number') {
            console.log("Record updated successfully.");
            appendToLogFile('Pass: Welfare check details are updated.');
            return true; // Update was successful
        } else {
            console.warn("Fail: Welfare check details are not updated.");
            return false; // Update failed
        }
    } else {
        console.warn("Welfare interval text is not a valid number.");
        return false;
    }
}

    async getColumnNumber(columnName: string): Promise < number > {
            let columnNumber: number = -1;
            const columnHeader = this.page.locator(`//*[contains(@class, 'headerRow')]//*[contains(@class, 'headerColumn configurable-grid-col-header ')]`);
            for(let i = 0; i <await columnHeader.count(); i++) {
            const headerName = await columnHeader.nth(i).textContent();
            //console.log(i)
            //console.log(headerName)
            if (headerName?.includes(columnName)) {
                columnNumber = i;
                //console.log(columnNumber)
                break;
            }

        }
        if (columnNumber === -1) {
            //const tableName = await this.verifyingTheTable().inputValue();
            console.log(`Fail: The ${columnName} column is not available in the $grid`);
        }
        return (columnNumber + 2)
    }

    async convertToInteger(value: string | null): Promise<number> {
        if (value === null) {
            return 0; // Default value for null
        }
        return parseInt(value, 10);
    }

    async ValidateWelfareChecks(
        IncidentType: string,
        IncidentSubType: string,
        Priority: number,
        TimeInterval: number
    ): Promise<number | boolean | string> {
        // Step 1: Open the dialog
        //check whether the dilog is already open or not
        if (!(await this.DialogOpenpage.DialogOpen(`Configure Welfare Checks for Incident Type/SubType`, null))) {
            await this.MenuNavigationpage.NavigatingToOptionsInMenu('Actions', 'Incident', 'Automated Welfare Checks', 'Configure Welfare Checks (Incident Type/SubType)');
            await this.page.waitForTimeout(2000)
        }
 

        // Step 2: Get the total rows and column numbers (outside the loop)
        const max = await this.Row.count();
        const colIncidentType = await this.getColumnNumber('Incident type');
        const colIncidentSubType = await this.getColumnNumber('Incident subtype');
        const colPriority = await this.getColumnNumber('Priority');
        const colWelfareInterval = await this.getColumnNumber('Welfare interval');

        // Step 3: Iterate through rows to validate welfare checks
        for (let i = 1; i <= max; i++) {
            // Check Incident Type
            const type: string | null = await this.Column(i, colIncidentType).textContent();
            if (type && IncidentType.startsWith(type)) {
                // Check Incident SubType
                const subtype: string | null = await this.Column(i, colIncidentSubType).textContent();
                if (subtype && IncidentSubType.startsWith(subtype)) {
                    // Check Priority
                    const priorityText: string | null = await this.Column(i, colPriority).textContent();
                    const priorityValue = await this.convertToInteger(priorityText);
                    if (Priority === priorityValue) {
                        // Check Welfare Interval
                        const intervalText: string | null = await this.Column(i, colWelfareInterval).textContent();
                        const intervalValue = await this.convertToInteger(intervalText);
                        if (intervalValue == TimeInterval) {
                            console.log('Welfare Check details are added correctly');
                            appendToLogFile('Pass: Checked in Welfarechecks dialog and the newlys added checks are found.')
                            //await this.page.locator(`//*[contains(text(), 'Configure Welfare Checks')]/following-sibling::*//*[@title= 'Close']`).click();
                            await this.CloseBtn.click()
                            return i; // Return the row index if all checks pass
                        }
                    }
                }
            }
        }

        // Step 4: Close the dialog if no match is found
        //await this.page.locator(`//*[contains(text(), 'Configure Welfare Checks')]/following-sibling::*//*[@title= 'Close']`).click();
        await this.CloseBtn.click()
        console.log('Given Welfare check details are not found');
        appendToLogFile('Given Welfare check details are not found in the dialog.')
        return false; // No match found
    }
    async SelectWelfareChecks(
        IncidentType: string,
        IncidentSubType: string,
        Priority: number,
        TimeInterval: number
    ): Promise<boolean> {
        const result = await this.ValidateWelfareChecks(IncidentType, IncidentSubType, Priority, TimeInterval);

        if (!(await this.DialogOpenpage.DialogOpen(`Configure Welfare Checks for Incident Type/SubType`, null))) {
            await this.MenuNavigationpage.NavigatingToOptionsInMenu('Actions', 'Incident', 'Automated Welfare Checks', 'Configure Welfare Checks (Incident Type/SubType)');
            await this.page.waitForTimeout(2000)
        }

        if (typeof result === "number") {
            await this.Column(result, 1).click();

            return true; // Successfully clicked
        }

        // Handle other cases if `result` is not a number
        console.warn("ValidateWelfareChecks did not return a number.");
        return false; // Indicate failure
    }

    async DeleteWelfareChecks(
        IncidentType: string,
        IncidentSubType: string,
        Priority: number,
        TimeInterval: number
    ): Promise<boolean> {
        try {
            // Step 1: Select the welfare check
            const isSelected = await this.SelectWelfareChecks(IncidentType, IncidentSubType, Priority, TimeInterval);
            if (!isSelected) {
                console.warn("Failed to select welfare check. Cannot proceed with deletion.");
                appendToLogFile("Failed to select welfare check. Cannot proceed with deletion.")
                return false;
            }

            // Step 2: Click the "Delete Record" button
            await this.ClickBtn('Delete Record');

            // Step 3: Check if the confirmation dialog appears
            const confirmationDialog = this.page.locator(`//*[text() ="Do you want to delete the selected record(s)"]`);
            if (await confirmationDialog.count() > 0) {
                // Step 4: Confirm the deletion
                await this.DialogBtn("Submit");

                // Step 5: Validate if the record has been deleted
                const result = await this.ValidateWelfareChecks(IncidentType, IncidentSubType, Priority, TimeInterval);

                if (typeof result === "boolean" && result === false) {
                    console.log("Record deleted successfully.");
                    appendToLogFile('Pass: Automated welfare check record deleted successfully.')
                    return true; // Deletion was successful
                } else {
                    console.warn("Record was not deleted. Validation failed.");
                    appendToLogFile('Fail: AWC record not deleted success fully')
                    return false; // Deletion failed
                }
            } else {
                console.warn("Confirmation dialog did not appear. Deletion aborted.");
                return false; // Confirmation dialog did not show up
            }
        } catch (error) {
            // Step 6: Handle unexpected errors
            console.error("An error occurred during the deletion process:", error);
            return false; // Return false to indicate failure
        }
    }

async getPriority(Incidenttype: string , IncidentSubtype: string ) : Promise<number >{
  let TypeCode = null;
  let SubTypeCode = null;

  if (Incidenttype) {
    const match = Incidenttype.match(/^[A-Z0-9]+/);
    TypeCode = match ? match[0] : null;
  }

  if (IncidentSubtype) {
    const match = IncidentSubtype.match(/^[A-Z0-9]+/);
    SubTypeCode = match ? match[0] : null;
  }

  if (TypeCode && SubTypeCode) {
   const [Priority]= await this.DatabaseValidationspage.GetIncidentPriority(TypeCode, SubTypeCode)
    return Priority;
  } else {
    throw new Error("TypeCode or SubTypeCode could not be extracted.");
  }

}

}

