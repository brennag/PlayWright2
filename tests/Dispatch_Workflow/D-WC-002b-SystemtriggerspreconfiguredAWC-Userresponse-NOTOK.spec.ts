//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import fs from 'fs';
import { AddRemarks } from '../../pageobjectsJS/Incident/AddRemarks';

test("D-WC-002b-SystemtriggerspreconfiguredAutomatedWelfareChecks-Userresponse-NOTOK.spec", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage,WelfareCheckspage,MenuNavigationpage, Contactformpage, ClearUnitpage, DespatchUnitpage, ArriveUnitpage }=pages;
    let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let TimeInterval = 5
    //Step 1: Login to OnCall as dispatcher
    await loginpage.goTO()
    await loginpage.validLogin(null, testdata.Operatorusername,testdata.Operatorpassword,'AS Operator','DespASE')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const {  SearchCommentspage, SelectIncidentpage, AddRemarkspage  } = pages1
       //Step 2: Navigate to burger menu => Incident => Automated Welfare Checks => Welfare Check Configuration
    await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Automated Welfare Checks','Configure Welfare Checks (Incident Type/SubType)') 

    //Step 3: Add a new Welfare Check
    const Priority = await WelfareCheckspage.getPriority(Incidenttype, IncidentSubtype)
    console.log(Priority)
    await WelfareCheckspage.AddWelfareChecks(Incidenttype,IncidentSubtype,Priority,TimeInterval)
    let UnitID = "AutoUnit01"

    //Pre-req: Create the incident to be used in the test. Clear the Unit that is required for this test
    //await LogonUnitpage.logonUnit(UnitID)
    await ClearUnitpage.ClearUnit(UnitID)
    //step 4: Verify newly created welfare check configuration by creating an incident with values chosen above.
    let IncidentID = await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
    console.log (IncidentID)
     
    await DespatchUnitpage.DespatchUnit(UnitID,IncidentID)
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
    
    await page.waitForTimeout(5*60*1000)
    await page.waitForTimeout(2000)
    let comment1 = `Welfare Check sent to ${UnitID} at`
    
    if(await SearchCommentspage.searchcomments(comment1))
    {
      await AddRemarkspage.AddRemarksToSingleIncident(IncidentID,UnitID,"NOT OK")
      await page.waitForTimeout(2000)
      let comment2 = `Welfare Check for unit ${UnitID} NOT OK - Contact the unit`
      if(await SearchCommentspage.searchcomments(comment2)){
         await page.bringToFront()
         //await page.pause()
         await ClearUnitpage.ClearUnit(UnitID,IncidentID)
         let comment3= `Welfare Check deleted for ${UnitID} - unit cleared/deassigned`
         await Mappage.bringToFront()
         if(await SearchCommentspage.searchcomments(comment3))
         {
            await page.waitForTimeout(5*60*300)
            //need to check no new comments are added after deleting the welfarecheck.
          }
      }
      else
      {
     appendToLogFile(`Fail: '${comment2}' not added to the incident`)}
   }
    console.log(`Fail: Welfare check message was not sent to Unit`)
await context.close()
})