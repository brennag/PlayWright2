//TODO - Reorder steps into correct order.
//Finish script at bottom - keeps crashing after changing role
import { test, expect, Page, BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from '../testlogs.js'; // Removed `.ts` extension for compatibility
import { PageObjects } from '../../pageobjects/PageObjects.js';
import { openSideMenu, openAdminView } from '../../pageobjects/General/Admin';

test('Map_010', async ( {browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`);

    // Open a new browser context and page
    const context = await browser.newContext();
    const page = await context.newPage();

    // Initialize page objects
    const pages = new PageObjects(page);
    const { loginpage, UnitFilterspage, CommonUtilspage, MenuNavigationpage, DatabaseValidationspage, ChangeRolepage, Adminpage } = pages;

    console.log("==MAP_010 - User will be able to search for locations with various attributes==");
    // Login
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);

    // Wait for the new page and initialize map-related page objects
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage);
    const { MapFunctionpage } = pages2;

    // Fetch data from the database - Need to collect data from units and incidents / events to check in units board
    const data = await DatabaseValidationspage.DBGetUnitAndIncidentData();
    if (!data || data.length === 0) {
        throw new Error('Database query returned no results');
    }

    // Extract database fields with null checks
    const DB_UnitId = data[0] || null;
    const DB_Status = data[1] || null;
    const DB_StatusChangeTime = data[2] || null;
    const DB_AssignedAgencyEventId = data[3] || null;
    const DB_Beat = data[4] || null;
    const DB_DispatchGroup = data[5] || null;
    const DB_UnitType = data[6] || null;
    const DB_Location = data[7] || null;
    const DB_AgencyEventId = data[8] || null;
    const DB_AgencyEventTypeCode = data[9] || null;
    const DB_AgencyEventSubtypeCode = data[10] || null;

    // Log extracted data, set up re-usable id's so we can search them in the units board.
    console.log('DB_UnitId:', DB_UnitId);
    console.log('DB_Status:', DB_Status);  //Need conversion table
    console.log('DB_StatusChangeTime:', DB_StatusChangeTime);  // Will need to convert this time to match app
    console.log('DB_AssignedAgencyEventId:', DB_AssignedAgencyEventId);
    console.log('DB_Beat:', DB_Beat);
    console.log('DB_DispatchGroup:', DB_DispatchGroup);
    console.log('DB_UnitType:', DB_UnitType);
    console.log('DB_Location:', DB_Location);
    console.log('DB_AgencyEventId:', DB_AgencyEventId);
    console.log('DB_AgencyEventTypeCode:', DB_AgencyEventTypeCode);
    console.log('DB_AgencyEventSubtypeCode:', DB_AgencyEventSubtypeCode);

    // Apply filters in the Units tab
    appendToLogFile(`Step 1. Dispatcher selects Units tab`);
    CommonUtilspage.SwitchingTabs('Units');
    appendToLogFile("Unit Board page displayed");
    
    appendToLogFile(`Step 2. Verify the dispatcher can filter and sort the unit board using the following attributes and view the respective filtered information correctly `);
    /*
    Unit ID
    Status
    Timer
    Time in Status (In the format hh:mm) 
    Type
    Sector
    Incident
    Current Location
    Queue (Dispatch Assign)
    Dispatch group
    Staging Area (MPS terminology : RVP)
    Personnel Skills
    Incident Type
    Incident Subtype
    Geofence
    */
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'], [[DB_UnitId]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'], [[DB_Status]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Type'], [[DB_UnitType]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Current Location'], [[DB_Location]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Despatch Group'], [[DB_DispatchGroup]]);
    //TODO incorporate when available
    //await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Geofence'], [['XYZ']]);  //have to move unit into available geofence first
    //await UnitFilters.ApplyingMultipleFiltersInUnitsTab(['Rvp'], [['ASE']]); // No Data Found but filter would work if there were data
    //Queue (Dispatch Assign) and Personnel Skills are no longer available filters
    appendToLogFile("User can sort and filter the unit board and fields populated correctly");

    // Reset map view and validate map filters
    appendToLogFile(`Step 3. Dispatcher selects the Map tab`);
    await CommonUtilspage.SwitchToMapPage();
    appendToLogFile("Map page displayed");
    
    appendToLogFile(`Step 4. Select Map Filters icon `);
    await MenuNavigationpage.NavigatingToOptionsInMenu("Actions", "Display", "Reset Map View to Saved");

    await MapFunctionpage.clearMapFilters();
    appendToLogFile("Map Filters dialogue displayed");

    appendToLogFile(`Step 5. Check Admin workspace > Layout Manager > DespASE > Settings > Sync filters with unit & Incident board on.`);
    await ChangeRolepage.changerole(
        "Admin (ICF) (BCU ALL (WRITE) - Administrator (ICF))",
        "Admin"
    );
    await page.waitForTimeout(1000);

    await openSideMenu(page);
    const tab: Page = await openAdminView(page);
    await expect(tab).toHaveURL(/\/oncall\/Administrator$/); // waits and is resilient to versioned base
    appendToLogFile('Admin page navigation successful.');
    //Check Admin workspace > Layout Manager > DespASE > Settings > Sync filters with unit & Incident board on.
    await Adminpage.navigateMenu("UI Configuration", "Layout Manager", null)

    //requires setting a filter on each incident and unit board and ensure they persist (show the same) on the map window
    //appendToLogFile("Sync option on for both unit & incident boards and show all incidents and units displayed correctly on map when selecting Show All & Dismiss respectively")


    // Verify unit dialog on the map
    await CommonUtilspage.SwitchToMapPage();
    await MenuNavigationpage.NavigatingToOptionsInMenu("Actions", "Display", "Reset Map View to Saved");
    await MapFunctionpage.clearMapFilters();
    //Step 6. User selects Unit tab and double clicks on a unit from the board 
    //Step 7. Select Map Filters icon 
    //Step 8. User selects Unit Filtering and syncs with Unit board off
    await CommonUtilspage.SwitchingTabs('Units');
    await UnitFilterspage.ApplyingFilterByUnitID(DB_UnitId);
    await CommonUtilspage.SwitchToMapPage();
    await MapFunctionpage.verifyunidDialog(DB_UnitId);

    await CommonUtilspage.SwitchToContactPage();

    //Step 12. Dispatcher selects Units tab
    CommonUtilspage.SwitchingTabs('Units');

    //Step 13. In the Unit Search field > User enters free text detail to search and match the various columns detailed below:
    // > Unit ID
    // > Unit Type
    // > Location
    // > Status
    // > Dispatch Group
    await UnitFilterspage.SearchUnitsAndValidateColumn('Unit ID', DB_UnitId);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Status', DB_Status);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Type', DB_UnitType);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Current Location', DB_Location);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Despatch Group', DB_DispatchGroup);

    //Step 9. User double clicks on the uit from the Unit tab 
    //Step 14. Dispatcher selects a unit on the board to verify the user is directed to the map view with the unit zoomed in on
    await UnitFilterspage.findAndClickUnit(DB_UnitId);
    appendToLogFile("Unit selected and double clicked")

    //Step 7. Navigate to the map page and verify the users map view displays the unit selected from the Unit Board
    //Step 10. Verify the users map view displays the unit selected from the Unit Board
    await CommonUtilspage.SwitchToMapPage();
    const unitdialog = Mappage.locator(`//div[@id='unit-panel']`);
    await expect(unitdialog).toBeVisible();
    appendToLogFile("Unit displayed on Map view");

    //verify unit dialog contains correct unit ID
    const unitIDInDialog = Mappage.locator(`(//span[@title='${DB_UnitId}'][normalize-space()='${DB_UnitId}'])`);
    await expect(unitIDInDialog).toBeVisible();
    console.log(`Unit dialog for '${DB_UnitId}' is visible.`);

    //close the unit dialog
    const hideunitdialog = Mappage.locator(`//span[@title='Hide']`);
    await hideunitdialog.click();
    console.log('Unit dialog closed');



    // Verify unit and incident icons
    await MapFunctionpage.MapSearchUnit(DB_UnitId);
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyUnitIcon(DB_UnitId, DB_Status, DB_UnitType);
    await MapFunctionpage.verifyUnitIconID(DB_UnitId);

    //Login as a Viewer user and verify the user has read only access and cannot action anything within  the Unit Boards

    await ChangeRolepage.changerole(
        "ASU View Only Default (ASU View Only Default - Viewer)",
        "ASU"
    );
    await page.waitForTimeout(1000);

    // Wait for map page after role change
    //Step 15. Login as a Viewer user and verify the user has read only access and cannot action anything within  the Unit Boards
    const MappageAfterRoleChange = await loginpage.waitForNewMapPageAfterRoleChange();

    await CommonUtilspage.SwitchToContactPage();
    await UnitFilterspage.SearchUnitsAndValidateColumn('Unit ID', DB_UnitId);

    //TODO - validate that the readonly user cannot amend anything to do with unit
    await UnitFilterspage.ReadonlyUnitSelection(DB_UnitId);


    console.log("Script completed successfully.");
    await context.close();
});