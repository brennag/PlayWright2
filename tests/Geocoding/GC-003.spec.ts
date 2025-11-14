import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('GC-003', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage } = pages;
    appendToLogFile('==GC-003 - Location search using MPS provided gazetteer service - Postcode==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    //Step 1. User navigates to create contact/incident form and start creating the contact/incident
    //Step 2. User type the postcode in the address field
    await Contactformpage.createcontact(
        randomPostcode, 
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    appendToLogFile("Script GC-003 completed successfully.");
    await context.close();
});

