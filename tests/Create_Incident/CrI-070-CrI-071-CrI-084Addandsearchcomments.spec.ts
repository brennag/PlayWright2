import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { clear } from 'console';
import { CommonUtils } from '../../pageobjects/CommonUtils';
import { AddComments } from '../../pageobjects/CreateContact/Addcomments';
import { IncidentPanel } from '../../pageobjects/Incident/IncidentPanel';

test('CrI-070 - CrI-071 - CrI-084 Add and search comments', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage,Contactformpage,MapFunctionpage,AddCommentspage,AddRemarkspage } = pages
    await loginpage.goTO()
    
    //Login to Oncall as despatcher
    //await loginpage.validLogin(testdata.Operatorusername, testdata.Operatorpassword, testdata.Operatorposition)
    await loginpage.validLogin('Operator')
    //await page.pause()
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    //let randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv')
    
    const { SelectIncidentpage, SearchCommentspage, IncidentPanelpage,CommonUtilspage } = pages1
    let [Incidentlocation,IncidentType,IncidentSubType]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()      
    //Pre-req: Creating the incident to be used in this test
    const IncidentID = await Contactformpage.CreateInc(Incidentlocation, IncidentType, IncidentSubType)
    console.log(IncidentID)
    let Remark="Circulated"
    let RemarkfrmComments="Adding comments from comments section"
    // await page.pause()
    //Step 2: add comments to the incident and check for those.
    await AddCommentspage.addcomments(RemarkfrmComments)
    //await page.pause()
    await AddRemarkspage.AddRemarksToSingleIncident(IncidentID,null,Remark)
    await Mappage.bringToFront()
    await SelectIncidentpage.SelectIncident(IncidentID)
    await SearchCommentspage.searchcomments(RemarkfrmComments)
    //Step 1: add some pre-defined remarks to an incident using the pre-defined remarks drop down lists and check for those
    //Add Remarks is not working and failing to select the IncidentID
    //await AddRemarkspage.AddRemarks([IncidentID],null,Remark)
    await SearchCommentspage.searchcomments(Remark)
    //await page.pause()
    //await IncidentPanelpage.ValidateEventRemarks(IncidentID,Remark,null)
    //Step 3: Use the remarks filter to search through the remarks using comment source 
    // (select System as comment source and check the above 2 comments are not available in comments section)
    await IncidentPanelpage.ValidateEventRemarks(IncidentID)
    // await page.pause()
    await SearchCommentspage.searchcomments(Remark)
    //Step 4: Need to check comments based on time frames, as of now both From and To are showing same values need to checl whether its an application issue
    //Step 5: Need to check comments based on operator, this may not be applicable
    await context.close()

}
)