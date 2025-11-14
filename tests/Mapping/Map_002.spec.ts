import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_002', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, CommonUtilspage } = pages;
    appendToLogFile('==MAP_ 002 - User receives incoming call without location data==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');

    appendToLogFile(`Step 1. User selects the Create contat tab > User creates an incident by using the Create Contact form  `);
    appendToLogFile(`Step 2. Enter a location using the free text field and select location from drop down list displayed followed by selecting verify `);
    appendToLogFile(`Step 3. Complete Type and Subtype fields, Enter caller name, Caller Type, Source & mobile phone number, Select Send to Despatch `);
    const incidentID = await Contactformpage.createcontact(
        randomPostcode, 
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
    appendToLogFile(`Incident '${incidentID}' created`);
    await page.waitForTimeout(2000)
    await CommonUtilspage.SwitchToMapPage();
    await page.waitForTimeout(2000);
    await MapFunctionpage.MapSearchIncident(incidentID);   
    appendToLogFile(`Incident '${incidentID}' successfully found on map`);
    appendToLogFile('Script Map_002 completed successfully')
    await context.close();
});