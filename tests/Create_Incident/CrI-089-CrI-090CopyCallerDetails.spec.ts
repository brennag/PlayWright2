import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-089-090-CopyCallerDetails', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, Supplementalinfopage, DialogOpenpage , CommonUtilspage} = pages
    await loginpage.goTO()
    // await page.pause()
    await loginpage.validLogin('Operator')
    //await loginpage.validLogin('paravapalli', 'Ingr.112233', '11/PA')
    let CallerName: string = 'ram'
    let CallerDOB: string = '1992-07-25'
    let CallerType: string = 'Third Party'
    let CallSource: string = '999 Emergency'
    let CallerMobile: string = '9273739'
    let CallerEmail: string = "a@abc.com"
    let CallerAddress: string = 'ARCH 280 COLDHARBOUR LANE LONDON SW9 8SE'
    // let type = `C06 - Robbery - Business`
    // let subtype = 'CQ20 - Suspect Present'
    let [Post_code,type,subtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let text;
    let Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const CallerInfoText = page.locator(`//*[text()='Caller Information to Person']/parent::*/following-sibling::*//h5`)
    //Step 1: As calltaker populate and save caller details and check Copy Caller Location button is not available.
    await Contactformpage.SaveCallerDetails(CallerName, CallerDOB, CallerType, CallSource, CallerMobile, null, null, null)
   // await page.pause()
    if ((!await Contactformpage.CopyCallerLocation.isVisible())) 
    {
        //if copy callerlocation button is not visible
        appendToLogFile("Pass: 'Copy caller location' button is not available")
    }
    else {
        appendToLogFile("Fail: 'Copy caller location' button is available, even though the caller location is not populated")

    }
    // await page.pause()
    //Step 2: populate caller location fields and check 'Copy caller location button is available'
    await Contactformpage.EditCaller.click()
    await Contactformpage.populatecallerdetails(CallerName, CallerDOB, CallerType, CallSource, CallerMobile, CallerEmail, CallerAddress, CallerAddress)
    await Contactformpage.UpdateCaller_button.click()
   //  await page.pause()
    if (!(await Contactformpage.CopyCallerLocation.isVisible())) {
        //if copy callerlocation button is not visible
        appendToLogFile("Fail: 'Copy caller location' button is not available")
    }
    else {
        //Step 3: Select Copycaller location button
        appendToLogFile("Pass: 'Copy caller location' button is available")
        await Contactformpage.CopyCallerLocation.click()
    }
    /*const count = await Contactformpage.AttendanceLocation.count()
console.log('Matching inputs found:', count)*/
    await page.waitForTimeout(5000)
    let loc = await Contactformpage.AttendanceLocation.inputValue()
    console.log(loc)
    if (loc.includes(CallerAddress)) {
        console.log("Caller location is copied to the Attendance location")
        //Copied location is not verified, hence doing it manually.
        await Contactformpage.verifyAddress_button.click()
        await page.waitForTimeout(5000)
        await page.locator("//*[contains(@class,'selected-location-row')]").click()
        await Contactformpage.acceptVerifyAddress_button.click()
        appendToLogFile("Pass: Caller Address is copied to the Attendance location")
    }
    else {
        appendToLogFile("Fail: Caller Address is not copied to the Attendance location")
        console.log("Fail: Caller Address is not copied to the Attendance location")
    }
    //Step 4: Using the location create a contact
    let IncidentID = await Contactformpage.CreateInc(null, type, subtype)
    console.log(IncidentID)
    //Step 5: Select 'Copy Caller Info to Suuplemental Info' button
    await Contactformpage.CopyCallertoSuppinfo.click()
    await page.waitForTimeout(2000)
    // await page.pause()

    //Step 6: Check for the prompt and validate the details are added properly to Supplemental Info tab.
    if (await DialogOpenpage.DialogOpen("Caller Information to Person", null)) {
        //let text = await page.locator(`//*[contains(@label, "Add Person:")]`).textContent()
        text = await CallerInfoText.textContent()
        console.log(text)
        if (text && text.includes("Add Person:")) {
            appendToLogFile(`Pass: Warning poped up stating ${text}`)
            await page.locator(`//button[text()="OK"]`).click()
        }

        else {
            appendToLogFile("Fail: No dialog popedup, caller information is not copied to supplemental information")
            //console.log("Fail: No dialog popedup, caller information is not copied to supplemental information")
        }
    }
    let TabsList = ['Person']
    let ValuesList = [{ 'Surname': CallerName, 'Date of Birth': '25/07/1992', 'Mobile Phone Number': CallerMobile, 'Email Address': CallerEmail }]
    if (await Supplementalinfopage.validateSupplementalInfo(TabsList, ValuesList)) {
        appendToLogFile("Pass: All the caller details are correctly copied to Supplemental Information")
    }
    else {
        appendToLogFile("Fail: All the caller details are not correctly copied to Supplemental Information")
    }
    //Step 7: Without doing any changes to caller details select 'Copy caller infor to Supp Info' button
    await Contactformpage.ContactForm.click()
    await Contactformpage.CopyCallertoSuppinfo.click()
    await page.waitForTimeout(5000)
    //Step 7: Validate the prompt says there are no changed to the caller information
    if (await DialogOpenpage.DialogOpen("Caller Information to Person", null)) {
        text = await CallerInfoText.textContent()
        console.log(text)
        if (text && text.includes("Existing Person record found")) {
            await page.locator(`//button[text()="OK"]`).click()
            appendToLogFile(`Pass: Warning poped up stating details already exists in Supplemental Info with text ${text}`)
        }
        else {
            console.log("Fail: No dialog popedup")
            appendToLogFile("Fail: No Warning poped to inform the details already exists.")
        }
    }
    //Step 8:Update caller details and save the changes and select 'Copy caller details to supp Info'
    await Contactformpage.EditCaller.click()
    await Contactformpage.populatecallerdetails(CallerName, CallerDOB, CallerType, CallSource, "9866012345", CallerEmail, CallerAddress, CallerAddress)
    await Contactformpage.UpdateCaller_button.click()
    await Contactformpage.CopyCallertoSuppinfo.click()
    await page.waitForTimeout(5000)
    //Step 8: Validate for the prompt and check the details are correcty updated in the supplemental info.
    if (await DialogOpenpage.DialogOpen("Caller Information to Person", null)) {
        text = await CallerInfoText.textContent()
        console.log(text)
        if (text && text.includes("Existing Person record found, Update the record with")) {
            await page.locator(`//button[text()="OK"]`).click()
            appendToLogFile(`Pass: Warning poped up stating details already exists in Supplemental Info with text ${text}`)
        }
        else {
            console.log("Fail: No dialog popedup")
            appendToLogFile("Fail: No Warning poped to inform the details already exists.")
        }
        //validate supplemental info
    }
    let ValuesList1 = [{ 'Surname': CallerName, 'Date of Birth': '25/07/1992', 'Mobile Phone Number': '9866012345', 'Email Address': CallerEmail }]
    if (await Supplementalinfopage.validateSupplementalInfo(TabsList, ValuesList1)) {
        appendToLogFile("Pass: All the caller details are correctly copied to Supplemental Information")
    }
    else {
        appendToLogFile("Fail: All the caller details are not correctly copied to Supplemental Information")
    }
   // await page.pause()
    await context.close()

}


)