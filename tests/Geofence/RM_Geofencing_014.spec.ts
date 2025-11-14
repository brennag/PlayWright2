import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_014', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, DatabaseValidationspage, CommonUtilspage, DespatchUnitpage, ArriveUnitpage, ClearUnitpage, InvokeCommandpage } = pages;
    appendToLogFile("==RM_Geofencing_014 - Officer enters a geofence around an armed policing operation, verify they are not assigned to or a hazardous area and messages are triggered/sent and received via police issued mobile devices.==");
    await loginpage.goTO();
    //Step 1. Note:  Geofence and incident previously created
    //  Authorised user logs in to OnCall (Potentially a Dispatcher role)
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
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);
    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    console.log(`Unit ${UnitId} arrived at incident ${incidentID}`);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    //Step 2. Navigate and locate the Geofence previously created 
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.closeGeofenceEditor();
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.RightClickOnGeofence(uniqueGeofenceName);
    //Step 3. Right click within the existing geofence area on the map and select the send message command from the menu
    await Geofencepage.SelectContextMenuOption('Message Units');
    //Step 4. Enter a custom subject  and message body, or choose from a predefined message present using the dropdown.
    //Step 5. Select the + icon and attach an attachments/media
    // > PDF document
    // Hexagon allow the folowing file types:
    // png, jpg,svg,gif,txt,wav,pdf,mp3,mp4
    // Note the following can't be tested : Leidos have only requested the follwoing types which are yet to be configured 
    // - AVI, WMV, MPEG, MPOV
    //Step 6. The following step will cover additional units to the recipient if need:
    // Type the unit or geofence sector name in the recipient field or select a unit by using the picker icon to click and add geofences
    //Step 7. Verify when selecting the picker icon it turns blue
    //Step 8. Hover over the geofence area and verify a blue outline is applied to show which one is selected.
    //Step 9. Click on the selected geofence and verify the name is added to the recipient list. 
    //Step 10. Click multiple geofence areas with the picker activated. 
    //Step 11. Select Send message 

    await Geofencepage.SendMessageToUnits(uniqueGeofenceName, UnitId, "test subject", "this is the body of the message", 'C:/Users/gbrennan/PlayWrightGB/Automated Testing/testdata/testAttach.txt');
    await Geofencepage.CheckGeofenceNotification(
        "Message sent to units", 
        uniqueGeofenceName, 
        undefined, 
        undefined
    );
    //TODO switch to message tab and check sent messages
    //Step 12. Navigate to the messages view of OnCall and verify the messages are displayed correctly
    //Step 13. Verify the photos/SMS messages have been sent to the personnel within the geofence via their police issued mobile devices
    //Teardown / clean up
    await ClearUnitpage.ClearUnit(UnitId, incidentID);
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");


});