import { Page, Locator, expect } from '@playwright/test';
import { MenuNavigation } from './MenuNavigation';

class Who {
    page: Page;
    CommandLine: Locator;
    InputCommand: Locator;
    // --- Dialog Containers ---
    dialogContainer: Locator;
    header: Locator;
    closeButton: Locator;
    footer: Locator;

    // --- Form Fields ---
    firstName: Locator;
    lastName: Locator;
    employeeId: Locator;
    role: Locator;
    department: Locator;
    email: Locator;
    phone: Locator;
    username: Locator;
    password: Locator;
    team: Locator;
    manager: Locator;
    location: Locator;
    shiftPattern: Locator;

    // --- Checkboxes / Toggles ---
    isActiveCheckbox: Locator;
    receiveNotificationsCheckbox: Locator;
    adminPrivilegesCheckbox: Locator;

    // --- Dropdowns ---
    roleDropdown: Locator;
    statusDropdown: Locator;
    teamDropdown: Locator;

    // --- Text Areas ---
    comments: Locator;
    notes: Locator;

    // --- Buttons ---
    saveButton: Locator;
    cancelButton: Locator;
    confirmButton: Locator;
    dismissButton: Locator;

    // --- Footer ---
    statusText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
        // --- Dialog Container ---
        this.dialogContainer = page.locator(`//div[contains(@class,'who-dialog')]`);
        this.header = page.locator(`//div[contains(@class,'who-dialog')]//div[contains(@class,'dialog-header')]//h2`);
        this.closeButton = page.locator(`//div[contains(@class,'who-dialog')]//button[contains(@class,'close-button')]`);
        this.footer = page.locator(`//div[contains(@class,'dialog-footer')]`);

        // --- Fields ---
        this.firstName = page.locator(`//input[@id='firstName']`);
        this.lastName = page.locator(`//input[@id='lastName']`);
        this.employeeId = page.locator(`//input[@id='employeeId']`);
        this.role = page.locator(`//input[@id='role']`);
        this.department = page.locator(`//input[@id='department']`);
        this.email = page.locator(`//input[@id='email']`);
        this.phone = page.locator(`//input[@id='phone']`);
        this.username = page.locator(`//input[@id='username']`);
        this.password = page.locator(`//input[@id='password']`);
        this.team = page.locator(`//select[@id='team']`);
        this.manager = page.locator(`//select[@id='manager']`);
        this.location = page.locator(`//input[@id='location']`);
        this.shiftPattern = page.locator(`//input[@id='shiftPattern']`);

        // --- Checkboxes ---
        this.isActiveCheckbox = page.locator(`//input[@type='checkbox' and @id='isActive']`);
        this.receiveNotificationsCheckbox = page.locator(`//input[@type='checkbox' and @id='receiveNotifications']`);
        this.adminPrivilegesCheckbox = page.locator(`//input[@type='checkbox' and @id='adminPrivileges']`);

        // --- Dropdowns ---
        this.roleDropdown = page.locator(`//select[@id='roleDropdown']`);
        this.statusDropdown = page.locator(`//select[@id='statusDropdown']`);
        this.teamDropdown = page.locator(`//select[@id='teamDropdown']`);

        // --- Text Areas ---
        this.comments = page.locator(`//textarea[@id='comments']`);
        this.notes = page.locator(`//textarea[@id='notes']`);

        // --- Buttons ---
        this.saveButton = page.locator(`//button[contains(text(),'Save')]`);
        this.cancelButton = page.locator(`//button[contains(text(),'Cancel')]`);
        this.confirmButton = page.locator(`//button[contains(@class,'confirm-button')]`);
        this.dismissButton = page.locator(`//button[contains(@class,'dismiss-button')]`);

        // --- Footer ---
        this.statusText = page.locator(`//div[contains(@class,'dialog-footer')]//span[contains(@class,'status-text')]`);

    }






    // --- Methods ---

    async OpenWhoSearchDialog(): Promise<void> {
        const MenuNavigationpage = new MenuNavigation(this.page);
        MenuNavigationpage.NavigatingToOptionsInMenu("Inquiry", "Who");
        await this.waitForVisible();
        console.log("Who dialog presented");
    }

    async waitForVisible() {
        await this.dialogContainer.waitFor({ state: 'visible' });
        await expect(this.header).toBeVisible();
    }

    async close() {
        await this.closeButton.click();
    }

    async fillForm(data: Record<string, string | boolean>) {
        console.log('Filling WHO dialog form with data:', data);

        if (data.firstName) await this.firstName.fill(data.firstName as string);
        if (data.lastName) await this.lastName.fill(data.lastName as string);
        if (data.employeeId) await this.employeeId.fill(data.employeeId as string);
        if (data.email) await this.email.fill(data.email as string);
        if (data.phone) await this.phone.fill(data.phone as string);
        if (data.department) await this.department.fill(data.department as string);
        if (data.role) await this.role.fill(data.role as string);
        if (data.comments) await this.comments.fill(data.comments as string);
        if (data.notes) await this.notes.fill(data.notes as string);

        if (data.isActive !== undefined)
            await this.setCheckbox(this.isActiveCheckbox, data.isActive as boolean);

        if (data.receiveNotifications !== undefined)
            await this.setCheckbox(this.receiveNotificationsCheckbox, data.receiveNotifications as boolean);

        if (data.adminPrivileges !== undefined)
            await this.setCheckbox(this.adminPrivilegesCheckbox, data.adminPrivileges as boolean);
    }

    async setCheckbox(locator: Locator, value: boolean) {
        const checked = await locator.isChecked();
        if (checked !== value) await locator.click();
    }

    async save() {
        await this.saveButton.click();
    }

    async cancel() {
        await this.cancelButton.click();
    }

    async validateFields(expected: Record<string, string | boolean>) {
        const errors: string[] = [];

        const checkValue = async (name: string, locator: Locator) => {
            const actual = (await locator.inputValue().catch(async () => await locator.textContent()))?.trim();
            const expectedValue = expected[name];
            if (String(actual) !== String(expectedValue))
                errors.push(`Field "${name}" mismatch. Expected: "${expectedValue}", Found: "${actual}"`);
        };

        await checkValue('firstName', this.firstName);
        await checkValue('lastName', this.lastName);
        await checkValue('employeeId', this.employeeId);
        await checkValue('email', this.email);
        await checkValue('phone', this.phone);
        await checkValue('department', this.department);

        if (errors.length > 0) {
            throw new Error('WHO Dialog validation failed:\n' + errors.join('\n'));
        }

        console.log('✅ WHO Dialog validation passed.');


    }


}

export { Who };