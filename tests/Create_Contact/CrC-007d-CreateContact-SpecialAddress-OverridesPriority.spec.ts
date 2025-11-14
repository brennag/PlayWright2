//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {SearchComments} from '../../pageobjects/CreateContact/SearchComments'
import {SelectIncident} from '../../pageobjects/Incident/SelectIncidents'

test('CRC-007d', async ({browser}) =>
    {   
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page)
        const{loginpage,Contactformpage,SearchCommentspage,RecentlistContactSearchpage,IncidentBoardSearchpage,CommonUtilspage,logoutpage}=pages;
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        await loginpage.waitForNewPageAndCheckTitle()
        
        //Step1: Create a Contact for an emergency  call at a location near the special address and Verify the location
        await Contactformpage.SaveCallerDetails('Testuser',null,null,'999 Emergency','92828300',null,null,null)
        const special_Address ='42 DRUID STREET LONDON SE1 2EZ'
        let Incidenttype = 'C01 - Violence Against the Person'
        let IncidentSubtype = 'CQ01 - Minor Assault - Suspect Present'
        //Need to use Incident type/subtype which triggers a P incident to be created, hence not getting the details from common function.
        //let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID = await Contactformpage.createcontact(special_Address,Incidenttype,IncidentSubtype)
        appendToLogFile('Pass: Contact created for the special address')
        

        //Step2: Review Priority in BCU Routing part of contact form
        const Priority= await Contactformpage.priority.textContent()
        if(Priority=='P2'){
            appendToLogFile('Pass:Priority is overriden and is set to 2 not 1.')
        }
        else{
            appendToLogFile('Fail:Priority is not set Correctly for Special Address')
        }

        //Step3: Special Address information is automatically applied to the incident comments
        const comments = 'Priority 2 set from special address location.'
        await SearchCommentspage.searchcomments(comments)
      

        //Step4: Press send to despatch and incident appears on the recent list
        await Contactformpage.sendtodespatch.click()
        await RecentlistContactSearchpage.recentlistcontactsearch(Incident_ID)
        // await page.pause()

        //Step5: As a Dispatcher:Go to the relevant Incident Board and check that the comments from the Special Address' are added to the Incident comments
        await logoutpage.logout()
        await page.waitForTimeout(10000)
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        const Mappage=await loginpage.waitForNewPageAndCheckTitle()
        appendToLogFile(`Pass: login as Despatcher is successful`)
        const SelectIncidentPage = new SelectIncident(Mappage)
        const searchcommentspage1= new SearchComments(Mappage)
        await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)
        await Mappage.bringToFront()
        await SelectIncidentPage.SelectIncident(Incident_ID)
        await searchcommentspage1.searchcomments(comments)
        // await searchcommentspage1.validatingTheComment(comments)

        appendToLogFile('Test Passed')
        await context.close()
        

    }
)