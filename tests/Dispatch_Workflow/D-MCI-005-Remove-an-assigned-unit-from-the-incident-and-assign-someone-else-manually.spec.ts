import { test, expect } from '../../Fixtures/testfixture';
//import { test, expect } from '@playwright/test';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';


test('D-MCI-005', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, IncidentBoardSearchpage, IncidentCardContextMenupage, DialogOpenpage, DespatchUnitpage,UnitFilterspage}=pages;

        //Step1: Logon to OnCall as dispatcher [any BCU/sector] and navigate to incident board 
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID =await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        await expect(page).toHaveTitle("Incidents - HxGN OnCall® Despatch")
        appendToLogFile(`Pass: The dispatcher is presented with the incident board.`)
        const unitLocator =`//*[@data-automation="header=Unit ID"]`
        let Unit_ID;
        let result =await UnitFilterspage.getFirstAvailableUnit()
        if(typeof result === 'string' ){
            Unit_ID = result;
        }
        else{
            throw error(`No unit is available `)
        }
        // await page.pause()
        await DespatchUnitpage.DespatchUnit(Unit_ID,Incident_ID)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Assigned')
        {
            appendToLogFile(`Pass: Incident is in Assigned queue`)
        }
        else{
            appendToLogFile(`Fail: Incident NOT in Assigned queue`)
        }

        //Step2,3: From the "Assigned" column/tab/queue click on the "Kebab" menu icon on any incident. Select "Deassign Unit" from the Kebab menu. 
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Deassign Unit')
        await expect(page.locator(`//*[@class="preempt-text"]`)).toContainText(`Unit "${Unit_ID}" is either the primary unit or the last unit assigned to the incident "${Incident_ID}"`)
        await page.locator(`//*[@title="Preempt Unit, Return Incident without Unit to Pending"]`).click()
        await page.locator(`//*[contains(@class,'dispatch-confirm-dialog')]//*[@class="btn submit-btn btn-primary"]`).click()
        await page.waitForTimeout(3000)
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass:The Unit is Deassigned. Incident moves to Unassigned queue`)
        }
        else{
            appendToLogFile(`Fail: Incident is NOT in Unassigned Column`)
        }


        //Step4,5: Despatch another unit to incident 
        let Unit_ID2: string|null=null;
   
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Status'],[['Available']])
        if(await page.locator(unitLocator).last().isVisible())
        {
            let text = await page.locator(unitLocator).last().textContent()
            if(text)
            Unit_ID2 =text.trim()
        }
        let i=0
        const count = await page.locator(unitLocator).count()
        while (Unit_ID === Unit_ID2 && i < count) {
            const element = await page.locator(unitLocator).nth(i);
            if (await element.isVisible()) {
                const text = await element.textContent();
                if (text) {
                    Unit_ID2 = text.trim();
                }
            }
            i++;
        }
        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Despatch Unit')
        console.log('Unit_ID:',Unit_ID,'Unit_ID2:',Unit_ID2)
        // await page.pause()
        if(await DialogOpenpage.DialogOpen('Despatch Unit',null))
        {
            appendToLogFile(`Pass: Dispatch unit dialog displayed`)
        }
        else{
            appendToLogFile(`Fail: Dispatch Unit dialog not displayed`)
        }
        if(await DespatchUnitpage.DespatchUnit(Unit_ID2,Incident_ID))
        {
            appendToLogFile(`Pass: Unit:${Unit_ID2} despatched successfully to incident:${Incident_ID}`)
        }
        else{
            appendToLogFile(`Fail: Unit Not Dispatched`)
        }
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Assigned')
        {
            appendToLogFile(`Pass: Incident moved to Assigned queue after unit despatched`)
        }
        else{
            appendToLogFile(`Fail: Incident NOT moved to Assigned queue after unit despatched`)
        }
await context.close()
    }
)
