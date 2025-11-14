//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import BCURoles from '../../testdata/BCURoles.json';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';

test("D-UB-001 - Unit Board for Users", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage}=pages;
    await loginpage.goTO()
    // await loginpage.validLogin(null,testdata.FCOusername,testdata.FCOpassword,'First Contact Operator','FCO 2 Screen','101011/FCO1')
    await loginpage.validLogin('Operator')
    await loginpage.waitForNewPageAndCheckTitle()
    await CommonUtilspage.SwitchingTabs('Units').click()
    // const rawData = fs.readFileSync('../../testdata/BCURoles.json', 'utf-8'); 
    // const data = JSON.parse(rawData);
    await page.waitForTimeout(10000); 
    
    // const UnitsBoardColumnsArray = data.UnitsBoardColumns;
    let found=true;
    const UnitsBoardColumnsArray: string[] = BCURoles.UnitsBoardColumns;
    const ExpectedColumnCount = UnitsBoardColumnsArray.length;
    console.log(`Expected Column Count is '${ExpectedColumnCount}'`);
    const ActualColumnsLocator = page.locator(`//*[@class="grid-column-header "]`);
    const ActualColumnCount = await ActualColumnsLocator.count();
    console.log(`Actual Column Count is '${ActualColumnCount}'`);
    if (ActualColumnCount == ExpectedColumnCount) {
        for (let i = 0; i < ActualColumnCount; i++) {
            const ExpectedColumnName = UnitsBoardColumnsArray[i];
            const ActualColumnName = await ActualColumnsLocator.nth(i).innerText();
            if (ActualColumnName == ExpectedColumnName) {
                console.log(`Units board column ${i + 1} is displayed as '${ActualColumnName}'`);
            } else {
                found = false;
                console.log(`Fail: Units board column ${i + 1} is displayed as '${ActualColumnName}', expected column is '${ExpectedColumnName}'`);
            }
        } 
    } else {
        console.log(`Fail: Actual Column count is different than the expected column count`);
    }
    if(found){
        appendToLogFile(`Pass: Columns correctly displayed in Unit board`)
    }
    else{
        appendToLogFile(`Fail: Columns not correctly displayed in unit board`)
    }
    await context.close()
}
)
