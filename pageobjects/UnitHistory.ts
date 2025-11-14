import { Page, Locator } from '@playwright/test';
import { DialogOpen } from './General/DialogOpen';
import { CommonUtils } from './CommonUtils';
import { stat } from 'fs';
import { login } from './General/login';
import { time } from 'console';

class UnitHistory {
    page: Page;
    dialogopenpage: DialogOpen;
    commonUtilsPage: CommonUtils;
    dateSettingdropdown: Locator;
    datesSetting: Locator;
    UnitIdlocator: Locator;
    eventIdlocator: Locator;
    results: Locator;
    stationlocator: Locator;
    submitbutton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.dialogopenpage = new DialogOpen(page)
        this.commonUtilsPage = new CommonUtils(page)
        this.dateSettingdropdown = page.locator(`//*[contains(text(),'Date Setting')]/ancestor::*[@class="flex-row"][1]/following-sibling::*[1]//*[contains(@class,"select__dropdown")]`);
        this.datesSetting = page.getByText('Last 12 Hours', { exact: true });
        this.UnitIdlocator = page.locator(`//input[@request-key="'unitId'"]`);
        this.eventIdlocator = page.locator(`//input[@request-key="'eventId'"]`)
        this.stationlocator= page.locator(`//input[@request-key="'station'"]`)
        this.results = page.getByRole('button', { name: 'View All Results', exact: true });
        this.submitbutton= page.locator(`//*[@id="UNIT-HISTORY"]//*[contains(@class,'submit-btn')]`)
    }


    async selectdropdownvalue(inputTagname: string, value: string)
    {
        await this.page.locator(`//${inputTagname}//input`).fill(value)
        await this.page.waitForTimeout(1000)
        await this.page.keyboard.press('Enter')
    }

    async unitHistory(
    UnitId: string,
    DateRange: string|null =null,
    EmployeeID: string | null = null,
    PositionId: string | null = null,
    ActionCode: string | null = null,
    DespatchGroup: string | null = null,
    UnitType: string | null = null,
    station: string | null = null,
    vehicle: string | null = null,
    ): Promise<boolean> {
        
        await this.dialogopenpage.DialogOpen('Unit History',`Unit History -u ${UnitId}`)

        // Set the date range
        await this.dateSettingdropdown.click()
        await this.page.waitForTimeout(1000)
        if(DateRange){
            await this.page.locator(`//*[starts-with(text(),'${DateRange}')]`).last().click();   
        }
        else{
            await this.page.locator(`//*[starts-with(text(),'Last Hour')]`).last().click();
        }

        await this.UnitIdlocator.fill(UnitId);
        if(EmployeeID){
            await this.selectdropdownvalue('angwrap-unit-employee-id-selector',EmployeeID)
        }
        if(PositionId){
            await this.selectdropdownvalue('angwrap-dialog-position-id-selector',PositionId)
        }
        if(ActionCode){
            await this.selectdropdownvalue('dialog-unit-action-codes',ActionCode)
        }
        if(DespatchGroup){
            await this.selectdropdownvalue('dialog-dispatch-group-selector',DespatchGroup)
        }
        if(UnitType){
            await this.selectdropdownvalue('dialog-unit-type-selector',UnitType)
        }
        if(station){
            await this.stationlocator.fill(station)
        }
        if(vehicle){
            await this.selectdropdownvalue('dialog-vehicle-ids-selector',vehicle)
        }

        // Submit the request
        await this.submitbutton.click()

        // View all results
        if(await this.results.isVisible()){
            await this.results.click();
            console.log(`Unit History available for the search criteria`)
            return true
        }
        else{
            console.log(`Unit History NOT available for the search criteria`)
            return false
        }
        
    }

    columnIndexMap: Record<string, number> = {
        Status:1, Incident:2, UnitType: 3, Agency: 4, Despatch: 5,
        Location:6, Date: 7, Time: 8, Comments: 9, createdEmployeeID: 10

    }
    
    /**
     * 
     * @param UnitID -unit value as string
     * @param columnName can be Status,Incident,UnitType, Agency, Despatch,
        Location, Date, Time, Comments, createdEmployeeID
     * @returns All the values of the column passed
     */

    async getUnitHistoryValue(UnitID: string,columnName: string)
    {
        let num= this.columnIndexMap[columnName]
        let allValues: string[]=[]
        const textlocator= this.page.locator(`//*[@id="UNIT-HISTORY"]//*[@title="${UnitID}"]/parent::*/following-sibling::*[${num}]/child::*`)
        if(await textlocator.first().isVisible()){
            for(let i=0; i<await textlocator.count();i++){
            let text =await textlocator.nth(i).textContent()
            const date= await this.page.locator(`//*[@id="UNIT-HISTORY"]//*[@title="${UnitID}"]/parent::*/following-sibling::*[7]/child::*`).nth(i).textContent()
            const time=await this.page.locator(`//*[@id="UNIT-HISTORY"]//*[@title="${UnitID}"]/parent::*/following-sibling::*[8]/child::*`).nth(i).textContent()
            let datetime =`Date:(${date}) & Time: (${time})`
            allValues.push(`${text} - ${datetime}`)
            }
        }
        
        console.log(`There are ${await textlocator.count()} rows found for the ${columnName} . here are its values: ${allValues}`)
        return allValues;
        
    }

}

export { UnitHistory };