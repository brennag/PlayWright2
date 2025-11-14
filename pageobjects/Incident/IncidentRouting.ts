import { Page, Locator } from '@playwright/test';
import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';
import { MenuNavigation } from '../General/MenuNavigation';

class IncidentRouting {
    page: Page;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    menuNavigationpage: MenuNavigation;

    constructor(page: Page) {
    this.page = page;
    this.DialogOpenpage = new DialogOpen(page);
    this.CommonUtilspage = new CommonUtils(page);
    this.menuNavigationpage = new MenuNavigation(page)
    }

    async isChecked(CheckboxName: string)
    {
        const isChecked =await this.page.locator(`//h5[text()='${CheckboxName}']/ancestor::*[@class='flex-col'][1]/following-sibling::*[1]//big-checkbox//input`).isChecked()
        return isChecked;
    }

    async clickcheckBox(CheckboxName: string)
    {
        await this.page.locator(`//h5[text()='${CheckboxName}']/ancestor::*[@class='flex-col'][1]/following-sibling::*[1]//big-checkbox//label`).click()
    }

    
}

export {IncidentRouting}
