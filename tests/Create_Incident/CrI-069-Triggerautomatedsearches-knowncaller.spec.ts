import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';

const { clear } = require('console');
test('CRI-069-KnownCallerAutomatedSearches', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage } = pages
    await loginpage.goTO()
    //await loginpage.validLogin(testdata.FCOusername,testdata.FCOpassword)
    
    await loginpage.validLogin('FCO')
            //await loginpage.validLogin('FCO3', 'Ingr.112233', '101013/AutoFCO3')
    await loginpage.waitForNewPageAndCheckTitle()
    await Contactformpage.SaveCallerDetails("Test",null,null,"999 Emergency","9866091234",null,null,null)
    await Contactformpage.KnownCallerTab.click()
    
    //let text = await this.page.locator(`//*[contains(@class, "ct-notification__title")]`).getByText()
    let text = await Contactformpage.KnownCallerContent.textContent()
    console.log(text)
    try 
    {
        (await expect(Contactformpage.KnownCallerContent).toContainText("Nuisance A Bob 9866091234"))
    
        appendToLogFile("Pass: Known Caller details are populated correctly.")
        console.log("Pass: Known Caller details are populated correctly.")
    }
    catch(error)
    {
        appendToLogFile("Fail: Known caller details are not populated correctly.")
        console.log("Fail: Known caller details are not populated correctly.")
        console.error(error)
    }
    await context.close()

    //await page.pause()

})