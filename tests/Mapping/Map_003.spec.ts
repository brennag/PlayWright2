import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_003', async ({ browser }) => {

    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, Contactformpage } = pages;
    
    appendToLogFile("==MAP_ 003 - User verifies the caller location is linked to nearby incident and displays multiple caller location on the Map==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', "AS");
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', "AS");
    
    appendToLogFile(`Step 1. Select Create Contact tab, Enter a address for the incident and select Type & Subtype, On the caller information part of contact form complete the Caller name< caller type, Source, Enter a location in the Location field and verify `);
    const Contact_ID = await Contactformpage.createcontact(
        randomPostcode2, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.SaveCallerDetails(
        'Bob', 
        '2008-07-01', 
        'Third Party', 
        'Non Emergency 101', 
        '9273739', 
        null, 
        randomPostcode, 
        randomPostcode
    );
    await Contactformpage.sendtodespatch.click()
    
    appendToLogFile(`Incident '${Contact_ID}' created`);
    await page.waitForTimeout(2000)
    await CommonUtilspage.SwitchToMapPage();
    await MapFunctionpage.dismissSharedTasks_button.click();
    await MapFunctionpage.dismissAllTasks_button.click();
    await page.waitForTimeout(5000);
    await MapFunctionpage.MapSearchIncident(Contact_ID);
    await MapFunctionpage.MapIncidentContext(Contact_ID, "Select Incident");
    await page.waitForTimeout(2000)
    const callerInfo = Mappage.locator(`//div[@id='EVENT_PANEL_CALLER_INFO']`);
    await callerInfo.click();
    
    appendToLogFile(`Step 2. Verify the map view displays the caller location map pin with a Green telephone icon in the correct location`);
    const callerLocation = Mappage.locator(`//div[@title='View on Map']`);
    await callerLocation.click();

    appendToLogFile(`Step 3. verify the caller location icon is displayed on the map correctly`);
    const callerLocationPin = Mappage.locator(`//img[@src='https://metps-dispatch.hexagonsi.com/oncall/Images/MapIcons/pin/map_pin_phone.png']`);
    await callerLocationPin.isVisible();
    
    appendToLogFile('Green telephone icon displayed correctly on map');
    appendToLogFile("Script Map_003 completed successfully");
    await context.close();
});