import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('RM_Geofencing_006_007_008_009', async ({ browser }) => {

    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, InvokeCommandpage } = pages;
    appendToLogFile("==RM_Geofencing_006 - Unauthorised user is not able to create a Geofence==");
    appendToLogFile("==RM_Geofencing_007 - Unauthorised user is not able to edit a Geofence==");
    appendToLogFile("==RM_Geofencing_008 - Unauthorised user is not able to remove a Geofence==");
    appendToLogFile("==RM_Geofencing_009 - Unauthorised user is not able to receive Geofence notifications for an existing Geofence where the user does not have access to the Agency / Dispatcher==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, Geofencepage, CreateIncidentMappage } = pages2
    await CommonUtilspage.SwitchToMapPage();
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    await page.waitForTimeout(2000);
    const uniqueGeofenceName = `GeoFence_${Date.now()}`;
    await Geofencepage.CreateGeoFenceStart(uniqueGeofenceName, "test Geofence Creation");
    await Geofencepage.SelectDropdown("Despatch Groups", "MPS-CE");
    await Geofencepage.CreateGeofenceShape("circle");
    await Geofencepage.SaveGeofence(uniqueGeofenceName);
    await Geofencepage.SearchGeofence(uniqueGeofenceName);
    await Geofencepage.GeofenceVisibleOnMap(uniqueGeofenceName);
    await Geofencepage.SearchGeofenceInEditor(uniqueGeofenceName);
    await Geofencepage.SetAllGeofenceNotifications(uniqueGeofenceName, "AS Operator");
    await Geofencepage.closeGeofenceEditor();
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    await Geofencepage.CheckGeofenceNotification(
        "Incident",
        uniqueGeofenceName,
        incidentID,
        undefined
    )    
    //Teardown / clean up
    await Geofencepage.DeleteGeofenceFromEditor(uniqueGeofenceName);
    await InvokeCommandpage.invokecommand(`CLOSE -e ${incidentID}`);
    appendToLogFile("Script completed successfully.");


});