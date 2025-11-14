import { Page } from '@playwright/test';
interface AcknowledgeUnitDialogParams {
    page: Page;
}
export class AcknowledgeUnitDialog {
    readonly page: Page;

    constructor({ page }: AcknowledgeUnitDialogParams) {
        this.page = page;
    }
    acknowledgeUnitDialog() {
        return this.page.locator('[id="ACKNOWLEDGE-UNIT"]');
    }
    closeDialogButton() {
        return this.page.locator('[ng-click="cd.cancelCommand()"][title="Close"]');
    }
    dropDownOption(eventIdOrUnitId: string) {
        return this.page.locator(`//*[contains(@class, "select__option") and text()="${eventIdOrUnitId}"]`);
    }
    unitIdInput() {
        return this.page.locator(`//div[@id="ACKNOWLEDGE-UNIT"]//div[@component="unit-select"]//input[contains(@id, "react-select")]`);
    }
    eventIdDropdown() {
        return this.page.locator(`[id="ACKNOWLEDGE-UNIT"] [component="event-select"] [class*="inner-select__dropdown-indicator"]`);
    }
    drpDwnOptions(option: string){
        return this.page.locator(`div.hxgn-inner-select__option:text-is('${option}')`)
    }
}
