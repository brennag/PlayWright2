import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('GC-002', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, Contactformpage } = pages;
    appendToLogFile('==GC-002 - Location search using MPS provided gazetteer service - Address==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await CommonUtilspage.SwitchToMapPage();
    //search location on the map
    const addressResult = await MapFunctionpage.MapSearchAddress(randomPostcode);
    const fullAddress = addressResult.fullAddress;
    //create contact
    //Step 1. User navigates to create contact/incident form and start creating the contact/incident
    await CommonUtilspage.SwitchToContactPage();
    //Step 2. In the location field user starts typing the address
    await Contactformpage.createcontact(
        fullAddress, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    appendToLogFile("Script GC-002 completed successfully.");
    await context.close();
});

