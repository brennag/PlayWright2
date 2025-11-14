import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_010', async ({ browser }) => {
   appendToLogFile(`\n=======================${__filename}==========================`)
   const context = await browser.newContext();
   const page = await context.newPage();
   const pages = new PageObjects(page)
   const { loginpage, CommonUtilspage } = pages;
   appendToLogFile("==RM_Geofencing_010 - User controls the display of the geofence on their map using the Geofence Management Panel==");
   await loginpage.goTO();
   await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
   const Mappage = await loginpage.waitForNewPageAndCheckTitle();
   const pages2 = new PageObjects(Mappage)
   const { Geofencepage, CommonUtilsMappage, MapLayerspage, InvokeCommandpage } = pages2
   appendToLogFile(`Step 1. Navigate to the map page and Select Geofences icon (top left of map view) `);
   await CommonUtilspage.SwitchToMapPage();

   const uniqueGeofenceName = `GeoFence_${Date.now()}`;
   await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
   await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
   await Geofencepage.CreateGeofenceShape("polygon");
   await Geofencepage.SaveGeofence(uniqueGeofenceName);


   await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
   await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
   await Geofencepage.closeGeofenceEditor();


   //zoom in x 3
   for (let i = 0; i < 3; i++) {
      await InvokeCommandpage.invokecommand("ZOOM IN");
   }

   await Geofencepage.OpenGeofenceDialog();
   await Geofencepage.ToggleGeofence(uniqueGeofenceName, "On");

   appendToLogFile(`Step 3 .select the Opacity percentage to 0% and confirm not visible and select 100% is displayed as a solid colour`);
   await Geofencepage.SetGeofenceOpacityLevel(uniqueGeofenceName, 0);
   appendToLogFile(`Step 4. verify the geofence is not displayed on the map view`);
   const Geofence0 = await MapLayerspage.verifyGeofenceLayerOpacity("Geofences", 0);
   expect(Geofence0).toBeTruthy();
   appendToLogFile("✅ Verified that Geofence opacity correctly set to 0%");

   await Geofencepage.SetGeofenceOpacityLevel(uniqueGeofenceName, 100);
   const Geofence100 = await MapLayerspage.verifyGeofenceLayerOpacity("Geofences", 100);
   expect(Geofence100).toBeTruthy();
   appendToLogFile("✅ Verified that Geofence opacity correctly set to 100%");

   await Geofencepage.OpenGeofenceDialog();
   appendToLogFile(`Step 5. Verify the user can toggle the display of all geofences on or off.`);
   appendToLogFile(`Step 7. Set all Geofence Management panel switches to off including the individual geofence switches`);
   await CommonUtilsMappage.ToggleButton("All Geofences", "Off");
   const GeofencesOff = await MapLayerspage.verifyGeofenceLayerVisible("Geofences");
   expect(GeofencesOff).toBeFalsy();
   console.log("Geofences turned off and verified on the map");

   await CommonUtilsMappage.ToggleButton("All Geofences", "On");
   const GeofencesOn = await MapLayerspage.verifyGeofenceLayerVisible("Geofences");
   expect(GeofencesOn).toBeTruthy();
   console.log("Geofences turned off and verified on the map");

   appendToLogFile(`Step 2. Verify the user can turn individual geofences on and off`);
   await Geofencepage.ToggleGeofence(uniqueGeofenceName, "Off");
   const GeofenceisNotVisible = await MapLayerspage.verifySpecificGeofenceVisible(uniqueGeofenceName, "Off");
   expect(GeofenceisNotVisible).toBeTruthy(); // ✅ CORRECT - true means it correctly matches "Off"
   await Geofencepage.ToggleGeofence(uniqueGeofenceName, "On");
   const GeofenceisVisible = await MapLayerspage.verifySpecificGeofenceVisible(uniqueGeofenceName, "On");
   expect(GeofenceisVisible).toBeTruthy(); // ✅ CORRECT - true means it correctly matches "On"
   
   appendToLogFile(`Step 8. Select Geofence Labels switch to on and verify the switch icon is green and all labels are displayed on geofences on the map view`);
   await Geofencepage.OpenGeofenceDialog();
   await CommonUtilsMappage.ToggleButton("Geofence Labels", "Off");
   const GeofenceLabelsOff = await MapLayerspage.GeofenceLabelVisible("Geofence_");
   expect(GeofenceLabelsOff).toBeFalsy();
   
   appendToLogFile(`Step 9. Select Geofences Labels switch to on and verify the labels for the geofences are displayed on the map`);
   await CommonUtilsMappage.ToggleButton("Geofence Labels", "On");
   const GeofenceLabelsOn = await MapLayerspage.GeofenceLabelVisible("Geofence_");
   expect(GeofenceLabelsOn).toBeTruthy();
   await Geofencepage.OpenGeofenceEditor();
   //Teardown / clean up

   await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
   await context.close();
   appendToLogFile("Script completed successfully.");
});