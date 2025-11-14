import { appendToLogFile } from '../../tests/testlogs';
import { Page, Locator } from 'playwright';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';

export class changeUnitLocationNew{
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    unitvaluelocator: Locator;
    locationfield : Locator;
    locationsearch : Locator;
    backtoIncidentLocation: Locator;

    constructor(page: Page)
    {
        this.page =page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.unitvaluelocator = page.locator(`//*[contains(@class,'dialog-field-unit-container')]//*[contains(@class,'hxgn-inner-select__single-value')]`)
        this.locationfield = page.locator(`//*[@id="LOCATION-INPUT-FIELD"]//input`)
        this.locationsearch = page.locator(".location-result").first()
        this.backtoIncidentLocation = page.locator(`//*[text()='Back to incident location']/preceding-sibling::*`)
    }



    async changeUnitLocation(UnitId: String,Location: string, UnitStatus: string|null)
    {
        let found= true
        await this.DialogOpenpage.DialogOpen(`Change Location`,`CHANGE LOCATION -u ${UnitId}`)
        const unitvalueinDialog =await this.unitvaluelocator.textContent()
        if(unitvalueinDialog && unitvalueinDialog==UnitId)
        {
            console.log(`Unit value correctly populated in change Location dialog`)
        }
        else{
            console.log(`Unit value NOT correctly populated in change Location dialog`)
            found = false;
        }

        await this.locationfield.fill(Location)
        await this.page.waitForTimeout(2000)
        if(await this.locationsearch.isVisible())
        {
            await this.locationsearch.click()
            await this.page.waitForTimeout(5000)
        }
        if(UnitStatus){
        await this.page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[text()='${UnitStatus}']/parent::*/preceding-sibling::*[@type="radio"]`).click()
        }

        await this.CommonUtilspage.submitButtoninDialog.click()
        await this.page.waitForTimeout(3000)
        if(!await this.DialogOpenpage.DialogOpen(`Change Location`,`CHANGE LOCATION -u ${UnitId}`))
        {
            console.log(`Change Unit location details submitted successfully`)
            return true
        }
        else{
            console.log(`Change Unit location details NOT submitted successfully`)
            return false
        }



    }
}