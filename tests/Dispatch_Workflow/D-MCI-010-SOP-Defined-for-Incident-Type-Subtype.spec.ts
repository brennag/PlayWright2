//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { log } from 'console';


test('D-MCI-010', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, logoutpage, IncidentBoardSearchpage}=pages;

        //Step1,2: Logon to OnCall as FCO,create a contact using emergency 
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        // await loginpage.validLogin(null,'Opuser','HxGN@123456')
        await loginpage.waitForNewPageAndCheckTitle()
        const Incidentlocation ='113 DENMARK HILL LONDON SE5 8AQ'
        const IncidentType ='A02 - Anti Social Behaviour (ASB) - Nuisance'
        const IncidentSubType='AQ05 - Trespass'
        await Contactformpage.SaveCallerDetails('ram','1992-07-25','Third Party','999 Emergency','9273739',null,'ARCH 280 COLDHARBOUR LANE LONDON SW9 8SE',null)
        const Incident_ID = await Contactformpage.createcontact(Incidentlocation,IncidentType,IncidentSubType)
        if(Incident_ID.includes('MPS'))
        {
            appendToLogFile(`Pass: Incident created for SOP defined Type & Subtype`)
        }
        else{
           appendToLogFile(`Fail: Incident NOT created for SOP defined Type & Subtype`) 
        }
        //Step3: select send to despatch
        await Contactformpage.sendtodespatch.click()

        //Step4: As a dispatcher, observe the incident board.
        await logoutpage.logout()
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        const Mappage =await loginpage.waitForNewPageAndCheckTitle()
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: Incident: ${Incident_ID} is displayed in the Incident board`)
        }
        else{
            appendToLogFile(`Fail: Incident: ${Incident_ID} is not displayed in the Incident board`)
        }

        //Step5:As a dispatcher, open the incident dialog.check SOP added
        await Mappage.bringToFront()
        const pages1 = new PageObjects(Mappage)
        const{SelectIncidentpage,ContactformSOPSearchpage,SOPExecutionpage} = pages1
        if(await SelectIncidentpage.SelectIncident(Incident_ID))
        {
            appendToLogFile(`Pass: Incident panel displayed `)
        }
        else{
            appendToLogFile(`Fail: Incident Panel not displayed`)
        }

        const SOP='Automation SOP'
        if(await ContactformSOPSearchpage.ContactformSOPSearch(SOP)){
            appendToLogFile(`Pass: SOP '${SOP}' is added to the Incident`)
        }
        else{
            appendToLogFile(`Fail: SOP '${SOP}' NOT added to the Incident`)
        }

        //Step6:Click on the SOP icon, accept the SOP and execute the tasks
        if(await SOPExecutionpage.SOPExecution(SOP)=='100')
        {
            appendToLogFile(`Pass: SOP tasks executed successfully`)
        }
        else{
            appendToLogFile(`Fail: SOP tasks not executed successfully`)
        }
        appendToLogFile(`Test Passed`)
        await context.close()
    }
)