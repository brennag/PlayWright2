// Pass - 19/09 - sometimes fails due to postcode lookup not finding address. e.g. SE15 1HQ
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_015', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, DatabaseValidationspage, CommonUtilspage, DespatchUnitpage, InvokeCommandpage, ClearUnitpage } = pages;
    appendToLogFile("==RM_Geofencing_015 - Create a Geofence and then make modifications to the Geofence and receive notifications when a new incident is created within Geofence==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    await CommonUtilspage.SwitchToMapPage();
    // Get a random postcode
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');

    // Search for the address using the postcode
    let fullAddress: string | null = null;
    let postcode: string | null = null;

    try {
        const result = await MapFunctionpage.MapSearchAddress(randomPostcode);
        fullAddress = result.fullAddress;
        postcode = result.postcode;

        console.log(`Address successfully found: ${fullAddress}`);
        console.log(`Postcode extracted: ${postcode}`);
    } catch (error) {
        console.error(`Failed to find address for postcode ${randomPostcode}: ${error}`);
        appendToLogFile(`Address lookup failed for postcode: ${randomPostcode}`);
        throw new Error("Postcode lookup failed. Test cannot proceed.");
    }

    await page.waitForTimeout(2000);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;

    appendToLogFile(`Step 1. Navigate to the map page and Select Geofences icon (top left of map view) `);
    appendToLogFile(`Step 2. Select Open editor `);
    appendToLogFile(`Step 3. Select Create Geofence`);
    appendToLogFile(`Step 4. "> Enter a unique Geofence ID, that is, a label for the geofence`);
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");

    appendToLogFile(`Step 5. Select Save Geofence`);
    appendToLogFile(`Step 6. Select Open editor `);
    appendToLogFile(`Step 7. Select a Geofence previously created from the list displayed below Create Geofence (unnecessary)`);
    appendToLogFile(`Step 8. Select Kebab icon next to Geofence selected and select edit`);
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Operator");
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    
    appendToLogFile(`Step 9. User amends the following: > Description > Line Type > Line Colour`);
    appendToLogFile(`Step 10. Select save Geofence`);
    await Geofencepage.UpdateGeofenceDescription("Updated Geofence Description");
    await Geofencepage.UpdateGeofenceStyle("Line Type", "Dashed");
    await Geofencepage.UpdateGeofenceStyle2("Line Colour", "Red");

    appendToLogFile(`Step 11.  Select Kebab icon next to Geofence selected and select edit`);
    appendToLogFile(`Step 12. Select "Notification Settings"`);
    appendToLogFile(`Step 13.  Select Incident Creation and then submit`);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Supervisor");

    await Geofencepage.closeGeofenceEditor();
    
    appendToLogFile(`Step 14. User creates a new contact within the edited Geofence created `);
    console.log(`creating incident using address: ${fullAddress}`)
    const incidentID = await CreateIncidentMappage.CreateInc(fullAddress, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal"); 
    
    appendToLogFile(`Step 15. Verify the user receives a alert/notification confirming new contact has been created in the Geofence`);    //NOTE: notificaitons are only valid for incidents not contacts
    appendToLogFile(`Step 16. User creates a new incident within the edited Geofence created `);
    appendToLogFile(`Step 17. Verify the user receives a alert/notification confirming new incident has been created in the Geofence`);
    await Geofencepage.CheckGeofenceNotification(
        "Incident",
        uniqueGeofenceName,
        incidentID
    )

    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    //Teardown / clean up
    await ClearUnitpage.ClearUnit(UnitId, incidentID); //Add , "505 - Cancel/Error", "Clearing" when function allows input
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");
});