import { Page, Locator, expect } from '@playwright/test';
import { DialogOpen } from './DialogOpen';
import { appendToLogFile } from '../../tests/testlogs';

class ChangeRole {
    page: Page;
    sideMenu: Locator;
    changeWorkspaceField: Locator;
    changeRoleField: Locator;
    changeWorkspaceDropdown: Locator;
    changeRoledropdown: Locator;
    multipletabsSelector: Locator;
    cancelButton: Locator;
    submitButton: Locator;
    workspaceScreensText: Locator;
    YesButtonInWorkspaceScreensDialog: Locator;
    NoButtonInWorkspaceScreensDialog: Locator;

    constructor(page: Page) {
        this.page = page;
        this.sideMenu = page.locator("//*[@class='oc-navbar-toggle']")
        this.changeWorkspaceField = page.locator(`//*[@name='(lbl_change_role_workspace)']//div[contains(@class, 'hxgn-inner-select__value-container')]`);
        this.changeRoleField = page.locator(`//*[@name="(lbl_change_role_rolename)"]//input[@role="combobox"]`);
        this.changeWorkspaceDropdown = page.locator(`//*[@label="(lbl_change_role_workspace)"]//*[contains(@class,"select__dropdown")]`);
        this.changeRoledropdown = page.locator(`//*[@name="(lbl_change_role_rolename)"]//*[@role="button"]`);
        this.multipletabsSelector = page.locator("button[class='ui-button primary-button']");
        this.cancelButton = page.locator(`//button[@class='btn btn-default cd-tabbable cancel-button']`);
        this.submitButton = page.locator(`//button[@class='btn btn-primary submit-btn cd-tabbable ng-binding']`);
        this.workspaceScreensText = page.locator(`//*[text()="The workspace you are opening contains 1 other screens. Would you like to open these screens in new tabs?"]`);
        this.YesButtonInWorkspaceScreensDialog = page.getByText(`Yes`);
        this.NoButtonInWorkspaceScreensDialog = page.getByRole('button', { name: 'No', disabled: false });
    }

    async changerole(Role: string, Workspace: string): Promise<void> {
        // Open change role dialog
        const DialogOpenPage = new DialogOpen(this.page);
        await DialogOpenPage.DialogOpen('Change Role', 'CHANGE ROLE');
        await this.page.locator(`//*[text()="Change Role"]`).nth(-1).waitFor({ state: 'visible' });

        const role_before: string = await this.changeRoleField.inputValue();
        const workspace_before: string | null = await this.changeWorkspaceField.textContent();
        const pageurl: string = this.page.url();

        appendToLogFile(`Current Role: ${role_before}\nCurrent Workspace: ${workspace_before}`);

        // Check if the role and workspace are already in use
        if (role_before === Role && workspace_before === Workspace) {
            console.log(`Pass: Role "${Role}" and Workspace "${Workspace}" are already selected. No change required.`);
            await this.cancelButton.click();
            return;
        }

        // Role or workspace is different, change is required
        appendToLogFile(`Changing Role to "${Role}" and Workspace to "${Workspace}"...`);
        await this.changeRoledropdown.click();
        await this.page.locator(`//*[text()="${Role}"]`).nth(-1).click();
        await this.changeWorkspaceDropdown.click();
        await this.page.locator(`//*[text()="${Workspace}"]`).nth(-1).click();
        await this.page.locator(`//*[text()="Submit"]`).click();

        // Wait for changes to take effect
        await this.page.waitForTimeout(5000); // Reduced timeout for better performance

        let context = this.page.context();
        let openTabs = context.pages();
        let totalTabs = openTabs.length;
        let MapPage: any;

        // Handle workspace screen dialog or single tab scenario
        const MAX_RETRIES = 5;
        let retryCount = 0;

        while (retryCount < MAX_RETRIES) {
            appendToLogFile(`Retrying (${retryCount}/${MAX_RETRIES})...`);
            context = this.page.context();
            openTabs = context.pages();
            totalTabs = openTabs.length;

            if (totalTabs === 1) {
                // Check if the role change is successful without workspace screen dialog
                if (this.page.url() !== pageurl) {
                    appendToLogFile(`Role change detected by URL change.`);
                    MapPage = this.page;
                    break;
                } else {
                    if (await this.sideMenu.isVisible()) {
                        appendToLogFile(`Role change detected by menu visibility.`);
                        MapPage = this.page;
                        break;
                    }
                }
            } else if (totalTabs >= 2) {
                appendToLogFile(`Multiple tabs detected (${totalTabs}). Switching to the second tab.`);
                MapPage = openTabs[1];
                await MapPage.waitForLoadState();
                break;
            }

            // Increment retry count and wait before retrying
            retryCount++;
            appendToLogFile(`Retrying (${retryCount}/${MAX_RETRIES})...`);
            //  console.log(`Retrying (${retryCount}/${MAX_RETRIES})...`);
            await this.page.waitForTimeout(2000);
        }

        if (retryCount === MAX_RETRIES) {
            throw new Error(`Failed to complete role change after ${MAX_RETRIES} retries.`);
        }

        // Validate the title of the new Map tab
        //await expect.soft(MapPage).toHaveTitle("Map - HxGN OnCall® Despatch");

        // Perform checks after role change
        await DialogOpenPage.DialogOpen('Change Role', 'CHANGE ROLE');
        const role_after: string = await this.changeRoleField.inputValue();
        const workspace_after: string | null = await this.changeWorkspaceField.textContent();

        appendToLogFile(`Updated Role: ${role_after}\nUpdated Workspace: ${workspace_after}`);

        await this.cancelButton.click();

        if (role_after === Role && workspace_after === Workspace) {
            appendToLogFile(`Pass: Role "${Role}" and Workspace "${Workspace}" have been changed successfully.`);
        } else {
            appendToLogFile(`Fail: Role or Workspace change was unsuccessful.`);
        }
    }
}

export { ChangeRole }

