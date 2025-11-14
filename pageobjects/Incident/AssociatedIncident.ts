import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';
import { CreateCrossReference } from './CreateCrossReference';
import { Page, Locator, expect } from '@playwright/test';
import { appendToLogFile } from '../../tests/testlogs';

class AssociatedIncident {
    page: Page;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    CreateCrossReferencepage: CreateCrossReference;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.CreateCrossReferencepage = new CreateCrossReference(page);
        this.SubmitBtn = page.locator(`//button[text()='Submit']`);
    }

    async CreateAssociatedIncident(
        PrimaryIncident_ID: string,
        IncidentType: string,
        IncidentSubType: string
    ): Promise<void> {
        await this.page.bringToFront();
        //await this.DialogOpenpage.DialogOpen('Create Associated Incident', 'Create Associated Incident');
        await this.DialogOpenpage.DialogOpen('Create Associated Incident', 'Create Associated Event');
        await this.CommonUtilspage.SelectDropdownValue("(LBL_Associated_IncidentID)", PrimaryIncident_ID);
        await this.CommonUtilspage.SelectDropdownValue("(LBL_Associated_EventType)", IncidentType);
        await this.CommonUtilspage.SelectDropdownValue("(LBL_Associated_SubType)", IncidentSubType);
        await this.page.waitForTimeout(3000);
        await this.SubmitBtn.click();
    }
}

export { AssociatedIncident };