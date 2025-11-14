import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
import { setDefaultAutoSelectFamily } from 'net';


test('CRI-200', async ({ browser }: { browser: Browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`);

    // Create a new browser context and page
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const {loginpage,Contactformpage, ContactformTagspage, IncidentBoardSearchpage, AssignResultCodeNewpage, InvokeCommandpage,
         DialogOpenpage, logoutpage, CommonUtilspage, IncidentCardContextMenupage, CloseIncidentpage} = pages;
    await loginpage.goTO();
    await loginpage.validLogin('Operator');
    // await loginpage.validLogin('Veena','HxGN@1234567','1030/Veena')
    await loginpage.waitForNewPageAndCheckTitle();
    // await page.pause()
    //Step1: As a Dispatcher Create incident in the AS BCU .
    const location ='1 ELEANOR CLOSE LONDON SE16 6PA'
    const Incidenttype ='A01 - Anti Social Behaviour (ASB) - Personal'
    const IncidentSubtype= 'AQ01 - Inconsiderate Behaviour - Illegal Encampments'
    // let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Incident_ID: string = await Contactformpage.CreateInc(location,Incidenttype,IncidentSubtype)
    //Step2: verify the tags have been added to incident Geographical routing (ASW) and BCU Roles (AS OPSSNT Sergeant)
    const selectedTags =await ContactformTagspage.contactformtags()
    if(selectedTags.includes('ASE')&& selectedTags.includes('AS OPS SNT Sergeant'))
    {
        appendToLogFile(`Pass: Incident tags added correctly`)
    }
    else{
        appendToLogFile(`Fail: Incident tags NOT added correctly`)
    }
    
    //Step3: Verify the Incident is displayed in the unassigned queue
     if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
    {
        appendToLogFile(`Pass: Incident is displayed in the unassigned queue`)
    }
    else{
        appendToLogFile(`Fail: Incident NOT displayed in the unassigned queue`)
    }
    // await page.pause()
    //Step4,5: complete assign resultcodes with tag 'Supervisor – Ready to Close'
    let Result_code ='A01 - Anti Social Behaviour (ASB) - Personal'
    let Result_Classification='No crime - Contact Record'
    let Qualifier='205 - Rowdy Behaviour'
    let Resolution='700 - Detain/Detained'
    let tag ='Supervisor - Ready to Close'
    await AssignResultCodeNewpage.assignresultcode(Incident_ID,Result_code,Result_Classification,Qualifier,Resolution,tag)
    //dispatchers awaiting closure queue not available. skip step 6

    //Step7: Verify the user cannot close the incident.
    await InvokeCommandpage.invokecommand(`CLOSE -e ${Incident_ID}`)
    if(!(await DialogOpenpage.DialogOpen('Close Incident', null)))
    {
        appendToLogFile(`Pass: Despatcher cannot close Incident as close incident dialog not displayed`)
    }else{
        appendToLogFile(`Fail: close incident dialog displayed for despatcher`)
    }

    //Step8,9: login as Supervisor and check Supervisors Ready To Close queue 
    await logoutpage.logout()
    await page.waitForTimeout(10000)
    await loginpage.goTO()
    // await loginpage.validLogin(testdata.Supervisorusername,testdata.Supervisorpassword,testdata.Supervisorposition)
    await loginpage.validLogin('Supervisor')
    let Mappage =await loginpage.waitForNewPageAndCheckTitle()
    //await page.pause()
    if(await IncidentBoardSearchpage.incidentboardsearch('ASE Ready to Close',Incident_ID) =='(Awaiting Review - Ready to Close)')
    {
        appendToLogFile(`Pass: Incident displayed in the Supervisors Ready To Close queue `)
    }
    else{
        appendToLogFile(`Fail: Incident NOT displayed in the Supervisors Ready To Close queue `)
    }

    //Step 10:Select incident > More Options > Select Close 
    await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Close')
    if(await DialogOpenpage.DialogOpen(`Close Incident`,null)){
        appendToLogFile(`Pass: Close Incident dialog displayed`)
    }else{
        appendToLogFile(`Fail: Close Incident dialog NOT displayed`)
    }

    //Step 11,12: complete all fields nd submit and check it is removed from queue 
    if(await CloseIncidentpage.closeIncident(Incident_ID,Result_code,Result_Classification,Qualifier,Resolution,tag))
    {
        appendToLogFile(`Pass: Incident is closed correctly`)
    }
    else{
        appendToLogFile(`Fail: Incident NOT closed correctly`)
    }

    if(!await IncidentBoardSearchpage.incidentboardsearch('ASE Ready to Close',Incident_ID))
    {
        appendToLogFile(`Pass: Incident removed from the ready to close queue`)
    }
    else{
        appendToLogFile(`Fail: Incident NOT removed from the ready to close queue`)
    }
    await context.close()


}
)