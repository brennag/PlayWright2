import { Page, Locator } from '@playwright/test';
import {DatabaseValidations} from './General/DatabaseValidations'
import {CloseIncident} from './Incident/CloseIncident'

//This script is to close all Incidents with a particular type, subtype.

class closeAllIncidentwithTypeSubType
    {

    page: Page;
    DatabaseValidationspage: DatabaseValidations;
    closeIncidentpage: CloseIncident;

    constructor(page: Page) 
    {
        this.page = page;
        this.DatabaseValidationspage = new DatabaseValidations(page);
        this.closeIncidentpage = new CloseIncident(page)
    }

    async closeAllIncidentwithTypesubType(IncidentTypeCode: string, IncidentSubtypeCode: string, Result_Code: string,Result_Classification: string, Qualifier: string, Resolution: string, tag: string): Promise<boolean>
    {
        let allClosed=true;
        const Incidents =await this.DatabaseValidationspage.getIncidentswithTypeSubtype(IncidentTypeCode,IncidentSubtypeCode)
        if(Incidents.length!=0)
        {   
            for(const Incident of Incidents)
            {
                if(await this.closeIncidentpage.closeIncident(Incident,Result_Code, Result_Classification, Qualifier, Resolution, tag))
                {
                    console.log(`Incident: ${Incident} is closed successfully`)
                }
                else{
                    console.log(`Incident: ${Incident} is NOT closed successfully`)
                    allClosed = false;
                }
            }

        }
        else{
            console.log(`No Incidents found with type: ${IncidentTypeCode} and subtype: ${IncidentSubtypeCode}`)
        }
        return allClosed;
    }

}

export{closeAllIncidentwithTypeSubType}