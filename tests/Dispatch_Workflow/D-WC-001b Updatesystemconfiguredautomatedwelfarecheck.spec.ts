//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import fs from 'fs';

test("D-WC-001b Updatesystemconfiguredautomatedwelfarecheck.spec", async ({browser}) => {
    //test("D-UB-002", async ({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,CommonUtilspage,WelfareCheckspage,MenuNavigationpage, Contactformpage, DespatchUnitpage, ArriveUnitpage, DatabaseValidationspage }=pages;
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
 
    await WelfareCheckspage.AddWelfareChecks(Incidenttype,IncidentSubtype,4,TimeInterval)
    
    const randomTimeInterval = (): number => 5 * (Math.floor(Math.random() * 4) + 1);
    let NewTimeInterval =  randomTimeInterval()
    console.log(NewTimeInterval)
    let Priority = await WelfareCheckspage.getPriority(Incidenttype,IncidentSubtype)
    await WelfareCheckspage.ModifyWelfareChecks(Incidenttype,IncidentSubtype,Priority,TimeInterval,NewTimeInterval)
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
    let comment = `Welfare Check for unit ${UnitID} automatically added to incident ${IncidentID} due to Welfare Configuration for this Type/Subtype/Priority combination. Welfare Interval: ${NewTimeInterval} minutes`
    console.log(comment)
   
    //Step 4: Check whether the automated welfare check comment is added in the incident comments.
    await SearchCommentspage.searchcomments(comment)
    await page.bringToFront()
    //Deleting the newly created welfare check
    await WelfareCheckspage.DeleteWelfareChecks(Incidenttype,IncidentSubtype,Priority,NewTimeInterval)
   
await context.close()
}
)
