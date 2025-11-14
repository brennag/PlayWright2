//NOTE SCRIPT IS NOT FINISHED - see step 1 for details

import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_013', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, DatabaseValidationspage, CommonUtilspage, DespatchUnitpage, ChangeUnitLocationpage, ClearUnitpage, InvokeCommandpage, ArriveUnitpage } = pages;
    appendToLogFile("==RM_Geofencing_013 - Covert incident & Covert Geofence created triggering alert notification when a covert officer deviates from an agreed route==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    await page.waitForTimeout(2000);
    appendToLogFile(`Step 1. User Creates a Covert incident by changing the BCU Routing to the Covert Team on the Create Contact Form `);      // Note - use Incident security Access for covert /restricted incident

    //TODO - restrict security access
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await CommonUtilspage.SwitchToMapPage();    

    appendToLogFile(`Step 2. Navigate to the map page and Select Geofences icon (top left of map view) `);
    appendToLogFile(`Step 3. Select Open editor`);
    appendToLogFile(`Step 4. Select Create Geofence to start creating a covert geofence`);
    appendToLogFile(`Step 5. "> Enter a unique Geofence ID, that is, a label for the geofence`);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");

    appendToLogFile(`Step 6. Select Save Geofence`);
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    
    appendToLogFile(`Step 7. Note: Notify Units is On and Use Agency/Dispatch Group is ON`);
    // TODO Dispatch a covert unit to the covert geofence and verify the covert officer receives a message/notification 
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Supervisor");
    await Geofencepage.closeGeofenceEditor();
   
    appendToLogFile(`Step 8. Dispatch a BCU unit to the covert geofence and verify the BCU officer does not receive a message/notification `);
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    await Geofencepage.CheckGeofenceNotification(
        "entered",
        uniqueGeofenceName,
        undefined,
        UnitId
    )
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, "SW1 4EL");
    await Geofencepage.CheckGeofenceNotification(
        "exited",
        uniqueGeofenceName,
        undefined,
        UnitId
    )
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    //Desptach BCU Unit to Geofence - verify notification NOT received
    //TODO - check notification NOT received
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    await Geofencepage.CheckGeofenceNotification(
        "entered",
        uniqueGeofenceName,
        incidentID,
        UnitId
    )
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, "SW1 4EL");
    await Geofencepage.CheckGeofenceNotification(
        "exited",
        uniqueGeofenceName,
        undefined,
        UnitId
    )
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    //Teardown / clean up
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");
    //Desptach BCU Unit to Geofence - verify notification NOT received
});