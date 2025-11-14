//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRC-012a' , async({browser}) =>
{
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const {loginpage,Contactformpage,RecentlistContactSearchpage,RecentlistContextMenupage,CloseContactpage,IncidentChronologypage,CommonUtilspage} =pages
    await loginpage.goTO()
    await loginpage.validLogin('FCO')
    const Mappage =await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage)
    const{AddCommentspage,SearchCommentspage}=pages1
    await page.setViewportSize({width:1920,height:1200})
    //Step1: Create a contact for several incidents each having a different priority
    let [Post_code1,Incidenttype1,IncidentSubtype1]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact1 =await Contactformpage.createcontact(Post_code1,Incidenttype1,IncidentSubtype1)
    await page.locator("#clearForm").click()
    let [Post_code2,Incidenttype2,IncidentSubtype2]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact2 =await Contactformpage.createcontact(Post_code2,Incidenttype2,IncidentSubtype2)
    await page.locator("#clearForm").click()
    let [Post_code3,Incidenttype3,IncidentSubtype3]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact3 = await Contactformpage.createcontact(Post_code3,Incidenttype3,IncidentSubtype3)
    await page.locator("#clearForm").click()
    let [Post_code4,Incidenttype4,IncidentSubtype4]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact4  = await Contactformpage.createcontact(Post_code4,Incidenttype4,IncidentSubtype4)
    await page.locator("#clearForm").click()

    await RecentlistContactSearchpage.recentlistcontactsearch(Contact1)
    await RecentlistContactSearchpage.recentlistcontactsearch(Contact2)
    await RecentlistContactSearchpage.recentlistcontactsearch(Contact3)
    await RecentlistContactSearchpage.recentlistcontactsearch(Contact4)
    
    // await page.locator("//a[normalize-space()='Clear Results']").click()

    
    //Step2 : Click on the View as Grid icon : Recent List appears in tabular format.
    await page.locator("button[title='View as Grid']").click()
    const listview =await page.locator("//div[contains(@class,'grid-header HeaderRow')]").isVisible()//checking header row visible in list view
    if(listview){
        appendToLogFile("Pass : Recent List appears in tabular format.")
    }
    else{
        appendToLogFile("Fail : Recent List NOT in tabular format.")
    }
    
    //Step3 : Edit Incident from context menu for one incident
    await page.locator("//button[@title='View as Columns']").click()
    await page.waitForTimeout(1000)
    const Contact_ID =await RecentlistContextMenupage.recentlistContactContextMenu(Contact2,'Edit Contact')
    await Mappage.bringToFront()
    await expect(page.locator(".event-panel-content")).toBeVisible()
    appendToLogFile("Pass : Incident Panel Opened")

    //Step4: Add Remarks and verify
    let remarks ='CRC-012a'
    await AddCommentspage.addcomments(remarks)
    await SearchCommentspage.searchcomments(remarks)
    
    // await page.pause()
    //Step5: Close the incident and open incident chronlogy
    await page.bringToFront()
    await CloseContactpage.closecontact(Contact_ID,remarks,'700')
    // await IncidentContextMenuPage.IncidentContextMenu('Incident Chronology')
    // await page.pause()

    //Step6: A list of comments and remarks entered appears for the Incident with the oldest at the top and showing the Remark.
    let resolution ='Contact closed'
    await IncidentChronologypage.incidentchronology(Contact_ID,resolution)

    //Step7: closing Incident Chronology
    // await page.locator("#event-chronology-close-btn").click()
    await expect(page.locator("div[class='dialog-header flex-row']")).toBeHidden()
    appendToLogFile("Pass: The Incident Chronology dialog closed successfullly")
    appendToLogFile('Test Passed')
    await context.close()


}


)