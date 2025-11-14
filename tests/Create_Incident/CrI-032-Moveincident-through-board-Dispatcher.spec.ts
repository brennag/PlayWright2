import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';

test('CRI-032', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, ValidateIncidentcardpage, IncidentBoardSearchpage, HoldIncidentpage, IncidentCardContextMenupage, DespatchUnitpage,
        CommonUtilspage, AcknowledgeUnitpage,DatabaseValidationspage } = pages
    await loginpage.goTO()
    await loginpage.validLogin('Operator')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages2 = new PageObjects(Mappage)
    const { SelectIncidentpage, IncidentPanelpage } = pages2

    //Step1: Send an incident for dispatch using a incident type and sub-type that will route for a manual dispatch.

    let [Post_code, Incident_Type, Incident_Sub_Type] = await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Incident_ID = await Contactformpage.CreateInc(Post_code, Incident_Type, Incident_Sub_Type)
    //let location = await Contactformpage.AttendanceLocation.inputValue()
    console.log(Incident_ID)
    //let Dgroup = await page.locator("//table[@id='agencygadgetResponse']//td[6]").textContent()
    /*let priority = await Contactformpage.priority.textContent()
    let Incident_Type_code = Incident_Type.split(' - ')[0]
    let Incident_Type_Description = Incident_Type.split(' - ')[1]
    let Incident_Sub_Type_code = Incident_Sub_Type.split(' - ')[0]
    let Incident_Sub_Type_Description = Incident_Sub_Type.split(' - ')[1]*/
    let [priority, Incident_Type_code, Incident_Type_Description, Incident_Sub_Type_code, Incident_Sub_Type_Description, location, Dgroup] = 
    await DatabaseValidationspage.getIncidentDetails(Incident_ID)
    //Validating Incident card
    if (await ValidateIncidentcardpage.ValidateIncidentcard(Incident_ID, ('P'+priority), Incident_Type_code, Incident_Type_Description, Incident_Sub_Type_code, Incident_Sub_Type_Description, location, Dgroup, null)) {
        appendToLogFile(`Pass: Incident card correctly displayed the information`)
    }
    else {
        appendToLogFile(`Fail : Incident card  NOT correctly displayed the information`)
    }
    let Incidentstatus = await IncidentBoardSearchpage.incidentboardsearch(Dgroup, Incident_ID)
    if (Incidentstatus == 'Unassigned') {
        appendToLogFile(`Pass: Incident is Unassigned just after creation`)
    }
    else {
        appendToLogFile('Fail: Incident is NOT Unassigned just after creation')
    }
    //Step2: The dispatcher sets the incident status to Held.
    await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID, 'Hold Incident')
    await HoldIncidentpage.HoldIncident(Incident_ID, '10', null, null, null)
    await page.waitForTimeout(2000)
    let Incidentstatus_after_held = await IncidentBoardSearchpage.incidentboardsearch(null, Incident_ID)
    if (Incidentstatus_after_held == 'Awaits Tasking') {
        appendToLogFile('Pass: Incident is moved to Awaits Tasking after held')
    }
    else {
        appendToLogFile(`Fail: Incident is NOT moved to Await Tasking Column`)
    }

    //Step3: The dispatcher sets the incident status to unassigned.
    await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID, 'Move to Unassigned')
    await page.waitForTimeout(2000)
    let Incident_status_after_unassigned = await IncidentBoardSearchpage.incidentboardsearch(null, Incident_ID)
    if (Incident_status_after_unassigned == 'Unassigned') {
        appendToLogFile(`Pass: Incident is Unassigned after setting the status as unassigned`)
    }
    else {
        appendToLogFile(`Pass: Incident is NOT  Unassigned after setting the status as unassigned`)
    }

    //Step4: The dispatcher assigns a unit 
    const UnitId = await DespatchUnitpage.DespatchUnit(null, Incident_ID)
    await page.waitForTimeout(2000)
    let Incident_status_after_unit_assigned = await IncidentBoardSearchpage.incidentboardsearch(null, Incident_ID)
    if (Incident_status_after_unit_assigned == 'Assigned') {
        appendToLogFile(`Pass: Incident is assigned after unit despatched`)
    }
    else {
        appendToLogFile(`Fail: Incident is NOT assigned after unit despatched`)
    }

    //Step5:The unit accepts the assignment
    if (typeof UnitId !== 'string') {
        appendToLogFile(`Fail: DespatchUnit did not return a valid UnitId`);
        return; // Exit the test if UnitId is not a string
    }
    //if (UnitId) {
        //let AssignedUnit : string = UnitId
        await AcknowledgeUnitpage.acknowledgeUnit(UnitId, Incident_ID, null, null)
        await page.waitForTimeout(2000)
        let Incident_status_after_unit_acknowledged = await IncidentBoardSearchpage.incidentboardsearch(null, Incident_ID)
        if (Incident_status_after_unit_acknowledged == 'Assigned') {
            appendToLogFile(`Pass: Incident remains assigned after unit accepts the assignment`)
        }
        else {
            appendToLogFile(`Fail: Incident is NOT assigned after unit accepts the assignment`)
        }

        appendToLogFile(`Test Passed`)
        await context.close()
    }
)