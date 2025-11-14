//passed - 23/09
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_009', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, ChangeRolepage, CommonUtilspage, InvokeCommandpage, ChangeUnitLocationpage, DespatchUnitpage, AssignResultCodepage, IncidentBoardSearchpage, ArriveUnitpage, ClearUnitpage, DatabaseValidationspage } = pages;
    appendToLogFile("==RM_Geofencing_009 - Unauthorised user is not able to receive Geofence notifications for an existing Geofence where the user does not have access to the Agency / Dispatcher==");
    appendToLogFile(`Step 1. Login as user not assigned access to  AS dispatch group`);
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    appendToLogFile(`Step 2. Navigate to the map page and Select Geofences icon (top left of map view) `);
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    appendToLogFile(`Step 3. Select the Geofence from RM_Geofencing_004 NOTE: not reusing any preused geofences to ensure independence `);
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "NE Operator");
    await Geofencepage.closeGeofenceEditor();
    await page.waitForTimeout(2000);
    appendToLogFile(`Step 3. Multiple Test user step `);
    //Note: Not necessary to use second user, notifications are universal
    appendToLogFile(`Step 4. Verify there were no notifications received when step 4 was performed`);
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await Geofencepage.AssertNoGeofenceNotification(
        "Incident",
        uniqueGeofenceName,
        incidentID,
        undefined
    );

    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    await Geofencepage.AssertNoGeofenceNotification(
        "entered",
        uniqueGeofenceName,
        incidentID,
        undefined
    );
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonEast.csv', 'AS');
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, randomPostcode2);
    await Geofencepage.AssertNoGeofenceNotification(
        "exited",
        uniqueGeofenceName,
        incidentID,
        undefined
    );
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    await AssignResultCodepage.AssignResultCodes(
        incidentID,
        'P02 - Alarm - Central Station',
        'No crime - No offences',
        '204 - Inconsiderate Behaviour - Squatting',
        '505 - Cancel/Error'
    );
    appendToLogFile('Result Code Assigned to Incident');
    //Teardown / clean up
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await ChangeRolepage.changerole("AS Supervisor (BCU - AS - Despatch Enhanced)", "SupASE");
    await CommonUtilspage.navigateToTab('Incidents');
    await CommonUtilspage.navigateToTabButton('Ready to Close');
    await IncidentBoardSearchpage.incidentboardsearch('Ready to Close', incidentID);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");
});