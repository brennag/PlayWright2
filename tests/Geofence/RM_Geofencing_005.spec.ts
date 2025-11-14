import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_005', async ({ browser }) => {        
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, ChangeRolepage, CommonUtilspage, InvokeCommandpage, DespatchUnitpage, ClearUnitpage, AssignResultCodepage, ArriveUnitpage, ChangeUnitLocationpage } = pages;
    appendToLogFile("==RM_Geofencing_005 - User with access to the same Agency / Dispatch Group as user in RM-Geofencing_004 can view the Geofence and receive notifications for the existing Geofence==");
    appendToLogFile(`Step 1. Login to OnCall as user who is assigned the same Agency and dispatch group used for RM-Geofencing_004`);
    await loginpage.goTO();
    await loginpage.validLogin(
        null, 
        testdata.FCOusername,
        testdata.FCOpassword,
        'AS Operator',
        'DespASE', 
        testdata.FCOposition
    );
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { IncidentBoardSearchpage, DatabaseValidationspage, MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    
    console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode(
                '../../testdata/', 
                'LondonPostCodesInnerLondonSouthEast.csv', 
                'AS'
            );
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode(
                '../../testdata/', 
                'LondonPostCodesInnerLondonNorthWest.csv', 
                'SE'
            );
    await page.waitForTimeout(2000);
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-AS");
    await Geofencepage.CreateGeofenceShape("polygon");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    appendToLogFile(`Step 2. Select existing Geofence created in RM-Geofencing_004 and edit the colour of the Geofence via Geofence editor`);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.UpdateGeofenceDescription("Updated Geofence Description");
    await Geofencepage.UpdateGeofenceStyle2("Fill Colour", "Green");
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Operator");
    await Geofencepage.closeGeofenceEditor();
    appendToLogFile(`Step 3. Create an incident with a location within the Geofence created via the Create Contact Form `);
    const incidentID = await CreateIncidentMappage.CreateInc(
        randomPostcode, 
        "Test Caller", 
        "A01 - Anti Social Behaviour (ASB) - Personal"
    );
    await Geofencepage.CheckGeofenceNotification(
        "Incident",
        uniqueGeofenceName,
        incidentID
    ) 
    CommonUtilspage.SwitchToContactPage();

    appendToLogFile(`Step 4. Dispatch a unit to the incident within the Geofence and verify a notification is triggered`);
    await DespatchUnitpage.DespatchUnit(UnitId, incidentID);

    appendToLogFile(`Step 7. Verify the notifications triggered Incident created within a geofence / Unit entering a geofence / Unit leaving a geofence`);

    await ArriveUnitpage.ArriveUnit(UnitId, incidentID);
    await Geofencepage.CheckGeofenceNotification(
        "entered",
        uniqueGeofenceName,
        undefined,
        UnitId
    ) 
    appendToLogFile(`Step 5. Move the unit from the incident within the Geofence and verify a notification is triggered`);
    appendToLogFile(`Step 6. Select Notifications icon top right of screen (Bell icon)`);
    await ChangeUnitLocationpage.changeUnitLocation(UnitId, randomPostcode2);
    await Geofencepage.CheckGeofenceNotification(
        "exited",
        uniqueGeofenceName,
        undefined,
        UnitId
    ) 
    await ClearUnitpage.ClearUnit(
        UnitId, 
        incidentID
    );
    await AssignResultCodepage.AssignResultCodes(
        incidentID,
        'P02 - Alarm - Central Station',
        'No crime - No offences',
        '204 - Inconsiderate Behaviour - Squatting',
        '505 - Cancel/Error'
    );
    appendToLogFile('Result Code Assigned to Incident');
    await CommonUtilspage.SwitchToMapPage();
    //Teardown / clean up
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    
    await ChangeRolepage.changerole(
        "AS Supervisor (BCU - AS - Despatch Enhanced)",
        "SupASE"
    );
    await loginpage.waitForNewMapPageAfterRoleChange();
    await CommonUtilspage.SwitchToContactPage();
    await CommonUtilspage.navigateToTab('Incidents');
    await CommonUtilspage.navigateToTabButton('Ready to Close');  
    await IncidentBoardSearchpage.incidentboardsearch('Ready to Close', incidentID);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");
});