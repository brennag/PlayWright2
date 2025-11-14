import { Page, Locator, expect } from '@playwright/test';
import { appendToLogFile } from "../../tests/testlogs";

class ValidateIncidentcard {
    page: Page;
    IncidentTab: Locator;
    SearchIncidents: Locator;
    searchdetails: Locator;

    constructor(page: Page) {
        this.page = page;
        this.IncidentTab = page.locator("li[title='Incidents']");
        this.SearchIncidents = page.locator("input[placeholder='Search Incidents...']");
        this.searchdetails = page.locator(`//*[@class="event-search-result-details"]`);
    }

    /**
     * Validates the details of an incident card against the provided input values.
     * @param Incident_ID - The ID of the incident.
     * @param Priority - The priority of the incident.
     * @param Incident_Type_code - The type code of the incident.
     * @param Incident_type_description - The description of the incident type.
     * @param Incident_Sub_Type_code - The subtype code of the incident.
     * @param Incident_Sub_Type_description - The description of the incident subtype.
     * @param Location - The location of the incident.
     * @param despatch_group - The dispatch group of the incident.
     * @param Assigned_Unit - The assigned unit for the incident.
     * @returns A boolean indicating whether the incident card matches the provided details.
     */
    async ValidateIncidentcard(
        Incident_ID: string,
        Priority: string | null,
        Incident_Type_code: string | null,
        Incident_type_description: string | null,
        Incident_Sub_Type_code: string | null,
        Incident_Sub_Type_description: string | null,
        Location: string | null,
        despatch_group: string | null,
        Assigned_Unit: string | null
    ): Promise<boolean> {
        await this.IncidentTab.click();
        await this.SearchIncidents.fill(Incident_ID);
        await this.page.waitForTimeout(3000);
        await this.searchdetails.dblclick();
        await this.page.waitForTimeout(3000);

        let incidentDetailsList: (string | null)[] = [];
        let inputsList: (string | null)[] = [
            Incident_ID,
            Priority,
            Incident_Type_code,
            Incident_type_description,
            Incident_Sub_Type_code,
            Incident_Sub_Type_description,
            Location,
            despatch_group,
            null,
            null,
            null,
            Assigned_Unit
        ];

        const incidentIDFromCard = await this.page
            .locator(`//*[@title="${Incident_ID}" and contains(text(),"MPS")]`)
            .textContent();

        await expect(Incident_ID).toBe(incidentIDFromCard);
        if (incidentIDFromCard) {
            incidentDetailsList.push(incidentIDFromCard);
        }

        const cardDetails: string[] = [
            `//*[@title="${incidentIDFromCard}"]/ancestor::*[@data-testid="eventItemWrapper"]//*[@class="priority"]`,
            `//*[@title="${incidentIDFromCard}"]/parent::*/parent::*/following-sibling::*//*[contains(@class,"dialog-grid text-")]`,
            `//*[@title="${incidentIDFromCard}"]/ancestor::*[@data-testid="eventItemWrapper"]//*[@data-testid="eventUnitsTextAssignedUnits"]`
        ];

        for (let detail of cardDetails) {
            const cardLocator = this.page.locator(detail);
            for (let i = 0; i < await cardLocator.count(); i++) {
                const textLocator = await cardLocator.nth(i).isVisible()
                    ? await cardLocator.nth(i).textContent()
                    : '';
                if (!textLocator) {
                    incidentDetailsList.push(null);
                } else {
                    incidentDetailsList.push(textLocator);
                }
            }
        }

        console.log(incidentDetailsList);

        let isFound = true;
        for (let i = 0; i < inputsList.length; i++) {
            if (incidentDetailsList[i] !== null && inputsList[i] !== null) {
                if (incidentDetailsList[i] === inputsList[i]) {
                    console.log(`${inputsList[i]} and ${incidentDetailsList[i]} are Matched Correctly`);
                } else {
                    console.log(`${inputsList[i]} and ${incidentDetailsList[i]} are Not Matched Correctly`);
                    isFound = false;
                }
            }
        }

        if (isFound) {
            console.log(`Pass: All provided details are correctly shown in the Incident card.`);
        } else {
            console.log(`Fail: All provided details are NOT correctly shown in the Incident card.`);
        }

        return isFound;
    }
}

export { ValidateIncidentcard };
    // async ValidateIncidentcard(Incident_ID,Priority,Incident_Type_code,Incident_type_description,Incident_Sub_Type_code,Incident_Sub_Type_description,Location,despatch_group,Assigned_Unit)
    // {
    //     await this.IncidentTab.click()
    //     await this.SearchIncidents.fill(Incident_ID)
    //     await this.page.waitForTimeout(3000)
    //     await this.searchdetails.dblclick()
    //     await this.page.waitForTimeout(3000)
    //     let eventcarddetails =await this.page.locator(`//*[contains(text(),'${Incident_ID}')]/ancestor::*[contains(@class,'EventItem_header')]`).textContent()
    //     console.log(eventcarddetails)
    //     let NotMatchedDetails = [];

    //     function checkAndLog(value, label) {
    //         if (value) {
    //             if (eventcarddetails.includes(value)) {
    //                 console.log(`${label} correctly shown in Incident card details`);
    //             } else {
    //                 console.log(`${label} NOT correctly shown in Incident card details`);
    //                 NotMatchedDetails.push(label);
    //             }
    //         }
    //         else{
    //             console.log(`${label} Not Provided. so skipping validation `)
    //         }
    //     }
    
    //     checkAndLog(Priority, "Priority");
    //     checkAndLog(Incident_Type_code, "Incident Type Code");
    //     checkAndLog(Incident_type_description, "Incident Type Description");
    //     checkAndLog(Incident_Sub_Type_code, "Incident Sub Type Code");
    //     checkAndLog(Incident_Sub_Type_description, "Incident Sub Type Description");
    //     checkAndLog(Location, "Location");
    //     checkAndLog(despatch_group, "Despatch Group");
    //     checkAndLog(Assigned_Unit, "Assigned Unit");
    
        
    //     if (NotMatchedDetails.length === 0) {
    //         appendToLogFile(`Pass:All provided details are correctly shown in the Incident card.`);
    //     } else {
    //         appendToLogFile(`Fail :The following fields are NOT correctly shown in the Incident card: ${NotMatchedDetails.join(", ")}`);
    //     }
        
   

module.exports={ValidateIncidentcard}