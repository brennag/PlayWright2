import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
const { clear } = require('console');

test('CrI-025', async ({ browser }) => {
    
    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage } = pages
    await loginpage.goTO()
    await loginpage.validLogin('Operator')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { CreateCrossReferencepage, SelectIncidentpage, SearchCommentspage, CommonUtilspage} = pages1
    let [PrimaryPost_code,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let [Post_code1,type1,subtype1]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()

    //Step 1: As a dispatcher navigate to the map and locate and log 3 incidents that are within close proximity to each other. 3 incidents located and logged from the map
    const PrimaryIncident_ID = await Contactformpage.CreateInc(PrimaryPost_code, type, subtype)
    await Contactformpage.ClearForm()
    const IncidentID1 = await Contactformpage.CreateInc(Post_code1, type, subtype)
    //const IncidentID2 = await Contactformpage.CreateInc(loc2, type, subtype)
    console.log(`Primary Incident ID is: ${PrimaryIncident_ID}, Incident ID1 ${IncidentID1}`)
    let comment = 'Linked - Possible duplicates, more details required'
    await CreateCrossReferencepage.CreateCrossReference(PrimaryIncident_ID, IncidentID1, comment)
    await CreateCrossReferencepage.CancelCrossReference(PrimaryIncident_ID,[IncidentID1],"Cancel")
    let comment1 = `Cross Reference Canceled to Event # ${PrimaryIncident_ID}  at:`
    await SelectIncidentpage.SelectIncident(IncidentID1)
    await SearchCommentspage.searchcomments(comment1)
    //await CreateCrossReferencepage.CRCommentsValidation(IncidentID1,"Cancel")
   /* let PrimaryIncident_ID= 'MPS20250521000018'
    let IncidentID1='MPS20250521000019'
    await page.pause()
    await CreateCrossReferencepage.VerifyCRinDialog()
    //let IncidentID2='MPS20250520000014'*/
    //let IncidentIDs = ['MPS20250520000013',  'MPS20250520000014']*/
    await context.close()
       
}
)