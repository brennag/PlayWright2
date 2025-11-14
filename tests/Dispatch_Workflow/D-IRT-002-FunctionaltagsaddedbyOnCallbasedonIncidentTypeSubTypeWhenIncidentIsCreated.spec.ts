//import { test, expect } from '@playwright/test';

import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/loginfixture';



test('D-IRT-002-FunctionaltagsaddedbyOnCallbasedonIncidentTypeSubTypeWhenIncidentIsCreated', async ({ METCCpage, OperatorPage, FirearmsOperatorpage }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const { page: page1, mapPage: mappage1 } = METCCpage;
    const { page: page2, mapPage: mappage2 } = OperatorPage;

    // Create page objects
    const METCCPO = new PageObjects(page1);
    const operatorPO = new PageObjects(page2);
    const operatorPOM = new PageObjects(mappage2)
    await page1.pause()
    /*const context = await browser.newContext();
    const page = await context.newPage();
    const pages=new PageObjects(page);
    const{loginpage,CommonUtilspage, Contactformpage, DialogOpenpage, ContactformSOPSearchpage, IncidentCardContextMenupage}=pages;

    //Step1: Dispatcher creates an incident and dispatches it
    await loginpage.goTO()
    // await loginpage.validLogin('Operator')
    await loginpage.validLogin(null,'D-IBC-0016','Cad@123456','MetCC FC Duty Officer','METCC FC Bow Duty Officer')
    const Mappage =await loginpage.waitForNewPageAndCheckTitle()
   
    const pages1 = new PageObjects(Mappage)
    const{SelectIncidentpage, IncidentBoardSearchpage}= pages1*/

    //Step 2: As a Call taker, Create an incident with following values Incident Type: Voilence against the Person Incident Sub Type: Serious Injury
    let Incidenttype = 'Voilence against the Person'
    let IncidentSubtype = 'Serious Injury'
    let [Post_code] = await operatorPO.CommonUtilspage.GetRandomPostCodeTypeSubtype()
    /*const Contact_ID =await operatorPO.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
    //step 3: notification appears on the top right corner of the screen. Click on it.
    //await operatorPOM.NotificationSearchpage.notificationSearch()

    if( ! await operatorPO.IncidentBoardSearchpage.incidentboardsearch(null,Contact_ID))
    {
        appendToLogFile(`Pass:Contact ${Contact_ID} not found on the Incident board`)}
        else
        {
          appendToLogFile(`Fail:Contact ${Contact_ID}  found on the Incident board`)  
        }*/

    //Step 4-7: On the incident details dialog click on the "Incident Tags" icon and check for the list of Input tags.

    await mappage2.bringToFront()
    await operatorPOM.SelectIncidentpage.SelectIncident("MPS20250926000001")
    //await operatorPOM.bringToFront()
    const selectTags: string[] = await operatorPOM.ContactformTagspage.contactformtags()
    console.log(`${selectTags}`)
    const inputArray = ['Pan London Supervisor (SI)', 'VCTF', 'ASW', 
        'AS BCU Duty Officer', 'MetCC Despatch Duty Officer',
        'Ops CID/Safeguarding Sergean', 'RTPC', 'Pan London Reserve (DI/10)', 'CTC', 'Firearms', 'Met Grip']
  
        const matches = selectTags.filter(tag => inputArray.includes(tag));

    console.log("Pass: Matches found:", matches);
    appendToLogFile(`Pass: Matches found:, ${matches}`)

    const nonMatches = selectTags.filter(tag => !inputArray.includes(tag));

    console.log("Non-matching tags:", nonMatches);
    appendToLogFile(`Fail: Non-matching tags:", ${nonMatches}`)

    // Tags in inputArray but not in selectTags
    const missingInSelectTags = inputArray.filter(tag => !selectTags.includes(tag));
    console.log("Tags in inputArray but missing in selectTags:", missingInSelectTags);
    appendToLogFile(`Fail: Tags in inputArray but missing in selectTags:", ${missingInSelectTags}`)
    //console.log("Tags in selectTags but missing in inputArray:", missingInInputArray);
    //Step 7: In "MetCC Despatch Duty Officer" workspace, the user should see the notifcation of the incident.
    //await METCCPO.IncidentBoardSearchpage.SearchIncidents(Contact_ID)
    await page1.bringToFront()
    //await page1.pause()
    const IncidentboardTabLocator = page1.locator(`//li[contains(@title, 'METCC FC')]`)
    await IncidentboardTabLocator.click()
    if(await METCCPO.IncidentBoardSearchpage.incidentboardsearch("FC DO BOW","MPS20250926000001"))
    {
        console.log("Incident found")
    }
    else{
        console.log("Incident not found")
    }
    //Step 8: Change the workspace to any of the above specialist units or login as user who has access to this workspace 
    const { page: page3, mapPage: mappage3 } = FirearmsOperatorpage;
    const FirearmsCPO = new PageObjects(page3)
    const FirearmsCPOM = new PageObjects(mappage3)
    // Step 8: On the Incident board the incident should be available and all the tags should be visible.
    await page3.bringToFront()
    if(await FirearmsCPO.IncidentBoardSearchpage.incidentboardsearch("Firearms","MPS20250926000001"))
    {
 const matches = selectTags.filter(tag => inputArray.includes(tag));

    console.log("Pass: Matches found:", matches);
    appendToLogFile(`Pass: Matches found:, ${matches}`)

    const nonMatches = selectTags.filter(tag => !inputArray.includes(tag));

    console.log("Non-matching tags:", nonMatches);
    appendToLogFile(`Fail: Non-matching tags:", ${nonMatches}`)

    // Tags in inputArray but not in selectTags
    const missingInSelectTags = inputArray.filter(tag => !selectTags.includes(tag));
    console.log("Tags in inputArray but missing in selectTags:", missingInSelectTags);
    appendToLogFile(`Fail: Tags in inputArray but missing in selectTags:", ${missingInSelectTags}`)
    }
    else
    {
        console.log("Incident not found")
    }

    await page1.pause()
})
