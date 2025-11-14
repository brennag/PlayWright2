import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('sampletest', async ({browser}) =>
    {
        appendToLogFile(`\n=========${__filename}==========`)
        const context = await browser.newContext();
        const page = await context.newPage();
        //await page.goto("https://swicv-prd-ap1.ingrnet.com/oncall")
        
        const pages = new PageObjects(page);
        const{loginpage,AddRemarkspage,Contactformpage,CommonUtilspage,IncidentBoardSearchpage,InvokeCommandpage,ContactformSOPSearchpage,ArriveUnitpage,ClearUnitpage}=pages
        await loginpage.goTO()
        //await page.pause()
        //await login_fixedpage.validLogin('paravapalli','Ingr.112233','AS Operator','DespASE',null,null)
        //await login_fixedpage.validLogin('paravapalli','Ingr.112233','AS Operator','DespASE',null,null)
        await loginpage.validLogin("Operator" )
       // await loginpage.validLogin()
        const Mappage = await loginpage.waitForNewPageAndCheckTitle()
        //await page.pause()
        await AddRemarkspage.AddRemarksToSingleIncident("MPS20250925000037","AutoUnit01","OK")
        //await page.pause()
        const res = await ArriveUnitpage.ArriveUnit("AD2","MPS20250922000054")
        console.log(res)
        const res1 = await ClearUnitpage.ClearUnit("AD1","MPS20250923000035")
        console.log(res1)
        //await page.pause()
        /*let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        // await page.pause()
        console.log (Incidenttype)
        console.log(IncidentSubtype)
        let contactid = await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        console.log(contactid)
        // await page.pause()
         let contactid1 = await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
         console.log(contactid1)
// await page.pause()
await InvokeCommandpage.invokecommand("Select Incident")
// await page.pause()
        //let type=`C06 - Robbery - Business`
        //let subtype='CQ20 - Suspect Present'
        //const Incident_ID=await Contactformpage.createcontact('87 GLADSTONE STREET ABERTYLERI NP13 1NE',type,subtype)
        // console.log(await DatabaseValidationspage.IncidentvalidationDB())
        //let [Incidentid,Incident_type,IncidentSubtype]=await DatabaseValidationspage.IncidentvalidationDB(Incident_ID)
        //console.log(Incidentid)
        //await expect(Incidentid).toEqual(Incident_ID)
        //await expect(Incident_type).toEqual(type)
        //await expect(IncidentSubtype).toEqual(subtype)
     
        // appendToLogFile("example test runnig")
        // appendToLogFile("example test for dialog validation done")
        
        
        // await ContactformPage.createcontact(null,'A01','AQ01')
        // await page.locator("#COMMAND_DIALOG_COMMENTS").click()
        // await page.locator("div[title='Search for keywords']").click()
        // await page.locator("input[placeholder='Remark Search']").fill('Created the contact')
        // console.log(await page.locator(".remark-metadata").textContent()) */
    await context.close()
       

    }
)