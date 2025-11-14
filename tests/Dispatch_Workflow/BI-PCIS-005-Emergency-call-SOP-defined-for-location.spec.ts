//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';


test('BI-PCIS-005', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, ContactformSOPSearchpage, logoutpage, SOPPanelSOPSearchpage}=pages;

        //Step1: As a FCO create an incident within 1 mile radius of SOP defined location
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        await loginpage.waitForNewPageAndCheckTitle()
        const Incident_location ='26 TAMAR HOUSE KENNINGTON LANE LONDON SE11 4XA'
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID =await Contactformpage.CreateInc(Incident_location,Incidenttype,IncidentSubtype)
        if(Incident_ID.includes('MPS'))
        {
            appendToLogFile(`Pass: Incident created within 1 mile of SOP defined location`)
        }
        else{
            appendToLogFile(`Fail: Incident not created.`)
        }

        const SOP = 'Location SOP'
        //Step2:The SOP defined for the location should get attached/associated with this incident. 
        if(await ContactformSOPSearchpage.ContactformSOPSearch(SOP))
        {
            appendToLogFile(`Pass: SOP '${SOP}' attached to the incident ${Incident_ID}`)
        }
        else{
            appendToLogFile(`Fail: SOP '${SOP}' NOT attached to the incident ${Incident_ID}`)
        }

        //Step3: Login as despatcher
        await logoutpage.logout()
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        appendToLogFile(`Pass: User logged in as Despatcher`)

        //Step4,5,6: Click on the "All SOPs" tab and enter the incident number in the search bar and click on the search icon.
        await SOPPanelSOPSearchpage.SOPPanelSOPSearch(Incident_ID,SOP)
        // await page.locator(`//*[@title="View in Incident Panel"]`).click()
        
        let [IncidentPanelPopupWindow] = await Promise.all([
            page.waitForEvent('popup'),   
            page.locator('//*[@title="View in Incident Panel"]').click()
        ])
        await expect(await IncidentPanelPopupWindow.title()).toEqual(Incident_ID)
        appendToLogFile(`Pass: Incident panel opened for '${Incident_ID}' from SOP panel`)
        
        //Step7: Execute the SOP by clicking on "Accept"
        const pages1 = new PageObjects(IncidentPanelPopupWindow)
        const{SOPExecutionpage} = pages1
        if(await SOPExecutionpage.SOPExecution(SOP)=='100')
        {
        appendToLogFile(`Pass: SOP tasks completed successfully `)
        }
        else{
            appendToLogFile(`Fail: SOP tasks NOT completed successfully `)
        }
        
        await context.close()
    }
)