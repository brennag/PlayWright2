// Import necessary modules and types
import { Page, Locator } from 'playwright';
import { DatabaseValidations } from './General/DatabaseValidations';
import { MapFunction } from './Map/MapFunction';

export class CommonUtils {
    private page: Page;
    private DatabaseValidationspage: DatabaseValidations;
    private MapFunctionpage: MapFunction;
     submitButtoninDialog: Locator;
     cancelButtoninDialog: Locator;
     minimizeButtoninDialog: Locator;
     closeButtoninDialog: Locator;


    constructor(page: Page) {
        this.page = page;
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.MapFunctionpage = new MapFunction(page);
        this.submitButtoninDialog = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'submit-btn')]`)
        this.cancelButtoninDialog = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'cancel-button')]`)
        this.minimizeButtoninDialog = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'min-max-btn minimize-btn')]`)
        this.closeButtoninDialog = page.locator(`//*[contains(@class,'main-command-dialog-container')]//*[contains(@class,'min-max-btn close-btn')]`)

    }

    // To click on dropdowns and select a value from the list
    async SelectDropdownValue(label: string, value: string |number): Promise<void> {
        const clickingOnDropdowns: Locator = this.page.locator(
            `//*[@label="${label}"]//*[contains(@class,"select__dropdown")]`
        );
        const clearExistingValue: Locator = this.page.locator(
            `//*[@label="${label}"]//*[contains(@class,"clear-indicator")]`
        );

        if (await clearExistingValue.isVisible()) {
            await clearExistingValue.click();
        }
        await clickingOnDropdowns.scrollIntoViewIfNeeded()
        await clickingOnDropdowns.click();
        await this.page.waitForTimeout(1000);
        const valueAsString = value.toString();
        await this.page.locator(`//*[(text()='${valueAsString}')]`).first().click();
        await this.page.waitForTimeout(1000);
    }
    async SelectDropdownValueAWC(label: string, value: string | number): Promise<void> {
    const clickingOnDropdowns: Locator = this.page.locator(
        `//*[@label="${label}"]//*[contains(@class,"select__dropdown")]`
    );
    const clearExistingValue: Locator = this.page.locator(
        `//*[@label="${label}"]//*[contains(@class,"clear-indicator")]`
    );

    if (await clearExistingValue.isVisible()) {
        await clearExistingValue.click();
    }
    await clickingOnDropdowns.scrollIntoViewIfNeeded();
    await clickingOnDropdowns.click();
    await this.page.waitForTimeout(1000);

    // Convert `value` to a string
    const valueAsString = value.toString();

    // Scope the search for the value specifically to the dropdown
    const dropdownOption = this.page.locator(`//*[contains(@class,"hxgn-inner-select__option") and text()=${valueAsString}]`);
       // `//*[@label="${label}"]//*[contains(@class,"select__dropdown")]//*[text()='${valueAsString}']``
    

    // Click the dropdown option
    await dropdownOption.first().click();
    await this.page.waitForTimeout(1000);
}



    //To selct dropdown values specifically in a dialog
        async SelectDropdownValueinDialog(dialogName: string,label: string, value: string |number): Promise<void> {
        const clickingOnDropdowns: Locator = this.page.locator(
            `//*[@label="${label}"]//*[contains(@class,"select__dropdown")]`
        );
        const clearExistingValue: Locator = this.page.locator(
            `//*[@label="${label}"]//*[contains(@class,"clear-indicator")]`
        );

        if (await clearExistingValue.isVisible()) {
            await clearExistingValue.click();
        }
        await clickingOnDropdowns.scrollIntoViewIfNeeded()
        await clickingOnDropdowns.click();
        await this.page.waitForTimeout(1000);
        const valueAsString = value.toString();
        //await this.page.pause()
        await this.page.locator(`//*[text()='${dialogName}']/ancestor::*[contains(@class,'main-command-dialog-container')]//*[text()='${valueAsString}']`).first().click();
        await this.page.waitForTimeout(1000);
    }

    // To enter text into a specific text field
    async EnterText(label: string, value: string): Promise<void> {
        const inputLocator: Locator = this.page.locator(`//input[@name="(${label})"]`);
        await inputLocator.fill(value);
    }

    // Switch to the Contact page
    async SwitchToContactPage(): Promise<void> {
        const context = this.page.context();
        const pages = context.pages();
        console.log('Total Pages: ', pages.length);

        // Get the second page (the map page)
        const contactPage = context.pages()[0];
        await contactPage.bringToFront(); // Bring the map page to the front
        console.log("Navigating to Contact Page");
    }

    // Switch to the map page
    async SwitchToMapPage(): Promise<void> {
        const context = this.page.context();
        const pages = context.pages();
        console.log('Total Pages: ', pages.length);

        // Get the second page (the map page)
        const mapPage = context.pages()[1];
        await mapPage.bringToFront(); // Bring the map page to the front
        console.log("Navigating to Map Page");
    }

    /**
    * To navigate between tabs (e.g., Incidents, Units)
    * Navigate to a specific tab in the application by its title.
    * @param value - The title of the tab to switch to.
    * @returns Locator - A reference to the tab element.
    */
    SwitchingTabs = (value: string): Locator => {
        return this.page.locator(`//*[@title="${value}"]`);
    };

    /**
     * Clicks on the tab to navigate to it.
     * @param tabTitle - The title of the tab to navigate to.
     */
    async navigateToTab(tabTitle: string): Promise<void> {
        const tabLocator = this.SwitchingTabs(tabTitle);
        await tabLocator.click();
        console.log(`Navigated to Tab '${tabTitle}'`)
    }


    /**
    * Navigate column tabs
   * Locate a specific tab button by its title.
   * @param value - The title of the tab button to locate.
   * @returns Locator - A reference to the tab button element.
   */
    SwitchingTabButton = (value: string): Locator => {
        return this.page.locator(`//*[@data-testid="tab-button" and @title="${value}"]`);
    };

    /**
     * Clicks on a tab button to navigate to it.
     * @param tabTitle - The title of the tab button to navigate to.
     */
    async navigateToTabButton(tabTitle: string): Promise<void> {
        const tabButtonLocator = this.SwitchingTabButton(tabTitle);
        await tabButtonLocator.click();
        console.log(`Navigated to Column Tab '${tabTitle}'`)

    }




    // To handle new page opening
    async documentLink(appButton: Locator): Promise<{ newPage: Page; newPageUrl: string }> {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup', { timeout: 60000 }),
            appButton.click(),
        ]);
        await newPage.waitForLoadState('domcontentloaded', { timeout: 120000 });
        const newPageUrl = newPage.url();
        console.log(`New page URL: `, newPageUrl);
        return { newPage, newPageUrl };
    }


    // Date picker calendar function
    async DatePickerCalendar(year: string, Month: string, Date: string): Promise<void> {
        // Select the year
        await this.page.selectOption(`//select[@class='react-datepicker__year-select']`, { value: `${year}` });

        // Select the month (note: months are zero-indexed in the date picker)
        await this.page.selectOption(`//select[@class='react-datepicker__month-select']`, { value: `${Number(Month) - 1}` });

        // Select the day
        await this.page.locator(`//*[contains(@class, 'react-datepicker__day') and text()='${Date}']`).first().click();
    }

    // Offset date and time function
    async offsetDateTime({
        years = 0,
        months = 0,
        days = 0,
        hours = 0,
        minutes = 0,
        seconds = 0,
    }: {
        years?: number;
        months?: number;
        days?: number;
        hours?: number;
        minutes?: number;
        seconds?: number;
    } = {}): Promise<{
        currentDate: Date;
        offsetyear: number;
        offsetmonth: number;
        offsetday: number;
        offsetHrs: string;
        offsetmin: string;
        offsetsec: string;
    }> {
        const currentDate = new Date(); // Create a copy of the current date

        // Apply the offsets
        currentDate.setFullYear(currentDate.getFullYear() + years);
        currentDate.setMonth(currentDate.getMonth() + months);
        currentDate.setDate(currentDate.getDate() + days);
        currentDate.setHours(currentDate.getHours() + hours);
        currentDate.setMinutes(currentDate.getMinutes() + minutes);
        currentDate.setSeconds(currentDate.getSeconds() + seconds);

        // Extract offset values
        const offsetyear = currentDate.getFullYear();
        const offsetmonth = currentDate.getMonth() + 1; // Months are zero-indexed, so we add 1
        const offsetday = currentDate.getDate();
        const offsetHrs = currentDate.getHours().toString().padStart(2, '0'); // Pad hours to 2 digits
        const offsetmin = currentDate.getMinutes().toString().padStart(2, '0'); // Pad minutes to 2 digits
        const offsetsec = currentDate.getSeconds().toString().padStart(2, '0'); // Pad seconds to 2 digits

        // Return the updated date and offset values
        return { currentDate, offsetyear, offsetmonth, offsetday, offsetHrs, offsetmin, offsetsec };
    }

    // Dismiss all notifications
    async DismissAllNotifications(Mappage: Page): Promise<void> {
        // Loop through notifications and dismiss them
        while (await Mappage.locator(`//*[@id="ui-notifications-area"]`).isVisible()) {
            // Check if the "Dismiss All" button is visible
            if (await Mappage.getByRole('button', { name: 'Dismiss All' }).isVisible()) {
                await Mappage.getByRole('button', { name: 'Dismiss All' }).click();
            } else {
                break;
            }

            // Wait for potential new notifications to appear
            await Mappage.waitForTimeout(15000);
        }
    }

    // Get a random postcode, type, and subtype
    async GetRandomPostCodeTypeSubtype(
        filename: string = 'LondonPostCodesInnerLondonSouthEast.csv',
        requiredDGroups: string = 'AS'
    ): Promise<[string, string, string]> {
        // Fetch incident type and subtype from the database
        const [IncidentType, IncidentSubtype] = await this.DatabaseValidationspage.getTypeSubtypeDB();

        // Generate a random index to select a type and subtype
        const randomIndex = Math.floor(Math.random() * IncidentType.length);

        // Get a random postcode from the MapFunction
        const randomPostcode = await this.MapFunctionpage.GetRandomPostcode('../../testdata/', filename, requiredDGroups);

        // Return the random postcode, type, and subtype
        return [randomPostcode, IncidentType[randomIndex], IncidentSubtype[randomIndex]];
    }

    //This function is to generate a random telephone number for TecSOSDevice
    async generateRandomPhoneNumber(prefix: string = "+44"):Promise<string> {
    // Generate 10 random digits for the phone number
    const randomNumber = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join("");
    // Concatenate the prefix with the random number
    return `${prefix}${randomNumber}`;
    

}


}
