import { Page, Locator, expect } from '@playwright/test';
import { DialogOpen } from './General/DialogOpen';
import { error } from 'console';
//import { SideMenu } from '../../pages/sidemenu';

class EditUnitProperties {
    page: Page;
    DialogOpenpage: DialogOpen;
    UnitProperties_dialog: Locator;
    minimisedialog_button: Locator;
    closeDialog_button: Locator;
    unitLocation_textbox: Locator;
    cancel_button: Locator;
    submit_button: Locator;
    resetPersonnelButton: Locator;
    addEmployeeName: Locator;
    addEmployeeID: Locator;
    AirWaveRadio: Locator;
    savePersonnel: Locator;
    addRowInPersonnel: Locator;
    personnelAlreadyExist: Locator;
    acceptWarningButton: Locator;
    ignoreWarningButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page)
        this.UnitProperties_dialog = page.getByRole('button', { name: '' }); // Placeholder, updated dynamically in method
        this.minimisedialog_button = page.getByRole('button', { name: '–', exact: true });
        this.closeDialog_button = page.getByRole('button', { name: '×', exact: true });
        this.unitLocation_textbox = page.locator('[class="flex-row"][id="LOCATION-INPUT-FIELD"]');
        this.cancel_button = page.locator('#command-dialog').getByRole('button', { name: 'Cancel' });
        this.submit_button = page.getByRole('button', { name: 'Submit', exact: true });
        this.resetPersonnelButton = page.locator(`//*[normalize-space(text())='Reset Personnel']`)
        this.addEmployeeName = page.getByPlaceholder(`Add Employee Name`)
        this.addEmployeeID = page.getByPlaceholder(`Add Employee ID`)
        this.AirWaveRadio = page.getByPlaceholder(`Add Airwave Radio #`)
        this.savePersonnel = page.locator(`//*[normalize-space(text())='Save and Close']`)
        this.addRowInPersonnel = page.locator(`//*[contains(@class,'add-row-btn')]`).last()
        this.personnelAlreadyExist=page.locator(`//*[text()='Employee cannot be added more than once']`)
        this.acceptWarningButton= page.locator(`//*[@id="unit-properties-container"]//*[text()='OK']`)
        this.ignoreWarningButton = page.locator(`//*[@id="unit-properties-container"]//*[text()='Ignore']`)

    }

   selectTab =(tabName:string) =>{
        return this.page.locator(`//*[contains(text(),'${tabName}') and @role='button']`)
    }

    async verifyUnitProperties(unitID: string): Promise<void> {
        //const sideMenu = new SideMenu(this.page); // Instantiate SideMenu class
        //await sideMenu.EditUnitProperties(unitID);

        // Dynamically update the UnitProperties_dialog locator based on the unitID
        this.UnitProperties_dialog = this.page.getByRole('button', { name: unitID });

        // Verify the dialog is visible
        await expect(this.UnitProperties_dialog).toBeVisible();

        // Interact with the unit location textbox
        await this.unitLocation_textbox.click();
    }


    async editPersonnel(EmployeeName: string|null, EmployeeID: string|null, AirWaveRadioNUM?: string )
    {
        let isPersonnelAdded = true;
        await this.selectTab('Personnel').click()
        await expect (await this.resetPersonnelButton).toBeVisible()
        if(!EmployeeName && !EmployeeID) {
            throw error(`Please provide Employee name or EmployeeId to add personnel`)
        }
        else if(EmployeeName && !EmployeeID )
        {
            await this.addEmployeeName.fill(EmployeeName)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
        }
        else if(EmployeeID && !EmployeeName)
        {
            await this.addEmployeeID.fill(EmployeeID)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
        }
        else if(EmployeeName && EmployeeID){
            await this.addEmployeeName.fill(EmployeeName)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
            expect (await this.addEmployeeID.inputValue()).toContain(EmployeeID)
        }

        if(AirWaveRadioNUM)
        {
            await this.AirWaveRadio.fill(AirWaveRadioNUM)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
        }
        await this.addRowInPersonnel.click()
        await this.page.waitForTimeout(2000)
        if(await this.personnelAlreadyExist.isVisible()){
            console.log(`Personnel already exists with provided details`)
            await this.acceptWarningButton.click()
            await this.closeDialog_button.click()
            if(await this.ignoreWarningButton.isVisible()){
            await this.ignoreWarningButton.click()}
            return;
        }

        await this.page.waitForTimeout(2000)
        if(await this.page.locator(`//*[contains(@class,'unit-prop-pers-row')]//*[contains(text(),'${EmployeeName}')]`).isVisible())
        {
            console.log(`Personnel added successfully to the unit`)
        }
        else{
            console.log(`Personnel NOT added successfully to the unit`)
           isPersonnelAdded= false
        }

        await this.savePersonnel.click()
        await this.page.waitForTimeout(3000)
        await expect(await this.DialogOpenpage.DialogOpen(`Edit Unit Properties`,null)).toBe(false)

        return isPersonnelAdded;
    } 

    /**
     * Deletes a personnel row by either employee name or employee ID.
     * @param Employeedetail - The employee's name or ID to identify the row.
     */
    
    async deletePersonnel(Employeedetail: string)
    {
        await this.selectTab('Personnel').click()
        await this.page.locator(`//*[contains(text(),'${Employeedetail}')]/ancestor::*[contains(@class,'unit-prop-pers-row')]//*[contains(@class,'remove-row-btn')]`).click()
        if(await this.page.locator(`//*[contains(@class,'unit-prop-pers-row')]//*[contains(text(),'${Employeedetail}')]`).isVisible())
        {
            console.log(`Personnel added successfully to the unit`)
        }
    }

}

export { EditUnitProperties };