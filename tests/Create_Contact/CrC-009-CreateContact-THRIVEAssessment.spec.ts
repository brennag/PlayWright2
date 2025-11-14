//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
// import { SearchComments } from '../../pageobjectsJS/CreateContact/SearchComments';
import {SelectIncident} from '../../pageobjects/Incident/SelectIncidents'
import {SearchComments} from '../../pageobjects/CreateContact/SearchComments'

test('CrC-009', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, SearchCommentspage, Thrivepage, RecentlistContactSearchpage, logoutpage, SelectIncidentpage, CommonUtilspage } = pages;
    //Loginto Oncall Application
    //console.log ('CrC-009 Create Contact - THRIVE+ Assessment');
    //await page.pause()
    await loginpage.goTO()
    await loginpage.validLogin('FCO');
    await loginpage.waitForNewPageAndCheckTitle()
    appendToLogFile("Pass: Successfully logged in as FCO");
    //const SelectIncidentPage= new SelectIncident (Mappage);
    let [Post_code, Incidenttype, IncidentSubtype] = await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const values = [['Property', 'Damage to property', 'Threat Assessment Comment'], ['Medium', 'Environmental harm', 'Harm Assessment Comment'], ['Medium', 'Risk Assessment Comment'], ['Yes', 'Suspect seen', 'Investigation Assessment Comment'], ['Low', 'Health or disability', 'Vulnerability Comment'], ['No', 'Attendance', 'Engagement Comment'], ['Prevention Comment'], ['No', 'Local Authority', 'Intervention Comment']];
    const dropdownsAndInputFields = [[`lbl_thrive_who_what`, `lbl_thrive_type_of_threat`, `lbl_thrive_threat_comment`], [`lbl_thrive_likely_level_of_harm`, `lbl_thrive_type_of_harm`, `lbl_thrive_harm_comment`], [`lbl_thrive_risk_level`, `lbl_thrive_risk_comment`], [`lbl_thrive_investigation`, `lbl_thrive_investigation_rationale`, `lbl_thrive_investigation_comment`], [`lbl_thrive_vulnerability`, `lbl_thrive_vulnerability_reason`, `lbl_thrive_vulnerability_comment`], [`lbl_thrive_engagement`, `lbl_thrive_type_of_engagement`, `lbl_thrive_engagement_comment`], [`lbl_thrive_prevention_comment`], [`lbl_thrive_intervention`, `lbl_thrive_intervention_partner_agency`, `lbl_thrive_intervention_comment`]];
   
    //Steps:1,2 & 3 - Create a contact
    const Contact_ID = await Contactformpage.createcontact(Post_code, Incidenttype, IncidentSubtype)
    appendToLogFile(`Pass: Contact created:"${Contact_ID}`);
    //Step 4: Click on Run THRIVE+ assessment button
    //await page.pause()
    await Contactformpage.RunThrive.click();
    //Step 5 & 6: Click on the 'Full THRIVE+ guidance document' link. & Complete Full THRIVE+ document link
    await Thrivepage.thrive(values);
    await RecentlistContactSearchpage.recentlistcontactsearch(Contact_ID)
    //Step 8: Press Send to Dispatch button
    await Contactformpage.sendtodespatch.click();
    //Step 9: Search for comments
    //let comment = `Initial THRIVE+ Assessment Completed\n\nTHREAT: Property - Damage to property\nThreat Assessment Comment\nHARM: Medium - Environmental harm\nHarm Assessment Comment\nRISK: Medium\nRisk Assessment Comment\nINVESTIGATION: Yes - Suspect seen\nInvestigation Assessment Comment\nVULNERABILITY: Low - Health or disability\nVulnerability Comment\nENGAGEMENT: No - Attendance\nEngagement Comment\nPREVENTION: \nPrevention Comment\nINTERVENTION: No - Local Authority\nIntervention Comment`
    let comment = `Initial THRIVE+ Assessment Completed\n\nTHREAT: Property - Damage to property\nThreat Assessment Comment\nHARM: Medium - Environmental harm\nHarm Assessment Comment\nRISK: Medium\nRisk Assessment Comment\nINVESTIGATION: Yes - Suspect seen\nInvestigation Assessment Comment\nVULNERABILITY: Low - Health or disability\nVulnerability Comment\nENGAGEMENT: No \nEngagement Comment\nPREVENTION: \nPrevention Comment\nINTERVENTION: No - Local Authority\nIntervention Comment`
    await SearchCommentspage.searchcomments(comment);
    //await page.pause();
    await logoutpage.logout();
    await page.waitForTimeout(10000)
    //Login as despatcher
    //await page.pause()
    await loginpage.goTO();
    await loginpage.validLogin('Operator');
    let Mappage1 = await loginpage.waitForNewPageAndCheckTitle();
    await Mappage1.bringToFront()
    const SelectIncidentpage1 = new SelectIncident(Mappage1)
    const searchcommentspage1 = new SearchComments(Mappage1)
    // await page.pause()
    await SelectIncidentpage1.SelectIncident(Contact_ID);
    await searchcommentspage1.searchcomments(comment);
    //await page.pause()
    appendToLogFile('Test Passed')
    await context.close()


})

