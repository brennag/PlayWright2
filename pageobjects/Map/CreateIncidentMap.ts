import { Locator, Page, expect } from '@playwright/test';
import { MapFunction } from './MapFunction';
import { InvokeCommand } from '../General/InvokeCommand';

class CreateIncidentMap extends MapFunction {
    page1: Page;
    CommandLine: Locator;
    InputCommand: Locator;
    AttendanceLocation: Locator;
    IncidentLocation: Locator;
    locationsearch: Locator;
    CallerName: Locator;
    IncidentType: Locator;
    IncidentSubtype: Locator;
    Submit_Button: Locator;
    IncidentCreated_notification: Locator;

    constructor(page1: Page) {
        super(page1);
        this.page1 = page1;
        this.CommandLine = page1.locator("[title='Command Line']");
        this.InputCommand = page1.getByPlaceholder('Command Line...');
        this.AttendanceLocation = page1.locator("[ID='LOCATION-INPUT-FIELD'] input").first();
        this.IncidentLocation = page1.locator("[ID='LOCATION-INPUT-FIELD'] input").nth(1);
        this.locationsearch = page1.locator(".location-result").first();
        this.CallerName = page1.locator("[name='(LBL_Caller_Name)']");
        this.IncidentType = page1.locator("angwrap-dialog-event-type-selector[name='(LBL_Incident_Type)'] input").first();
        this.IncidentSubtype = page1.locator("angwrap-dialog-event-type-selector[name='(LBL_Subtype)'] input").first();
        this.Submit_Button = page1.locator(".btn.btn-primary.submit-btn.cd-tabbable.ng-binding");
        // TODO - add has text "Incident ID = MPS" to locator
        this.IncidentCreated_notification = page1.locator(`//div[@class='ui-notification-body shortened']`).filter({ hasText: 'Incident ID' });
        // //.filter({ hasText: /^Incident ID = MPS$/ });
    }


    /**
       * Function: CreateInc
       * Purpose: Create incident on the map
       *
       * 
       * @param address: incident address,
       * @param CallerName: callers name,
       * @param IncidentType: incident type
       */
    async CreateInc(
        address: string,
        CallerName: string,
        IncidentType: string
    ): Promise<string> {
        const InvokeCommandpage = new InvokeCommand(this.page1);

        try {
            // STEP 1: Open Create Event/Incident dialog
            console.log("STEP 1: Invoking 'Create Event' command...");
            await InvokeCommandpage.invokecommand("Create Event");
            await expect(this.AttendanceLocation).toBeVisible();
            console.log("✅ Create Event form opened");

            // STEP 2: Fill address fields
            console.log("STEP 2: Filling address fields...");
            await this.AttendanceLocation.fill(address);
            await this.locationsearch.click();
            await this.IncidentLocation.fill(address);
            await this.locationsearch.click();
            console.log(`✅ Address fields populated with '${address}'`);

            // STEP 3: Fill caller name
            console.log("STEP 3: Filling caller name...");
            await this.CallerName.fill(CallerName);
            console.log(`✅ Caller name set to '${CallerName}'`);

            // STEP 4: Select incident type
            console.log("STEP 4: Selecting incident type...");
            const dropdownControl = this.page1.locator(
                "angwrap-dialog-event-type-selector[name='(LBL_Incident_Type)'] .hxgn-inner-select__control"
            );
            await dropdownControl.click();
            console.log("✅ Incident type dropdown opened");

            const menu = this.page1.locator(".hxgn-inner-select__menu");
            await expect(menu).toBeVisible({ timeout: 10000 });

            const option = menu.locator(".hxgn-inner-select__option", {
                hasText: IncidentType,
            });
            await option.click();
            console.log(`✅ Incident Type '${IncidentType}' selected`);

            // STEP 5: Wait for Submit button to be enabled
            console.log("STEP 5: Waiting for Submit button to be enabled...");
            await expect(this.Submit_Button).toBeEnabled({ timeout: 30000 });
            console.log("✅ Submit button is enabled");

            // STEP 6: Submit the form
            console.log("STEP 6: Clicking Submit...");
            await this.Submit_Button.click();
            console.log("✅ Submit clicked");

            // STEP 7: Wait for incident created notification
            console.log("STEP 7: Waiting for incident created notification...");
            await expect(this.IncidentCreated_notification).toBeVisible({ timeout: 30000 });

            const fullIncidentID = await this.IncidentCreated_notification.innerText();
            await expect(fullIncidentID).toContain("Incident ID");
            console.log(`✅ Notification received: '${fullIncidentID}'`);

            // STEP 8: Extract incident ID
            console.log("STEP 8: Extracting incident ID...");
            const match = fullIncidentID.match(/Incident ID\s*=\s*(\S+)/);
            if (!match) {
                throw new Error(`❌ Could not parse Incident ID from notification: '${fullIncidentID}'`);
            }
            const incidentID = match[1];
            console.log(`🎉 Incident Created with ID: ${incidentID}`);

            return incidentID;

        } catch (err) {
            console.error("❌ Failed to create incident:", err);
            throw err;
        }
    }



}

export { CreateIncidentMap };