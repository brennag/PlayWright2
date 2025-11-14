//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import BCURoles from '../../testdata/BCURoles.json';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
//import { IncidentFilters } from '../../pageobjects/Incident/IncidentFilters';
//const { DatabaseValidations } = require('D:/gpoola/source/repos/NodejsConsoleApp1/pages/DatabaseValidations');
// interface TestData {
//     Username: string;
//     Password: string;
//     SearchText: string[];
// }
test("D-IBC-0020 - Incident Board - Free text filter", async ({browser}) => {
    // Launch the browser and create a new page
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage, IncidentFilterspage}=pages;
    await loginpage.goTO()
    // await loginpage.validLogin(null,testdata.FCOusername,testdata.FCOpassword,'First Contact Operator','FCO 2 Screen','101011/FCO1')
    await loginpage.validLogin('Operator')
    await loginpage.waitForNewPageAndCheckTitle()
    await CommonUtilspage.SwitchingTabs('Incidents').click()
    await page.waitForTimeout(10000);
    const SearchTextArray: string[] = BCURoles.SearchText;
    //const BCUUsersPasswordArray = data.LoginPassword;
    const SearchCount = SearchTextArray.length;
    //await page.pause()
    for (let i = 0; i < SearchCount; i++) {
        const SearchText = SearchTextArray[i];
        console.log(`Searching with text '${SearchText}'`);
        //const Filters = new IncidentFilters(page);
        await IncidentFilterspage.IncidentSearch(SearchText);
    }
    await context.close()
})
