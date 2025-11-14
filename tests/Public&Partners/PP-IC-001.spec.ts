import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data2.json';
import { appendToLogFile } from "../testlogs.ts";
import { PageObjects } from '../../pageobjects/PageObjects.ts'

test('PP-IC-001', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, sendMessagespage } = pages;
    appendToLogFile('==PP-IC-001: Communication between customers using Mobile number (SMS).==')
    await loginpage.goTO();
    //Step 1. Login to OnCall application with user having Despatcher role.
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const phoneNumberValue = "07412511475";
    const messageText = "15 Min Charter Time (Priority 1)";
    //Step 2. Click on OnCall Despatch menu, click on Communications  -> select Send SMS
    //Step 3. Enter valid phone number (with no prefix +44 or 0044), select predefined text from Message Templates 
    // or enter message in the Message field and click on Submit button.
    await sendMessagespage.sendSMSFromContactForm(phoneNumberValue, messageText);
    //ToDo - create randomPhoneNumbner function to choose mobile from list
    //let randomPhoneNumbner = await function.randomPhoneNumbner('../../testdata/', 'randomPhoneNumbner.csv');
    //Step 4. Check whether the message has received or not to the specified phone number.
    let randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', "AS");
    //Step 5. Navigate to Create Contact tab and click on + button in the Contact Information.
    //Step 6. Verify address, select type and subtype values.
    const Contact_ID = await Contactformpage.createcontact(
        randomPostcode,
        "A01 - Anti Social Behaviour (ASB) - Personal",
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.SaveCallerDetails(
        'Bob',
        '2008-07-01',
        'Third Party',
        'Non Emergency 101',
        phoneNumberValue,
        null,
        randomPostcode,
        randomPostcode
    );
    await Contactformpage.sendtodespatch.click()
    //Step 7. Click on SMS icon under Caller information section.
    const sendSMSButton = page.locator(`//button[@title='SMS']`);
    await sendSMSButton.click();
    //Step 8. Enter valid phone number (with no prefix +44 or 0044), 
    // select predefined text from Message Templates or enter message in the Message field and click on Submit button.
    await sendMessagespage.sendSMSFromContactForm(phoneNumberValue, messageText);
    //Step 9. Check whether the message has received or not to the specified phone number.
    appendToLogFile("Script PP-IC-001 completed successfully.");
    await context.close();
});

