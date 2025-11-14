import { Page, Locator } from '@playwright/test';
import { DialogOpen } from '../General/DialogOpen';

class IncidentSearchwithDateTime {
    page: Page;
    rangesettingdropdown: Locator;
    DialogOpenpage: DialogOpen;
    submitBtn: Locator;
    dialogclosebutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.rangesettingdropdown = page.locator(`//*[contains(text(),'Range setting')]/parent::*//*[contains(@class,'select__dropdown-indicator')]`);
        this.DialogOpenpage = new DialogOpen(page);
        this.submitBtn = page.locator(`//*[@id="advanced-search-header-submit-btn"]`);
        this.dialogclosebutton = page.locator(`//*[contains(@class,'event-search-view')]//*[@class="min-max-btn close-btn"]`);
    }

    fromdateselect = (type: string): Locator => this.page.locator(`//*[contains(text(),'Date from')]/parent::*//*[@name="${type}"]`);
    ToDateselect = (type: string): Locator => this.page.locator(`//*[contains(text(),'Date to')]/parent::*//*[@name="${type}"]`);

    /**
     * Perform incident search using date and time ranges.
     * @param startDate - Array representing start date in the format ['day', 'month', 'year'].
     * @param endDate - Array representing end date in the format ['day', 'month', 'year'].
     * @param startTime - Array representing start time in the format ['hour', 'minute'].
     * @param endTime - Array representing end time in the format ['hour', 'minute'].
     * @param incident_type_desc - Description of the incident type.
     * @param incident_location - Location of the incident.
     * @returns Incident ID if found, otherwise `false`.
     */
    async incidentsearchwithdatetime(
        startDate: [string, string, string],
        endDate: [string, string, string],
        startTime: [string, string],
        endTime: [string, string],
        incident_type_desc: string,
        incident_location: string
    ): Promise<string | boolean> {
        await this.page.setViewportSize({width:1920,height:1080})
        await this.DialogOpenpage.DialogOpen(`Incident Search`, 'INCIDENT SEARCH');
        await this.rangesettingdropdown.click();
        await this.page.locator(`//*[starts-with(text(),'Custom Date Range')]`).first().click();

        const [startDay, startMonth, startYear] = startDate;
        const [endDay, endMonth, endYear] = endDate;
        const [startHrs, startMin] = startTime;
        const [endHrs, endMin] = endTime;

        await this.fromdateselect('day').fill(startDay.toString());
        await this.fromdateselect('month').fill(startMonth.toString());
        await this.fromdateselect('year').fill(startYear.toString());
        await this.fromdateselect('hour24').fill(startHrs.toString());
        await this.fromdateselect('minute').fill(startMin.toString());

        await this.ToDateselect('day').fill(endDay.toString());
        await this.ToDateselect('month').fill(endMonth.toString());
        await this.ToDateselect('year').fill(endYear.toString());
        await this.ToDateselect('hour24').fill(endHrs.toString());
        await this.ToDateselect('minute').fill(endMin.toString());

        await this.submitBtn.click();

        await this.page.waitForTimeout(3000);

        const idlocator = `//*[contains(text(),'${incident_type_desc}')]/parent::*/parent::*/following-sibling::*//*[contains(text(),'${incident_location}')]/parent::*/parent::*/following-sibling::*//*[contains(text(),'MPS2')]`;

        const incidentLocator = this.page.locator(idlocator).first();

        if (await incidentLocator.isVisible()) {
            const Incident_ID = (await incidentLocator.textContent())?.trim() || '';
            await this.dialogclosebutton.click();
            return Incident_ID;
        } else {
            console.log(`Requested Incident is not found`);
            await this.dialogclosebutton.click();
            return false;
        }
    }
}

export { IncidentSearchwithDateTime };