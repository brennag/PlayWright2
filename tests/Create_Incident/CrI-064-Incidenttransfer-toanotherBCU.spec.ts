import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { DialogOpen } from '../../pageobjects/General/DialogOpen';

test('CRI-064-IncidentTransefer to BCU', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage, IncidentBoardSearchpage, logoutpage, TransferIncidentpage,
        ChangeRolepage, DespatchUnitpage, ValidateIncidentcardpage,CommonUtilspage } = pages
    await loginpage.goTO()
    await loginpage.validLogin('Operator')
    //await loginpage.validLogin('paravapalli', 'Ingr.112233', '101/AP')
    await loginpage.waitForNewPageAndCheckTitle()
    /*let loc = 'STREET RECORD EDGAR KAIL WAY LONDON SE22 8BD'
    let IncidentType = 'T06 - Air Incident'
    let IncidentSubType = 'TQ20 - Drone'*/
    //Step 1: Create and incident and check whether it is in Unassigned column
    let [loc,IncidentType,IncidentSubType]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const IncidentID = await Contactformpage.CreateInc(loc, IncidentType, IncidentSubType)
    console.log(IncidentID)
    const Incident_status = await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)
    if (Incident_status == 'Unassigned') {
        appendToLogFile(`Pass: Incident is under Unassigned column`)
    }
    else {
        appendToLogFile('Fail: Incident is NOT moved under Unassigned column')
    }
    /*await ValidateIncidentcardpage.ValidateIncidentcard(IncidentID,"P4","T06","Air Incident",
        "TQ20","Drone","STREET RECORD EDGAR KAIL WAY LONDON SE22 8BD","AS",null)*/
    //Step 1: Need to check details on icnident card.
    await logoutpage.logout()
    await page.waitForTimeout(10000)
    //Step 2: Login as Supervisor and Transfer the incident to another BCU (in this case to AW/AWS)
    await loginpage.goTO()
    await loginpage.validLogin("Supervisor")
    await loginpage.waitForNewPageAndCheckTitle()
    await TransferIncidentpage.TransferIncident(IncidentID, "MPS", "AW", "AWS", null, "Transfer")
    //await page.pause()
    //Step 2: Check the incident is not longer available on AS incident board.
    if (! await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)) {
        appendToLogFile(`Pass: Incident is not found under AS Dgroup as it was transferred`)
    }
    else {
        appendToLogFile('Fail: Incident still underAS dgroup after transferred')
    }
    //Step 3: Login as the AW SSupervisor and check for the incident on incident board.
    await ChangeRolepage.changerole("AW Supervisor (BCU - AW - Despatch Enhanced)", "SupAWS")
    const Incident_status_after_trfr = await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)
    if (Incident_status_after_trfr == 'Unassigned') {
        appendToLogFile(`Pass: Incident is under Unassigned column`)
    }
    else {
        appendToLogFile('Fail: Incident is NOT moved under Unassigned column')
    }
    //Step 3: Despatch unit to incident
    await DespatchUnitpage.DespatchUnit(null, IncidentID)
    const Incident_status_after_dispatch = await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID)
    if (Incident_status_after_dispatch == 'Assigned') {
        appendToLogFile(`Pass: Incident is under assigned column after dispatch`)
    }
    else {
        appendToLogFile('Fail: Incident is NOT moved under assigned column after dispatch')
    }
    //Change role back to AS Supervisor, so other tests won't be impacted.
    await ChangeRolepage.changerole("AS Supervisor (BCU - AS - Despatch Enhanced)", "SupASE")
    await context.close()

})

