//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { SearchComments } from '../../pageobjectsJS/CreateContact/SearchComments';
import { IncidentBoardSearch } from '../../pageobjects/Incident/IncidentBoardSearch';
import { UnitFilters } from '../../pageobjectsJS/Unit/UnitFilters';

test("D-IBC-0018-Incident Board for Dispatcher-incidentmovesfromUnssignedstatustoAssignedstatus.spec", async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, BCURolespage,IncidentBoardSearchpage,DespatchUnitpage,MenuNavigationpage,DatabaseValidationspage, UnitFilterspage } = pages;
    await loginpage.goTO()

    //step 1:Login to OnCall and Navigate to DespASE Incidents tab and check for 'AS', 'ASE', 'ASE Assistance Requested', ASE Support', ASE Ready to Close' & 'Recent List' tabs exists
    await loginpage.validLogin('Operator')
    let Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { CreateIncidentMappage, SelectIncidentpage } = pages1
    await CommonUtilspage.SwitchingTabs('Incidents').click()
    await page.waitForTimeout(10000);
    const inputtabsList = ['AS', 'ASE', 'ASE Assistance Requested', 'ASE Support', 'ASE Ready to Close', 'Recent List'];

    const SelecttabsList = await BCURolespage.TabNameLocator.evaluateAll((tabs) =>
        tabs.map((tab) => tab.textContent)
    )
    //console.log(SelecttabsList)

    // Compare the arrays
    const missingTabs = inputtabsList.filter((tab) => !SelecttabsList.includes(tab)); // Tabs in inputtabsList but not in SelecttabsList
    const extraTabs = SelecttabsList.filter((tab) => !inputtabsList.includes(tab));  // Tabs in SelecttabsList but not in inputtabs
    const matchingTabs = inputtabsList.filter((tab) => SelecttabsList.includes(tab));
    // Log the results
    console.log('Matching Tabs:', matchingTabs);
    appendToLogFile(`Pass: Matching Tabs: ${matchingTabs}`)
    console.log('Missing Tabs:', missingTabs); // Tabs expected but not found
    if (missingTabs.length > 0)
    {
    appendToLogFile (`Fail: Missing Tabs on the Incidents board are: ${missingTabs}`)}
    else{
        appendToLogFile(`Pass: All columns are present`)}
    //await page.pause()
    //step 2: Navigate to AS sub tab and check for the default columns - 'Unassigned', 'Assigned', 'Awaits Tasking', 'Desp Awaiting Review'

    const inputcolumnsList = ['Unassigned', 'Assigned', 'Awaits Tasking', 'Desp Awaiting Review'];

    const selectcolumnsList = await BCURolespage.ColumnHeaderLocator.evaluateAll((tabs) =>
        tabs.map((tab) => tab.textContent.replace(/\(\d+(\/\d+)?\)/g, '').trim()) // Remove both (10) and (10/9)
    );

    // Debugging: Log the contents of selectcolumnsList to verify it is populated correctly
    console.log('Select Columns List:', selectcolumnsList);

    // Find matching columns
    const matchingColumns = inputcolumnsList.filter((column) => selectcolumnsList.includes(column));

    // Find missing columns (in inputcolumnsList but not in selectcolumnsList)
    const missingColumns = inputcolumnsList.filter((column) => !selectcolumnsList.includes(column));

    // Find extra columns (in selectcolumnsList but not in inputcolumnsList)
    const extraColumns = selectcolumnsList.filter((column) => !inputcolumnsList.includes(column));

    // Log the results
    console.log('Matching Columns:', matchingColumns); // Columns present in both lists
    appendToLogFile(`Pass: Matching Columns are: ${matchingColumns}`)
    if (missingColumns.length > 0)
    {console.log('Missing Columns:', missingColumns);
        appendToLogFile (`Fail: Columns missing are: ${missingColumns}`)
    }
      // Columns expected but not found
      if (extraColumns.length > 0)
      {
    console.log('Extra Columns:', extraColumns);      // Columns found but not expected
    appendToLogFile (`Fail: Extra columns present are - ${extraColumns}`)
    }
    await page.pause()
    // Step 3: Create any Incident in the Map tab. Incident displays in the Unassigned column in the Incidents tab. 
    await Mappage.bringToFront()
    let [PrimaryPost_code,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()

    //const IncidentID= await CreateIncidentMappage.CreateInc(PrimaryPost_code,"Test",type)
    let IncidentID = ''
    await page.bringToFront()
    if( await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID) == 'Unassigned')
    {
        appendToLogFile(`Pass: ${IncidentID} found under 'Unassigned' column.`)
    }
    else
    {
        appendToLogFile(`Fail: ${IncidentID} not found under 'Unassigned' column`)
    }
    //step 4: Dispatch a Unit to the above created Incident and check whether the incident moved from Unassigned to Assigned column or not.
    let Unit = await DespatchUnitpage.DespatchUnit(null,IncidentID)
    if( await IncidentBoardSearchpage.incidentboardsearch(null, IncidentID) == 'Assigned')
    {
        appendToLogFile(`Pass: ${IncidentID} found under 'Assigned' column.`)
    }
    else
    {
        appendToLogFile(`Fail: ${IncidentID} not found under 'Assigned' column`)
    }
    //Step 5: Click on hamburger menu , Unit -> Assignment -> select Queue Incident. Select another assigned unit and the incident just created and click on Submit.
    await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Unit','Assignment','Queue','Queue Incident')
    //get any other unit which is already dispatched to an incident
    //const {UnitID1, UnitType} = await DatabaseValidationspage.FindUnitByStatus(7,'AS')

    const { UnitId , UnitType } = await DatabaseValidationspage.FindUnitByStatus(7, "AS");
    console.log (UnitId);
    await CommonUtilspage.SelectDropdownValueinDialog("Queue Incident","(LBL_QueueIncident_UnitID)",UnitId)
     await CommonUtilspage.SelectDropdownValueinDialog("Queue Incident","(LBL_QueueIncident_IncidentID)",IncidentID)
     await page.locator(`//*[text()='Submit']`).click()
     await UnitFilterspage.ApplyingFilterByUnitID(UnitId)
     await page.locator(`//*[contains(@class, "QueuedEventsCount_queued-events-count")]`).click()
    await page.locator(`//*[contains(@class, "QueuedEventList_transparent-button")]`)
    await context.close()
})      
