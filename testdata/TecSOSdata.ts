import {CommonUtils} from '../pageobjects/CommonUtils'
import { Page, Locator, expect } from '@playwright/test';



export class TecSOSdata{
    page: Page;
   CommonUtilspage: CommonUtils;
    constructor(page: Page){
        this.page=page;
        this.CommonUtilspage = new CommonUtils(page)
    }

    async getTecSOSDevice()
    {
    return {
    TelephoneNumber: await this.CommonUtilspage.generateRandomPhoneNumber(),
    IMEINumber: 'IM0917262',
    FirstName: 'TeCSOSuser',
    LastName: 'test',
    DOB: '2003-06-12', //YYYY-DD-MM format,
    Sex: 'Male',
    BCU: 'AS',
    ReferenceNumber: 'Ref09761',
    Address:'Ainsdale Drive, London, SE1 5JY',
    CaseRiskSummary:'case and Risk Summary for test',
    AuthorisedOn: '2025-10-25', //YYYY-DD-MM format
    CrimeReferenceNumber: 'CR1234',
    IssuingBCU: 'AS',
    OfficerBCU: 'AS',
    ReviewDueBy: '2025-10-28',
    OfficerContactNumber: await this.CommonUtilspage.generateRandomPhoneNumber(),
    OfficerEmailAddress: 'TEST@email.com',
    IssuingReason: 'Domestic violence'
    }

}
}

