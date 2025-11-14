import { Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';

class IncidentRestriction {
    page: Page;
    CommonUtilspage: CommonUtils;
    DialogOpenpage: DialogOpen;
    IncidentDropdown: Locator;
    IncidentDescription: Locator;
    SearchUsers: Locator;
    SelectedUser: Locator;
    AddBtn: Locator;
    SubmitBtn: Locator;
    RestrictedUser: Locator;
    Groups: Locator;
    SearchGroups: Locator;
    SelectedGroup: Locator;
    RestrictedGroup: Locator;
    constructor(page: Page) {
        this.page = page;
        this.CommonUtilspage = new CommonUtils(page)
        this.DialogOpenpage = new DialogOpen(page)
        this.IncidentDropdown = page.locator('//*[@class="event-selector"]')
        this.IncidentDescription = page.locator('//*[@class="event-summary"]')
        this.SearchUsers = page.locator('//*[@placeholder="Search Users"]').first()
        this.SelectedUser = page.locator('//*[@class="hxgn-checkbox event-security-checkbox"]')
        this.AddBtn = page.locator('//*[@class="float-right ui-button"]')
        this.SubmitBtn = page.locator('//*[@class=" ui-button primary-button"]')
        this.RestrictedUser = page.locator('//*[contains(@class,"ReactVirtualized__Table__rowColumn")][3]')
        this.Groups = page.locator('//*[contains(@class, "div-onetab-role_admin_groups")]')
        this.SearchGroups = page.locator('//*[@placeholder="Search Groups"]').first()
        this.SelectedGroup = page.locator('//*[@class="hxgn-checkbox event-security-checkbox"]')
        this.RestrictedGroup = page.locator('//*[@class="ReactVirtualized__Table__rowColumn"][3]')
    }
    async RestrictIncident(IncidentID: string, UserID: string) {
        if (await this.DialogOpenpage.DialogOpen("Incident Restriction", "Incident Restriction")) {
            console.log('Incident Restriction dialog is displayed');
        }
        else {
            console.log('Incident Restriction dialog is NOT displayed');
        }
        await this.IncidentDropdown.click()
        //await firstTab.locator('//*[@class="event-selector"]').click();
        await this.page.waitForTimeout(5000);
        await this.page.locator('.event-selector input[type="text"]').fill(IncidentID);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(5000);
        //const IncidentRestrictionDialogDescription = await firstTab.locator('//*[@class="event-summary"]').innerText();
        if ((await this.IncidentDescription.innerText()).includes(IncidentID)) {
            console.log('Incident', IncidentID, 'is selected in the Incident Restriction dialog');
        }
        else {
            console.log('Incident', IncidentID, 'is NOT selected in the Incident Restriction dialog');
        }
        //const UserID = row['userid'];
        await this.SearchUsers.fill(UserID)
        //await firstTab.locator('//*[@placeholder="Search Users"]').first().fill(String(UserID));
        await this.SelectedUser.click();
        await this.AddBtn.click();
        //const RestrictedUser = await firstTab.locator('//*[@class="ReactVirtualized__Table__rowColumn"]//*[@class="flex-row flex-align-center avatar-and-name"]').innerText();
        //const test1 = await this.RestrictedUser.innerText()
        //console.log(test1)
        if ((await this.RestrictedUser.innerText()).includes(UserID)) {
            console.log('UserID', UserID, 'is selected in the Incident Restriction dialog');
        }
        else {
            console.log('UserID', UserID, 'is NOT selected in the Incident Restriction dialog');
        }
        await this.page.waitForTimeout(5000);
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(5000);
        if (! await this.DialogOpenpage.DialogOpen("Incident Restriction", null)) {
            console.log('Incident Restriction dialog closed successfully.');
            return true
        }
        else {
            console.log('Incident Restriction dialog not closed correctly.');
            return false
        }
    }
    async RestrictIncidentToGroup(IncidentID: string, GroupName: string) {
        if (await this.DialogOpenpage.DialogOpen("Incident Restriction", "Incident Restriction")) {
            console.log('Incident Restriction dialog is displayed');
        }
        else {
            console.log('Incident Restriction dialog is NOT displayed');
        }
        await this.IncidentDropdown.click()
        //await firstTab.locator('//*[@class="event-selector"]').click();
        await this.page.waitForTimeout(5000);
        await this.page.locator('.event-selector input[type="text"]').fill(IncidentID);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(5000);
        //const IncidentRestrictionDialogDescription = await firstTab.locator('//*[@class="event-summary"]').innerText();
        if ((await this.IncidentDescription.innerText()).includes(IncidentID)) {
            console.log('Incident', IncidentID, 'is selected in the Incident Restriction dialog');
        }
        else {
            console.log('Incident', IncidentID, 'is NOT selected in the Incident Restriction dialog');
        }
        await this.Groups.first().click();
        await this.page.waitForTimeout(5000);
        await this.SearchGroups.fill(GroupName);
        await this.SelectedGroup.click();
        await this.AddBtn.click();
        //const RestrictedUser = await firstTab.locator('//*[@class="ReactVirtualized__Table__rowColumn"]//*[@class="flex-row flex-align-center avatar-and-name"]').innerText();
        const test1 = await this.RestrictedGroup.innerText()
        console.log(test1);
        if ((await this.RestrictedUser.innerText()).includes(GroupName)) {
            console.log('Group', GroupName, 'is selected in the Incident Restriction dialog');
        }
        else {
            console.log('Group', GroupName, 'is NOT selected in the Incident Restriction dialog');
        }
        await this.page.waitForTimeout(5000);
        await this.SubmitBtn.click();
        await this.page.waitForTimeout(5000);
        // const isDialogStillOpen = await this.DialogOpenpage.isDialogOpen("Incident Restriction");
        if (! await this.DialogOpenpage.DialogOpen("Incident Restriction", null)) {
            console.log('Incident Restriction dialog closed successfully.');
            return true
        }
        else {
            console.log('Incident Restriction dialog not closed correctly.');
            return false

        }

    }
}
export { IncidentRestriction }