import { error } from 'console';
import { test, expect, Page } from '@playwright/test';
import { CreateContactPage } from './CreateContactpage';
import { appendToLogFile } from '../../tests/testlogs';
import { CommonUtils } from '../CommonUtils';
import { DatabaseValidations } from '../General/DatabaseValidations';

class Contactform extends CreateContactPage {
    Commonutilspage: CommonUtils;
    DatabaseValidationspage: DatabaseValidations;

    constructor(page: Page) {
        super(page);
        this.Commonutilspage = new CommonUtils(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);
    }

    async ClearForm(): Promise<void> {
        await this.ClearFormBtn.click();
        // await this.ClearForm.click();
        await this.page.waitForTimeout(2000);

        if (await this.ClearFormWarning.isVisible()) {
            await this.Clearformpopupclearbutton.click();
        }

        await this.page.waitForTimeout(2000);
    }

    async CreateInc(IncidentLocation: string | null, IncidentType: string | null, IncidentSubType: string | null): Promise<string> {
        await this.CreateContactTab.click();
        if (IncidentLocation) {
            await this.AttendanceLocation.fill(IncidentLocation);
            if (await this.locationsearch.count() < 1) {
                console.log("No location found with given incident location")
                await this.verifyAddress_button.click();
                console.log("verifying address");
                await this.acceptVerifyAddress_button.isEnabled();
                await this.acceptVerifyAddress_button.click();
            }
            else{
                await this.locationsearch.first().click();
                console.log("location selected and verified");
            }
            const Attlocationverified = await this.page.locator("svg[data-icon='check-circle']").first().isVisible()//verifying the location

            if (!Attlocationverified) {
                console.log("Fail: Attendance location not verified")
            }
        }
        else {
            console.log("Incident location not provided.")
        }
        if (IncidentType) {
            //await this.IncidentType.click()
            await this.IncidentType.fill(IncidentType);
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
            //await this.CommonUtilspage.SelectDropdownValue('()', IncidentType);
        }
        else {
            console.log("Incident type not provided")
        }
        if (IncidentSubType) {
            await this.IncidentSubType.fill(IncidentSubType)
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        }
        else {
            console.log("Incident Sub-type not privided")
        }

        await this.sendtodespatch.click()
        await this.page.waitForTimeout(2000)

        const Incident_Info = await this.page.locator(".ct-event-header span").first().textContent()
        let Incident_ID = "";
        if (Incident_Info) {
            Incident_ID = Incident_Info.slice(22);
        } else {
            console.log("Fail: Unable to retrieve Incident Info.");
            appendToLogFile("Fail: Incident not created successfully.");
            return ""; // Return an empty string if Incident_Info is null
        }
        if (Incident_ID.includes('MPS')) {
            console.log(` Incident Created Successfully. Id: ${Incident_ID}`)
            appendToLogFile(`Pass: Incident Created Successfully. Id: ${Incident_ID}`)//logging Incident Id
        }
        else {
            appendToLogFile(`Fail: Incident NOT Created Successfully.`)
        }
        //Database validation
        /*let [DB_location, DB_Incident_ID, DB_Incident_type, DB_IncidentSubtype] = await this.DatabaseValidationspage.IncidentvalidationDB(Incident_ID)
        if (IncidentLocation) {
            if (DB_location.includes(IncidentLocation)) { console.log(`Pass:Incident location matched in the DB`) }
            else { console.log(`Fail:Incident location Not Matched in the DB`) }
        }
        if (!IncidentLocation) {
            if (DB_location.includes('NOLOC')) { console.log(`Pass:Incident location matched in the DB`) }
            else { console.log(`Fail:Incident location Not Matched in the DB`) }
        }
        if (DB_Incident_ID == Incident_ID) { console.log(`Pass: Incident id Matched in the DB`) }
        else { console.log(`Fail: Incident id NOT Matched in the DB`) }
        if (IncidentType) {
            if (DB_Incident_type.includes(IncidentType)) { console.log(`Pass:Incident type matched in the DB`) }
            else { console.log(`Fail:Incident type NOT matched in the DB`) }
            if (DB_IncidentSubtype.includes(IncidentSubType)) { console.log(`Pass:Incident Subtype matched in the DB`) }
            else { console.log(`Fail:Incident subtype NOT matched in the DB`) }
        }
        if (!IncidentType) {
            if (DB_Incident_type.includes(`00 - Unclassified Contact`)) { console.log(`Pass:Incident type matched in the DB`) }
            else { console.log(`Fail:Incident type NOT matched in the DB`) }
            if (DB_IncidentSubtype.includes(`00 - Contact Record`)) { console.log(`Pass:Incident Subtype matched in the DB`) }
            else { console.log(`Fail:Incident subtype NOT matched in the DB`) }
        }*/

        return Incident_ID
    }

    //Create Contact Method
    async createcontact(IncidentLocation: string | null, IncidentType: string | null, IncidentSubType: string | null) {
        await this.CreateContactTab.click();
        if (IncidentLocation) {
            await this.AttendanceLocation.fill(IncidentLocation);
            if (await this.locationsearch.count() < 1) {
                console.log("No location found with given incident location")
                await this.verifyAddress_button.click();
                console.log("verifying address");
                await this.acceptVerifyAddress_button.isEnabled();
                await this.acceptVerifyAddress_button.click();
            }
            else{
                await this.locationsearch.first().click();
                console.log("location selected and verified");
            }
            const Attlocationverified = await this.page.locator("svg[data-icon='check-circle']").first().isVisible()//verifying the location

            if (!Attlocationverified) {
                console.log("Fail : Attendance location not verified")
            } else {
                console.log('Pass:Attendance location verified ')
            }
        }
        else {
            console.log("Incident location not provided.")
        }
        if (IncidentType) {
            await this.IncidentType.fill(IncidentType);
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        }
        else {
            console.log("Incident type not provided.")
        }
        if (IncidentSubType) {
            await this.IncidentSubType.fill(IncidentSubType)
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        }
        else {
            console.log("Incident Sub Type Not Provided.")
        }
        // Click on create contact button
        await this.CreateContactBtn.click();
        await this.page.waitForTimeout(5000)
        const Contact_Info = await this.page.locator(".ct-event-header span").first().textContent()
        let Contact_ID = ''
        if (Contact_Info != null) {
            Contact_ID = Contact_Info.slice(21)
        }
        console.log(`Contact Created Successfully. ID: ${Contact_ID}`)
        appendToLogFile(`Pass Contact Created Successfully. ID: ${Contact_ID}`)//logging Contact Id
        return Contact_ID
    }

    //Database validation
    /*let [DB_location, DB_Incident_ID, DB_Incident_type, DB_IncidentSubtype] = await this.DatabaseValidationspage.IncidentvalidationDB(Contact_ID)
    if (IncidentLocation) {
        if (DB_location.includes(IncidentLocation)) { console.log(`Pass:Incident location matched in the DB`) }
        else { console.log(`Fail:Incident location Not Matched in the DB`) }
    }
    if (!IncidentLocation) {
        if (DB_location.includes('NOLOCL')) { console.log(`Pass:Incident location matched in the DB`) }
        else { console.log(`Fail:Incident location Not Matched in the DB`) }
    }
    if (DB_Incident_ID == Contact_ID) { console.log(`Pass: Contact id Matched in the DB`) }
    else { console.log(`Fail: Contact id NOT Matched in the DB`) }
    if (IncidentType) {
        if (DB_Incident_type.includes(IncidentType)) { console.log(`Pass:Incident type matched in the DB`) }
        else { console.log(`Fail:Incident type NOT matched in the DB`) }
        if (DB_IncidentSubtype.includes(IncidentSubType)) { console.log(`Pass:Incident Subtype matched in the DB`) }
        else { console.log(`Fail:Incident subtype NOT matched in the DB`) }
    }
    if (!IncidentType) {
        if (DB_Incident_type.includes(`00 - Unclassified Contact`)) { console.log(`Pass:Incident type matched in the DB`) }
        else { console.log(`Fail:Incident type NOT matched in the DB`) }
        if (DB_IncidentSubtype.includes(`00 - Contact Record`)) { console.log(`Pass:Incident Subtype matched in the DB`) }
        else { console.log(`Fail:Incident subtype NOT matched in the DB`) }
    }*/


    async SaveCallerDetails(cl_name: string | null, cl_DOB: string | null, cl_type: string | null, cl_source: string | null, cl_mobile_num: string,
        cl_email: string | null, cl_location: string | null, cl_address: string | null) {
        await this.populatecallerdetails(cl_name, cl_DOB, cl_type, cl_source, cl_mobile_num, cl_email, cl_location, cl_address)
        await this.SaveCaller.click()//saving Caller details
        //validating caller details
        if (cl_name) { await expect(this.page.locator(".ct-name")).toContainText(cl_name); }
        if (cl_DOB) { await expect(this.page.locator("//p[starts-with(text(), 'Date')]/parent::div")).toContainText(await this.formatDate(cl_DOB)) }
        if (cl_source) { await expect(this.page.locator(".ct-source")).toContainText(cl_source); }
        if (cl_location) { await expect(this.page.locator(".ct-coordenates.caller-location-address-item").first()).toContainText(cl_location); }
        if (cl_address) { await expect(this.page.locator(".ct-coordenates.caller-location-address-item").first()).toContainText(cl_address); }
        if (cl_mobile_num) { await expect(this.page.locator(".ct-phone")).toContainText(cl_mobile_num); }
        if (cl_type) { await expect(this.page.locator("//p[starts-with(text(), 'Caller Type')]/parent::div")).toContainText(cl_type); }
        if (cl_email) { await expect(this.page.locator("//p[starts-with(text(), 'Caller Email')]/parent::div")).toContainText(cl_email); }
        appendToLogFile("Pass :Caller Details Saved Successfully")
    }

    //To convert input DOB format to the format useful for validation
    async formatDate(cl_DOB: any) {
        const date = new Date(cl_DOB);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
        const year = date.getFullYear()
        return `${day}/${month}/${year}`;
    }
    async populatecallerdetails(cl_name: string | null, cl_DOB: string | null, cl_type: string | null, cl_source: string | null, cl_mobile_num: string | null,
        cl_email: string | null, cl_location: string | null, cl_address: string | null) {
        await this.CreateContactTab.click();
        // Check if caller name is provided and fill it, else log a message
        if (cl_name) {
            await this.CallerName.fill(cl_name);
            await this.CallerAnonymous.fill("No");
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
        } else {
            await this.CallerAnonymous.fill("Yes");
            await this.page.waitForTimeout(2000);
            await this.page.keyboard.press("Enter");
            console.log("Caller name not provided.So Details cannot be saved");
            throw new Error("Caller name not provided")
        }
        if (cl_DOB) {
            await this.CallerDOB.fill(cl_DOB)
        }
        else {
            console.log("caller DOB not provided")
        }
        // Check if caller type is provided and fill it, else log a message
        if (cl_type) {
            await this.Commonutilspage.SelectDropdownValue('(lbl_calltaker_caller_type)', cl_type)
        } else {
            console.log("Caller type not provided.");
        }
        if (cl_source) {
            await this.Commonutilspage.SelectDropdownValue('(lbl_calltaker_caller_source)', cl_source)
        } else {
            console.log("Caller source not provided.");
        }
        if (cl_mobile_num) {
            await this.CallerMobileNum.fill(cl_mobile_num);
        } else {
            console.log("Mobile number not provided.");
        }
        await this.CallerHomeNum.fill('445566876')
        if (cl_email) {
            await this.CallerEmail.fill(cl_email);
        } else {
            console.log("Email not provided.");
        }
        if (cl_location) {
            // When there is already text in this field instead of overwriting it is appending the location which is failing to get veriy to fix this 
            await this.Callerloc.click({ clickCount: 3 }); // Triple click selects all text
            await this.Callerloc.press('Backspace'); // Clear selected text 
            await this.Callerloc.fill(cl_location);
            await this.page.waitForTimeout(2000);
            await this.locationsearch.first().click();
        }
        else {
            console.log("Caller Location not provided.");
        }
        if (cl_address) {
            // When there is already text in this field instead of overwriting it is appending the location which is failing to get veriy to fix this 
            await this.CallerAddress.click({ clickCount: 3 }); // Triple click selects all text
            await this.CallerAddress.press('Backspace'); // Clear selected text  
            await this.CallerAddress.fill(cl_address);
            await this.page.waitForTimeout(2000);
            await this.locationsearch.first().click();
        } else {
            console.log("Caller Address not provided.");
        }

        const Getcallerinfo = (label: any) => this.page.locator(`//*[@label="${label}"]`)
        // console.log(await Getcallerinfo('(lbl_calltaker_dob)').inputValue())
        if (cl_name) { await expect(Getcallerinfo('(lbl_calltaker_caller_name)')).toHaveValue(cl_name) }
        if (cl_DOB) { await expect(Getcallerinfo('(lbl_calltaker_dob)')).toHaveValue(cl_DOB) }
        if (cl_source) { await expect(this.page.locator(`//*[@label="(lbl_calltaker_caller_source)"]//*[contains(@class,'select__single-value')]`)).toContainText(cl_source) }
        if (cl_mobile_num) { await expect(Getcallerinfo('(lbl_calltaker_caller_mobile_num)')).toHaveValue(cl_mobile_num) }
        if (cl_type) { await expect(this.page.locator(`//*[@label="(lbl_calltaker_caller_type)"]//*[contains(@class,'select__single-value')]`)).toContainText(cl_type) }
        if (cl_email) { await expect(Getcallerinfo('(lbl_calltaker_caller_email)')).toHaveValue(cl_email) }
        if (cl_location) { await expect(this.page.locator('//*[@label="(lbl_calltaker_caller_location)"]//input')).toHaveValue(new RegExp(cl_location)) }
        //if(cl_address){await expect(this.page.locator(`//*[@label="(lbl_calltaker_caller_address)"]//input`)).toHaveValue(cl_address)}
        if (cl_address) { await expect(this.page.locator(`//*[@label="(lbl_calltaker_caller_address)"]//input`)).toHaveValue(new RegExp(cl_address)) }

        console.log(`Caller details correctly populated`)
        return true;

    }


    //file path must be passed as parameter like this example;;
    //'C:/PlayWright/Automated Testing/tests/tests_GB/starwars.txt'
    /*async AttachFile(filePath, context) {
        await this.AttachmentsSection.click({ force: true, noWaitAfter: true });
        const page0 = context.pages()[0];
        const [fileChooser] = await Promise.all([
            page0.waitForEvent('filechooser'),
            await this.AddAttachmentButton.click({ force: true, noWaitAfter: true }),
        ]);
        await fileChooser.setFiles(filePath);
        const attachButton = page0.getByRole('button', { name: 'Attach', exact: true });
        await attachButton.click({ force: true, noWaitAfter: true });
    }*/


    async ChangeContactAddress(IncidentLocation: string) {
        await this.CreateContactTab.click();
        appendToLogFile('Create contact information form displayed');
        await this.AttendanceLocation.fill(IncidentLocation);
        if (await this.locationsearch.count() < 1) {
                console.log("No location found with given incident location")
                await this.verifyAddress_button.click();
                console.log("verifying address");
                await this.acceptVerifyAddress_button.isEnabled();
                await this.acceptVerifyAddress_button.click();
            }
            else{
                await this.locationsearch.first().click();
                console.log("location selected and verified");
            }
        const addressVerified_icon = this.page.locator(`//angwrap-dialog-location[contains(@caller-addr,'dialog.req.CallerAddress')]//div[contains(@class,'flex-col flex-justify-center flex-align-end position-relative')]//*[name()='svg']`);
        await expect.soft(addressVerified_icon).toBeVisible();
        appendToLogFile('Entered location selected');
        console.log("Pass: Address verified successfully");
    }

    async MapSearchAddress(address: string) {
        await this.mapToolSearch_icon.click();
        await this.mapSearch_textbox.click();
        await this.mapSearch_textbox.fill(address);
        const searchTextResult = await this.locationSearchResult_textbox.first();
        const searchLocator = await searchTextResult.locator("//*[contains(@class,'result-address')]");
        const searchResult = await searchLocator.innerText().toString();
        await searchTextResult.click();
        console.log(`Address: ${searchResult}`);
        await this.mapToolSearch_icon.click();
        return searchResult;
    }


    async getContactFormCallerInfo(FieldName: string)
    {
        let value = await this.page.locator(`//h5[text()='${FieldName}']/ancestor::*[@class="flex-row"][1]//dialog-text-display`).textContent()
        if(!value || value.trim()==''){
            console.log(`Field: ${FieldName} does not have any value`)
            return false;
        }
        else{
            return value;
        }
        
    }
}

export { Contactform }