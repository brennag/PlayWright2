import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('GC-001', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, Contactformpage } = pages;
    appendToLogFile('==GC-001 - Location search using MPS provided gazetteer service - Eastings & Northings==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await CommonUtilspage.SwitchToMapPage();
    //search location on the map
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    //obtain Eastings and Northings from the map
    const EN = await MapFunctionpage.mapCoordinatesEN(context);
    //create contact using Eastings and Northings
    //Step 1. User navigates to create contact/incident form and start creating the contact/incident
    await CommonUtilspage.SwitchToContactPage();
    //Step 2. User starts populating location field with Eastings and Northings. 
    // System searches for the address based on the northings and eastings and shows the result of the search
    await Contactformpage.createcontact(
        EN, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    appendToLogFile("Script GC-001 completed successfully.");
    await context.close();
});

