//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';
import { login } from '../../pageobjectsJS/General/login';


test('D-MCI-006', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, MenuNavigationpage, IncidentBoardSearchpage, IncidentCardContextMenupage, DialogOpenpage, DespatchUnitpage,UnitFilterspage}=pages;

        //Step1,2: Logon to OnCall as dispatcher [any BCU/sector] and navigate to incident board 
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        // await loginpage.validLogin(null,'Opuser','HxGN@123456')
        await loginpage.waitForNewPageAndCheckTitle()
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID =await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        await expect(page).toHaveTitle("Incidents - HxGN OnCall® Despatch")
        appendToLogFile(`Pass: The dispatcher is presented with the incident board.`)
        const unitLocator =page.locator(`//*[@data-automation="header=Unit ID"]`)

        //Step3: From the unit board find/select the units those need to be assigned to the incident.
        let Unit_ID1: string|null=null;
        let Unit_ID2: string|null=null;
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'],[['Available']])
        if((await unitLocator.count()) < 2)
        {
            throw error(`Fail :Multiple units not available`)
        }
        else{
            let text1 = await unitLocator.first().textContent()
            if(text1)
            Unit_ID1 =text1.trim()
            
            let text2 = await unitLocator.nth(1).textContent()
            if(text2)
            Unit_ID2 =text2.trim()       
            await page.locator(`//*[@data-id="${Unit_ID1}"]//*[@type="checkbox"]`).check()    
            await page.locator(`//*[@data-id="${Unit_ID2}"]//*[@type="checkbox"]`).check()

            //Step4: Click on the "Action" menu and choose dispatch. "Dispatch Unit" popup dialog/window should appear.
            if(await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Unit','Assignment','Despatch Unit'))
            {
                appendToLogFile(`Pass: Despatch Unit Dialog opened from Menu`)
            }
            else{
                appendToLogFile(`Fail: Despatch Unit dialog not opened from Menu`)
            }

            //Step5,6: From the "Despatch Unit" window fill in the incident number and other details and  click on submit
            await CommonUtilspage.SelectDropdownValue('(lbl_despatch_unit_incident_id)',Incident_ID);
            await DespatchUnitpage.SubmitBtn.click()
            if(Unit_ID1 && Unit_ID2)
            await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'],[[Unit_ID1,Unit_ID2]])
            await expect(page.locator(`//*[@data-automation="${Unit_ID1}"]/parent::*/following-sibling::*[@data-automation="header=Status"]`)).toContainText('Despatched')
            await expect(page.locator(`//*[@data-automation="${Unit_ID2}"]/parent::*/following-sibling::*[@data-automation="header=Status"]`)).toContainText('Despatched')
            appendToLogFile(`Pass: Units ${Unit_ID1},${Unit_ID2} Status changed to 'Despatched'.`)

            await expect(page.locator(`//*[@data-automation="${Unit_ID1}"]/parent::*/following-sibling::*[@data-automation="header=Incident"]`)).toContainText(Incident_ID)
            await expect(page.locator(`//*[@data-automation="${Unit_ID2}"]/parent::*/following-sibling::*[@data-automation="header=Incident"]`)).toContainText(Incident_ID) 
            appendToLogFile(`Pass: Units ${Unit_ID1},${Unit_ID2} assigned to the incident correctly`)
    }
  
  await context.close()  

}
)