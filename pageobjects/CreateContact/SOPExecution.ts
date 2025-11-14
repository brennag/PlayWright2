import { expect, Page, Locator } from '@playwright/test';

class SOPExecution {
    page: Page;
    SOPbutton: Locator;
    toggle: Locator;
    tasktitle: string;
    Acceptbutton: Locator;
    expandbutton: Locator;
    TaskNotes: Locator;
    Desicion_Yes: Locator;
    closetask: Locator;
    taskprogress: Locator;
    SOPPanelclosebutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.SOPbutton = page.locator("#WEB_SOPS_TITLE");
        this.toggle = page.locator("//div[contains(@class,'event-panel-sops')] //div[contains(@class,'inner-slider')]");
        this.tasktitle = `//*[contains(@class,'event-panel-sops')]//*[@class='sop-workflow-card-header-title']`;
        this.Acceptbutton = page.locator(".accept-task-btn").first();
        this.expandbutton = page.locator("//*[contains(@class,'event-panel-sops')]//*[contains(@class,'expander-wrapper')]//button");
        this.TaskNotes = page.locator("textarea").first();
        this.Desicion_Yes = page.locator("//label[normalize-space()='Yes']");
        this.closetask = page.locator("//button[normalize-space()='Close Task']");
        this.taskprogress = page.locator("div[class='progress-ribbon'] progress").first();
        this.SOPPanelclosebutton = page.locator(`//*[@class="sop-panel flex-col"]//*[@class="close-btn"]`)
    }

    async SOPExecution(SOPname: string): Promise<string | null> {
        await this.SOPbutton.click();

        if (SOPname) {
            await this.page.locator(`//div[@class='sop-tab-row-content flex-align-center']//h4[text()='${SOPname}']`).click();
        }

        await this.toggle.click();
        
        if(await this.SOPPanelclosebutton.isVisible()){
            await this.SOPPanelclosebutton.click()
        }

        const elements = await this.page.$$(this.tasktitle);

        if (elements.length === 0) {
            console.log("No Tasks found.");
        }

        const All_Tasks: (string | null)[] = [];

        for (const element of elements) {
            const task = await element.textContent();
            All_Tasks.push(task);
        }

        console.log(All_Tasks);
        let taskprogressvalue: string | null = null;

        for (let i = 0; i < All_Tasks.length; i++) {
            const task = All_Tasks[i];
            // await this.page.pause()
            if (await this.Acceptbutton.isEnabled()) {
                await this.Acceptbutton.click();
            }

            if((await this.expandbutton.nth(i).getAttribute('title'))=='Expand'){
                await this.expandbutton.click()
            }
            // await this.expandbutton.nth(i).click();
            await this.TaskNotes.fill(`closing task ${task}`);

            if (task === 'Decision Task') {
                await this.Desicion_Yes.click();
            }

            await this.closetask.click();
            console.log(`task: ${task} closed`);

            await this.page.waitForTimeout(1000);

            taskprogressvalue = await this.taskprogress.getAttribute("value");
            console.log(`Task progress: ${taskprogressvalue}`);
        }

        return taskprogressvalue;
    }
}

export { SOPExecution };
