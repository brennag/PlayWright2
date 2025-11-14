import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-077', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)

        const{loginpage,Contactformpage,CommonUtilspage,SearchCommentspage, Thrivepage, IncidentBoardSearchpage, DialogOpenpage}=pages
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        let Mappage =await loginpage.waitForNewPageAndCheckTitle()
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const values = [['Property', 'Damage to property', 'Threat Assessment Comment'], ['Medium', 'Environmental harm', 'Harm Assessment Comment'],['Medium', 'Risk Assessment Comment'], ['Yes', 'Suspect seen', 'Investigation Assessment Comment'], ['Low', 'Health or disability', 'Vulnerability Comment'], ['No', 'Attendance', 'Engagement Comment'], ['Prevention Comment'], ['No', 'Local Authority', 'Intervention Comment']];
        const dropdownsAndInputFields = [[`lbl_thrive_who_what`,`lbl_thrive_type_of_threat`, `lbl_thrive_threat_comment`], [`lbl_thrive_likely_level_of_harm`, `lbl_thrive_type_of_harm`, `lbl_thrive_harm_comment`], [`lbl_thrive_risk_level`, `lbl_thrive_risk_comment`], [`lbl_thrive_investigation`, `lbl_thrive_investigation_rationale`, `lbl_thrive_investigation_comment`], [`lbl_thrive_vulnerability`, `lbl_thrive_vulnerability_reason`, `lbl_thrive_vulnerability_comment`], [`lbl_thrive_engagement`, `lbl_thrive_type_of_engagement`, `lbl_thrive_engagement_comment`], [`lbl_thrive_prevention_comment`], [`lbl_thrive_intervention`, `lbl_thrive_intervention_partner_agency`, `lbl_thrive_intervention_comment`]];
        //Step1:  As a dispatcher on the incident board, select an incident that has not had a thrive assessment. Click on the Incident Menu and select THRIVE. 
        const IncidentID = await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        appendToLogFile(`Pass: Incident created:"${IncidentID}`);
       await Contactformpage.RunThrive.click();
       await DialogOpenpage.DialogOpen("Thrive", null)
    //Step 2: Fill out a full thrive assessment for the incident selected and then submit.
    await Thrivepage.thrive(values);
    //Step 3: Search for comments
    let comment = `Initial THRIVE+ Assessment Completed\n\nTHREAT: Property - Damage to property\nThreat Assessment Comment\nHARM: Medium - Environmental harm\nHarm Assessment Comment\nRISK: Medium\nRisk Assessment Comment\nINVESTIGATION: Yes - Suspect seen\nInvestigation Assessment Comment\nVULNERABILITY: Low - Health or disability\nVulnerability Comment\nENGAGEMENT: No - Attendance\nEngagement Comment\nPREVENTION: \nPrevention Comment\nINTERVENTION: No - Local Authority\nIntervention Comment`
    await SearchCommentspage.searchcomments(comment);
    await context.close()

    }
   
)