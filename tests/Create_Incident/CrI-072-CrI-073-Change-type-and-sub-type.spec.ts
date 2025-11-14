import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-072-CRI-073', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)

        const{loginpage,Contactformpage,CommonUtilspage,SearchCommentspage, logoutpage, IncidentBoardSearchpage}=pages
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        await loginpage.waitForNewPageAndCheckTitle()


        //Step 1: As a call taker, create a contact and select location, incident type and sub-type information.
        const Incidentlocation1 = 'FLAT 1 10 MILL STREET LONDON SE1 2AY'
        const Incidenttype1 = 'A02 - Anti Social Behaviour (ASB) - Nuisance'
        const Incidentsubtype1 = 'AQ04 - Rowdy Behaviour'
        const Incident_ID = await Contactformpage.createcontact(Incidentlocation1,Incidenttype1,Incidentsubtype1)
        console.log(await Contactformpage.priority.textContent())

        //Step2: As a call taker, change the location, incident type and sub-type.
        const Incidentlocation2 = 'LOGO PRESS 27 DOCKHEAD LONDON SE1 2BS'
        const Incidenttype2 = 'C02 - Sexual Offences'
        const Incidentsubtype2 = 'CQ08 - Suspect Present'
        await Contactformpage.AttendanceLocation.fill(Incidentlocation2)
        await Contactformpage.locationsearch.first().click()
        await expect(page.locator("svg[data-icon='check-circle']").first()).toBeVisible()
        // await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_TYPE_SELECT)',Incidenttype2)
        // await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_SUBTYPE_SELECT)',Incidentsubtype2)
        await Contactformpage.IncidentType.fill(Incidenttype2)
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        await Contactformpage.IncidentSubType.fill(Incidentsubtype2)
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        const contactLocationChangeComment = `Contact Location changed from "${Incidentlocation1}" to "${Incidentlocation2}"`
        const contactTypeChaneComment = `Contact Type changed from A02(AQ04) to C02(CQ08)`
        if(await SearchCommentspage.searchcomments(contactLocationChangeComment))
        {
            appendToLogFile(`Pass: Incident Location changed Successfully`)
        }
        else{
            appendToLogFile(`Fail: Incident Location NOT changed`)
        }
        if(await SearchCommentspage.searchcomments(contactTypeChaneComment))
        {
            appendToLogFile(`Pass: Incident Type & Subtype changed successfully `)
        }
        else{
            appendToLogFile(`Fail: Incident Type & Subtype NOT changed`)
        }

        //Step3: Select send to dispatch and check Incident tab for the Incident
        await Contactformpage.ContactForm.click()
        await Contactformpage.sendtodespatch.click()
        await logoutpage.logout()
        await page.waitForTimeout(10000)
        await loginpage.goTO()
        await loginpage.validLogin(null,testdata.Operatorusername,testdata.Operatorpassword,'AS Operator','DespASE')
        let Mappage =await loginpage.waitForNewPageAndCheckTitle()
        if(await IncidentBoardSearchpage.incidentboardsearch(`AS`,Incident_ID))
        {
            appendToLogFile(`Pass: The incident appears as an incident card on the incident tab`)
        }
        else{
            appendToLogFile(`Fail: The Incident not available in the Incident board`)
        }

        //Step4: As a dispatcher, open the incident and change the type and subtype of an incident.
        const pages1 = new PageObjects(Mappage)
        const {SelectIncidentpage, IncidentPanelContextMenupage, IncidentPanelpage} = pages1
        const Incidenttype3  ='C17 - Fraud' 
        const Incidentsubtype3 = 'CQ62 - Police Recorded'
        await Mappage.bringToFront()
        await SelectIncidentpage.SelectIncident(Incident_ID)
        await IncidentPanelContextMenupage.incidentpanelcontextmenu(Incident_ID,'Edit')
        await Mappage.locator(`//angwrap-dialog-event-type-selector//input`).fill(Incidenttype3)
        await Mappage.keyboard.press('Enter')
        await page.waitForTimeout(2000)
        
        await expect(Mappage.locator(`//angwrap-dialog-event-subtype-selector//div[contains(@class,'hxgn-inner-select__single-value')]`)).toContainText(Incidentsubtype3)
        appendToLogFile(`Pass: Incident subtype automatically changed when Incident type is updated`)
        await Mappage.locator(`//button[contains(@class,'event-panel-header-save-button')]`).click()
        await page.waitForTimeout(2000)
        // await page.pause()
        let changedtype = `${await IncidentPanelpage.Incidenttypecode.textContent()} - ${await IncidentPanelpage.Incidenttype.textContent()}`
        let changedsubtype =`${await IncidentPanelpage.Incidentsubtypecode.textContent()} - ${await IncidentPanelpage.Incidentsubtype.textContent()}`
        console.log('chnagedtype:',changedtype,'changedsubtype:',changedsubtype)
        if(changedtype==Incidenttype3 && changedsubtype ==Incidentsubtype3)
        {
            appendToLogFile(`Pass: The incident type and subtype are changed correctly`)
        }
       else{
        appendToLogFile(`Fail: The Incident type and subtype are not correctly changed`)
       }

       appendToLogFile(`Test Passed`)
    await context.close()

    }
)

