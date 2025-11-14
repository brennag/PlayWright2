//import { test, expect } from '@playwright/test';

import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/loginfixture';



test('D-IRT-002a-FunctionaltagsaddedbyOnCallbasedonIncidentTypeSubtypewhenincidentisupdated', async ({ CTCOperatorpage, OperatorPage }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const { page: page1, mapPage: mappage1 } = CTCOperatorpage;
    const { page: page2, mapPage: mappage2 } = OperatorPage;
    

    // Create page objects
    const CTCPO = new PageObjects(page1);
    const CTCPOM = new PageObjects(mappage1);
    const operatorPO = new PageObjects(page2);
    const operatorPOM = new PageObjects(mappage2)
    await page1.pause()

    /*Step1: Dispatcher creates an incident and dispatches it
    await loginpage.goTO()
    // await loginpage.validLogin('Operator')
    await loginpage.validLogin(null,'D-IBC-0016','Cad@123456','MetCC FC Duty Officer','METCC FC Bow Duty Officer')
    const Mappage =await loginpage.waitForNewPageAndCheckTitle()
   
    const pages1 = new PageObjects(Mappage)
    const{SelectIncidentpage, IncidentBoardSearchpage}= pages1*/

    //Step 2: As a Call taker, Create an incident with following values Incident Type: Voilence against the Person Incident Sub Type: Acid Attack
    let Incidenttype = 'Voilence against the Person'
    let IncidentSubtype = 'Acid Attack'
    let [Post_code] = await operatorPO.CommonUtilspage.GetRandomPostCodeTypeSubtype()
    /*const Contact_ID = await operatorPO.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
    //step 3: notification appears on the top right corner of the screen. Click on it.
    //await operatorPOM.NotificationSearchpage.notificationSearch()

    if( ! await operatorPO.IncidentBoardSearchpage.incidentboardsearch(null,Contact_ID))
    {
        appendToLogFile(`Pass:Contact ${Contact_ID} not found on the Incident board`)}
        else
        {
          appendToLogFile(`Fail:Contact ${Contact_ID}  found on the Incident board`)  
        }*/

    //Step 4-6: On the incident details dialog click on the "Incident Tags" icon and check for the list of Input tags.
    const Contact_ID = "MPS20250807000048"
    await mappage2.bringToFront()
    await operatorPOM.SelectIncidentpage.SelectIncident(Contact_ID)
    //await operatorPOM.bringToFront()
    const DGroup  = await operatorPOM.IncidentPanelpage.Dispatchgroup.textContent()
    const Sector = await operatorPOM.IncidentPanelpage.sector.textContent()
    console.log(DGroup)
    console.log(Sector)
    await page1.pause()
    const selectTags: string[] = await operatorPOM.ContactformTagspage.contactformtags()
    console.log(`${selectTags}`)
    const inputArray = ['Pan London Reserve (DI/10)','Firearms',
        'Pan London Supervisor (SI)', 'CTC', Sector+' BCU Duty Officer',
        'MetCC Despatch Duty Officer', 'RTPC','VCTF', 'Met Grip',        
         DGroup+' Ops CID/Safeguarding Sergean', Sector]
  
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
    //step 7: Update the incident, change the incident sub type to "Serious Injury" and save the incident
    //await operatorPOM.IncidentPanelContextMenupage.incidentpanelcontextmenu(Contact_ID,"Edit")
    await operatorPOM.IncidentPanelpage.EditIncident(Contact_ID, null,"CQ04 - Serious Injury",null)
    //await operatorPOM.IncidentPanelpage.Incidentsubtype("Serious Injury").click()
    //Step 8: Modified tags shoule be reflected on the Incident panel.
    
     const newinputArray = ["Pan London Supervisor (SI)","VCTF", DGroup+"BCU Duty Officer", 
                            "MetCC Despatch Duty Officer", DGroup+ "OPS CID/SG Sergeant"]
    const newselectTags: string[] = await operatorPOM.ContactformTagspage.contactformtags()
    const newmatches = newselectTags.filter(tag => newinputArray.includes(tag));

    console.log("Pass: Matches found:", newmatches);
    appendToLogFile(`Pass: Matches found:, ${matches}`)

    const newnonMatches = newselectTags.filter(tag => !newinputArray.includes(tag));

    console.log("Non-matching tags:", newnonMatches);
    appendToLogFile(`Fail: Non-matching tags:", ${newnonMatches}`)

    // Tags in inputArray but not in selectTags
    const newmissingInSelectTags = newinputArray.filter(tag => !newselectTags.includes(tag));
    console.log("Tags in inputArray but missing in selectTags:", newmissingInSelectTags);
    appendToLogFile(`Fail: Tags in inputArray but missing in selectTags:", ${newmissingInSelectTags}`)
    //step 9: On the machine where the user has access to "CTC" workspace, the user should see the notifcation that the incident has been removed from their queue.
    await mappage1.bringToFront()
    //await CTCPOM.NotificationSearchpage.notificationSearch("system",`Incident Updated ${Contact_ID}`)
    
    //step 10: Change the workspace to any of the below specialist units or login as user who has access to this workspace and Navigate to Incident board.
    await page2.bringToFront()
    //await page1.pause()
    //const IncidentboardTabLocator = page1.locator(`//li[contains(@title, 'METCC FC')]`)
    //await IncidentboardTabLocator.click()
    //if(await operatorPO.IncidentBoardSearchpage.incidentboardsearch(Sector+" Assistance Requested",Contact_ID))
         if(await operatorPO.IncidentBoardSearchpage.incidentboardsearch(null,Contact_ID))
    {
        console.log("Incident found")
    }
    else{
        console.log("Incident not found")
    }
  //step 11: Change the workspace to any of the below specialist units or login as user who has access to this workspace and Navigate to Incident board. 
    await page1.bringToFront()
    if(await CTCPO.IncidentBoardSearchpage.incidentboardsearch(null,Contact_ID))
    {
 console.log('Fail: Incident found')
    }
    else
    {
        console.log("Pass: Incident not found")
    }

    await page1.pause()
})
