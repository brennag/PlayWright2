import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';

test('CRI-099, CRI-100, CRI-101 & CRI-102', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)


        const{loginpage,Contactformpage,IncidentCardContextMenupage,DialogOpenpage,HoldIncidentpage,IncidentBoardSearchpage,UnitFilterspage,
            SetUnitOutOfServicepage,InvokeCommandpage,CommonUtilspage}=pages
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        // await loginpage.validLogin('Veena','HxGN@1234567','1030/Veena')
        let Mappage =await loginpage.waitForNewPageAndCheckTitle()

        let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        //await page.pause()
        const Incident_ID=await Contactformpage.CreateInc(Post_code,Incident_Type,Incident_Sub_Type)
        console.log('Incidentid:', Incident_ID)
         const holdMinutesDuration = '2'
        const remark ='Holding Incident for test'
               //Step1: On the incident board, select the incident card context menu and select Hold incident.
        /*await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Hold Incident')
        if(await DialogOpenpage.DialogOpen('Hold Incident',null)){
        appendToLogFile(`Pass: The hold incident dialog is displayed`)
        }
        else{
        appendToLogFile(`Fail: The hold incident dialog is NOT displayed`)
        }

        //Step2: Set Hold Minutes Duration to 2 and add a remark and submit
       
        await HoldIncidentpage.HoldIncident(Incident_ID,holdMinutesDuration,null,null,remark)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Awaits Tasking')
        {
        appendToLogFile(`Pass: Incident is moved to Awaits Tasking after held for duration ${holdMinutesDuration}`)
        }
        else{
        appendToLogFile(`Fail: Incident is NOT moved to Await Tasking Column`)
        }

        //Step 3: Observe the incident board after 2 minutes.
        await page.waitForTimeout(2*60*1000)
        await page.waitForTimeout(2000)
        //await page.pause()
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
        appendToLogFile(`Pass: The incident card is moved from the Awaits tasking column to the Unassigned column.`)
        }
        else{
        appendToLogFile(`Fail: The incident card is NOT moved from the Awaits tasking column to the Unassigned column.`)
        }*/

        //Step: 4,5,6 :Hold Incident for Unavailable unit and later make it available
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'],[['Available']])
        //getting the first available unit and making it unavailable
        await page.evaluate(() => {
        const el = document.querySelector(`#grid-scrollbar`);
        if (el) el.scrollTop = 0;
        });
        let Unit_ID = await page.locator(`//*[@data-testid="unitsTextRoot"]`).first().textContent()
        let service_code ='ADMIN  -  Admin'
        if(Unit_ID){
        if(await SetUnitOutOfServicepage.setUnitOutOfService(Unit_ID,service_code,null,null,null))
        {
        appendToLogFile(`Pass: Unit '${Unit_ID}' Successfully set out of service`)
        }
        else{
        appendToLogFile(`Fail: Unit '${Unit_ID}' NOT set out of service`)
        }}
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Hold Incident')
        await HoldIncidentpage.HoldIncident(Incident_ID,holdMinutesDuration,Unit_ID,null,remark)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Awaits Tasking')
        {
        appendToLogFile(`Pass: Incident is moved to Awaits Tasking after held for duration ${holdMinutesDuration} and unit ${Unit_ID}`)
        }
        else{
        appendToLogFile(`Fail: Incident is NOT moved to Await Tasking Column`)
        }
        await page.waitForTimeout(2*60*1000)
        await page.waitForTimeout(2000)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Awaits Tasking')
        {
        appendToLogFile(`Pass: Incident stays in Awaits Tasking after duration ${holdMinutesDuration} over and unit ${Unit_ID} not available`)
        }
        else{
        appendToLogFile(`Fail: Incident is NOT in Await Tasking Column`)
        } 
        
        //Step7: Go to the units tab and set the unit to available and observe incident board
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'],[[`${Unit_ID}`]])         
        await page.locator(`//*[@data-testid="unitsTextRoot"]`).click({button:"right"})
        await page.locator(`//*[@title="Into Service"]`).click()
        await expect(page.locator(`//*[@data-automation="header=Status"]`)).toContainText('Available')
        appendToLogFile(`Pass: Unit ${Unit_ID} is set as Available`)
        await page.waitForTimeout(3000)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: The incident card is moved from the Awaits tasking column to the Unassigned column after unit is available`)
        }
        else{
            appendToLogFile(`Fail: The incident card is NOT moved from the Awaits tasking column to the Unassigned column after unit is available`)
        }
        
        //Step8: Go to the units tab and set all the units of a certain type to unavailable.
        let unit_type ='AREA'
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status','Type'],[['Available'],[`${unit_type}`]])
        await page.locator(`//*[contains(@class,'grid-header HeaderRow')]//*[@type="checkbox"]`).click()
        await InvokeCommandpage.invokecommand('OUT OF SERVICE')
        await page.waitForTimeout(1000)
        await SetUnitOutOfServicepage.servicecodedropdown.scrollIntoViewIfNeeded()
        await SetUnitOutOfServicepage.servicecodedropdown.click()
        await page.waitForTimeout(1000)
        await page.locator(`//*[starts-with(text(),'${service_code}')]`).last().click();
        await SetUnitOutOfServicepage.submitbtn.click()

        //Step9,10: hold incident with unit type    
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Hold Incident')
        await HoldIncidentpage.HoldIncident(Incident_ID,'1',null,unit_type,remark)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Awaits Tasking')
        {
        appendToLogFile(`Pass: Incident is moved to Awaits Tasking after held for Unit type ${unit_type}`)
        }
        else{
        appendToLogFile(`Fail: Incident is NOT moved to Await Tasking Column after held for Unit type ${unit_type}`)
        }        

        //Step11:Go to the units tab and set a unit of a that type to available. 
        await page.waitForTimeout(60*1000)
        await page.waitForTimeout(2000)
        await page.locator(`//*[@title="Units"]`).click()
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status','Type'],[['Unavailable'],[`${unit_type}`]]) 
        await page.locator(`//*[@data-testid="unitsTextRoot"]`).first().click({button:"right"})
        await page.locator(`//*[@title="Into Service"]`).click()
        await page.waitForTimeout(3000)
        // await expect(page.locator(`//*[@data-automation="header=Status"]`).first()).toContainText('Available')
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: The incident card is moved from the Awaits tasking column to the Unassigned column after unit Type is available`)
        }
        else{
            appendToLogFile(`Fail: The incident card is NOT moved from the Awaits tasking column to the Unassigned column after unit Type is available`)
        }

        //Step12,13 :Set Hold Minutes Duration to 20 and add a remark.
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Hold Incident')
        await HoldIncidentpage.HoldIncident(Incident_ID,'20',null,null,remark)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Awaits Tasking')
        {
        appendToLogFile(`Pass: Incident is moved to Awaits Tasking after held for 20 min`)
        }
        else{
        appendToLogFile(`Fail: Incident is NOT moved to Await Tasking Column after held for 20 min`)
        }  

        //Step15,16:Enter command MOVE TO UNASSIGNED in command line. Select the Incident ID to move, add a remark, and press Submit.
        await InvokeCommandpage.invokecommand(`MOVE TO UNASSIGNED -e ${Incident_ID}`)
        await page.waitForTimeout(5000)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: The incident card is moved from the Awaits tasking column to the Unassigned column after executing 'MOVE TO UNASSIGNED' command`)
        }
        else{
            appendToLogFile(`Fail: The incident card is NOT moved from the Awaits tasking column to the Unassigned column after 'MOVE TO UNASSIGNED' command`)
        }
    await context.close()


    }
)