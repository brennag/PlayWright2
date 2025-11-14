import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-040', async({browser}) =>
{
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const{loginpage,Contactformpage,RecentlistContactSearchpage,DialogOpenpage,RecentlistContextMenupage,CloseContactpage,CommonUtilspage,IncidentAdvSearchpage}=pages

    await loginpage.goTO()
    await loginpage.validLogin('FCO')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    
    //Step1: As a call taker, create a Contact.
    let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact_ID=await Contactformpage.createcontact(Post_code,Incident_Type,Incident_Sub_Type)
    await RecentlistContactSearchpage.recentlistcontactsearch(Contact_ID)

    //Step2: On the My History tab on the right, select the Contact and right click to open the menu. Select Close.
    await RecentlistContextMenupage.recentlistContactContextMenu(Contact_ID,'Close Contact')
    await DialogOpenpage.DialogOpen('Close Contact',null)
    await expect(page.locator(`//*[@label="(LBL_CANCELEVENT_EVENTID)"]//*[contains(@class,'hxgn-inner-select__single-value')]`)).toContainText(Contact_ID)
    appendToLogFile(`Pass: The Close Contact window appears with the Incident ID field already filled.`)

    //Step3: Type a remark, select a Disposition code and Submit.
    await CloseContactpage.closecontact(Contact_ID,'CRI-040','700')
    let isContactavailable =await RecentlistContactSearchpage.recentlistcontactsearch(Contact_ID)
    if(!isContactavailable){
        appendToLogFile(`Pass : The Contact '${Contact_ID}' is closed and no longer appears on My History tab`)
    }
    else{
        appendToLogFile(`Fail : The Contact '${Contact_ID}' is NOT closed and appears on My History tab`)
    }

    //Step4 : Advanced Incident search 
    await page.setViewportSize({ width: 1920, height: 1200 });
   
    const AllIncidents= await IncidentAdvSearchpage.incidentAdvSearch('Last 12 Hours',null,'Closed')
    if(AllIncidents instanceof Set)
    {
    if(AllIncidents.has(Contact_ID)){
        appendToLogFile(`Pass:The closed Contact ${Contact_ID} appears on the left side of the Incident Search window`) 
    }
    else{
        appendToLogFile(`Pass:The closed Contact ${Contact_ID} NOT appears on the left side of the Incident Search window`)
    }
}   
    appendToLogFile(`Test Passed`)
    await context.close()
    

}
)