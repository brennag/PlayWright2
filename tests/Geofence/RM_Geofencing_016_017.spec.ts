//Pass - 19/09
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_016_017', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, DatabaseValidationspage, CommonUtilspage, DespatchUnitpage, ClearUnitpage, InvokeCommandpage } = pages;
    appendToLogFile("==RM_Geofencing_016 - Incident closure requests in OnCall linked to a Geofence where the Geofence hasn't been closed==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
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
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Operator");
    await Geofencepage.closeGeofenceEditor();
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await Geofencepage.CheckGeofenceNotification(
        "Incident",  // base keyword
        undefined,   // geofence ID (skip checking)
        incidentID   // incident ID
    );    
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    //Teardown / clean up
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    appendToLogFile("Script completed successfully.");
});