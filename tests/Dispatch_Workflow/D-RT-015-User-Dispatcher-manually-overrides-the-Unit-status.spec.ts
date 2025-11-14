//-----------------------=----------------------------------------------- TODO -------------------------------------------------------------------------------------
import {test, expect} from '../../Fixtures/loginfixture'
//import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error, log } from 'console';


test('D-RT-015', async ({FCOpage,OperatorPage}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const {page:page1, mapPage:mapPage1} = OperatorPage
        const {page:page2, mapPage:mapPage2} = FCOpage
        const Operatorpages=new PageObjects(page1);
        const OperatorMappages = new PageObjects(mapPage1)
        const FCOpages = new PageObjects(page2)

        //step1,2,3,4: login as dispatcher, call taker and create an incident
        let [Post_code,Incidenttype,IncidentSubtype]=await FCOpages.CommonUtilspage.GetRandomPostCodeTypeSubtype()
        //const Incident_ID =await FCOpages.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype)
        const Incident_ID='MPS20250905000046'

        //step5: From the machine where you have logged in as Dispatcher, verify incident board 
        if(await Operatorpages.IncidentBoardSearchpage.incidentboardsearch(null,Incident_ID)=='Unassigned')
        {
            appendToLogFile(`Pass: Incident ${Incident_ID} is in unassigned column`)
        }
        else{
            appendToLogFile(`Fail: Incident ${Incident_ID} is not in unassigned column`)
        }

        //step6:Click on the Kebab menu on the incident and select "Despatch Unit" 
        await Operatorpages.IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Despatch Unit')
        await page1.waitForTimeout(2000)
        if(await Operatorpages.DialogOpenpage.DialogOpen(`Despatch Unit`,null))
        {
            appendToLogFile(`Pass: Despatch Unit dialog displayed successfully`)
        }
        else{
            appendToLogFile(`Fail: Despatch Unit dialog not displayed`)
        }

        //step7: select a unit from dropdown and submit
        const result =await Operatorpages.DespatchUnitpage.DespatchUnit(null,Incident_ID);
        let UnitId;
        if(typeof result === 'string')
        {
            UnitId =result;
            appendToLogFile(`Pass: Unit ${UnitId} successfully assigned to Incident ${Incident_ID}`)
        }
        else{
            appendToLogFile(`Fail: Unit Not despatched successfully`)
            throw error(`Failing the test as unit not successfully despatched`)
        }

        //step8: Find the unit on the map, right click on it and click on "Acknowledge"
        await mapPage1.bringToFront()
        //  await page1.pause()
        await OperatorMappages.MapFunctionpage.MapSearchUnit(UnitId)
        // await page1.pause()
        await OperatorMappages.MapFunctionpage.rightClickMapUnitIcon(UnitId,'Acknowledge')
        //await page1.pause()


        

    }
)