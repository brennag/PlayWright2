import { expect, Page, Locator } from '@playwright/test';
import {appendToLogFile} from '../../tests/testlogs'
//const { chromium } = require('playwright');
//const { expect } = require('@playwright/test');
//const { DatabaseValidations } = require('./DatabaseValidations')
// Set the Incident as secured for User
export class IncidentFilters {
    private page: Page;
    private ClearForm: Locator;
    private ContactForm: Locator;
    private LocationField: Locator;
    private LocationResults: Locator;
    private LocationVerify: Locator;
    private IncidentTypeLocator: Locator;
    private IncidentSubTypeLocator: Locator;
    private CreateIncidentButton: Locator;
    private ContactFormHeader: Locator;
    private IncidentsTab: Locator;
    private SearchField: Locator;
    private SearchResultsContent: Locator;
    private clearResultsLink: Locator;
    private TabNumberLocator: Locator;
    constructor(page: Page) {
        this.page = page;
        //this.CommonUtilspage = new CommonUtils(page)
        this.ClearForm = page.locator('//*[@title="Clear Form"]')
        this.ContactForm = page.locator("div.ct-event-header", { hasText: 'Contact Information' })
        this.LocationField = page.locator('#LOCATION-INPUT-FIELD input')
        this.LocationResults = page.locator('//*[@id="dialog-location-results"]')
        this.LocationVerify = page.locator('//*[@class="svg-inline--fa fa-check-circle fa-w-16 dialog-location-glyph"]')
        this.IncidentTypeLocator = page.locator('#event-type-select')
        this.IncidentSubTypeLocator = page.locator('#event-sub-type-select')
        this.CreateIncidentButton = page.locator('//*[@class="ct-button ct-button--primary ct-button--combo"]')
        this.ContactFormHeader = page.locator("div.ct-event-header")
        this.IncidentsTab = page.locator('//*[@title="Incidents"]')
        this.SearchField = page.locator('div.eventSearchBar input')
        this.SearchResultsContent = page.locator('//*[@class="results-title"]')
        this.clearResultsLink = page.locator('//a[text()="Clear Results"]');
        this.TabNumberLocator = page.locator('//*[contains(@class, "TabButton_tabNumber")]')
    }
    async CreateIncident(LocationValue: string, IncidentTypeValue: string, IncidentSubTypeValue: string): Promise<void> {
        await this.ClearForm.click();
        await this.page.waitForTimeout(5000);
        await this.ContactForm.isVisible();
        console.log('Contact Information form is opened');
        const input = this.LocationField.first();
        await input.fill(LocationValue);
        await this.LocationResults.click();
        await this.LocationVerify.isVisible();
        console.log('Contact Location is verified');
        await this.IncidentTypeLocator.click();
        await this.page.waitForTimeout(10000);
        await this.page.locator(`text=${IncidentTypeValue}`).click();
        const eventTypeValue = await this.page.locator('//*[@id="event-type-select"]//*[contains(@class, "hxgn-inner-select__single-value")]').innerText();
        console.log('Contact Type is selected as:', eventTypeValue);
        await this.page.waitForTimeout(20000);
        const eventSubTypeValue = await this.IncidentSubTypeLocator.innerText();
        console.log('Contact Sub Type is auto-selected as:', eventSubTypeValue);
        await this.IncidentSubTypeLocator.click();
        await this.page.waitForTimeout(10000);
        await this.page.locator(`text=${IncidentSubTypeValue}`).click();
        const eventSubTypeNewValue = await this.page.locator('//*[@id="event-sub-type-select"]//*[contains(@class, "hxgn-inner-select__single-value")]').innerText();
        console.log('Contact Sub Type is selected as:', eventSubTypeNewValue);
        await this.CreateIncidentButton.click();
        await this.page.waitForTimeout(10000);
        const header = await this.ContactFormHeader.innerText();
        const match = header.match(/Incident Information: (\w+)/);
        const IncidentID = match ? match[1] : null;
        if (header.includes('Incident Information: MPS') || header.includes('Unassigned')) {
            console.log('Incident', IncidentID, 'is created successfully');
        }
        else {
            console.log('Incident is not created');
        }
    }
    async IncidentSearch(SearchText: string): Promise<void> {
        await this.IncidentsTab.click();
        await this.page.waitForTimeout(10000);
        await this.SearchField.fill(SearchText);
        await this.page.waitForTimeout(10000);
        const textContent = await this.SearchResultsContent.innerText();
        const match = textContent?.match(/\d+/);
        const number = match ? parseInt(match[0], 10) : null;
        console.log(`Number of Search Results displayed for the text '${SearchText}' is: ${number}`);
        appendToLogFile (`Number of Search Results displayed for the text '${SearchText}' is: ${number}`)
        if (SearchText == "MPS") {
            const str = await this.TabNumberLocator.first().innerText();
            console.log(str)
            // Use regex to find the number inside the parentheses
           const match: RegExpMatchArray | null = str.match(/\d+(?=\/)/);
        const IncidentCount: string | null = match ? match[0] : null;
                   
            //const match = str.match(/\((\d+)\)/);
            //const IncidentCount = match ? match[1] : null;
            console.log(IncidentCount);
            if (number == IncidentCount) {
                console.log(`Free Text Filter Search with text MPS was successful`);
                appendToLogFile(`Pass: Free Text Filter Search with text MPS was successful`)
            } else {
                console.log(`Free Text Filter Search with text MPS was unsuccessful`);
                appendToLogFile(`Fail: Free Text Filter Search with text MPS was unsuccessful`)
            }
        }
        if (SearchText == "xxyxx") {
            if (number == 0) {
                console.log(`Free Text Filter Search with invalid text was successful`);
            } else {
                console.log(`Free Text Filter Search with invalid text was unsuccessful`);
            }
        }
        await this.clearResultsLink.click();
        console.log(`Search Results are cleared`);
        await this.page.waitForTimeout(10000);
    }
}
//export  {IncidentFilters}
