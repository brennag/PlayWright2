import { Page, Locator, expect } from '@playwright/test';
import { InvokeCommand } from '../General/InvokeCommand';
import { appendToLogFile } from '../../tests/testlogs';
import { CommonUtils } from '../CommonUtils';

class SelectIncident {
    page: Page;
    CommandLine: Locator;
    InputCommand: Locator;
    panelcontent: Locator;
    CloseBtn: Locator;
    CommonUtilspage: CommonUtils;

    constructor(page: Page) {
        this.page = page;
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
        this.panelcontent = page.locator("event-panel-remarks-content").nth(1);
        this.CloseBtn = page.locator(`//*[@id="hide-event-panel"]`);
        this.CommonUtilspage = new CommonUtils(page);
    }

    /**
     * Selects an incident by its ID. If the panel for the incident is already open, it skips reopening.
     * @param IncidentId - The ID of the incident to select.
     * @returns A boolean indicating whether the incident panel was successfully opened.
     */
    async SelectIncident(IncidentId: string): Promise<boolean> {
        // Check if the incident panel is already open
        const isIncidentPanelOpened = await this.page
            .locator(`//span[@class='dialog-text-display ' and starts-with(text(),'${IncidentId}')]`)
            .isVisible();

        if (isIncidentPanelOpened) {
            console.log(`Pass: Incident panel already opened for Incident ${IncidentId}`);
            return true;
        } else {
            // If not open, invoke the command to select the incident
            const InvokeCommandpage = new InvokeCommand(this.page);
            //await InvokeCommandpage.invokecommand(`Select Incident -e ${IncidentId}`);
            await InvokeCommandpage.invokecommand(`Select Incident -e ${IncidentId}`) //added this temporarily as 'Select Incident' is not working.
            await this.page.waitForTimeout(10000);

            const isPanelOpenedAfterCommand = await this.page
                .locator(`//span[@class='dialog-text-display ' and starts-with(text(),'${IncidentId}')]`)
                .isVisible();

            if (isPanelOpenedAfterCommand) {
                console.log(`Pass: Incident panel opened for Incident ${IncidentId}`);
                return true;
            } else {
                console.log(`Fail: Incident panel not opened for Incident ${IncidentId}`);
                return false;
            }
        }
    }
}

export { SelectIncident };