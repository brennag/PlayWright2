import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data2.json';
import { appendToLogFile } from "../testlogs.ts";
import { PageObjects } from '../../pageobjects/PageObjects.ts'

test('Comms_tests', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, sendMessagespage } = pages;
    appendToLogFile('==Send SMS and Email ==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage } = pages2
    const phoneNumberValue = "07412511475";
    const messageText = "15 Min Charter Time (Priority 1)";
    await sendMessagespage.sendSMSFromContactForm(phoneNumberValue, messageText);
    await Contactformpage.SaveCallerDetails(
        'Bob',
        '2008-07-01',
        'Third Party',
        'Non Emergency 101',
        phoneNumberValue,
        null,
        null,
        null,
    );
    const sendSMSButton = page.locator(`//button[@title='SMS']`);
    await sendSMSButton.click();
    await sendMessagespage.sendSMSFromContactForm(phoneNumberValue, messageText);
    appendToLogFile("Script PP-IC-001 completed successfully.");
    await context.close();
});

