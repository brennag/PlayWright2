//Reviewed and run successfully - 04/09/2025

import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_003', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==RM_Geofencing_003 - Authorised user is able to  remove a Geofence via Geofence Editor==");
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
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    appendToLogFile(`Step 3. Select a Geofence previously created from the list displayed below Create Geofence`);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);    
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    //Teardown / clean up
    appendToLogFile(`Step 4. Select more options icon next to Geofence selected and select delete`);
    appendToLogFile(`Step 5. Select Ok`);
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await context.close();
    appendToLogFile("Script completed successfully.");
});