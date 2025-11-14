import { Page, Locator } from 'playwright';
import { DialogOpen } from '../General/DialogOpen';
import { DatabaseValidations } from '../General/DatabaseValidations';

class SetUnitOutOfService {
    page: Page;
    DialogOpenpage: DialogOpen;
    DatabaseValidationspage: DatabaseValidations;
    unitdropdown: Locator;
    locationfield: Locator;
    locationresult: Locator;
    mileage: Locator;
    comment: Locator;
    servicecodedropdown: Locator;
    submitbtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.DialogOpenpage = new DialogOpen(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.unitdropdown = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'dropdown-indicator')]`);
        this.locationfield = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'dialog-location-input')]`);
        this.locationresult = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'location-result')]`);
        this.mileage = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@component="text-box"]`).nth(0);
        this.comment = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@component="text-box"]`).nth(1);
        this.servicecodedropdown = page.locator(`//*[contains(@class,'main-command-dialog-container')]//span[@role="button"]`).first();
        this.submitbtn = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[text()='Submit']`);
    }

    async setUnitOutOfService(
        Unit_ID: string,
        service_code: string,
        location: string | null,
        mileage: string | null,
        comment: string | null
    ): Promise<boolean> {
        // Open "Out of Service" dialog
        await this.DialogOpenpage.DialogOpen('Out of Service', 'OUT OF SERVICE');

        // Select Unit
        await this.unitdropdown.click();
        await this.page.waitForTimeout(1000);
        await this.page.locator(`//*[starts-with(text(),'${Unit_ID}')]`).last().click();

        // Fill location if provided
        if (location) {
            await this.locationfield.fill(location);
            await this.page.waitForTimeout(1000);
            await this.locationresult.first().click();
        }

        // Fill mileage if provided
        if (mileage) {
            await this.mileage.fill(mileage);
        }

        // Select service code
        await this.servicecodedropdown.click();
        await this.page.waitForTimeout(1000);
        await this.page.locator(`//*[starts-with(text(),'${service_code}')]`).last().click();

        // Fill comment if provided
        if (comment) {
            await this.comment.fill(comment);
        }

        // Submit the form
        await this.submitbtn.click();
        await this.page.waitForTimeout(3000);

        // Check if the dialog closed successfully
        if (!(await this.DialogOpenpage.DialogOpen('Out of Service', null))) {
            // Validate the unit's status in the database
            const [DB_statuscode, DB_Incident_ID] = await this.DatabaseValidationspage.GetUnitStatusDB(Unit_ID);
            console.log(DB_statuscode,DB_Incident_ID)
            if (DB_statuscode == '12' && DB_Incident_ID == null) {
                console.log(`Pass: Unit '${Unit_ID}' successfully set out of service`);
                return true;
            } else {
                console.log(`Fail: Unit '${Unit_ID}' NOT set out of service`);
                return false;
            }
        } else {
            console.log(`Out of service dialog NOT closed`);
            return false;
        }
    }
}

export { SetUnitOutOfService };