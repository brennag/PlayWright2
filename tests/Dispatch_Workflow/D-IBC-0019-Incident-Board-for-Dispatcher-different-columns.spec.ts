//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import BCURoles from '../../testdata/BCURoles.json';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
//const { chromium } = require('playwright');
// Define interface for test data
// interface TestData {
//     Username: string;
//     Password: string;
//     ActualColumnCount: string;
// }
test("D-IBC-0019 - Incident Board for Dispatcher - different columns", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage}=pages;
    await loginpage.goTO()
    // await loginpage.validLogin(null,testdata.FCOusername,testdata.FCOpassword,'First Contact Operator','FCO 2 Screen','101011/FCO1')
    // await loginpage.validLogin('Operator')
    await loginpage.validLogin('Operator')
    await loginpage.waitForNewPageAndCheckTitle()
    await CommonUtilspage.SwitchingTabs('Incidents').click()
    await page.waitForTimeout(10000);
    // --- Incidents Tab Columns Validation ---
    const ColumnHeaderLocator = page.locator('//*[contains(@class, "EventsListColumn_title")]');
    const ActualColumnCount = await ColumnHeaderLocator.count();
    console.log(ActualColumnCount)
    //await page.pause()
    //const fullText = "Unassigned (30)";
    for (let i = 0; i < ActualColumnCount; i++) {
        let FullColumnName = await ColumnHeaderLocator.nth(i).innerText();
        const match = FullColumnName.match(/^(.*?)\s*\(\d+\)/);
        const ActualColumnTitle = match ? match[1] : FullColumnName;
        console.log(ActualColumnTitle);
        console.log(`Column ${i + 1}: ${ActualColumnTitle}`);
        // Use regex to find the number inside the parentheses
        const match1 = FullColumnName.match(/\((\d+)\)/);
        const IncidentCount = match1 ? match1[1] : null;
        console.log(`Incident Count in the column ${ActualColumnTitle} is: ${IncidentCount}`);
        appendToLogFile(`Incident Count in the column ${ActualColumnTitle} is: ${IncidentCount}`)
    }
    await context.close()
})      
