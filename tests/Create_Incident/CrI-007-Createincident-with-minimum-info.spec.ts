//const { appendFile } = require('fs');
import { test, expect, Browser, Page } from '@playwright/test';
import testdata from '../../testdata/data.json';
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';

test('CRI-007', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)
        const{loginpage,Contactformpage, CommonUtilspage, RecentlistContactSearchpage,IncidentBoardSearchpage,logoutpage}=pages;
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        await loginpage.waitForNewPageAndCheckTitle()
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()

        //Step1:attempt to send to dispatch with only location information 
        await Contactformpage.AttendanceLocation.fill(Post_code)
        await Contactformpage.locationsearch.first().click()
        await page.locator("svg[data-icon='check-circle']").waitFor()
        await issendtodespatchdisabled(Contactformpage,'location')
        //step2: attempt to send to dispatch with only incident type information (NO SUB-TYPE).
        await Contactformpage.ClearForm()
        await Contactformpage.IncidentType.fill(Incidenttype);
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        //await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_TYPE_SELECT)',Incidenttype)
        //clearing sub type as it auto -populates
        await Contactformpage.IncidentSubType.clear()
        //await page.locator("//*[@label='(LBL_CALLTAKER_SUBTYPE_SELECT)']//div[contains(@class,'hxgn-inner-select__value-container--has-value')]/following-sibling::*/child::div[1]").click()
        await issendtodespatchdisabled(Contactformpage,'Incidenttype')
        //step3:  attempt to send to dispatch with only incident type and sub-type information.
        await Contactformpage.ClearForm()
        await Contactformpage.IncidentType.fill(Incidenttype);
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        await Contactformpage.IncidentSubType.fill(IncidentSubtype);
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        /*await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_TYPE_SELECT)',Incidenttype)
        await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_SUBTYPE_SELECT)',IncidentSubtype)*/
        await issendtodespatchdisabled(Contactformpage,'Incident type &Sub-type')

        //Step4: attempt to send to dispatch with only location and incident type information (NO SUB-TYPE).
        await Contactformpage.ClearForm()
        await page.waitForTimeout(3000)
        await Contactformpage.AttendanceLocation.fill(Post_code)
        await Contactformpage.locationsearch.first().click()
        await page.locator("svg[data-icon='check-circle']").waitFor()
        //await CommonUtilspage.SelectDropdownValue('(LBL_CALLTAKER_TYPE_SELECT)','C05 - Robbery - Personal')
        await Contactformpage.IncidentType.fill(Incidenttype);
        await page.waitForTimeout(2000);
        await page.keyboard.press("Enter");
        //clearing sub type as it auto -populates
        await Contactformpage.IncidentSubType.clear()
        //await page.locator("//*[@label='(LBL_CALLTAKER_SUBTYPE_SELECT)']//div[contains(@class,'hxgn-inner-select__value-container--has-value')]/following-sibling::*/child::div[1]").click()
        await page.waitForTimeout(3000)
        await issendtodespatchdisabled(Contactformpage,'Location, Incident type')

        //Step5: create a contact and select location, incident type and sub-type information and check on the board
        await Contactformpage.ClearForm()
        await page.waitForTimeout(3000)
        const Contact_ID= await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
        await RecentlistContactSearchpage.recentlistcontactsearch(Contact_ID)
        await issendtodespatchdisabled(Contactformpage,'Location ,type & subtype')

        //Step6: As a call taker, select send to dispatch.Do not end the call. 
        await Contactformpage.sendtodespatch.click()
        await page.waitForTimeout(3000)

        let headertext = await page.locator("//div[@class='ct-event-header']").textContent()
        if(!headertext){
            throw new Error('Text content not found. Cannot extract Incident ID.');
        }
        if(headertext.includes('Unassigned')){
         appendToLogFile(`Pass : The Incident ${Contact_ID} is sent to Dispatch`)
        }
        else{
         appendToLogFile(`Fail: The Incident ${Contact_ID} is NOT sent to Dispatch`)
        }
        //Step 7: Observe the incident board of the BCU that covers the area that the incident is located in.
        let DGroup = await page.locator("//table[@id='agencygadgetResponse']//td[6]").textContent()
        await logoutpage.logout()
        await page.waitForTimeout(10000)
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        if(await IncidentBoardSearchpage.incidentboardsearch(DGroup,Contact_ID)=='Unassigned')
        {
            appendToLogFile(`Pass:Incident ${Contact_ID} is available in Incident board in unassigned column`)
        }
        else{
            appendToLogFile(`Fail: Incident ${Contact_ID} NOT  available in Incident board in unassigned column `)
        }
        appendToLogFile(`Test passed`)
        await context.close()
    }
)

    async function issendtodespatchdisabled(Contactformpage:any,enteredvalue:any){
        let buttonclass = await Contactformpage.sendtodespatch.getAttribute('class')
        if(buttonclass.includes('disabled'))
        {
            appendToLogFile(`Pass: send to despatch button disabled after entering only ${enteredvalue}`)
            return true
        }
        else{
            appendToLogFile(`Fail: send to despatch button NOT disabled after entering only ${enteredvalue}`)
            return false
        }
    }
