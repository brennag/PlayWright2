import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_012', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, DatabaseValidationspage, CommonUtilspage, DespatchUnitpage, ClearUnitpage, InvokeCommandpage, ChangeUnitLocationpage, ArriveUnitpage } = pages;
    appendToLogFile("==RM_Geofencing_012 - Create Geofence via rectangle and configure rule to alert the Supervisor of units leaving  the Geofence==");
    
    appendToLogFile(`Step 1. Login to OnCall as a Supervisor `);
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Supervisor','SupASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    await page.waitForTimeout(2000);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    
    appendToLogFile(`Step 2.  Click on Geofences and then Open Editor `);
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("rectangle");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    
    appendToLogFile(`Step 3.  Select a geofence previously created and click on the three button menu, then click on Notification Settings`);
    appendToLogFile(`Step 4.  Select the option "Unit Exit" and submit`);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Supervisor");
    await Geofencepage.closeGeofenceEditor();
    
    appendToLogFile(`Step 5.  Move the unit from the incident within the Geofence and verify a notification is triggered`);
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonEast.csv', 'AS');
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, randomPostcode2);
    
    appendToLogFile(`Step 6. Confirm a notification/alert is correctly sent to the Supervisor confirming unit has left the geofence `);
    await Geofencepage.CheckGeofenceNotification(
        "Incident",
        uniqueGeofenceName,
        incidentID,
        undefined
    )
    await Geofencepage.CheckGeofenceNotification(
        "entered",
        uniqueGeofenceName,
        undefined,
        UnitId
    )
    await Geofencepage.CheckGeofenceNotification(
        "exited",
        uniqueGeofenceName,
        incidentID,
        UnitId
    )
    await ClearUnitpage.ClearUnit(UnitId, incidentID);
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");
});