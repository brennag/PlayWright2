//Reviewed and run successfully - 08/09/2025

import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_004_011_015', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, InvokeCommandpage, ClearUnitpage, DespatchUnitpage, ChangeUnitLocationpage, ArriveUnitpage } = pages;
    appendToLogFile("==RM_Geofencing_004 - Authorised user creates a circle Geofence via the Geofence Editor against a selected geographical area and assigns Geofence to agency & dispatch group and receives Geofence notifications (standard operational policing)==");
    appendToLogFile("==RM_Geofencing_011 - Create Geofence via circle shape and configure rule to alert control room of units entering  the Geofence==");
    appendToLogFile("==RM_Geofencing_015 - Create a Geofence and then make modifications to the Geofence and receive notifications when a new incident is created within Geofence==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage, DatabaseValidationspage } = pages2
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    await page.waitForTimeout(2000);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    appendToLogFile(`Step 1. Navigate to the map page and Select Geofences icon (top left of map view) `);
    appendToLogFile(`Step 2. Select Open editor `);
    appendToLogFile(`Step 3. Select Create Geofence`);
    appendToLogFile(`Step 4. > Enter a unique Geofence ID, that is, a label for the geofence`);
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("circle");
    
    appendToLogFile(`Step 5. Select Save Geofence`);
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    
    appendToLogFile(`Step 6. Select more options icon for the Geofence created `);
    appendToLogFile(`Step 7. Select Notification Settings`);
    appendToLogFile(`Step 8. Select the notify users selections as follows: Incident Creation / Unit Enter / Unit Exit`);
    appendToLogFile(`Step 9. Select User Group AS in the Recipients (Enter User Group)`);
    appendToLogFile(`Step 10. Select the following for Notify Units: Unit Enter / Unit Exit / Matching Agency / Dispatch Group `);
    appendToLogFile(`Step 11. Select Geofence Unit Message dropwdown - Select 'Default Entry/Exit option' and select Get Message Content `);     // Note: this method produces the default message format
    appendToLogFile(`Step 12. Enter a warning message in the Incident Creation - Warning message field.`);     // Note: this message gets triggered when a user creates an incident within the Geofence created.
    appendToLogFile(`Step 13. Select Submit to submit the Geofence notification settings`);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Operator");
    await Geofencepage.closeGeofenceEditor();

    appendToLogFile(`Step 14. Create an incident with a location within the Geofence created via the Create Contact Form and verify a notification is triggered`);
    appendToLogFile(`Step 15. Select Close to close the warning message`); //Note: NOT REQUIRED AS SELF DISMISSED
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await Geofencepage.CheckGeofenceNotification(
        "Incident",  // base keyword
        undefined,   // geofence ID (skip checking)
        incidentID   // incident ID
    );
    await CommonUtilspage.SwitchToContactPage();

    appendToLogFile(`Step 16. Dispatch a unit to the incident within the Geofence and verify a notification is triggered`);
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    console.log(`Unit ${UnitId} despatched to incident ${incidentID}`);

    appendToLogFile(`Step 17. Move the unit from the incident within the Geofence and verify a notification is triggered`);
    appendToLogFile(`Step 18. Select Notifications icon top right of screen (Bell icon)`);
    appendToLogFile(`Step 19. Verify the notifications triggered for the following are displayed > Incident created within a geofence > Unit entering a geofence > Unit leaving a geofence `);      //NOTE - THIS STEP IS UNNECESSARY AS PLAYWRIGHT SCRIPT IS CHECKING EXISTENCE OF NOTIFICATIONS EVERYWHERE
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, randomPostcode2);
    await Geofencepage.CheckGeofenceNotification(
        "exited",           // base keyword
        uniqueGeofenceName,  // geofence ID
        undefined          // incident ID
    );

    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    console.log(`Unit ${UnitId} arrived at incident ${incidentID}`);
    await Geofencepage.CheckGeofenceNotification(
        "entered",           // base keyword
        uniqueGeofenceName,  // geofence ID
        undefined,          // incident ID
        UnitId               // unit ID
    );
    
    //Teardown / clean up
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    await CommonUtilspage.SwitchToMapPage();  
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");

});