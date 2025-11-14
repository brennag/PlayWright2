import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
//const { clear } = require('console');
//const { SearchComments } = require('../../pageobjects/CreateContact/SearchComments');
//const { CreateContactPage } = require('../../pageobjects/CreateContact/CreateContactpage');
//const { AssociatedIncident } = require('../../pageobjects/Incident/AssociatedIncident');

test('CRI-021&CRI-026', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage } = pages
    await loginpage.goTO()
    await loginpage.validLogin('Operator')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { CreateCrossReferencepage, SelectIncidentpage,AssociatedIncidentpage,SearchCommentspage, CommonUtilspage } = pages1
    let [PrimaryPost_code,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let [Post_code1,type1,subtype1]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const PrimaryIncident_ID = await Contactformpage.CreateInc(PrimaryPost_code, type, subtype)
    appendToLogFile (`Pass: Incident ${PrimaryIncident_ID} created.`)
    //To create Associated Incident
    await AssociatedIncidentpage.CreateAssociatedIncident(PrimaryIncident_ID,type1,subtype1)
    appendToLogFile (`Pass: Associated Incident dialog closed.`)
    //Open the incident panel for the original incident
    await SelectIncidentpage.SelectIncident(PrimaryIncident_ID)
    //Get the assoicated incident number from the cross reference section of the original incident
    await CreateCrossReferencepage.CRSectionOpen()
    //let AssociatedIncidentID= await CreateCrossReferencepage.IncidentIDinCRSection.textContent()
    let AssociatedIncidentID= await CreateCrossReferencepage.IncidentIDinCRSection.textContent()
        if (!AssociatedIncidentID) {
        throw new Error('Incident ID is null or empty. Failing the test.');
        }
    console.log(AssociatedIncidentID)
    appendToLogFile (`Pass: Associated Incident ID ${AssociatedIncidentID} created`)
    //To hide the cross reference section
    //await this.page.locator (`//img[@title="Hide"]`).click()
    await CreateCrossReferencepage.CRSectionHide()
    //Check for cross reference comments in the original incident
    let Comment = `Cross Referenced to Event # ${AssociatedIncidentID}`
    //let foundtext = await SeachCommentspage.searchcomments(Comment)
    await SearchCommentspage.searchcomments(Comment)
    //Open the Incident panel for the Associated Incident and check whether it is cross referenced to the first incident
    await SelectIncidentpage.SelectIncident(AssociatedIncidentID)
    await CreateCrossReferencepage.CRSectionOpen()
    let found = await CreateCrossReferencepage.VerifyCRinDialog(AssociatedIncidentID,PrimaryIncident_ID)
    if(found==0)
    {
        appendToLogFile (`Pass: Primary Incident ${PrimaryIncident_ID} and Associated incident ${AssociatedIncidentID} are cross referenced`)
    }
    else
    {
        appendToLogFile (`Fail: Primary Incident ${PrimaryIncident_ID} and Associated incident ${AssociatedIncidentID} are not cross referenced`)
    }
    await CreateCrossReferencepage.CRSectionHide()
    //Verfiy cross refence comments for the associated incident 
    let Comment1= `Cross Referenced to Event # ${PrimaryIncident_ID}`
    await SearchCommentspage.searchcomments(Comment1)

    //CrI-026 Unlink incidents - associated incident -Cancel cross reference between the associated incidents
    await CreateCrossReferencepage.CancelCrossReference(PrimaryIncident_ID,AssociatedIncidentID,"Cancel")
   
    //CRI-026-Step9: Verify comments for the associated incident that the cross reference has cancelled.
    await SelectIncidentpage.SelectIncident(AssociatedIncidentID)
    await SearchCommentspage.searchcomments(`Cross Reference Canceled to Event # ${PrimaryIncident_ID}  at: `)
    await context.close()
 
    }
)