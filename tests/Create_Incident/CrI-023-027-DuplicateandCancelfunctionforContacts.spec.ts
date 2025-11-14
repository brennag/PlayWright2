import { test, expect, Browser } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
//const { clear } = require('console');
test('CRI-023-027-Duplicateand Cancel for Contacts', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage,RecentlistContactSearchpage, CommonUtilspage } = pages
    await loginpage.goTO()
    await loginpage.validLogin('FCO')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    const pages1 = new PageObjects(Mappage);
    const { CreateCrossReferencepage, SelectIncidentpage,IncidentChronologypage,SearchCommentspage, DuplicateAndCancelpage } = pages1
    let [PrimaryPost_code,type,subtype]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let [Post_code1,type1,subtype1]= await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    //Step 16: Create 2 contacts to be used for Duplicate and Cancel.
    const PrimaryContact_ID = await Contactformpage.createcontact(PrimaryPost_code, type, subtype)
    await Contactformpage.ClearForm()
    const ContactID = await Contactformpage.createcontact(Post_code1,type1,subtype1)
    //Steps17-21: Perform Duplicate and cancel
    await DuplicateAndCancelpage.DuplicateCancel(PrimaryContact_ID,ContactID,"Test")
    let SearchTxt= "Resolution: Type: 720"
    //Step 22: Check in Chronology and verify the Disposition code: 720 as added.
    await IncidentChronologypage.incidentchronology(ContactID,SearchTxt)
    //Step 23: Verify in Recent contacts list for the cancelled contact.
    let output = await RecentlistContactSearchpage.recentlistcontactsearch(ContactID)
    if (output== false )
    appendToLogFile (`Pass: ContactID ${ContactID} not found under recentlist contacts as it is closed by Duplicate and Cancel`)
    else
    appendToLogFile (`Fail: ContactID ${ContactID} is still under recentlist of contacts`)
    await context.close()

}

)