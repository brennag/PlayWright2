import { Page, Locator } from 'playwright';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';

class ChangeUnitLocation {
    private page: Page;
    private CommonUtilspage: CommonUtils;
    private DialogOpenpage: DialogOpen;
    private locationInput: Locator;
    private SubmitBtn: Locator;
    private addUnitButton: Locator;
    private unitIdDropdown: Locator;
    private unitIdField: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page);
        this.DialogOpenpage = new DialogOpen(page);

        this.locationInput = page.locator(
            `//span[normalize-space()='Change Location']/ancestor::div[contains(@class,'main-command-dialog-container')]//div[@id='LOCATION-INPUT-FIELD']//input`
        );
        this.SubmitBtn = page.locator(".btn.btn-primary.submit-btn.cd-tabbable.ng-binding");
        this.addUnitButton = page.locator(`//button[@class='btn btn-default btn-xs']`);
        this.unitIdDropdown = page.locator(
            `//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,"select__dropdown")]`
        ).first();
        this.unitIdField = page.locator(
            `//div[contains(@class, 'hxgn-inner-select__value-container')]`
        ).first();
    }

    async changeUnitLocation(UnitId: string, Location: string): Promise<void> {
        try {
            console.log(`[ChangeUnitLocation] Opening 'Change Location' dialog...`);
            await this.DialogOpenpage.DialogOpen(`Change Location`, 'CHANGE LOCATION');

            // Handle Unit ID
            if (!(await this.unitIdField.isVisible())) {
                console.log(`[ChangeUnitLocation] Unit ID control not visible. Clicking Add Unit button...`);
                await this.addUnitButton.waitFor({ state: 'visible', timeout: 5000 });
                await this.addUnitButton.click();

                console.log(`[ChangeUnitLocation] Waiting for Unit ID dropdown to appear...`);
                await this.unitIdDropdown.waitFor({ state: 'visible', timeout: 5000 });
                console.log(`[ChangeUnitLocation] Unit ID control appeared.`);
            }

            // Select the Unit ID
            console.log(`[ChangeUnitLocation] Opening Unit ID dropdown...`);
            await this.unitIdDropdown.click();
            console.log(`[ChangeUnitLocation] Waiting for Unit ID option '${UnitId}'...`);
            const unitOption = this.page.locator(`//*[text()='${UnitId}']`).first();
            await unitOption.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`[ChangeUnitLocation] Clicking Unit ID option '${UnitId}'...`);
            await unitOption.click();

            // Enter location
            console.log(`[ChangeUnitLocation] Typing location '${Location}' into input...`);
            await this.locationInput.fill(Location);

            // Trigger dropdown for locations
            console.log(`[ChangeUnitLocation] Pressing ArrowDown to trigger suggestion dropdown...`);
            await this.page.keyboard.press('ArrowDown');

            const locationOptions = this.page.locator(
                "//div[contains(@class,'hxgn-inner-select__option') or contains(@class,'option') or @role='option' or @role='listitem']"
            );

            let selectedLocation = '<none>';
            try {
                console.log(`[ChangeUnitLocation] Waiting for first location option to appear...`);
                await locationOptions.first().waitFor({ state: 'visible', timeout: 5000 });
                selectedLocation = (await locationOptions.first().textContent())?.trim() || '<empty>';
                console.log(`[ChangeUnitLocation] Clicking first location option: '${selectedLocation}'`);
                await locationOptions.first().click();
            } catch {
                console.log(`[ChangeUnitLocation] Location options not visible, pressing Enter to select highlighted option...`);
                await this.page.keyboard.press('Enter');
            }

            // Confirm selection
            console.log(`[ChangeUnitLocation] Pressing Enter and clicking Submit...`);
            await this.page.keyboard.press('Enter');
            
            await this.SubmitBtn.click();

            console.log(`[ChangeUnitLocation] Location successfully changed to '${selectedLocation}'`);
        } catch (error) {
            console.error('[ChangeUnitLocation][ERROR] Failed to change location:', error);
            await this.page.screenshot({ path: `./changeUnitLocation-error-${Date.now()}.png` });
            throw error;
        }
    }
}

export { ChangeUnitLocation };
