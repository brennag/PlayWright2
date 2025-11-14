import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CrI-060-061-062-063-Attachfiles', async ({ browser }) => {

    appendToLogFile(`\n=========${__filename}==========`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, Contactformpage, CommonUtilspage, Attachmentspage } = pages
    await loginpage.goTO()

    //Login to Oncall as despatcher
    await loginpage.validLogin('Operator')
    //await loginpage.validLogin('paravapalli','Ingr.112233','101/AP')
    const Mappage = await loginpage.waitForNewPageAndCheckTitle()
    //const SelectIncidentpage = new SelectIncident(Mappage)
    let [Post_code, Incidenttype, IncidentSubtype] = await CommonUtilspage.GetRandomPostCodeTypeSubtype()
    let ContactID = await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
    console.log(ContactID)
    await Attachmentspage.AttachFile("SampleAttachment.txt")
    await Contactformpage.sendtodespatch.click()
    await Attachmentspage.AttachFile("SampleAttachment.txt")
    await context.close()
   

})