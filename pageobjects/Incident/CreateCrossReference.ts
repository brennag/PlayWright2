import { Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils';
import { DialogOpen } from '../General/DialogOpen';
import { SelectIncident } from './SelectIncidents';
import { SearchComments } from '../CreateContact/SearchComments';
import { appendToLogFile } from '../../tests/testlogs';

class CreateCrossReference {
    page: Page;
    CancelBtn: Locator;
    CreateBtn: Locator;
    CRsectionexpanded: Locator;
    CRsection: Locator;
    HideCRSection: Locator;
    tearoff: Locator;
    NoOfIncidentsinCRDialog: Locator;
    IncidentIDinCRDialog: Locator;
    NoOfIncidentsinCRSection: Locator;
    IncidentIDinCRSection: Locator;
    ContextMenuinCRSection: Locator;
    CheckboxinCRSection: Locator;
    OpenContextMenuinCRSection: Locator;
    ReasonforCancellation: Locator;
    ReasonforCancellationBtn: Locator;
    constructor(page: Page) {
        this.page = page;
        this.CancelBtn = page.locator("//button[text()='Cancel']")
        this.CreateBtn = page.locator("//button[text()='Create']")
        this.CRsectionexpanded = page.locator ("//*[@class='cross-ref-events-wrapper open']")
        this.CRsection = page.locator ("//*[contains(@class, 'cross-ref-events-indicator')]")
        this.HideCRSection= page.locator (`//img[@title="Hide"]`)
        this.tearoff = page.locator(`//*[contains(@class,"open-tear-off")]`)
        this.NoOfIncidentsinCRDialog=page.locator(`//*[@label='(LBL_CrossReference_Incidents_Area)']//*[contains(@class,"ReactVirtualized__Table__row ReactVirtualized__Table__row")]`)
        this.IncidentIDinCRDialog= page.locator(`//*[@label='(LBL_CrossReference_Incidents_Area)']//*[@aria-label="row"]//*[@aria-colindex="4"]`)
        this.NoOfIncidentsinCRSection= page.locator(`//*[contains(@class,"ReactVirtualized__Table__row ReactVirtualized__Table__row")]`)
        this.IncidentIDinCRSection = page.locator(`//*[@aria-label="row"]//*[@aria-colindex="4"]`)
        this.ContextMenuinCRSection = page.locator (`//*[@aria-label="row"]//*[@aria-colindex="6"]`)
        //this.CheckboxinCRSection = page.locator (`//*[@aria-label="row"]//*[@aria-colindex="1"]//*[contains(@class, 'hxgn-checkbox')]`)
        this.CheckboxinCRSection = page.locator(`//input[contains(@class, "cd-tabbable-focused") and @type="checkbox"]`)
        this.OpenContextMenuinCRSection = page.locator(`//*[contains(@id,"cross-ref-touch-context-menu")] //*[text()="View incident panel"]`)
        //this.ReasonforCancellation= page.locator(`//*[text() =  "Enter reason for cancellation"]`)
        this.ReasonforCancellation= page.locator(`//*[text() =  "Enter reason for cancellation"]/following-sibling::*//input`)
        this.ReasonforCancellationBtn = page.locator(`//button[text() =  "Cancel Cross Reference"]`)

    }
    async CreateCrossReference(PrimaryIncidentID: string | null, IncidentID1: string, Comment: string): Promise<void> {
        const DialogOpenpage = new DialogOpen(this.page)
        const CommonUtilspage = new CommonUtils(this.page)
        //const InvokeCommandpage = new InvokeCommand(this.page)
        //const SeachCommentspage = new SearchComments(this.page)

        //await InvokeCommandpage.invokecommand('cross reference')
        await this.page.bringToFront()
        await DialogOpenpage.DialogOpen('Cross Reference', 'CROSS REFERENCE')
        await this.page.waitForTimeout(5000)
        //If Primary incident is already set and not sent through the function call
        if(PrimaryIncidentID != null)
        {
        await CommonUtilspage.SelectDropdownValue('(LBL_CR_FROM_INCIDENT)', PrimaryIncidentID)
        }
        await CommonUtilspage.SelectDropdownValue('(LBL_CR_TO_INCIDENT)', IncidentID1)
        await CommonUtilspage.SelectDropdownValue('(LBL_CR_REASON)', Comment)
        await this.CreateBtn.click()
        await this.page.waitForTimeout(30000)
        let IsDialogOpen = await DialogOpenpage.DialogOpen('Copy Incident Information',null)
        console.log (IsDialogOpen)
        if (IsDialogOpen)
        {
            await this.page.locator(`//button[text()='Submit']`).click()
        }
        else
        {
            console.log('Copy Incident Information dialog is not opened')
            appendToLogFile (`Fail: Copy Incident Information dialog is not opened`)
        }
    }
    async CancelCrossReference(PrimaryIncidentID: string, IncidentID: string | string[], Comment: string) {
        const SelectIncidentpage = new SelectIncident(this.page)
        await SelectIncidentpage.SelectIncident(PrimaryIncidentID)
        await this.page.bringToFront()
        await this.CRSectionOpen()
        //await this.VerifyCrossReference(PrimaryIncidentID,InidentID)
        let found = await this.VerifyCRinDialog(PrimaryIncidentID,IncidentID)
        if (found==0)
        {
        await this.page.waitForTimeout(2000)
        await this.CheckboxinCRSection.click({force: true})
        //await this.ReasonforCancellation.click()
        await this.ReasonforCancellation.fill(Comment)
        await this.page.keyboard.press("Tab")
        await this.ReasonforCancellationBtn.click()
        
        
        if(await this.page.locator(`//*[contains(@class, "modal-confirm-dialog")]`).isVisible())
        {
            await this.page.locator(`//*[text() ="OK"]`).click()
            //return 0
        }
        else{
            console.log ("confirmation dialog to cancel the cross reference was not popped up.")
           // return -1
        }
        await this.page.locator (`//img[@title="Hide"]`).click()
        await this.CRCommentsValidation(IncidentID,"Cancel")
    }
    
    else
    {
        console.log (`${PrimaryIncidentID} and ${IncidentID} are not cross referenced`)
    }

    }

    async BufferTimeValidation(appTimeString: string): Promise<number> {
        const buffer = 500; // seconds

        function parseAppTime(str: string): Date {
            const [day, month, year, hour, minute, second] = str.match(/\d+/g)!.map(Number);
            return new Date(year, month - 1, day, hour, minute, second);
        }

        const appTime = parseAppTime(appTimeString);
        console.log(appTime)
        const now = new Date();
        console.log (now)
        const diffInSeconds = (now.getTime() - appTime.getTime()) / 1000;
        console.log (diffInSeconds);
        if (diffInSeconds >= -buffer && diffInSeconds <= buffer) {
            return 0;
        } else {
            return -1;
        }
    }

    async fetchingUsernameFromMenu(): Promise<string | null> {
        await this.page.locator(`//*[@class="oc-navbar-toggle"]`).click();
        await this.page.waitForTimeout(1000);
        const userName = await this.page.locator(`//*[@id="user-area"]//*[@class="name-appearance"]`).textContent();
        await this.page.waitForTimeout(1000);
        await this.page.locator(`//*[@class="oc-navbar-toggle"]//*[@class="close-btn"]`).click();
        await this.page.waitForTimeout(1000);
        return userName;
    }

    async UserNameValidation(UserNameFromComments: string): Promise<boolean> {
        const UserNameFromMenu = await this.fetchingUsernameFromMenu();

        function normalizeParts(name: string): string[] {
            return String(name)
                .replace(',', '') // Remove commas
                .trim()
                .toLowerCase()
                .split(/\s+/); // Split into name parts
        }

        function containsAllParts(UserNameFromMenu: string | null, UserNameFromComments: string): boolean {
            if (!UserNameFromMenu) return false;
            const sourceParts = normalizeParts(UserNameFromMenu);
            const targetParts = normalizeParts(UserNameFromComments);
            return sourceParts.every(part => targetParts.includes(part));
        }

        const result = containsAllParts(UserNameFromMenu, UserNameFromComments);
        return result;
    }

    async CRCommentsValidation(IncidentID: string | string [], CRAddCancel: string): Promise<void> {
        const SearchCommentspage = new SearchComments(this.page);

        let comment: string='';

        if (CRAddCancel === "Cancel") {
            comment = `Cross Reference Canceled to Event # ${IncidentID}  at: `;
        } else if (CRAddCancel === "Add") {
            comment = `Cross Referenced to Event # ${IncidentID}  at: `;
        }

        console.log(comment);
        
        const foundtext = await SearchCommentspage.searchcomments(comment);
        await this.page.waitForTimeout(2000);
        if (typeof foundtext === 'string') {
        const foundDate = foundtext.match(/\b\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}\b/);

        if (foundDate) {
            const output = await this.BufferTimeValidation(foundDate[0]);
            if (output === 0) {
                const UserNameFromComments = foundtext.substring(foundtext.lastIndexOf(':') + 1).trim();

                const result = await this.UserNameValidation(UserNameFromComments);
                if (result) {
                    console.log(`Pass: cross reference Comments are added correctly: ${foundtext}`);
                    appendToLogFile(`Pass: cross reference Comments are added correctly: ${foundtext}`);
                } else {
                    console.log(`Fail: Cross reference comments are not added correctly. ${foundtext}`);
                    appendToLogFile(`Fail: Cross reference comments are not added correctly. ${foundtext}`);
                }
            } else {
                console.log("Fail: No need to validate username as timestamp validation failed for cross reference comments");
                appendToLogFile("Fail: No need to validate username as timestamp validation failed for cross reference comments");
            }
        } else {
            console.log("Fail: Unable to extract timestamp from the comments");
            appendToLogFile("Fail: Unable to extract timestamp from the comments");
        }}
    }


    async CRSectionOpen(){
    
        if (await this.CRsectionexpanded.isVisible())
        {
            console.log("Cross reference section already expanded")
            return true
        }
        else {
            await this.CRsection.click()
            return true
        }
    }
    async CRSectionHide(){
        if (await this.CRsectionexpanded.isVisible())
        {
            await this.HideCRSection.click()
        }
        else
        {
            console.log("Cross reference section is already hidden")
        }
    }
    async VerifyCRinDialog(PrimaryIncidentID: string, IncidentIDs: string | string[]): Promise<number> {
        // Open the tear-off dialog
        await this.tearoff.click();
        await this.page.waitForTimeout(5000);

        // Get the count of incidents in the Cross Reference dialog
        const elementCount = await this.NoOfIncidentsinCRDialog.count();
        console.log(`Verified on Cross Reference Incidents dialog: Number of Incidents:`, elementCount);
        appendToLogFile(`Verified on Cross Reference Incidents dialog: Number of Incidents: ${elementCount}`);

        let found = 1;

        // Loop through all incidents in the dialog
        for (let i = 0; i < elementCount; i++) {
            const IncidentFound = await this.IncidentIDinCRDialog.nth(i).textContent();
            //console.log(IncidentFound)
            if (IncidentFound) {
                // Normalize IncidentIDs to always be an array
                const normalizedIncidentIDs = Array.isArray(IncidentIDs) ? IncidentIDs : [IncidentIDs];
                //console.log("Normalized IncidentIDs:", normalizedIncidentIDs);
                //console.log(normalizedIncidentIDs.length())
                // Check if the incident exists in the provided IncidentIDs array
                for (let k = 0; k < normalizedIncidentIDs.length; k++) {
                    if (IncidentFound.trim() === normalizedIncidentIDs[k].trim()) {
                        found = 0;
                        console.log(`Verified on Cross Reference Incident Dialog: Incidents ${PrimaryIncidentID} and ${IncidentIDs[k]} are cross-referenced.`);
                        break;
                    }
                }

                // If the incident is not found in the list
                if (found === 1) {
                    console.log(`Incident ${IncidentFound.trim()} is not cross-referenced to ${PrimaryIncidentID} incident.`);
                }
            } else {
                console.log(`Unable to retrieve text content for incident at index ${i}.`);
            }
        }

        // Close the dialog if it is still visible
        const dialogHeader = this.page
            .locator(`//*[contains(@class, 'cross-reference-view')]//*[contains(@class,'dialog-header')]`)
            .nth(1);

        if (await dialogHeader.isVisible()) {
            await this.page
                .locator(`//*[contains(@class, "cross-reference-view")]//button[@title="Close"]`)
                .click();
        }

        console.log(found);
        return found; // Return 0 if all incidents are cross-referenced, otherwise 1
    }
    async VerifyCrossReference(PrimaryIncidentID: string, IncidentIDs: string[]): Promise<void> {
        //Open the incident panel for the primary incident ID
        const SelectIncidentpage = new SelectIncident(this.page)
        await SelectIncidentpage.SelectIncident(PrimaryIncidentID)
        await this.page.bringToFront()
        await this.CRCommentsValidation(IncidentIDs[0],"Add")
        //await this.CRCommentsValidation(IncidentIDs[1]) - This isn't needed for 2 incidents other than the primary one, need to check how we can validate this for primary incident.
        //To check whether the Cross section is alredy opened, and if not it will open the section
        await this.CRSectionOpen()
        await this.VerifyCRinDialog(PrimaryIncidentID, IncidentIDs)
            //to get the number of incidents cross referenced to the primary incident
            
            let element = await this.NoOfIncidentsinCRSection.count()
            console.log(`Number of cross referenced incidents:`, element);
            let found = 1
            for (let i = 0; i < element; i++) {//for all the cross referenced incidents
              let IncidentFound = await this.IncidentIDinCRSection.nth(i).textContent()//read the incidentID
                for (let k = 0; k < IncidentIDs.length; k++) {//compare against all the list of incidents sent to the function
                    if (IncidentFound == IncidentIDs[k]) {
                        found = 0
                        console.log(`Incidents ${PrimaryIncidentID} and ${IncidentIDs[k]} are cross referenced`);
                        await this.ContextMenuinCRSection.nth(i).click()//click on the context menu
                        await this.OpenContextMenuinCRSection.click()//to open incident panel*/
                        await this.page.waitForTimeout(10000)
                        //to check whether the incident panel for the cross referenced incident is opened or not.
                        let incidentpanelopened = await this.page.locator(`//span[@class='dialog-text-display ' and starts-with(text(),'${IncidentIDs[k]}')]`).isVisible()//to check whethe the incident anel for t he cross referenced incident is opened or not.
                        if(incidentpanelopened){
                            appendToLogFile(`Pass:Incident panel opened from the context menu for Incident ${IncidentIDs[k]}`)
                            console.log (`Incident panel opened from the context menu for the cross referenced incident ${IncidentIDs[k]}`)
                            
                            await this.page.locator(`//*[contains(@class, 'hide-event-panel')]`).click() //Close the incident panel of the CR'ed incident
                            await SelectIncidentpage.SelectIncident(PrimaryIncidentID)//open the incident panel for the primary incident.
                            await this.CRSectionOpen()//to check whether cross reference section is expanded or not.
                            //return true
                        }
                        else{
                            appendToLogFile(`Fail:Incident Panel not opened from the context menu for incident ${IncidentIDs[k]}`)
                            await this.page.locator(`//*[contains(@class, 'hide-event-panel')]`).click() //Close the incident panel of the CR'ed incident
                            await SelectIncidentpage.SelectIncident(PrimaryIncidentID)//open the incident panel for the primary incident.
                            await this.CRSectionOpen()//to check whether cross reference section is expanded or not.
                            //return false
                        }
                        break;
                    }
                    if (found == 1) {
                        console.log(`Incident ${IncidentFound} is not cross referenced to ${PrimaryIncidentID} incident`)
                        appendToLogFile(`Incident ${IncidentFound} is not cross referenced to ${PrimaryIncidentID} incident`)
                        break;
                    }
                }
                
            }
        //else {
                //appendToLogFile(`Fail:Incident Panel not opened for incident ${IncidentId}`)
               // return false


            }
        }
export { CreateCrossReference }
