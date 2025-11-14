import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
const { clear } = require('console');

test('CRI-023-CreateIncident', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage, IncidentBoardSearchpage, logoutpage, CommonUtilspage, ChangeRolepage } = pages
    await loginpage.goTO()
    //Login to Oncall as despatcher
    await loginpage.validLogin('Operator')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { DuplicateAndCancelpage, IncidentChronologypage, AssignResultCodeNewpage } = pages1
    let [PrimaryPost_code,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let [Post_code1,type1,subtype1]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let Result_code = 'C14 - Public Order Offences'
    let Result_Classification = 'Contact Record'
    let Qualifier = '205 - Rowdy Behaviour'
    let Resolution = '700 - Detain/Detained'
    let tag = 'Supervisor - Ready to Close'
    let SearchTxt = "Resolution: Type: 720"
    //Create 2 incidents to be used in the test.
    const PrimaryIncident_ID = await Contactformpage.CreateInc(PrimaryPost_code, type, subtype)
    await Contactformpage.ClearForm()
    const IncidentID = await Contactformpage.CreateInc(Post_code1, type1, subtype1)
    //setting this viewport, otherwise the AssignResultCode dialog is hiding the command line.
    await page.setViewportSize({ width: 1920, height: 1200 })
   
    //Steps1-7: Perform Duplicate and Cancel on the created incidents.
    await DuplicateAndCancelpage.DuplicateCancel(PrimaryIncident_ID, IncidentID, "Test")
   
    //Step 8: Check in Incident Chronology for the Disposition code.
    await IncidentChronologypage.incidentchronology(IncidentID, SearchTxt)
    
    //Step 9: Check hether the cancelled incident is moved to Awaiting Review column.
    const Incident_status = await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)
    if (Incident_status == '(Despatcher Awaiting Review)') {
        appendToLogFile(`Pass: Incident is under Awaitng Review column`)
    }
    else {
        appendToLogFile('Fail: Incident is NOT moved to Awaitign Review column')
    }

    //Step 10: Despatcher reviews the information and closed the cancelled incident.
    await AssignResultCodeNewpage.assignresultcode(IncidentID, Result_code, Result_Classification, Qualifier, Resolution, tag)
    //Getting the Contact page to front to perform logout operation
    await page.bringToFront()
    await logoutpage.logout()
    await page.waitForTimeout(10000)
    //Step 11: Login as Supervisor
    await loginpage.goTO()
    await loginpage.validLogin('Supervisor')
    //await loginpage.waitForNewPageAndCheckTitle()
    const Mappage2 = await loginpage.waitForNewPageAndCheckTitle()
    const pages3 = new PageObjects(Mappage2)
    const { DialogOpenpage, SelectIncidentpage, SearchCommentspage, CreateCrossReferencepage, CloseIncidentpage } = pages3
    //Step 12: Review incident on incident board and close the incident
    await ChangeRolepage.changerole('AS Supervisor (BCU - AS - Despatch Enhanced)','SupASE')
    await page.waitForTimeout(3000)
    let Incident_status_check_as_supervisor = await IncidentBoardSearchpage.incidentboardsearch('ASE Ready to Close', IncidentID)
    if (Incident_status_check_as_supervisor == '(Awaiting Review - Ready to Close)') {
        appendToLogFile(`Pass: Incident is in 'Awaiting Review' column checked as supervisor`)
    }
    else {
        appendToLogFile(`Fail: Incident is NOT in 'Awaiting Review' column checked as supervisor`)
    }
    //Moving to Mappage 
    await CommonUtilspage.SwitchToMapPage()
    await CommonUtilspage.DismissAllNotifications(Mappage2)
    await DialogOpenpage.DialogOpen('Close Incident', `Close -e ${IncidentID}`)
    await CloseIncidentpage.closeIncident(IncidentID, Result_code, Result_Classification, Qualifier, Resolution, tag)
    //Step 14:Verify the open incident remarks display the remark indicating the cross referenced to incident remark 
    await SelectIncidentpage.SelectIncident(PrimaryIncident_ID)
    let comment = `Cross Referenced to Event # ${IncidentID}  at:`
    await SearchCommentspage.searchcomments(comment)
    //Step 14: Verify the user can select the cross referenced incident section of Open incident panel and confirm the duplicate incident is displayed in the Cross reference incidents
    await CreateCrossReferencepage.CRSectionOpen()
    await CreateCrossReferencepage.VerifyCRinDialog(PrimaryIncident_ID,[IncidentID])
    //Step 15: View the cancelled incident history and remarks indicate the incident was cancelled correctly with the remarks indicating the incident is cross referenced with the Open incident and contains the remarks added in previous dialog
    await CreateCrossReferencepage.ContextMenuinCRSection.nth(0).click()//click on the context menu
    await CreateCrossReferencepage.OpenContextMenuinCRSection.click()
    let comment1 = `Closed the event at`
    await SearchCommentspage.searchcomments(comment1)
    await context.close()


    //await CreateCrossReferencepage.VerifyCrossReference
}

)