//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {Messages} from '../../pageobjects/Dispatch/Messages'

test("D-IC-002", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage, logoutpage}=pages;
    const messagespage = new Messages(page)
    //Step1,2:Login to OnCall Dsipatch and navigate to the Unit Board
    let username1 ='Opuser'
    let password1 ='HxGN@123456'
    await loginpage.goTO()
    await loginpage.validLogin(null,username1,password1)
    await loginpage.waitForNewPageAndCheckTitle()
    await page.locator(`//*[@class="oc-navbar-toggle"]`).click()
    let SenderName = await page.locator(`//*[@class="name-appearance"]`).textContent()
    await page.locator(`//*[@class="oc-navbar-toggle"]`).click()
    // await CommonUtilspage.SwitchingTabs('Messages').click()
    // await page.locator(`//*[@title="Compose Message"]`).click()
    let subject = `Testing D-IC-002`
    let Message = `Message testing D-IC-002`;
    let Incident_ID ='MPS20250911000006';
    let Priority ='4'
    await messagespage.sendMessage('Vasanth',null,subject,Message,Incident_ID,Priority,true)
    let username2 ='vpatlola'
    let password2 ='HxGN@123456'
    await logoutpage.logout()
    await loginpage.goTO()
    await loginpage.validLogin(null,username2,password2)
    await loginpage.waitForNewPageAndCheckTitle()
    await page.locator(`//*[@class="oc-navbar-toggle"]`).click()
    let RecieverName = await page.locator(`//*[@class="name-appearance"]`).textContent()
    await page.locator(`//*[@class="oc-navbar-toggle"]`).click()
    if(SenderName && RecieverName)
    if(await messagespage.ValidateMessage(subject,SenderName,RecieverName,Message,Priority,Incident_ID)){
        appendToLogFile(`Pass: Message sent successfully`)
    }
    else{
        appendToLogFile(`Fail: Message NOT sent successfull`)
    }  

await context.close()
}
)