import { expect, Page, Locator } from '@playwright/test';
import {CommonUtils} from '../CommonUtils'
import {MenuNavigation} from '../General/MenuNavigation'
import {DialogOpen} from '../General/DialogOpen'

//Defining a TecSOSRecord type that includes all the properties

type TecSOSDevice = {
    //Holder contact details
    TelephoneNumber: string,
    IMEINumber: string,
    TelephoneNumber2 ?: string,
    TelephoneNumber3 ?: string,
    FirstName: string,
    LastName: string,
    DOB: string, //YYYY-MM-DD format
    Sex?: string,
    BCU: string,
    ReferenceNumber?: string,

    //Risk And Deployment Information
    Address: string,
    ContactDetails ?: string,
    CaseRiskSummary : string,
    DeploymentConsiderations? : string,

    //Other Details
    AuthorisedOn: string, //YYYY-DD-MM format
    CrimeReferenceType?: string,
    CrimeReferenceNumber: string,
    IssuingBCU: string,
    IssuingDepartment?: string,

    //History
    OfficerBCU: string,
    OfficerDepartment?: string,
    ReviewDueBy: string, //YYYY-DD-MM format
    OfficerRankName?: string,
    LastIssuedOn?: string, //YYYY-DD-MM format
    OfficerContactNumber: string,
    DeactivatedOn?: string, //YYYY-DD-MM format
    OfficerEmailAddress: string,
    IssuingReason: string;

}

class TecSOS{
    page: Page;
    commonUtilspage: CommonUtils;
    menuNavigationpage: MenuNavigation;
    dialogOpenpage: DialogOpen;
    searchRecordsbutton : Locator;
    menuButton : Locator;
    menuCloseButton : Locator;

    constructor(page: Page)
    {
        this.page=page;
        this.commonUtilspage = new CommonUtils(page)
        this.menuNavigationpage = new MenuNavigation(page)
        this.dialogOpenpage = new DialogOpen(page)
        this.searchRecordsbutton = page.locator(`//*[@title="Search TecSOS Records"]`)
        this.menuButton = this.page.locator(`//*[@class="oc-navbar-toggle"]`);
        this.menuCloseButton = this.page.locator(`//*[@class="oc-navbar-toggle"]//*[@class="close-btn"]`);
        
    }
    
    //A coomon locator to enter text into all the fields
    EnterTextLocator =(FieldName: string)=>
    {
        return this.page.locator(`//h5[text()='${FieldName}']/ancestor::*[@class="flex-col"][1]/following-sibling::*[1]//input`)
    }

    Buttonlocator =(ButtonName: string) =>
    {
        return this.page.locator(`//*[@title="${ButtonName}"]`)
    }

    async selectDropdown(DropdownName: string,Value: string)
    {
        await this.EnterTextLocator(DropdownName).first().fill(Value)
        await this.page.waitForTimeout(1000)
        await this.page.keyboard.press('Enter')
    } 

     async fetchingUsernameFromMenu(){
        await this.menuButton.click();
        await this.page.waitForTimeout(1000);
        const userName = (await this.page.locator(`//*[@id="user-area"]//*[@class="name-appearance"]`).textContent())?.toUpperCase();
        await this.page.waitForTimeout(1000);
        await this.menuCloseButton.click();
        await this.page.waitForTimeout(1000);
        return(userName);
    }  

    async enterDate(FieldName: string,date?: string)
    {
        //should be passed like(2025-9-23)
        let ancestornum =1
          // If no date provided, use today's date
        if (!date) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = today.getMonth() + 1; 
            const dd = today.getDate();      
            date = `${yyyy}-${mm}-${dd}`;    // e.g. "2025-3-9"
        }
        const [year, month, day] = date.split("-");

        if(FieldName=='Authorised On:'){
            ancestornum=3
        }
        await this.page.locator(`//h5[text()='${FieldName}']/ancestor::*[@class="flex-col"][${ancestornum}]/following-sibling::*[1]//input[@name='day']`).fill(day)
        await this.page.locator(`//h5[text()='${FieldName}']/ancestor::*[@class="flex-col"][${ancestornum}]/following-sibling::*[1]//input[@name='month']`).fill(month)
        await this.page.locator(`//h5[text()='${FieldName}']/ancestor::*[@class="flex-col"][${ancestornum}]/following-sibling::*[1]//input[@name='year']`).fill(year)
    }

    async searchTecSOS(Mobilenumber: string)
    {
        if(!await this.dialogOpenpage.DialogOpen('TecSOS Phone Administration',null))
        {
            await this.menuNavigationpage.NavigatingToOptionsInMenu('Actions','TecSOS','TecSOS Phone Administration')
        }

        await this.EnterTextLocator('Telephone Number:').fill(Mobilenumber)
        await this.page.waitForTimeout(2000)
        await this.Buttonlocator('Search TecSOS Records').click()
        const resultlocator =`//*[@title="${Mobilenumber}"]/parent::*/parent::*`
        await this.page.waitForTimeout(2000)
        if(await this.page.locator(resultlocator).first().isVisible())
        {
            console.log(`The TecSOS record is available with Mobile number '${Mobilenumber}'`)
            return true
        }
        else{
            console.log(`The TecSOS record is NOT available with Mobile number '${Mobilenumber}'`)
            return false
        }

    }


    async addTecSOSRecord (TecSOSDevicedetails: TecSOSDevice)
    {
        if(!await this.dialogOpenpage.DialogOpen('Add TecSOS Device',null))
        {
            if(await this.dialogOpenpage.DialogOpen('TecSOS Phone Administration',null)){
                await this.Buttonlocator('Adds a TecSOS Record').click()
            }
            await this.menuNavigationpage.NavigatingToOptionsInMenu('Actions','TecSOS','TecSOS Phone Administration')
            await this.Buttonlocator('Adds a TecSOS Record').click()
        }

       //Holder Contact Details 
       await this.EnterTextLocator('Telephone Number:').fill(TecSOSDevicedetails.TelephoneNumber) 
       await this.EnterTextLocator('IMEI Number:').fill(TecSOSDevicedetails.IMEINumber)
       TecSOSDevicedetails.TelephoneNumber2 &&await this.EnterTextLocator('Telephone Number 2:').fill(TecSOSDevicedetails.TelephoneNumber2)
       TecSOSDevicedetails.TelephoneNumber3 &&await this.EnterTextLocator('Telephone Number 3:').fill(TecSOSDevicedetails.TelephoneNumber3)
       await this.EnterTextLocator('First Name:').fill(TecSOSDevicedetails.FirstName) 
       await this.EnterTextLocator('Last Name:').fill(TecSOSDevicedetails.LastName)
       await this.EnterTextLocator('Date of Birth:').fill(TecSOSDevicedetails.DOB) 
       TecSOSDevicedetails.Sex && await this.selectDropdown('Sex:',TecSOSDevicedetails.Sex)
       await this.selectDropdown('BCU:',TecSOSDevicedetails.BCU)
       TecSOSDevicedetails.ReferenceNumber &&await this.EnterTextLocator('Reference Number:').fill(TecSOSDevicedetails.ReferenceNumber)


       //Risk And Deployment Information
       await this.EnterTextLocator('Address:').fill(TecSOSDevicedetails.Address) 
       TecSOSDevicedetails.ContactDetails && await this.EnterTextLocator('Contact Details:').fill(TecSOSDevicedetails.ContactDetails)
       await this.EnterTextLocator('Case and Risk Summary:').fill(TecSOSDevicedetails.CaseRiskSummary)
       TecSOSDevicedetails.DeploymentConsiderations &&await this.EnterTextLocator('Deployment Considerations:').fill(TecSOSDevicedetails.DeploymentConsiderations)
    
       //Other Details
       await this.Buttonlocator('Verify Employee ID').click()
       const text = (await this.page.locator(`//*[@title="Verify Employee ID"]/ancestor::*[@class="flex-col"][2]/following-sibling::*[1]`).textContent())?.trim().toUpperCase()
       const userName = await this.fetchingUsernameFromMenu()
        console.log('text:',text, 'username:',userName)
       if(text &&userName){
        if(text ==userName)
        {
            console.log(`Authorised By user Details correctly populated`)
        }
        else{
            console.log(`Authorised By user Details NOT correctly populated`)
        }}
        await this.enterDate('Authorised On:')
        TecSOSDevicedetails.CrimeReferenceType &&await this.selectDropdown('Crime Reference Type:',TecSOSDevicedetails.CrimeReferenceType)
        await this.EnterTextLocator('Crime Reference Number:').fill(TecSOSDevicedetails.CrimeReferenceNumber)
        await this.selectDropdown('Issuing BCU:',TecSOSDevicedetails.IssuingBCU)
        TecSOSDevicedetails.IssuingDepartment && await this.EnterTextLocator('Issuing Department:').fill(TecSOSDevicedetails.IssuingDepartment)
        
        //History
        await this.selectDropdown('Officer BCU:',TecSOSDevicedetails.OfficerBCU)
        TecSOSDevicedetails.OfficerDepartment && await this.EnterTextLocator('Officer Department:').fill(TecSOSDevicedetails.OfficerDepartment)
        await this.enterDate('Review Due By:')
        TecSOSDevicedetails.OfficerRankName && await this.EnterTextLocator('Officer Rank Name:').fill(TecSOSDevicedetails.OfficerRankName)
        await this.enterDate('Last Issued On:')
        await this.EnterTextLocator('Officer Contact Number:').fill(TecSOSDevicedetails.OfficerContactNumber)
        await this.enterDate('Deactivated On:')
        await this.EnterTextLocator('Officer Email Address:').fill(TecSOSDevicedetails.OfficerEmailAddress)
        await this.selectDropdown('Issuing Reason:',TecSOSDevicedetails.IssuingReason)
        await this.commonUtilspage.submitButtoninDialog.click()
        await this.page.waitForTimeout(5000)
        if(await this.searchTecSOS(TecSOSDevicedetails.TelephoneNumber))
        {
            console.log(`New TecSOS device added successfully with telephonenumber ${TecSOSDevicedetails.TelephoneNumber}`)
            return true
        }
        else{
            console.log(`New Tecsos Device Not added`)
            return false
        }

    }

    async TecSOSTestDialog(Contact_ID: string, Phone_Number:string)
    {
        await this.dialogOpenpage.DialogOpen('TecSOS Test Dialog','CREEXEC -R TECSOSTESTWORKFLOW')
        await this.selectDropdown('Create Contact and then pick from this list',Contact_ID)
        await this.selectDropdown('Call Source','999 Emergency')
        await this.EnterTextLocator('Phone Number').fill(Phone_Number)
        await this.commonUtilspage.submitButtoninDialog.click()
    }



}

export{TecSOS}