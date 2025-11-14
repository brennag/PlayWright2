// tests/D-IRT-010.spec.ts
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/loginfixture';
//import { test, expect } from '../../Fixtures/testfixture';

test('D-IRT-010', async ({ SupervisorPage,OperatorPage }) => {
  appendToLogFile(`\n=======================${__filename}==========================`);

  const { page: page1, mapPage: mappage1 } = SupervisorPage;
  const { page: page2, mapPage: mappage2 } = OperatorPage; 

  // Create page objects
  const supervisorPO = new PageObjects(page1);
  const operatorPO = new PageObjects(page2);
  const operatorPOM = new PageObjects(mappage2)
  // Step 1: Supervisor already logged in (fixture handles login)
  appendToLogFile(`Pass: Logged into Oncall as Supervisor successfully`);
  
  // Step 2: Operator navigates to Incidents board
  await operatorPO.CommonUtilspage.SwitchingTabs('Incidents').click();
  await expect(page2).toHaveTitle('Incidents - HxGN OnCall® Despatch');
  appendToLogFile(`Pass: Logged in as Dispatcher successfully and navigated to incident board`);

  // Step 3: Operator creates incident and routes it
  const [Post_code, Incidenttype, IncidentSubtype] =
    await operatorPO.CommonUtilspage.GetRandomPostCodeTypeSubtype();

  const Incident_ID = await operatorPO.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype);

  await operatorPO.IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID, 'Incident Routing');

  if (await operatorPO.DialogOpenpage.DialogOpen(`Incident Routing`, null)) {
    appendToLogFile(`Pass: Incident Routing dialog is displayed`);
  } else {
    appendToLogFile(`Fail: Incident Routing dialog not displayed`);
  }

  await page2.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,"select__dropdown")]`).first().click();

  await page2.locator(`//*[contains(@class,'main-command-dialog-container')]//*[(text()='ASE')]`).first().click();

  await operatorPO.CommonUtilspage.submitButtoninDialog.click();
  await page2.waitForTimeout(2000);

  await operatorPOM.SelectIncidentpage.SelectIncident(Incident_ID);

  const tags = await operatorPOM.ContactformTagspage.contactformtags();
  if (tags.includes('ASE')) {
    appendToLogFile(`Pass: Tag correctly added to Incident`);
  } else {
    appendToLogFile(`Fail: Tags not correctly added to Incident`);
  }

  // Step 4: Supervisor verifies incident appears under ASE Supervision tab
  if (await supervisorPO.IncidentBoardSearchpage.incidentboardsearch('ASE Supervision', Incident_ID)) {
    appendToLogFile(`Pass: Incident is available under ASE Supervision tab on Supervisor Machine`);
  } else {
    appendToLogFile(`Fail: Incident is NOT available under ASE Supervision tab on Supervisor Machine`);
  }



});
