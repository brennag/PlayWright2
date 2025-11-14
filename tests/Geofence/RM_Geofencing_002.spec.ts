//Reviewed and run successfully - 04/09/2025

import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_002', async ({ browser }) => {    
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==RM_Geofencing_002 - Authorised user is able to update/modify a Geofence via Geofence Editor==");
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
    await page.pause()
    await Geofencepage.CreateGeofenceShape("circle");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);    
    appendToLogFile(`Step 3. Select a Geofence previously created from the list displayed below Create Geofence`);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    appendToLogFile(`Step 4. Select more options icon next to Geofence selected and select edit`);
    appendToLogFile(`Step 5. User amends the following: > Description > Line Type > Line Colour`);
    await Geofencepage.UpdateGeofenceDescription("Updated Geofence Description");
    await Geofencepage.UpdateGeofenceStyle("Line Type","Dashed");
    await Geofencepage.UpdateGeofenceStyle2("Line Colour","Red");
    await Geofencepage.UpdateGeofenceStyle2("Fill Colour","Green");
    await Geofencepage.UpdateGeofenceStyle3("Fill Type","Pattern");
    await Geofencepage.UpdateGeofenceStyle4("Fill Pattern","hatch5");
    appendToLogFile(`Step 6. Select save Geofence `);
    await Geofencepage.closeGeofenceEditor();
    appendToLogFile(`Step 7. Select Geofences editor icon on map`);
    appendToLogFile(`Step 8. Select the Geofence created from dialog and change the opacity from 100% to 0% `);
    await Geofencepage.SetOpacityLevelWithKeyboard(uniqueGeofenceName, 0);   
    //Teardown / clean up
    await Geofencepage.OpenGeofenceEditor();
    await page.waitForTimeout(2000);
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await context.close();
    appendToLogFile("Script completed successfully.");
});