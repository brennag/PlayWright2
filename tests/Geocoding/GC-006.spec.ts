import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('GC-006', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, ChangeRolepage, CommonUtilspage, Contactformpage } = pages;
    appendToLogFile('==GC-006 - Location search using MPS provided gazetteer service - Latitude/Longitude==')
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
    const LL = await MapFunctionpage.mapCoordinatesLL(context);
    //create contact using Eastings and Northings
    //Step 1. User navigates to create contact/incident form and start creating the contact/incident
    await CommonUtilspage.SwitchToContactPage();
    //Step 2. User types the Latitude and Longitude in the address field
    // Lat/Lon pair can be entered into the address field as LL(Lat,Lon) e.g. 
    // LL(51.519733,-0.126946) and remove any space characters if copy/pasting from somewhere.
    await Contactformpage.createcontact(
        LL, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    appendToLogFile("Script GC-006 completed successfully.");
    await context.close();
});

