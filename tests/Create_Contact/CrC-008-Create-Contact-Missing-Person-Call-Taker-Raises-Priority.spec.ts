//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
//const{MissingPerson}= require (`../../Pageobjects/General/MissingPerson`)

test(`CrC-008 Create Contact - Missing Person, Call Taker raises Priority`, async({browser}) =>{
    test.setTimeout(500000);
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages=new PageObjects(page)
    const {loginpage,Contactformpage,MissingPersonpage,logoutpage,DialogOpenpage,RecentlistContactSearchpage, ContactformTagspage, Supplementalinfopage} =pages
    //let pageObjects = new PageObjects(page);
    //const { loginPage, MissingPersonpage} = pageObjects;
    await loginpage.goTO()
    // await loginpage.validLogin('FCO2','Ingr.112233','101012/AutoFCO2') 
    await loginpage.validLogin('FCO');
    await loginpage.waitForNewPageAndCheckTitle()
    
    //step1: Create Contact as FCO with type P15,
    const Incidentlocation ='50 AKERMAN ROAD LONDON SW9 6SN'
    const IncidentType ='P15 - Missing Person'
    const IncidentSubType='PQ54 - Enquiry (Police)'
    const CallerAddress ='97 BURTON ROAD LONDON SW9 6TF'
    const CallerName = 'Testuser'
    const CallerType = 'Third Party'
    const CallerSource = '999 Emergency'
    const CallerMobileNumber ='877373743'
    await Contactformpage.SaveCallerDetails(CallerName,'1992-07-25',CallerType,CallerSource,CallerMobileNumber,null,CallerAddress,CallerAddress) 
    const Contact_ID = await Contactformpage.createcontact(Incidentlocation,IncidentType,IncidentSubType)
    
    await page.waitForTimeout(2000);

    //TODO - validate dropdown value is populated
    //Step2: On the Contact form, click on the Missing Person icon.
    await Contactformpage.MissingPerson.click()
    await DialogOpenpage.DialogOpen("Missing Persons",null)

    //Step3: Capture default data in Details of missing person dialog. Include a value for Sex. Click Use Attendance Location button to  populate the "Home Address" field. 
    await page.waitForTimeout(3000);
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(0).fill(`Test`); //Name
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(2).fill(`12`); //Date
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(3).fill(`12`); //Month
    await page.locator(`//*[text()="Details of Missing Person"]/parent::*/following-sibling::*//input`).nth(4).fill(`1996`); //Year
    await MissingPersonpage.sexDropdowninMissingPersonDialog.click();
    await MissingPersonpage.selectingText(`Male`).click();
    // await page.pause()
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
    // await page.pause()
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

    //Step6,7,8: Tick one or more boxes in Initial Risk identification dialog and press Submit.check RH. SEND TO DESPATCH.
    await page.locator(`//*[text()="Initial risk identification"]`).scrollIntoViewIfNeeded();
    await expect(page.locator(`//*[text()="Initial risk identification"]`)).toBeVisible();
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(0).scrollIntoViewIfNeeded();
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(0).click({force: true});
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(1).click({force: true});
    await MissingPersonpage.checkboxInMissingPersonDialog.nth(2).click({force: true});
    await MissingPersonpage.inputFieldsInMissingPersonDialog('Incident Number:').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    const incidentID = await MissingPersonpage.inputFieldsInMissingPersonDialog('Incident Number:').inputValue();
    console.log(incidentID);
    await page.waitForTimeout(5000);
    await MissingPersonpage.submitButton.click();
    await expect(MissingPersonpage.validatingDialogTitle(`Missing Persons`)).toBeHidden();
    await page.waitForTimeout(2000);
    // await page.pause()
    await expect(page.locator(`//*[@class="ct-agency-recommended-response"]//*[text()="Priority"]`)).toBeVisible();
    const priority = await page.locator(`//*[@id="agencygadgetResponse"]//*[@class="event-priority__container"]`).textContent();// Capturing the priority from the recommend response
    console.log('priority',priority);
    const dgroup = await page.locator(`(//*[@id="agencygadgetResponse"]//*[@class="tabledata-class"])[5]`).textContent();
    console.log('dgroup',dgroup);
    // await page.pause()
    await Contactformpage.sendtodespatch.click();

    // Verifying the incidentID should be in History/Recent list
    await RecentlistContactSearchpage.recentlistcontactsearch(incidentID);
    // await page.pause()

    //Step9: On the Contact Information form click on the Incident Routing button.
    await Contactformpage.IncidentRouting.scrollIntoViewIfNeeded();
    await Contactformpage.IncidentRouting.click()
    if(await DialogOpenpage.DialogOpen('Incident Routing',null)){
        appendToLogFile(`Pass: Incident Roting dialog displayed`)
    }else{
        appendToLogFile(`Fail: Incident Routing dialog not displayed`)
    }

    //Step10: Select an additional BCU to route the Incident to and press Submit.
    await page.locator(`//*[@title="Send to SE Sectors"]`).click()
    await page.locator(`//*[@id="command-dialog"]//*[contains(@class,'submit-btn')]`).click()
    const selectedtags = await ContactformTagspage.contactformtags()
    if(selectedtags.includes(`SEE Assistance Requested`) && selectedtags.includes('SEW Assistance Requested')){
        appendToLogFile(`Pass: Tag corrrectly added to the contact form after routing`)
    }
    else{
        appendToLogFile(`Fail: Tag Not correctly added to the contact form after routing`)
    }

    //Step 11,12: As a Dispatcher, review the incident board for the incident location and review tags applied to the incident, Review the Incident Comments
    await logoutpage.logout()
    await page.waitForTimeout(10000);
    // Now loggin in as dispachter
    await loginpage.goTO()
    await loginpage.validLogin('Operator');
    const Mappage= await loginpage.waitForNewPageAndCheckTitle();
    const pages1 = new PageObjects(Mappage)
    const{SelectIncidentpage,SearchCommentspage}=pages1
    await Mappage.bringToFront()
    await SelectIncidentpage.SelectIncident(incidentID);

    let comment =`Missing Person added: 
Details of Missing Person: 
Name: Test
Sex: Male
Address: ${Incidentlocation}\n
Circumstances of going missing: 
Missing From: ${CallerAddress}
Circumstances: Missing Person
Is behaviour out of character: False
Person reporting:
Name: ${CallerName}
Home Address: ${CallerAddress}
Phone Number:${CallerMobileNumber}
Call Source: ${CallerSource}
Caller Type: ${CallerType}\n
Initial risk identification: 
Is there any information that the person is likely to cause self-harm or attempt suicide?: True
Is the person suspected to be the subject of a crime in progress, e.g. abduction?: True
Is the person vulnerable due to age, infirmity or any other factor?: True`
    
    const totalComment =await SearchCommentspage.searchcomments(comment);

    //Step13: Review the Supplemental Information.
    const Tabnames = ['Person','Vehicle']
    const Values =[{'Surname':'Test','Date of Birth':'1996-12-12','Sex':'Male','Address':`${Incidentlocation}`},{'VRM':'ABC12','Make':'Toyota','Model':'Corolla','colour':'White'}]
    if(await Supplementalinfopage.validateSupplementalInfo(Tabnames,Values))
    {
        appendToLogFile(`Pass: Suppinfo correctly saved`)
    }
    else{
        appendToLogFile(`Fail: suppinfo not correctly saved`)
    }
    await context.close()


    // await page.pause()


    // await page.waitForTimeout(10000);//*[@type="checkbox"]MPS20250408000038 MPS20250408000038 
    
})
