import { Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { DatabaseValidations } from '../General/DatabaseValidations';

class LogonUnit {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    DatabaseValidationspage: DatabaseValidations;
    UnitSelect: Locator;
    Sector: Locator;
    SubmitBtn: Locator;
    WarningMsg: Locator;
    CloseBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
        //this.CommandLine = page.locator("[title='Command Line']");
        //this.InputCommand = page.getByPlaceholder('Command Line...');
        this.UnitSelect = page.locator("div[name='(lbl_LogonUnit_Unit)'] input").first();
        this.Sector = page.locator("dialog-beat-selector[name='(lbl_LogonUnit_Sector)'] input").first();
        this.SubmitBtn = page.locator("//button[@class='btn btn-primary submit-btn cd-tabbable ng-binding']");
        this.WarningMsg = page.locator (`//*[contains(@class, "error-text " )]`)
        this.CloseBtn = page.locator (`//button[@title = 'Close']`)
    }

    async logonUnit(UnitId: string, DGroup?: string, Sector?: string): Promise<boolean> {
        // Open the Command Line
        //await this.CommandLine.click();

        // Input the logon command
        //await this.InputCommand.fill('LOGON UNIT');
        //await this.page.keyboard.press('Enter');
        await this.DialogOpenpage.DialogOpen("Logon Unit", "Logon Unit")
        // Input the Unit ID
        await this.UnitSelect.fill(UnitId);
        await this.page.waitForTimeout(2000);
        await this.page.keyboard.press('Enter');
        // await this.CommonUtilspage.EnterText('lbl_LogonUnit_Unit',UnitId)

        if(DGroup){
            await this.CommonUtilspage.SelectDropdownValue('(lbl_LogonUnit_DGroup)',DGroup)
        }
        else{
           await this.CommonUtilspage.SelectDropdownValue('(lbl_LogonUnit_DGroup)','AS') 
        }
        // Input the Sector
        // await this.Sector.fill("ASE");
        // await this.page.waitForTimeout(2000);
        // await this.page.keyboard.press('Enter');
        if(Sector){
            await this.CommonUtilspage.SelectDropdownValue('(lbl_LogonUnit_Sector)',Sector)
        }
        else{
            await this.CommonUtilspage.SelectDropdownValue('(lbl_LogonUnit_Sector)','ASE')
        }

        // Submit the logon
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(2000);
        let text = await this.WarningMsg.textContent()
        console.log(text)
        if (text == `Unit ${UnitId} is already logged on`)
        {console.log(`${UnitId} already logged on`)
        await this.CloseBtn.click()
        }
        if (!(await this.DialogOpenpage.DialogOpen('Logon Unit', null))) {
            console.log(`Logon Unit dialog closed successfully`);

        // Validate Unit status in the database
            const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(UnitId);
            console.log(DB_statuscode, DB_Incident_ID);

            if (DB_statuscode == '0' && DB_Incident_ID == null) {
            console.log(`Pass: Unit '${UnitId}' logged in successfully.`);
            return true;
            } else {
            console.log(`Fail: Unit '${UnitId}' NOT logged in.`);
            return false;
            }
        }   
        else {
        console.log(`Fail: Logon Unit dialog NOT closed successfully.`);
        return false;
    }
    }
}

export { LogonUnit };