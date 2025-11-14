import { expect, Page, Locator } from '@playwright/test';
import { Contactform } from '../CreateContact/Contactform';
import { DialogOpen } from './DialogOpen';

class MissingPerson {
    page: Page;
    Contactformpage: Contactform;
    DialogOpenpage: DialogOpen;

    // Locators
    sexDropdowninMissingPersonDialog: Locator;
    useAttendanceLocationinDetailsofMissingperson: Locator;
    useAttendanceLocationinCircumstancesGoingMissing : Locator;
    useCallerAddressButtoninDetailsofMissingperson: Locator;
    useCallerAddressButtoninCircumstancesGoingMissing :Locator;
    circumstancesInputField: Locator;
    useCallerDetails: Locator;
    checkboxInMissingPersonDialog: Locator;
    submitButton: Locator;
    locationresult : Locator;
    homeAddressinDetailsofMissingperson : Locator ;
    missingFrom : Locator;
    homeAddressinPersonReporting: Locator;


    constructor(page: Page) {
        this.page = page;
        this.Contactformpage = new Contactform(page);
        this.DialogOpenpage = new DialogOpen(page);

        // Missing Person
        this.sexDropdowninMissingPersonDialog = this.page.locator(`//*[@list="'sex'"]//*[contains(@class,"select__dropdown")]`);
        this.useAttendanceLocationinDetailsofMissingperson = page.locator(`//*[@title="Use Attendance Location"]`).nth(0)
        this.useAttendanceLocationinCircumstancesGoingMissing = page.locator(`//*[@title="Use Attendance Location"]`).nth(1)
        this.useCallerAddressButtoninDetailsofMissingperson = this.page.locator(`//*[@title="Use Caller Address"]`).nth(0);
        this.useCallerAddressButtoninCircumstancesGoingMissing = this.page.locator(`//*[@title="Use Caller Address"]`).nth(1);
        this.locationresult = page.locator(`//*[contains(@class,'location-result') and @role='button']`)
        this.homeAddressinDetailsofMissingperson = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@id="LOCATION-INPUT-FIELD"]//input`).nth(0)
        this.missingFrom = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@id="LOCATION-INPUT-FIELD"]//input`).nth(1)
        this.homeAddressinPersonReporting = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[@id="LOCATION-INPUT-FIELD"]//input`).nth(2)
        this.circumstancesInputField = this.page.locator(`//*[@label="'Circumstances'"]/parent::*/parent::*/parent::*/following-sibling::*//input`);
        this.useCallerDetails = this.page.locator(`//*[@title="Use Caller Details"]`);
        this.checkboxInMissingPersonDialog = this.page.locator(`//*[text()="Initial risk identification"]/parent::*/following-sibling::*//input[@type="checkbox"]`);
        this.submitButton = this.page.locator(`//*[text()="Submit"]`);
    }

    // Methods to locate elements dynamically
    inputFieldsInMissingPersonDialog = (name: string): Locator =>
        this.page.locator(`//*[@label="${name}"]/parent::*/parent::*/parent::*/following-sibling::*//input`);

    dropdownInMissingPersonDialog = (name: string): Locator =>
        this.page.locator(`//*[@label="${name}"]/parent::*/parent::*/parent::*/following-sibling::*//*[contains(@class,"select__dropdown")]`);

    // Common functions
    clickingOnDropdowns = (value: string): Locator =>
        this.page.locator(`//*[@label="(${value})"]//*[contains(@class,"select__dropdown")]`);

    validatingDialogTitle = (title: string): Locator =>
        this.page.locator(`//*[@id="command-dialog"]//*[text()="${title}"]`);

    clickingOnFooterButtonInDialog = (): Locator =>
        this.page.locator(`//*[@id="command-dialog"]//*[text()="Change Role"]/ancestor::*//*[@id="command-dialog"]//*[contains(text(),"Back")]`);

    selectingText = (value: string): Locator =>
        this.page.locator(`//*[text()="${value}"]`);

    clickingonDropdownUsingID = (value: string): Locator =>
        this.page.locator(`//*[@id="${value}"]//*[contains(@class,"dropdown")]`);

    pointingInputFieldsUsingID = (value: string): Locator =>
        this.page.locator(`//*[@id="${value}"]//input`);

    usingOnlyLabelForInput = (label: string): Locator =>
        this.page.locator(`//*[@label="${label}"]`);

    selectinglocationFromDropdown = (value: string): Locator =>
        this.page.locator(`//*[@id="dialog-location-results"]//*[text()="${value}"]`);

    verifyingWithTitleAttribute = (value: string): Locator =>
        this.page.locator(`//*[@title="${value}"]`);

    // Function to add tags
    async addingTags(tags: string[]): Promise<void> {
        await this.Contactformpage.IncidentRouting.click();
        await this.page.waitForTimeout(1000);
        const isDialogOpen = await this.DialogOpenpage.DialogOpen("Incident Routing", null);

        for (let i = 0; i < tags.length; i++) {
            await this.inputFieldsInMissingPersonDialog(`${tags[i]}`).nth(0).click({ force: true }); // The function name starts with input but here I used it for clicking checkbox
        }

        await this.submitButton.click();
    }
}

export { MissingPerson };