import { test, expect, Page, BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from '../testlogs.js';
import { PageObjects } from '../../pageobjects/PageObjects.js';
import { openSideMenu, openAdminView } from '../../pageobjects/General/Admin';

test('Map_010', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`);

    const context = await browser.newContext();
    const page = await context.newPage();

    // Initialize page objects for initial page
    let pages = new PageObjects(page);
    let { loginpage, UnitFilterspage, CommonUtilspage, MenuNavigationpage, DatabaseValidationspage, ChangeRolepage, Adminpage } = pages;

    console.log("==MAP_010 - User will be able to search for locations with various attributes==");
    
    // Login
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);

    // Wait for the new page after login and initialize map-related page objects
    let Mappage = await loginpage.waitForNewPageAndCheckTitle();
    let pages2 = new PageObjects(Mappage);
    let { MapFunctionpage } = pages2;

    // Fetch data from the database
    const data = await DatabaseValidationspage.DBGetUnitAndIncidentData();
    if (!data || data.length === 0) {
        throw new Error('Database query returned no results');
    }
    
    /*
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

    console.log('DB_UnitId:', DB_UnitId);
    console.log('DB_Status:', DB_Status);
    console.log('DB_StatusChangeTime:', DB_StatusChangeTime);
    console.log('DB_AssignedAgencyEventId:', DB_AssignedAgencyEventId);
    console.log('DB_Beat:', DB_Beat);
    console.log('DB_DispatchGroup:', DB_DispatchGroup);
    console.log('DB_UnitType:', DB_UnitType);
    console.log('DB_Location:', DB_Location);
    console.log('DB_AgencyEventId:', DB_AgencyEventId);
    console.log('DB_AgencyEventTypeCode:', DB_AgencyEventTypeCode);
    console.log('DB_AgencyEventSubtypeCode:', DB_AgencyEventSubtypeCode);

    //Step 1. Dispatcher selects Units tab
    await CommonUtilspage.SwitchingTabs('Units');
    appendToLogFile("Unit Board page displayed");
    
    //Step 2. Verify the dispatcher can filter and sort the unit board using the following attributes 
    // and view the respective filtered information correctly:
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
   /*
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'], [[DB_UnitId]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'], [[DB_Status]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Type'], [[DB_UnitType]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Current Location'], [[DB_Location]]);
    await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Despatch Group'], [[DB_DispatchGroup]]);
    appendToLogFile("User can sort and filter the unit board and fields populated correctly");

    // Step 3. Dispatcher selects the Map tab
    await CommonUtilspage.SwitchToMapPage();
    appendToLogFile("Map page displayed");
    
    // Step 4. Select Map Filters icon and reset view
    await MenuNavigationpage.NavigatingToOptionsInMenu("Actions", "Display", "Reset Map View to Saved");
    await MapFunctionpage.clearMapFilters();
    appendToLogFile("Map Filters dialogue displayed");

    await CommonUtilspage.SwitchToContactPage();

    */
    //Step 5. Check Admin workspace > Layout Manager > DespASE > Settings > Sync filters with unit & Incident board on.
    // User selects Show All to Show All units and incidents on the map  
    // NOTE: Filter names are transient
    // User selects Dismiss and the map view is reverted back to original view
    await ChangeRolepage.changerole(
        "Admin (ICF) (BCU ALL (WRITE) - Administrator (ICF))",
        "Admin"
    );
    await page.waitForTimeout(2000); // Increased timeout for role change

    // RE-INITIALIZE PAGE OBJECTS AFTER ROLE CHANGE
    // Open side menu and get the admin tab reference
    await openSideMenu(page);
    const adminTab: Page = await openAdminView(page);
    await expect(adminTab).toHaveURL(/\/oncall\/Administrator$/);
    appendToLogFile('Admin page navigation successful.');
    
    // Re-initialize page objects for the admin tab
    const adminPages = new PageObjects(adminTab);
    const adminPageObj = adminPages.Adminpage;
    
    // Navigate in Admin workspace
    await adminPageObj.navigateMenu("UI Configuration", "Layout Manager", null);
    const WorkspaceExpander = adminTab.locator(`//button[@ng-click='lmc.toggleWorkspacePane()']`);
    const WorkspaceSelector = adminTab.locator(`(//div[@id='HxgnSelector'])`).nth(0);  //DespASE workspace
    const IncidentNotificationFilter = adminTab.locator(`(//div[@id='HxgnSelector'])`).nth(1);  //Fill with All Incidents
    const UnitNotificationFilter = adminTab.locator(`(//div[@id='HxgnSelector'])`).nth(2);  //Fill with All Units

    //Expand Workspace area
    await WorkspaceExpander.click();

    //Select workspace
    await WorkspaceSelector.fill("DespASE");

    //Select Incident Notification Filter
    await IncidentNotificationFilter.fill("ASE Incident Notifications");

    //Select Unit Notification Filter
    await UnitNotificationFilter.fill("ASE");


    await ChangeRolepage.changerole(
        "AS Operator (BCU - AS - Despatch Operator)",
        "DespASE"
    );
    // Step 6-8. Return to map functionality
    // After admin work, switch back to main workspace (may need another role change)
    // Get the active map page reference
    Mappage = await loginpage.waitForNewMapPageAfterRoleChange();
    
    // Re-initialize page objects for the new map page
    pages2 = new PageObjects(Mappage);
    MapFunctionpage = pages2.MapFunctionpage;
    CommonUtilspage = pages2.CommonUtilspage;
    UnitFilterspage = pages2.UnitFilterspage;
    MenuNavigationpage = pages2.MenuNavigationpage;
    
    await CommonUtilspage.SwitchToMapPage();
    await MenuNavigationpage.NavigatingToOptionsInMenu("Actions", "Display", "Reset Map View to Saved");
    await MapFunctionpage.clearMapFilters();
    /*
    await CommonUtilspage.SwitchingTabs('Units');
    await UnitFilterspage.ApplyingFilterByUnitID(DB_UnitId);
    await CommonUtilspage.SwitchToMapPage();
    await MapFunctionpage.verifyunidDialog(DB_UnitId);

    await CommonUtilspage.SwitchToContactPage();

    // Step 12-13. Search units and validate columns
    await CommonUtilspage.SwitchingTabs('Units');
    await UnitFilterspage.SearchUnitsAndValidateColumn('Unit ID', DB_UnitId);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Status', DB_Status);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Type', DB_UnitType);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Current Location', DB_Location);
    await UnitFilterspage.SearchUnitsAndValidateColumn('Despatch Group', DB_DispatchGroup);

    // Step 14. Select unit and verify map view
    await UnitFilterspage.findAndClickUnit(DB_UnitId);
    appendToLogFile("Unit selected and double clicked");

    await CommonUtilspage.SwitchToMapPage();
    const unitdialog = Mappage.locator(`//div[@id='unit-panel']`);
    await expect(unitdialog).toBeVisible();
    appendToLogFile("Unit displayed on Map view");

    // Verify unit dialog contains correct unit ID
    const unitIDInDialog = Mappage.locator(`(//span[@title='${DB_UnitId}'][normalize-space()='${DB_UnitId}'])`);
    await expect(unitIDInDialog).toBeVisible();
    console.log(`Unit dialog for '${DB_UnitId}' is visible.`);

    // Close the unit dialog
    const hideunitdialog = Mappage.locator(`//span[@title='Hide']`);
    await hideunitdialog.click();
    console.log('Unit dialog closed');

    // Verify unit and incident icons
    await MapFunctionpage.MapSearchUnit(DB_UnitId);
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyUnitIcon(DB_UnitId, DB_Status, DB_UnitType);
    await MapFunctionpage.verifyUnitIconID(DB_UnitId);
*/
    // Step 15. Login as Viewer user
    await ChangeRolepage.changerole(
        "ASU View Only Default (ASU View Only Default - Viewer)",
        "ASU"
    );
    await page.waitForTimeout(2000);

    // RE-INITIALIZE PAGE OBJECTS AFTER SECOND ROLE CHANGE
    Mappage = await loginpage.waitForNewMapPageAfterRoleChange();
    
    // Re-initialize all page objects for the viewer role
    pages2 = new PageObjects(Mappage);
    CommonUtilspage = pages2.CommonUtilspage;
    UnitFilterspage = pages2.UnitFilterspage;

    await CommonUtilspage.SwitchToContactPage();
    await UnitFilterspage.SearchUnitsAndValidateColumn('Unit ID', DB_UnitId);

    // Validate that the readonly user cannot amend anything
    await UnitFilterspage.ReadonlyUnitSelection(DB_UnitId);
    appendToLogFile("Verified read-only user access restrictions");

    console.log("Script completed successfully.");
    await context.close();
});