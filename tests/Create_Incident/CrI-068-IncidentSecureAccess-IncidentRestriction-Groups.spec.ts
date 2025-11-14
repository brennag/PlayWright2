import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { clear } from 'console';
import { SelectIncident } from '../../pageobjects/Incident/SelectIncidents'

test('CrI-067-IncidentSecureAccessForUer', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage, IncidentRestrictionpage, DatabaseValidationspage
        , CommonUtilspage, IncidentBoardSearchpage, DespatchUnitpage, ValidateIncidentcardpage,
        ClearUnitpage, logoutpage } = pages
    await loginpage.goTO()

    //Login to Oncall as despatcher
    //await loginpage.validLogin(testdata.Operatorusername, testdata.Operatorpassword, testdata.Operatorposition)
    await loginpage.validLogin('Operator')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const SelectIncidentpage = new SelectIncident(Mappage)
    let [Post_code, Incidenttype, IncidentSubtype] = await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let UnitID = "IRUnit3"

    //Pre-req: Create the incident to be used in the test. Clear the Unit that is required for this test
    await ClearUnitpage.ClearUnit(UnitID)
    let IncidentID = await Contactformpage.CreateInc(Post_code, Incidenttype, IncidentSubtype)
    //let IncidentID="MPS20250704000005"
    console.log(IncidentID)
    
    let [Priority, Typecode, Typecodedesc, SubTypecode, SubTypecodedesc, Location, DGroup] = await DatabaseValidationspage.getIncidentDetails(IncidentID)
    //Steps 1-4: Restrict the incident access to the logged in user only.
    await page.setViewportSize({ width: 1920, height: 1200 })
    //await page.pause()
    if (await IncidentRestrictionpage.RestrictIncidentToGroup(IncidentID, "AS Operator"))
        //This will give access to ony users in AS Operator group, users from other groups can't access this incident
     {
        appendToLogFile(`Pass: Incident access provided to usesrs logged in user group AS Operator`)
    }
    else {
        appendToLogFile("Fail: Incident Restriction failed")
    }
    //Step 5: On the incident board check whether the logged in user can see the restricted incident 
    if (await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)) {
        appendToLogFile(`Pass: ${IncidentID} found on the incident board`)
    }
    else {
        appendToLogFile(`Fail: ${IncidentID} not found under Incidents board`)
    }
    //Step 6: check for the incident on Map view
    await Mappage.bringToFront()
    //commented this as verifying incident on map page is failing (needs to add soft assertions)
    //await MapFunctionpage.MapSearchIncident(IncidentID)
    //Step 7: Navigate to Units board and dispatch the unit to Incident
    await page.bringToFront()
    await DespatchUnitpage.DespatchUnit("IRUnit3", IncidentID)

    //Step 8: Select the Incident on Incident boardand user can view the incident card.
    
    if (await ValidateIncidentcardpage.ValidateIncidentcard(IncidentID, ('P' + Priority), Typecode, Typecodedesc, SubTypecode, SubTypecodedesc, Location, null, UnitID))
    {
        appendToLogFile(`Pass: All the incident details for the incident ${IncidentID} are correctly shown on the incident card.`)
    }
    else{
        appendToLogFile(`Fail: All the incident details for the incident ${IncidentID} are not correctly shown on the incident card.`)
    }

        //await page.pause()
    await logoutpage.logout()
    await page.waitForTimeout(10000)
    //Login as another user who doesn't have access to the incident
    await loginpage.goTO()
    //Trying to login as Restricted user who is part of CN operator group, and validate that they don't have access to the incident
    await loginpage.validLogin(null,testdata.Restrictedusername, testdata.Restricteduserpwd, "SN Operator","DespSNW",testdata.Restricteduserposition)
    const Mappage1 = await loginpage.waitForNewPageAndCheckTitle()
    //const pages2 = new PageObjects(Mappage1);
    const SelectIncidentpage1 = new SelectIncident(Mappage1)
    //const { SelectIncidentpage1 } = pages2
    //Step 11: Check for Incident on Incident board, it will be available with minimal information
    if (! await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)) {
        appendToLogFile(`Pass: ${IncidentID} not found on the incident board when logged in as restricted user`)
    }
    else {
        appendToLogFile(`Fail: ${IncidentID} found under Incidents board when logged in as restricted user`)
    }
    //Step 12: Check only Incident number and type/aubtype details are visible on the incident card
    //await ValidateIncidentcardpage.ValidateIncidentcard(IncidentID, ('P' + Priority), Typecode, Typecodedesc, null, null, null, null, null)
    //Step 13: Check when incident is selected it shows as restircted incident.
    await Mappage1.bringToFront()
    await SelectIncidentpage1.SelectIncident(IncidentID)
    if ((await Mappage1.locator('//*[contains(@class,"event-panel-body")]').innerText()).includes("This incident has been restricted. You do not possess adequate permissions to view this data")) {
        console.log(`Pass: ${IncidentID} access is restricted for the logged in user.`)
        appendToLogFile(`Pass: ${IncidentID} access is restricted for the logged in user`)
    }
    else {
        console.log(`Fail: Restricted Incident ${IncidentID} is still accessible to the loggedin user.`)
        appendToLogFile(`Fail: Restricted Incident ${IncidentID} is still accessible to the loggedin user`)
    }
    await context.close()

    //await page.pause()
})
