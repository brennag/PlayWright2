import { DialogOpen } from '../General/DialogOpen';
import { CommonUtils } from '../CommonUtils';
import { Page,Locator } from 'playwright';

class CreateIncident {
    page: Page;
    DialogOpenpage: DialogOpen;
    CommonUtilspage: CommonUtils;
    CommandLine: Locator;
    InputCommand: Locator;
    AttendanceLocation: Locator;
    IncidentLocation: Locator;
    locationsearch: Locator;
    CallerName: Locator;
    IncidentType: Locator;
    SubmitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
        this.AttendanceLocation = page.locator("[ID='LOCATION-INPUT-FIELD'] input").first();
        this.IncidentLocation = page.locator("[ID='LOCATION-INPUT-FIELD'] input").nth(1);
        this.locationsearch = page.locator(".location-result");
        this.CallerName = page.locator("[name='(LBL_Caller_Name)']");
        this.IncidentType = page.locator("angwrap-dialog-event-type-selector[name='(LBL_Incident_Type)'] input").first();
        this.SubmitBtn = page.locator(".btn.btn-primary.submit-btn.cd-tabbable.ng-binding");
    }

    async createIncident(IncidentLocation: string, IncidentType: string, IncidentSubtype: string, CallerName?: string): Promise<void> {
        // Open the "Create Incident" dialog
        await this.DialogOpenpage.DialogOpen('Create Incident', 'CREATE INCIDENT');

        // Fill in the attendance location and verify it
        await this.AttendanceLocation.fill(IncidentLocation);
        await this.locationsearch.first().click();
        await this.page.waitForTimeout(5000);

        const isAttLocationVerified = await this.page.locator("svg[data-icon='check-circle']").first().isVisible();
        if (!isAttLocationVerified) {
            console.log("Fail: Attendance location not verified");
        } else {
            console.log("Pass: Attendance location verified");
        }

        // Select the incident type and subtype
        await this.CommonUtilspage.SelectDropdownValue('(LBL_Incident_Type)', IncidentType);
        await this.CommonUtilspage.SelectDropdownValue('(LBL_Incident_Subtype)', IncidentSubtype);
        /*if (IncidentType) {
            await this.IncidentType.fill(IncidentType);
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        }
        else {
            console.log("Incident type not provided.")
        }
        if (IncidentSubtype) {
            await this.IncidentSubtype.fill(IncidentSubtype)
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        }
        else {
            console.log("Incident Sub Type Not Provided.")
        }*/

        // Fill in the caller name if provided
        if (CallerName) {
            await this.CallerName.fill(CallerName);
        }

        // Submit the form
        await this.SubmitBtn.click();
    }
}

export { CreateIncident };