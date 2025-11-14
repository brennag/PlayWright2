import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_004', async ({ browser }) => {

    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, Contactformpage } = pages;
    appendToLogFile("==MAP_ 004 - User will be able to search for locations with various attributes==");
    
    appendToLogFile(`Step 1. Logon to OnCall Despatch as a First Contact workspace and select Create Contact tab to display the Contact information form `);
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'First Contact Operator','FCO 2 Screen', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', "AS");
    const randomPostcode2 = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', "AS");
    
    appendToLogFile(`Step 2. Start entering an address in the Location Information field and select the correct location from drop down list `);
    const Contact_ID = await Contactformpage.createcontact(
        randomPostcode, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    await page.waitForTimeout(2000);
    await CommonUtilspage.SwitchToMapPage(); 
    await MapFunctionpage.MapSearchIncident(Contact_ID);
    
    appendToLogFile(`Step 7. Select the search icon above the layers icon`);  //NOTE out of sequence to avoid unnecessary event creation
    
    appendToLogFile(`Step 8. Enter various locations within the search field and select correct location from list displayed `);
    appendToLogFile(`Step 3. Clear the previous location information and enter a Postcode and select the correct location from the drop down list`);
    await Contactformpage.ChangeContactAddress(randomPostcode2);
    appendToLogFile("PostCode Set and searched");
    await page.waitForTimeout(2000);  
    await CommonUtilspage.SwitchToMapPage();   
    const EN = await MapFunctionpage.mapCoordinatesEN(context);
    const LL = await MapFunctionpage.mapCoordinatesLL(context);
    await CommonUtilspage.SwitchToContactPage();
    
    appendToLogFile(`Step 4. Clear the previous location information and enter a Lat/Long `);
    await Contactformpage.ChangeContactAddress(LL);
    appendToLogFile("Longitude and Latitude Set and searched, Address field verified");
    await page.waitForTimeout(2000);
    await CommonUtilspage.SwitchToMapPage(); 
    
    appendToLogFile(`Step 7. Select the search icon above the layers icon`); //Note: out of sequence to avoid unnecessary event creation
    appendToLogFile(`Step 8. Enter various locations within the search field and select correct location from list displayed `);
    await MapFunctionpage.MapSearchIncident(Contact_ID);
    appendToLogFile(`Incident '${Contact_ID}' displayed on the map`);
    await CommonUtilspage.SwitchToContactPage();
    
    appendToLogFile(`Step 5. Clear the previous location information and enter an Eastings & Northings and select verify`);
    await Contactformpage.ChangeContactAddress(EN);
    appendToLogFile("Eastings Northings Set and searched");
    await page.waitForTimeout(2000);
    await CommonUtilspage.SwitchToMapPage(); 
    
    appendToLogFile(`Step 7.Select the search icon above the layers icon`);  //NOTE: out of sequence to avoid unnecessary event creation

    appendToLogFile(`Step 8. Enter various locations within the search field and select correct location from list displayed `);
    await MapFunctionpage.MapSearchIncident(Contact_ID);
    appendToLogFile(`Incident '${Contact_ID}' displayed on the map`);
    await CommonUtilspage.SwitchToContactPage();
    await page.waitForTimeout(2000);
    
    appendToLogFile(`Step 6. Clear the previous location information and enter PAD or RNLI Teddington and select the correct location from the drop down list`);  //NOTE: Commonplace names such as RNLI Teddington or PAD do not currently work on MPS 
    //TODO - finish script with Step 6 location information
    appendToLogFile("Script Map_004 completed successfully.");
    await context.close();
});