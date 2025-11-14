import { test, expect, Browser } from '@playwright/test';
//import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
import { Contactform } from '../../pageobjects/CreateContact/Contactform';


test('CRI-002', async ({ browser }: { browser: Browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`);

    // Create a new browser context and page
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { DialogOpenpage, DatabaseValidationspage, loginpage } = pages;
    await loginpage.goTO();
    //await loginpage.validLogin(null,'paravapalli','Ingr.112233','Admin (ICF)','Admin');
    await loginpage.validLogin('Operator');
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    //const Contactformpage1 = new Contactform(page)
    const pages1 = new PageObjects(Mappage)
    const{CommonUtilspage, Contactformpage }=pages1
    
    // Step 1: Navigate to map screen, right-click, and create an incident
    await Mappage.bringToFront();
    await Mappage.locator(`//map-view`).click({ button: 'right' });
    await Mappage.locator(`//*[text()='Create Incident Here']`).click();
    await page.waitForTimeout(3000)
    

    // Verify if the "Create Incident" dialog is open
    const isDialogOpen = await DialogOpenpage.DialogOpen(`Create Incident`,null);
    if (isDialogOpen) {
        appendToLogFile(`Pass: Create Incident dialog displayed`);
    } else {
        appendToLogFile(`Fail: Create Incident dialog NOT displayed`);
    }
 
    //Step2,3: Populate Mandatory Columns with location pre filled and submit and check incident creation notification
    await Mappage.setViewportSize({width:1920,height:1200})
    await Mappage.bringToFront()
    let [Post_code,IncidentType,IncidentSubType]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    await Mappage.locator(`//*[contains(@class,'location-result')]`).first().click()
   const dialogHandle =Mappage.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@class='dialog-header flex-row flex-justify-space-between ng-scope']`)
    await dialogHandle.hover(); // Hover over the drag handle
    await Mappage.mouse.down(); // Press the mouse button down
    await Mappage.mouse.move(0, -1000, { steps: 10 }); // Smoothly move the dialog
    await Mappage.mouse.up();
    let location =await Mappage.locator(`//input[contains(@class,'dialog-location-input')]`).first().inputValue()
    console.log(location)

    await CommonUtilspage.SelectDropdownValue('(LBL_Incident_Type)',IncidentType)
    await CommonUtilspage.SelectDropdownValue('(LBL_Incident_Subtype)',IncidentSubType)
    
    await Mappage.locator(`//div[contains(@class,'main-command-dialog-container')]//button[contains(@class,'submit-btn')]`).click()
    await expect(Mappage.locator(`//span[@title='Success']/parent::*/following-sibling::*`)).toBeVisible()
    appendToLogFile(`Pass: An incident creation notification is displayed to the user with the incident id.`)
    //let text =await Mappage.locator(`//span[@title='Success']/parent::*/following-sibling::*`).textContent()
    //let Incident_id = text.slice(14)
    //console.log(Incident_id)

    const text = await Mappage.locator(`//span[@title='Success']/parent::*/following-sibling::*`).textContent();

    if (!text) {
    throw new Error('Text content not found. Cannot extract Incident ID.');
    }
    const Incident_id = text.slice(14).trim();  // trim in case there are extra spaces
    if (!Incident_id) {
    throw new Error('Incident ID is null or empty. Failing the test.');
    }

    //Step4: verifying Incident Board and check unassigned status 
    const pages2 = new PageObjects(page)
    let {IncidentBoardSearchpage,logoutpage,RecentlistContactSearchpage,ValidateIncidentcardpage}=pages2;
    await page.bringToFront()
    let incidentstatus =await IncidentBoardSearchpage.incidentboardsearch(null, Incident_id)
    if(incidentstatus=='Unassigned'){
        appendToLogFile(`Pass: Incident:${Incident_id} in the Unassigned queue`)
    }
    else{
        appendToLogFile(`Fail: Incident:${Incident_id} NOT in the Unassigned queue`)
    }

    //Step5: Validate Incident card for details
    await Mappage.bringToFront()
    let [Priority,Typecode,Typecodedesc,SubTypecode,SubTypecodedesc,Location,DGroup] = await DatabaseValidationspage.getIncidentDetails(Incident_id)
    if(await ValidateIncidentcardpage.ValidateIncidentcard(Incident_id,('P'+ Priority),Typecode,Typecodedesc,SubTypecode,SubTypecodedesc,Location,DGroup,null))
    {
        appendToLogFile(`Pass: Incident card displays the information correctly`)
    }
    else{
        appendToLogFile(`Fail: Incident card NOT displayed the information correctly`)
    }
    
    //Step6,7:  As a call taker, create a contact and select location, incident type and sub-type information  and verify contact board send to despatch
   await logoutpage.logout()
   await page.waitForTimeout(10000)
   await loginpage.goTO()
   await loginpage.validLogin(null,testdata.FCOusername,testdata.FCOpassword,'First Contact Operator','FCO 2 Screen')
   await loginpage.waitForNewPageAndCheckTitle()
   //const SelectIncidentPage = new SelectIncident(Mappage)
   const Contactformpage1 = new Contactform(page)
   let [postcode2,Incidenttype2,Incidentsubtype2]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
   let Contact_ID=await Contactformpage1.createcontact(postcode2,Incidenttype2,Incidentsubtype2)
   await RecentlistContactSearchpage.recentlistcontactsearch(Contact_ID)
   //await page.pause()
   await Contactformpage1.sendtodespatch.click()
   await page.waitForTimeout(3000)
   const headertext = await page.locator("//div[@class='ct-event-header']").textContent();

   if (headertext && headertext.includes('Unassigned')) {
       appendToLogFile(`Pass: The Incident ${Contact_ID} is sent to Dispatch`);
   } else {
       appendToLogFile(`Fail: The Incident ${Contact_ID} is NOT sent to Dispatch`);
   }
   appendToLogFile(`Test Passed`)
   await context.close()
}

)