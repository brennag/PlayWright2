import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
//const{MissingPerson}= require (`../../Pageobjects/General/MissingPerson`)

test(`CrI-058 Predefined templates - contact and incident - custom dialog - missing person`, async({browser}) =>{
    test.setTimeout(500000);
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages=new PageObjects(page)
    const {loginpage,Contactformpage,MissingPersonpage,logoutpage,DialogOpenpage,IncidentBoardSearchpage, ContactformTagspage} =pages
    //let pageObjects = new PageObjects(page);
    //const { loginPage, MissingPersonpage} = pageObjects;
    await loginpage.goTO()
    //await loginpage.validLogin('FCO2','Ingr.112233','101012/AutoFCO2') 
    await loginpage.validLogin('FCO')
    // await loginpage.validLogin(testdata.FCOusername,testdata.FCOpassword,testdata.FCOposition);
    await loginpage.waitForNewPageAndCheckTitle()
 
    //Step1: As a call taker, create a contact using, select the incident type P15 - Missing Person.
    const Incidentlocation ='50 AKERMAN ROAD LONDON SW9 6SN'
    const IncidentType ='P15 - Missing Person'
    const IncidentSubType='PQ54 - Enquiry (Police)'
    const CallerAddress ='97 BURTON ROAD LONDON SW9 6TF'
    const CallerName = 'Testuser'
    const CallerType = 'Third Party'
    const CallerSource = '999 Emergency'
    const CallerMobileNumber ='877373743'
    await Contactformpage.SaveCallerDetails(CallerName,'1992-07-25',CallerType,CallerSource,CallerMobileNumber,null,CallerAddress,CallerAddress) 
    const Incident_ID = await Contactformpage.createcontact(Incidentlocation,IncidentType,IncidentSubType)
    console.log(Incident_ID)

    await page.waitForTimeout(2000);
    await Contactformpage.MissingPerson.click()
    await DialogOpenpage.DialogOpen("Missing Persons",null)

    //Step2: Capture default data in Details of missing person dialog. Include a value for Sex. Click Use Attendance Location button to  populate the "Home Address" field. 
    await page.waitForTimeout(3000);
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(0).fill(`Test`); //Name
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(2).fill(`12`); //Date
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(3).fill(`12`); //Month
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(4).fill(`1996`); //Year
    await MissingPersonpage.sexDropdowninMissingPersonDialog.click();
    await MissingPersonpage.selectingText(`Male`).click();
    await MissingPersonpage.useAttendanceLocationinDetailsofMissingperson.click()
    await page.waitForTimeout(2000)
    await MissingPersonpage.locationresult.click()
    await page.waitForTimeout(2000)
    await expect.soft(page.locator(`//*[text()="Missing Persons"]/parent::*/following-sibling::*//*[contains(@class,"check-circle")]`).nth(0)).toBeVisible();
    const HomeAddress = await MissingPersonpage.homeAddressinDetailsofMissingperson.inputValue()
    console.log(`home address: ${HomeAddress}`)
    if(HomeAddress ==Incidentlocation)
    {
        appendToLogFile(`Pass : Home Address populated correctly using 'Use Attendance Location' button`)
    }
    else{
        appendToLogFile(`Fail : Home Address NOT populated correctly using 'Use Attendance Location' button`)
    }

    //Step4: Capture default data in Circumstances of Going Missing dialog. Use Caller's Address button to determine the Callers Address
    //  and populate the "Missing from" field. 
    await MissingPersonpage.inputFieldsInMissingPersonDialog(`'Circumstances'`).fill(`Missing Person`);// Filling Circumstances
    // Filling Vechile Details
    await MissingPersonpage.inputFieldsInMissingPersonDialog(`VRM`).fill(`ABC12`);
    await MissingPersonpage.inputFieldsInMissingPersonDialog(`Make`).fill(`Toyota`);
    await MissingPersonpage.inputFieldsInMissingPersonDialog(`Model`).fill(`Corolla`);
    await MissingPersonpage.dropdownInMissingPersonDialog('Colour').scrollIntoViewIfNeeded();
    await MissingPersonpage.dropdownInMissingPersonDialog('Colour').click();
    await MissingPersonpage.selectingText(`White`).click();
    await MissingPersonpage.useCallerAddressButtoninCircumstancesGoingMissing.click()
    await page.waitForTimeout(2000)
    await MissingPersonpage.locationresult.click()
    await page.waitForTimeout(2000)
    await expect.soft(page.locator(`//*[text()="Missing Persons"]/parent::*/following-sibling::*//*[contains(@class,"check-circle")]`).nth(1)).toBeVisible();
    const MissingFrom = await MissingPersonpage.missingFrom.inputValue()
    if(MissingFrom == CallerAddress)
    {
        appendToLogFile(`Pass: Missing From correctly populated using 'use Caller Address' button`)
    }
    else{
        appendToLogFile(`Fail: Missing From NOT  correctly populated using 'use Caller Address' button`)
    }

    /*Step5: Capture default data in Person Reporting dialog. Click the Use Caller Details button to automatically populate the Name,
    Home Address, Phone Number and Call Source (only possible if these details have already been provided as a "Caller" on the Incident).*/
    await MissingPersonpage.useCallerDetails.click()
    await page.waitForTimeout(2000)
    await MissingPersonpage.locationresult.click()
    await page.waitForTimeout(2000)
    await expect.soft(page.locator(`//*[text()="Missing Persons"]/parent::*/following-sibling::*//*[contains(@class,"check-circle")]`).nth(2)).toBeVisible();

    // Verifying the details whether the details are autopopulated in the Person Reporting section in Missing Persons Dialog
    await expect(MissingPersonpage.inputFieldsInMissingPersonDialog(`'Name'`)).toHaveValue(CallerName);
    await expect(MissingPersonpage.homeAddressinPersonReporting).toHaveValue(CallerAddress);
    await expect(MissingPersonpage.inputFieldsInMissingPersonDialog(`Phone Number`)).toHaveValue(CallerMobileNumber);
    const valueInCallSourceField = await page.locator(`//*[text()="Call Source"]/ancestor::*[@class="flex-col"][1]/following-sibling::*//*[contains(@class,"select__single")]`).textContent();
    console.log(valueInCallSourceField);
    await expect(valueInCallSourceField).toBe(CallerSource);
    const valueInCallerTypeField = await page.locator(`//*[text()="Caller Type    "]/ancestor::*[@class="flex-col"][1]/following-sibling::*//*[contains(@class,"select__single")]`).textContent();
    console.log(valueInCallerTypeField);
    await expect(valueInCallerTypeField).toBe(CallerType);
    appendToLogFile(`Pass: The Details correctly populated in Person Reporting dialog using  'Use Caller Details' button`)

    //Step5 :Capture data in Initial Risk identification dialog 
    await page.locator(`//*[text()="Initial risk identification"]`).scrollIntoViewIfNeeded();
    await expect(page.locator(`//*[text()="Initial risk identification"]`)).toBeVisible();
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(0).scrollIntoViewIfNeeded();
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(0).click({force: true});
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(1).click({force: true});
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(2).click({force: true});
    await MissingPersonpage.submitButton.click();
    await expect(MissingPersonpage.validatingDialogTitle(`Missing Persons`)).toBeHidden();
 
    await Contactformpage.sendtodespatch.click()
    await page.waitForTimeout(2000);
    await Contactformpage.IncidentRouting.scrollIntoViewIfNeeded();
    await Contactformpage.IncidentRouting.click()
    if(await DialogOpenpage.DialogOpen('Incident Routing',null)){
        appendToLogFile(`Pass: Incident Routing dialog displayed`)
    }else{
        appendToLogFile(`Fail: Incident Routing dialog not displayed`)
    }

    //Step 6,7,8: Select an additional BCU to route the Incident to and press Submit.
    await page.locator(`//*[@title="Send to SE Sectors"]`).click()
    await page.locator(`//*[@id="command-dialog"]//*[contains(@class,'submit-btn')]`).click()
    const selectedtags = await ContactformTagspage.contactformtags()
    if(selectedtags.includes(`SEE Assistance Requested`) && selectedtags.includes('SEW Assistance Requested')){
        appendToLogFile(`Pass: Tag corrrectly added to the contact form after routing`)
    }
    else{
        appendToLogFile(`Fail: Tag Not correctly added to the contact form after routing`)
    }

    await logoutpage.logout()
    await page.waitForTimeout(10000);
    // Now loggin in as dispachter
    await loginpage.goTO()
    await loginpage.validLogin('Operator');
    // await loginpage.validLogin(testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', null, null)
    const Mappage= await loginpage.waitForNewPageAndCheckTitle();
    if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
    {
        appendToLogFile(`Pass: Incident appears in the relevant Incident Board `)
    }
    else{
        appendToLogFile(`Fail: Incident appears in the relevant Incident Board `)
    }
    await context.close()
    
}
)