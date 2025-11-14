//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';
import { IncidentCardContextMenu } from '../../pageobjectsJS/Incident/IncidentCardContextMenu';


test('D-MCI-014', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, DialogOpenpage, ContactformSOPSearchpage, IncidentCardContextMenupage}=pages;

        //Step1: Dispatcher creates an incident and dispatches it
        await loginpage.goTO()
        // await loginpage.validLogin('Operator')
        await loginpage.validLogin(null,'Opuser','HxGN@123456')
        const Mappage =await loginpage.waitForNewPageAndCheckTitle()
       
        const pages1 = new PageObjects(Mappage)
        const{SelectIncidentpage, SOPExecutionpage}= pages1

        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID =await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)

        //Step2: The dispatcher then runs following command from command line to assign a SOP to the incident, 
        if(await DialogOpenpage.DialogOpen('SOP Assign','SOP ASSIGN'))
        {
            appendToLogFile(`Pass: SOP Assign dialog is displayed`)
        }
        else{
            appendToLogFile(`Fail: SOP Assign dialog is not displayed`)
        }

        const SOP_name='Automation SOP'
        await CommonUtilspage.SelectDropdownValue('(LBL_SOP ASSIGN_INCIDENTID)',Incident_ID)
        await CommonUtilspage.SelectDropdownValue('(LBL_SOP ASSIGN_SOP NAME)',SOP_name)
        await CommonUtilspage.submitButtoninDialog.click()
        await page.waitForTimeout(2000)
        if(!await DialogOpenpage.DialogOpen('SOP Assign',null))
        {
            appendToLogFile(`Pass: SOP Assign dialog is closed successfully after clicking on submit`)
        }
        else{
            appendToLogFile(`Fail: SOP Assign dialog is not closed successfully after clicking on submit`)
        }

        if(await ContactformSOPSearchpage.ContactformSOPSearch(SOP_name))
        {
            appendToLogFile(`Pass: The SOP '${SOP_name}' is assigned to the incident '${Incident_ID}'.`)
        }
        else
        {
            appendToLogFile(`Pass: The SOP '${SOP_name}' NOT is assigned to the incident '${Incident_ID}'.`)
        }

        //Step3: Dispatcher navigates to the incident board and opens the incident
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Select Incident')
        if(await SelectIncidentpage.SelectIncident(Incident_ID)){
            appendToLogFile(`Pass: Incident panel opens for incident ${Incident_ID}`)
        }
        else{
            appendToLogFile(`Fail: Incident panel NOT opened for incident ${Incident_ID}`)
        }

        //step4,5 Accept sop and execute:
        if(await SOPExecutionpage.SOPExecution(SOP_name)=='100')
        {
            appendToLogFile(`Pass: SOP tasks completed successfully `)
        }
        else{
            appendToLogFile(`Fail: SOP tasks NOT completed successfully `)
        }
        appendToLogFile(`Test Passed`)
        await context.close()
    }
)