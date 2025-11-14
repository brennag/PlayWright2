import { expect, Page, Locator } from '@playwright/test';
//import { SideMenu } from '../../pages/sidemenu';

class SetPosition {
    page: Page;
    setPosition_dialog: Locator;
    minimisedialog_button: Locator;
    closeDialog_button: Locator;
    positionSelection_textbox: Locator;
    positionSelector_dropdown: Locator;
    showAll_Checkbox: Locator;
    cancel_button: Locator;
    submit_button: Locator;

    constructor(page: Page) {
        this.page = page;
        this.setPosition_dialog = page.getByRole('button', { name: 'Set Position ID – × Position' });
        this.minimisedialog_button = page.getByRole('button', { name: '–', exact: true });
        this.closeDialog_button = page.getByRole('button', { name: '×', exact: true });
        //this.positionSelection_textbox = page.locator({ className: "hxgn-inner-select__single-value" });
        this.positionSelection_textbox = page.locator('.hxgn-inner-select__single-value');
        //this.positionSelector_dropdown = page.locator({ className: "hxgn-inner-select__indicator hxgn-inner-select__dropdown-indicator" });
        this.positionSelector_dropdown = page.locator('.hxgn-inner-select__indicator hxgn-inner-select__dropdown-indicator' );
        //this.showAll_Checkbox = page.locator({ className: "hxgn-checkbox" });
        this.showAll_Checkbox = page.locator('hxgn-checkbox');
        this.cancel_button = page.locator('#command-dialog').getByRole('button', { name: 'Cancel' });
        this.submit_button = page.getByRole('button', { name: 'Submit', exact: true });
    }


    async SetPosition (position)
    {
        //const Sidemenu = Sidemenu
        //await Sidemenu.SetPosition();
        await expect(this.setPosition_dialog).toBeVisible();
        //await 
        await this.submit_button.click();

        
    }
}
module.exports = {SetPosition}