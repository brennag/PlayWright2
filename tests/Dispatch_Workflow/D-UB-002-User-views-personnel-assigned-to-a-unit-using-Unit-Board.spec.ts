//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import BCURoles from '../../testdata/BCURoles.json';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';

test("D-UB-002", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage,DatabaseValidationspage,InvokeCommandpage,DialogOpenpage,UnitPropertiespage}=pages;

    //Step1,2:Login to OnCall Dsipatch and navigate to the Unit Board
    await loginpage.goTO()
    await loginpage.validLogin('Operator')
    await loginpage.waitForNewPageAndCheckTitle()
    const {DB_EmpID, DB_UnitID, DB_FirstName, DB_LastName } = await DatabaseValidationspage.GetUnitsWithPersonnel()
    appendToLogFile(`Details fetched from DB are: UnitID: ${DB_UnitID}`)
    await DialogOpenpage.DialogOpen("Unit Properties",`Unit Properties -u ${DB_UnitID}`)
    await page.waitForTimeout(5000)
    await UnitPropertiespage.UnitTabs("Personnel").click()
       
    //Read the content from the Employees column
    const firstElement = page.locator(`//*[contains(@ng-if, 'upers.isCurrentUnitSessionEmployee')]`).nth(0);

    // Get the text content of the first instance
    const text = await firstElement.textContent();
    console.log(text)
    //await page.pause()
    let result = '';
    if (DB_LastName == null && DB_FirstName == null)
    {
        result = DB_EmpID
    }

    else if (DB_LastName && DB_FirstName) {
        result = `${DB_LastName}, ${DB_FirstName} `;
    } else if (DB_LastName) {
  result = DB_LastName;
    } else if (DB_FirstName) {
    result = DB_FirstName;
    }
    //await page.pause()
    console.log(result)
    //await page.pause()
    if (String(text)?.trim() == String(result)?.trim())
    {
        console.log("Pass: Personnel details are shown correctly on the Unit Properties dialog.")
        appendToLogFile(`Pass: Personnel details are shown correctly on the Unit Properties dialog for the unit ${DB_UnitID}.`)
    }
    else{
        console.log('Fail: Personnel details are not shown properly on the Unit Properties dialog')
        appendToLogFile(`Fail: Personnel details are not shown properly on the Unit Properties dialog for the unit ${DB_UnitID}`)
    }
    await context.close()
}
)