//RM-MP-004: Search resources/persons using their skill set

import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data2.json';
import { appendToLogFile } from "../testlogs.ts";
import { PageObjects } from '../../pageobjects/PageObjects.ts'

test('RM-MP-004', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Whopage } = pages;
    appendToLogFile('==RM-MP-004: Search resources/persons using their skill set==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    // selet an active unit to query from DB
    //const unitID = await DatabaseValidationspage.FindUnitByStatus(0, 'AS');
    //Search for a resource/personnel using the skill set. Say "Traffic Officer" / "DC"
    const unitID = "AD1";
    await Whopage.OpenWhoSearchDialog();
    
    appendToLogFile("Script RM-MP-004 completed successfully.");
    await context.close();
});

