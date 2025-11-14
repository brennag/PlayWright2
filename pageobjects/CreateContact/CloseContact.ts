import { Page, expect, Locator } from '@playwright/test';
import { InvokeCommand } from '../General/InvokeCommand';
import { DialogOpen } from '../General/DialogOpen';
import { appendToLogFile } from '../../tests/testlogs';

class CloseContact {
    page: Page;
    contactselect: Locator;
    remark: Locator;
    resolution: Locator;
    resolutiondropdown: Locator;
    dialogtitle: Locator;
    submitbutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.contactselect = page.locator("div[name='(LBL_CANCELEVENT_EVENTID)']");
        this.remark = page.locator("input[name='(LBL_CANCELEVENT_RMRK)']");
        this.resolution = page.locator("div[name='(LBL_CANCELEVENT_QUAL2)'] input").first();
        this.resolutiondropdown = page.locator("//div[@class='dialog-body flex-col']//span[@class='k-select']");
        this.dialogtitle = page.locator(".dialog-header.flex-row.flex-justify-space-between.ng-scope span");
        this.submitbutton = page.locator(`//div[@class='dialog-body flex-col']//button[contains(@class,'btn btn-primary submit-btn')]`);
    }

    async closecontact(Contact_ID: string, Remark: string, Resolution: string): Promise<void> {
        const DialogOpenPage = new DialogOpen(this.page);
        await DialogOpenPage.DialogOpen('Close Contact', `CLOSE -e ${Contact_ID}`);

        await expect(this.dialogtitle).toContainText("Close Contact");
        await expect(this.contactselect).toContainText(Contact_ID);
        await this.remark.fill(Remark);
        await this.resolutiondropdown.click();
        await this.page.locator(`//li[starts-with(text(),'${Resolution}')]`).click();
        await this.submitbutton.click();

        await expect(this.dialogtitle).toBeHidden(); // Checking whether close contact dialog closed
        appendToLogFile(`Pass:contact ${Contact_ID} closed successfully`);
    }
}

export { CloseContact };