import { Page, Locator, expect } from '@playwright/test';
//import { SideMenu } from '../../pages/sidemenu';

class EditAccessLevel {
    page: Page;
    accessLevelDialog: Locator;
    minimiseDialogButton: Locator;
    closeDialogButton: Locator;
    accessLevelSearchBox: Locator;
    cancelButton: Locator;
    submitButton: Locator;
    accessVisibleToggle: (role: string) => Locator;
    // Uncomment and implement if the slider is required
    // private accessLevelSlider: (level: number) => Locator;

    constructor(page: Page) {
        this.page = page;
        this.accessLevelDialog = page.getByRole('button', { name: 'Edit Access Levels – × Select' });
        this.minimiseDialogButton = page.getByRole('button', { name: '–', exact: true });
        this.closeDialogButton = page.getByRole('button', { name: '×', exact: true });
        this.accessLevelSearchBox = page.getByRole('searchbox', { name: 'Access Levels Search...' });
        this.cancelButton = page.locator('#command-dialog').getByRole('button', { name: 'Cancel' });
        this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
        this.accessVisibleToggle = (role: string) =>
            page.getByRole('row', { name: role }).getByRole('button');
        // Uncomment and implement if the slider is required
        // this.accessLevelSlider = (level: number) =>
        //     page.locator('_react=rc-slider-handle rc-slider-handle-click-focused', { level: level });
    }

    async changeAccessLevel(role: string, level: number): Promise<void> {
        //const sideMenu = new SideMenu(this.page);

        // Navigate to the Change Access Level section via the SideMenu
        //await sideMenu.changeAccessLevel();

        // Verify that the dialog is visible
        await expect(this.accessLevelDialog).toBeVisible();

        // Verify if the toggle button is visible for the given role
        const toggleButton = this.accessVisibleToggle(role);
        if (await toggleButton.isVisible()) {
            console.log(`Access level toggle for role "${role}" is visible.`);
        } else {
            console.log(`Access level toggle for role "${role}" is not visible.`);
        }

        // Uncomment this section if the slider needs to be set for the access level
        // const slider = this.accessLevelSlider(level);
        // await slider.click();
        // console.log(`Access level slider set to level ${level} for role "${role}".`);

        // Submit the changes
        await this.submitButton.click();

        // Verify that the changes are successfully submitted (if there's a confirmation message or dialog)
        // Example: await expect(page.locator('selector-for-success-message')).toBeVisible();
    }
}

export { EditAccessLevel };