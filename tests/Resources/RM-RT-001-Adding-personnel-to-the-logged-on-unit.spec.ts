import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {test, expect} from '../../Fixtures/loginfixture'
import { error } from 'console';



test('RM-MRT-001', async ({OperatorPage}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const { page: page, mapPage: mappage } = OperatorPage
        const OperatorPO = new PageObjects(page)
        const {UnitFilterspage,EditUnitPropertiespage, InvokeCommandpage, DialogOpenpage, UnitHistorypage} = OperatorPO

        //Step1,2,3: Login as dispatcher and Select the unit on the Map/unit board and assign any personnel to the unit using unit properties.
        let Unit_ID;
        let Employee_Name ='Personnel'
        let EmployeeID ='199929'
        let Unit_Status= 'UE'
        const result=await UnitFilterspage.getFirstAvailableUnit()
        if(typeof result ==='string')
        {
            Unit_ID = result
        }
        else {
            throw new Error('Unit_ID must be a valid string, but received an invalid value.'); // Throw an error if result is not a string
        }

        if(await UnitFilterspage.selectUnit(Unit_ID)){
            appendToLogFile(`Pass: Unit ${Unit_ID} selected successfully`)
        }
        else{
            appendToLogFile(`Fail: Unit ${Unit_ID} NOT selected`)
        }

        await InvokeCommandpage.invokecommand('UNIT PROPERTIES')


        if(await DialogOpenpage.DialogOpen(`${Unit_ID} - Edit Unit Properties`,null))
        {
            appendToLogFile(`Pass: Edit Unit Properties dialog displayed for ${Unit_ID}`)
        }
        else{
            throw error(`Fail: Edit Unit Properties dialog  NOT displayed for ${Unit_ID}`)
        }
        if(await EditUnitPropertiespage.editPersonnel(Employee_Name,EmployeeID))
        {
            appendToLogFile(`Pass: Personnel added to the unit ${Unit_ID} successfully`)
        }
        else{
            appendToLogFile(`Fail: Personnel NOT added to the unit ${Unit_ID}`)
        }
        // await page.pause()

        //step4: Open Command bar, enter Unit History, select it from drop  down  list and hit enter button.
        if(await UnitHistorypage.unitHistory(Unit_ID,null,EmployeeID))
        {
            appendToLogFile(`Pass: Unit History displays the search results with EmployeeID '${EmployeeID}'`)
        }
        else{
           appendToLogFile(`Fail: Unit History NOT displayed any search results with EmployeeID '${EmployeeID}'}`) 
           throw error(`Fail: Unit History NOT displayed any search results with EmployeeID '${EmployeeID}'`)
        }
        let UnitHistoryStatus=await UnitHistorypage.getUnitHistoryValue(Unit_ID,'Status')
        if(UnitHistoryStatus[0].includes(Unit_Status))
        {
            appendToLogFile(`Pass: Unit History Correctly shows Unit status`)
        }
        else{
           appendToLogFile(`Fail: Unit History NOT Correctly shows Unit status`) 
        }


        //Delete personnel
        await InvokeCommandpage.invokecommand(`Unit Properties -U ${Unit_ID}`)
        await EditUnitPropertiespage.deletePersonnel(Employee_Name)
        await page.pause()


    
    }
)