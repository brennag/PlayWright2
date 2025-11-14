//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error } from 'console';


test('D-MCI-003', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, IncidentBoardSearchpage, IncidentCardContextMenupage, DialogOpenpage, DespatchUnitpage,UnitFilterspage}=pages;

        //Step1,2: Logon to OnCall as dispatcher [any BCU/sector] and navigate to incident board 
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID =await Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        await expect(page).toHaveTitle("Incidents - HxGN OnCall® Despatch")
        appendToLogFile(`Pass: The dispatcher is presented with the incident board.`)

        //Step3:Find the incident from the Unassigned queue and right click on the incident. A popup menu should should appear
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: Incident is in Unassigned Column`)
        }
        else{
            appendToLogFile(`Fail: Incident is NOT in Unassigned Column`)
        }
        let Unit_ID;
        let result =await UnitFilterspage.getFirstAvailableUnit()
        if(typeof result === 'string' ){
            Unit_ID = result;
        }
        else{
            throw error(`No unit is available`)
        }

        await IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Despatch Unit')

        //Step4: Choose dispatch unit from the pop-up menu, "Dispatch Uint" dialog should appear
        if(await DialogOpenpage.DialogOpen('Despatch Unit',null))
        {
            appendToLogFile(`Pass: Dispatch unit dialog displayed`)
        }
        else{
            appendToLogFile(`Fail: Dispatch Unit dialog not displayed`)
        }

        //Step5: Fill in the unit details and click submit

        // const Unit_ID ='KUNIT'
    
        if(await DespatchUnitpage.DespatchUnit(Unit_ID,Incident_ID))
        {
            appendToLogFile(`Pass: Unit:${Unit_ID} despatched successfully to incident:${Incident_ID}`)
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