//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';


test('D-IRT-010', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context1 = await browser.newContext();
        const page1 = await context1.newPage();
        const pages1=new PageObjects(page1);

        const context2 = await browser.newContext();
        const page2 = await context2.newPage();
        const pages2=new PageObjects(page2);

        //Step1: Login to OnCall as Supervisor on one machine
        await pages1.loginpage.goTO()
        await pages1.loginpage.validLogin('Supervisor')
        const Mappage1 =await pages1.loginpage.waitForNewPageAndCheckTitle()
        const pages3 = new PageObjects(Mappage1)
        appendToLogFile(`Pass: Logged into Oncall as supervisor successfully`)

        //step2: Start another browser and Login as dispatcher  and navigate to Incident board
        await pages2.loginpage.goTO()
        await pages2.loginpage.validLogin('Operator')
        const Mappage2 =await pages2.loginpage.waitForNewPageAndCheckTitle()
        const pages4 = new PageObjects(Mappage2)
        await pages2.CommonUtilspage.SwitchingTabs('Incidents').click()
        await expect(page2).toHaveTitle("Incidents - HxGN OnCall® Despatch")
        appendToLogFile(`Pass: Logged in as Dispatcher in another browser successfully and navigated to incident board`)

        //step3: User selects an incident from pending/assigned queue and click on the kebab menu and select "Incident Routing".
        let [Post_code,Incidenttype,IncidentSubtype]=await pages2.CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID = await pages2.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        await pages2.IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Incident Routing')
        if(await pages2.DialogOpenpage.DialogOpen(`Incident Routing`,null))
        {
            appendToLogFile(`Pass: Incident Routing dialog is displayed`)
        }
        else{
            appendToLogFile(`Fail: Incident Routing dialog not displayed`)
        }

        //Step4: User selects the option from the dropdown for "Dispatch Supervisor" and clicks submit.
        await page2.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,"select__dropdown")]`).first().click()
        await page2.locator(`//*[contains(@class,'main-command-dialog-container')]//*[(text()='ASE')]`).first().click();
        await pages2.CommonUtilspage.submitButtoninDialog.click()
        await page2.waitForTimeout(2000)
        await pages4.SelectIncidentpage.SelectIncident(Incident_ID)
        const tags=await pages4.ContactformTagspage.contactformtags()
        if(tags.includes('ASE'))
        {
            appendToLogFile(`Pass:Tag correctly added to Incident`)
        }   
        else{
            appendToLogFile(`Fail: Tags not correctly added to Incident`)
        }
        

        //Step5: On both the machines [Supervisor & Despatcher] there should be a notification to say that the incident is escalated to supervisor.

        //step6:On Dispatch Supervisor machine verify the incident [marked for Supervisor] should appear on the incident board under "ASE Supervision" tab.
       
        if(await pages1.IncidentBoardSearchpage.incidentboardsearch('ASE Supervision',Incident_ID))
        {
            appendToLogFile(`Pass: Incident is available under ASE Supervision tab on Supervisor Machine`)
        }
        else{
            appendToLogFile(`Fail: Incident is NOT available under ASE Supervision tab on Supervisor Machine`)
        }
        

    
    }
)