import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-085-086-Add Comments to Multiple Incidents', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage,Contactformpage } = pages
    await loginpage.goTO()

    //Login to Oncall as despatcher
    await loginpage.validLogin('Operator')
    //await loginpage.validLogin('paravapalli','Ingr.112233','101/AP')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { IncidentPanelContextMenupage, SelectIncidentpage, SearchCommentspage, DialogOpenpage, InvokeCommandpage, AddRemarkspage,CreateCrossReferencepage, CommonUtilspage } = pages1
    let [PrimaryLocation,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let [Loc1,type1,subtype1]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    /*let PrimaryLocation = 'FLAT 13 NEWALL HOUSE ROCKINGHAM ESTATE HARPER ROAD LONDON SE1 6QD'
    let Loc1 = 'KING WILLIAM FOURTH - SE1 ROCKINGHAM STREET LONDON'
    let Loc2 = 'FALMOUTH ROAD - SE1 51-100 FALMOUTH ROAD LONDON'
    let type = `C06 - Robbery - Business`
    let subtype = 'CQ20 - Suspect Present'
    let type1 = 'C14 - Public Order Offences'
    let subtype1 = 'CQ51 - Breach of the Peace'*/
    //Pre-req: Creating 3 incidents to be used in this test
    const IncidentID1 = await Contactformpage.CreateInc(PrimaryLocation, type, subtype)
    await Contactformpage.ClearForm()
    const IncidentID2 = await Contactformpage.CreateInc(Loc1, type1, subtype1)
    await Contactformpage.ClearForm()
    const IncidentID3 = await Contactformpage.CreateInc(PrimaryLocation, type1, subtype1)
    //await page.pause()
    //await Sidemenupage.ThreeLevelMenu()
    /*let IncidentID1="MPS20250722000008"
    let IncidentID2="MPS20250722000009"
    let IncidentID3="MPS20250722000010"*/
    let IncidentIDs=[IncidentID1,IncidentID2,IncidentID3]
    await Mappage.bringToFront()
    //Step 2: Invoke Add Remarks to Multiple Incidents command and check the dialog is opened.
    await InvokeCommandpage.invokecommand("CREEXEC -R RemarksToIncidents")
    await DialogOpenpage.DialogOpen("Add Remarks To Multiple Incidents",null)
    //await page.pause()
    let Remark = "Circulated"
    let RemarksCR="Circulated, no units available to deal"
    //await AddRemarkspage.AddRemarks([IncidentID1],"true",RemarksCR)
    //Step 3: Add comments to all the 3 incidents
    await AddRemarkspage.AddRemarks(IncidentIDs,null,Remark)
    
    //await page.pause()
    
    //Step 4: Check remarks against the incidents displayed and verify the remarks are correct
    for (let i=0;i<IncidentIDs.length;i++)
    {
        await SelectIncidentpage.SelectIncident(IncidentIDs[i])
        await SearchCommentspage.searchcomments(Remark)
    }
    //Step 8 & 9: To check Remarks addition to single incident, validate it for the last incident opened and open the Add Remarks from context menu.
    //await page.pause()
    await IncidentPanelContextMenupage.incidentpanelcontextmenu(IncidentID3,"Add Remark")
    await DialogOpenpage.DialogOpen("Add Remark",null)
    let Remark1 = "Comment added from textbox"
    //Step 10: Add Remarks to the selected incident and Submit.
    await AddRemarkspage.AddRemarksToSingleIncident(IncidentID3,null,Remark1)
    //Step 12: Check the Remarks are added correctly on the incident.
    await SearchCommentspage.searchcomments(Remark1)
    //This is to close the Incident panel that is already opened, if not closed it is causing issues to select the values from the dropdown while using create cross reference.
    if (await SelectIncidentpage.CloseBtn.isVisible())
    {
        await SelectIncidentpage.CloseBtn.click()
    }
    //await page.pause()
    //Pe-req: Create cross eference between the 3 incidents
    //Pass Null to primary incident id, IncidentID3 is already selected and pre-populated in the field hence passing null
    await CreateCrossReferencepage.CreateCrossReference(IncidentID3,IncidentID1,'Linked - Possible duplicates, more details required')
    await CreateCrossReferencepage.CreateCrossReference(IncidentID3,IncidentID2,'Linked - Possible duplicates, more details required')
    //Step 6,7: Invoke Add Comments dialog and "Add comments to multiple incidents checkbox" add comments.
    
    console.log(IncidentID1)
    await AddRemarkspage.AddRemarks([IncidentID1],"true",RemarksCR)
    await page.waitForTimeout(2000)
    //await SelectIncidentpage.SelectIncident
    await SelectIncidentpage.SelectIncident(IncidentID3)
    await SearchCommentspage.searchcomments(RemarksCR)
    await SelectIncidentpage.SelectIncident(IncidentID1)
    await SearchCommentspage.searchcomments(RemarksCR)
    await SelectIncidentpage.SelectIncident(IncidentID2)
    await SearchCommentspage.searchcomments(RemarksCR)
    //await page.pause()
    await context.close()

})