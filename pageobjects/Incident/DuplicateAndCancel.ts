import { expect,Page,Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { InvokeCommand } from '../General/InvokeCommand';
import { SelectIncident } from './SelectIncidents';
import {SearchComments} from '../CreateContact/SearchComments';
import {appendToLogFile } from '../../tests/testlogs';

class DuplicateAndCancel {
    page: Page;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.SubmitBtn = page.locator(`//button[text()='Submit']`)
    }
async DuplicateCancel(PrimaryIncidentID: string, IncidentID: string, Comment: string): Promise<void> {
        const DialogOpenpage = new DialogOpen(this.page)
        const CommonUtilspage = new CommonUtils(this.page)
        await this.page.bringToFront()
        await CommonUtilspage.DismissAllNotifications(this.page)
        // await DialogOpenpage.DialogOpen('Duplicate and Cancel', 'Duplicate and Cancel')
        await DialogOpenpage.DialogOpen('Duplicate and Cancel', 'DUPCAN')
        await CommonUtilspage.SelectDropdownValue('(LBL_DUPNCAN_IncidentIDToKeep)', PrimaryIncidentID)
        await CommonUtilspage.SelectDropdownValue('(LBL_DUPNCAN_IncidentIDToCancel)', IncidentID)
        await CommonUtilspage.EnterText('LBL_DUPNCAN_Remarks',Comment)
        await this.SubmitBtn.click()
        await this.page.waitForTimeout(30000)
        let IsDialogOpen = await DialogOpenpage.DialogOpen('Copy Incident Information',null)
        console.log (IsDialogOpen)
        if (IsDialogOpen)
        {
            await this.page.locator(`//button[text()='Submit']`).click()
        }
        else
        {
            console.log('Copy Incident Information dialog is not opened')
            appendToLogFile (`Fail: Copy Incident Information dialog is not opened`)
        }
    }
}
export {DuplicateAndCancel}