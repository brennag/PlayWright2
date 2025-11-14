import { Page, Locator, expect } from '@playwright/test';
import { SideMenu } from '../../pages/sidemenu';

export class ChangePassword {
    public page: Page;
    public changePassword_dialog: Locator;
    public minimisedialog_button: Locator;
    public closeDialog_button: Locator;
    public oldPassword_textbox: Locator;
    public newPassword_textbox: Locator;
    public cancel_button: Locator;
    public submit_button: Locator;

    constructor(page: Page) {
        this.page = page;
        this.changePassword_dialog = page.getByRole('button', { name: 'Change Password – × Old' });
        this.minimisedialog_button = page.getByRole('button', { name: '–', exact: true });
        this.closeDialog_button = page.getByRole('button', { name: '×', exact: true });
        this.oldPassword_textbox = page.locator('input[type="password"]').first();
        this.newPassword_textbox = page.locator('input[type="password"]').nth(1);
        this.cancel_button = page.locator('#command-dialog').getByRole('button', { name: 'Cancel' });
        this.submit_button = page.getByRole('button', { name: 'Submit', exact: true });
    }

    public async ChangePassword(oldPassword: string, newPassword: string): Promise<void> {
        const sideMenu = new SideMenu(this.page);

        await sideMenu.ChangePassword(); // Assuming this method exists in SideMenu
        await expect(this.changePassword_dialog).toBeVisible();
        await this.oldPassword_textbox.fill(oldPassword);
        await this.newPassword_textbox.fill(newPassword);
        await this.submit_button.click();
    }
}