//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import fs from 'fs';

test("D-WC-001a-AddsystemlevelAutomatedWelfareCheck", async ({browser}) => {
    //test("D-UB-002", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage,WelfareCheckspage,MenuNavigationpage, Contactformpage, DespatchUnitpage, ArriveUnitpage }=pages;
    let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let TimeInterval = 5
    //Step 1: Login to OnCall as dispatcher
    await loginpage.goTO()
    await loginpage.validLogin(null, testdata.Operatorusername,testdata.Operatorpassword,'AS Operator','DespASE')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const {  SearchCommentspage, SelectIncidentpage  } = pages1
       //Step 2: Navigate to burger menu => Incident => Automated Welfare Checks => Welfare Check Configuration
    await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Automated Welfare Checks','Configure Welfare Checks (Incident Type/SubType)') 

    //Step 3: Add a new Welfare Check
    let Priority = await WelfareCheckspage.getPriority(Incidenttype,IncidentSubtype)
    
    await WelfareCheckspage.AddWelfareChecks(Incidenttype,IncidentSubtype,Priority,TimeInterval)
    //step 4: Verify newly created welfare check configuration by creating an incident with values chosen above.
    let IncidentID = await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
    console.log (IncidentID)
    const UnitID = await DespatchUnitpage.DespatchUnit(null,IncidentID)
    console.log(UnitID)
    if (typeof UnitID == "string")
       {
    let res = await ArriveUnitpage.ArriveUnit(UnitID, IncidentID);
    console.log (res)}
    Mappage.bringToFront()
    await SelectIncidentpage.SelectIncident(IncidentID)
    let comment = `Welfare Check for unit ${UnitID} automatically added to incident ${IncidentID} due to Welfare Configuration for this Type/Subtype/Priority combination. Welfare Interval: ${TimeInterval} minutes`
    //Step 4: Check whether the automated welfare check comment is added in the incident comments.
    await SearchCommentspage.searchcomments(comment)
    await page.bringToFront()
    //Deleting the newly created welfare check
    //await page.pause()
    await WelfareCheckspage.DeleteWelfareChecks(Incidenttype,IncidentSubtype,Priority,TimeInterval)
    //Checking whether the Welfate check comment is not added after deleting the welfare check.
    //Create new incident with same incident type, subtype

    //await CommonUtilspage.SwitchToContactPage()
    //await page.pause()
    //await CommonUtilspage.navigateToTabButton("Create Contact")
    await page.locator(`li[title='Create Contact']`).click()
    await Contactformpage.ClearForm()
    
    let IncidentID1 = await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
    
   const UnitID1 = await DespatchUnitpage.DespatchUnit(null,IncidentID1)
    console.log(UnitID1)
    if (typeof UnitID1 == "string")
       {
    let res = await ArriveUnitpage.ArriveUnit(UnitID1, IncidentID1);
    console.log (res)}
    Mappage.bringToFront()
    await SelectIncidentpage.SelectIncident(IncidentID1)
    let comment1 = `Welfare Check for unit ${UnitID1} automatically added to incident ${IncidentID1} due to Welfare Configuration for this Type/Subtype/Priority combination. Welfare Interval: ${TimeInterval} minutes`
    //Step 4: Check whether the automated welfare check comment is not added in the incident comments.
    if(!await SearchCommentspage.searchcomments(comment1))
        appendToLogFile(`Pass: Automated welfare check comment ${comment1} is not added as the Welfare check record is deleted.`)
    //await page.bringToFront()
    await context.close()
}
)
