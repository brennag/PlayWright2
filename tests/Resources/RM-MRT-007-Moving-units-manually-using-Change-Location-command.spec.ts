import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {test, expect} from '../../Fixtures/loginfixture'



test('RM-MRT-007', async ({OperatorPage}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const { page: page, mapPage: mappage } = OperatorPage
        const OperatorPO = new PageObjects(page)
        const {UnitFilterspage, InvokeCommandpage, MenuNavigationpage,CommonUtilspage, changeUnitLocationnewpage} = OperatorPO

        //Step1,2: Login as dispatcher and Select the unit on the Map/unit board.
        let Unit_ID;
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
        // await page.locator(`//*[@data-item-index="0"]//*[@type="checkbox"]`).click()
        // await page.pause()
        //Step3: In the command bar, enter Change Location and hit enter button.

        //await InvokeCommandpage.invokecommand('CHANGE LOCATION')
        if(await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Unit','Status','Change Location'))
        {
            appendToLogFile(`Pass: Change Location dialog is displayed`)
        }
        else{
            appendToLogFile(`Fail: Change location dialog displayed`)
        }

        //Step 4,5,6 : select new location and click Arrive Radio button nder change unit status and submit
        const [postcode,type,subtype] = await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        await changeUnitLocationnewpage.changeUnitLocation(Unit_ID,postcode,'At Incident')

        //step7: Check the unit which has moved in the above step and check the status of the unit.
        await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'],[[Unit_ID]])
        let location = (await page.locator(`//*[@data-automation="header=Current Location"]`).textContent())?.trim()
        let unit_status =(await page.locator(`//*[@data-automation="header=Status"]`).textContent())?.trim()
        if(location && location.includes(postcode))
        {
            appendToLogFile(`Pass: Unit has moved correctly to the desired location`)
        }
        else{
            appendToLogFile(`Pass: Unit has NOT  the desired location`)
        }

        if(unit_status && unit_status =='At Incident')
        {
            appendToLogFile(`Pass: Unit status correctly updated as 'At Incident'`)
        }
        else{
            appendToLogFile(`Fail: Unit status NOT correctly updated as 'At Incident`)
        }



    }
)