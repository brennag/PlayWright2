//RM-MP-002: Viewing additional information along with personnel details assigned to the unit using Unit Properties.

import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data2.json';
import { appendToLogFile } from "../testlogs.ts";
import { PageObjects } from '../../pageobjects/PageObjects.ts'

test('RM-MP-002', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, UnitPropertiespage, DatabaseValidationspage } = pages;
    appendToLogFile('==RM-MP-002: Viewing additional information along with personnel details assigned to the unit using Unit Properties.==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    // selet an active unit to query from DB
    const unitID = await DatabaseValidationspage.FindUnitByStatus(0, 'AS');
    await DatabaseValidationspage.GetUnitDetailsDB(unitID);
    await CommonUtilspage.SwitchToContactPage();
    await UnitPropertiespage.unitProperties(unitID);
    
    appendToLogFile("Script RM-MP-002 completed successfully.");
    await context.close();
});

