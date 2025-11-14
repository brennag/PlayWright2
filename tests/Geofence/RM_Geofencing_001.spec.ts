import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_001', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==RM_Geofencing_001 - Authorised user creates a polygon Geofence via the  Geofence Editor against a selected geographical area indicating a police cordon==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage } = pages2
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    await page.waitForTimeout(2000);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    appendToLogFile(`Step 1. Navigate to the map page and Select Geofences icon (top left of map view) `);
    appendToLogFile(`Step 2. Select Open editor `);
    appendToLogFile(`Step 3. Select Create Geofence`);
    appendToLogFile(`Step 4. "> Enter a unique Geofence ID, that is, a label for the geofence`);
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDGs("Despatch Groups", ["MPS-AS", "MPS-AW", "MPS-WA"]);
    await Geofencepage.CreateGeofenceShape("polygon");
    appendToLogFile(`Step 5. Select Save Geofence`);
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await page.waitForTimeout(2000);
    //Teardown / clean up
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await context.close();
    appendToLogFile("Script completed successfully.");
});