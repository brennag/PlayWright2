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
    const{loginpage,CommonUtilspage,AddRemarkspage,WelfareCheckspage,MenuNavigationpage, Contactformpage, ClearUnitpage, DespatchUnitpage, ArriveUnitpage }=pages;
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
    await Mappage.bringToFront()
    await page.waitForTimeout(5*60*1000)
    await page.waitForTimeout(2000)
    //await page.pause()
    let comment1 = `Welfare Check sent to ${UnitID} at`
    
    if(await SearchCommentspage.searchcomments(comment1))
    {
      await page.waitForTimeout(3*60*1000)
      await page.waitForTimeout(2000)
      //await page.pause()
      let comment2 = `Welfare Check sent to ${UnitID} expired at `
      const FoundComment =  await SearchCommentspage.searchcomments(comment2)
      if(FoundComment && typeof FoundComment === 'string')
      {//this part is jsut validate the remaining part of the comment.
         let comment3 = `Welfare Check sent to ${UnitID} expired at  - Contact Unit ${UnitID}`
         const regex = /Welfare Check sent to .* expired at .* - Contact Unit .*/
         if (regex.test(comment3) && regex.test(FoundComment)) {
         console.log("The texts are equal (ignoring the specific part).");
         } else {
         console.log("The texts are not equal.");
         }
      }
   }       
   else{
    console.log(`Fail: Welfare check message was not sent to Unit`)}

await context.close()
})