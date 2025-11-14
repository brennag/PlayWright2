//This class is to have all locators from Incident panel 
import { Page, Locator, expect } from '@playwright/test';
import { IncidentPanelContextMenu } from '../Incident/IncidentPanelContextMenu';


class IncidentPanel{
    page: Page;
    priority: Locator;
    incidentid: Locator;
    time: Locator;
    Incidenttypecode: Locator;
    Incidenttype: Locator;
    Incidentsubtypecode: Locator;
    Incidentsubtype: Locator;
    location: Locator;
    Dispatchgroup: Locator;
    sector: Locator;
    Ward: Locator;
    Incidentsummaryreport: Locator;
    SMFbutton: Locator;
    scrollingoffon: Locator;
    fitercomments: Locator;
    Searchforkeywords: Locator;
    overview: Locator;
    comments: Locator;
    callerinfo: Locator;
    Recommendedunits: Locator;
    Assignedunits: Locator;
    eventqueueunit: Locator;
    attachments: Locator;
    suppinfo: Locator;
    SOPs: Locator;
    LOI: Locator;
    tags: Locator;
    RemarksBtn: Locator;
    RemarksExpanded: Locator;
    FilterToggleBtn: Locator;
    IncidentPanelContextMenupage: IncidentPanelContextMenu;
    FilterCriteriaChkbox: (FilterCriteria: string) => Locator;
    saveEditbutton: Locator;
    Incidenttypedit : Locator;
    IncidentSubtypedit : Locator;
    Incidentlocationedit: Locator;

    constructor(page: Page){
        this.page=page;
        this.priority = page.locator(`//*[@class="event-panel-header-content "]//h5[@class='priority']`)
        this.incidentid = page.locator("//dialog-text-display//span[starts-with(text(),'MPS')]")
        this.time= page.locator("//time-display")
        this.Incidenttypecode =page.locator(`(//dialog-text-display)[3]`)
        this.Incidenttype = page.locator(`(//dialog-text-display)[4]`)
        this.Incidentsubtypecode = page.locator(`(//dialog-text-display)[5]`)
        this.Incidentsubtype= page.locator(`(//dialog-text-display)[6]`)
        this.location=page.locator("//img[@title='Location']/following-sibling::*")
        this.Dispatchgroup =page.locator(`(//dialog-text-display)[7]`)
        this.sector = page.locator(`(//dialog-text-display)[8]`)
        this.Ward = page.locator(`(//dialog-text-display)[9]`)
        this.Incidentsummaryreport =page.locator("//button[text()='Incident Summary Report']")
        this.SMFbutton= page.locator("//button[contains(@title,'SMF')]")
        this.scrollingoffon=page.locator("//div[@title='Scrolling Off/On']").first()
        this.fitercomments=page.locator("//div[@title='Filter Comments']").first()
        this.Searchforkeywords=page.locator("//div[@title='Search for keywords']").first()
        this.overview=page.locator("//div[@id='EVENT_PANEL_OVERVIEW']")
        this.comments =page.locator("//div[@id='COMMAND_DIALOG_COMMENTS']")
        this.callerinfo=page.locator("//div[@id='EVENT_PANEL_CALLER_INFO']")
        this.Recommendedunits=page.locator("//div[@id='EVENT_PANEL_RECOMMEND_UNITS']")
        this.Assignedunits=page.locator("//div[@id='ASSIGNED_UNITS']")
        this.eventqueueunit=page.locator("//div[@id='UNITS_WITH_EVENT_IN_QUEUE']")
        this.attachments=page.locator("//div[@id='COMMAND_DIALOG_ATTACHMENTS']")
        this.suppinfo=page.locator("//div[@id='EVENT_PANEL_SUPP_INFO']")
        this.SOPs=page.locator("//div[@id='WEB_SOPS_TITLE']")
        this.LOI=page.locator("//div[@id='EVENT_PANEL_LOI']")
        this.tags=page.locator("//div[@id='EVENT_PANEL_TAGS']")
        this.RemarksBtn=page.locator("//*[contains(@class, 'event-panel-wrapper selected')]//*[@title='Filter Comments']")
        this.RemarksExpanded=page.locator("//*[contains(@class, 'event-panel-wrapper selected')]//*[contains(@class, 'cd-tabbable-section-parent')]")
        this.FilterToggleBtn=page.locator("//*[text()='Enable Filtering']/following-sibling::*//*[contains(@class,'toggle-button')]")
        //this.FilterCriteriaChkbox(Filter)=page.locator(`//*[text()="${FilterCriteria}"]/preceding-sibling::*`)
        this.FilterCriteriaChkbox = (FilterCriteria) => page.locator(`//*[text()="${FilterCriteria}"]/preceding-sibling::input`)
        this.IncidentPanelContextMenupage = new IncidentPanelContextMenu(page)
        this.saveEditbutton = page.locator(`//button[text()='Save']`)
        this.Incidenttypedit = page.locator(`//angwrap-dialog-event-type-selector//input`).first()
        this.IncidentSubtypedit =page.locator(`//angwrap-dialog-event-subtype-selector//input`).first()
        this.Incidentlocationedit=page.locator(`//angwrap-dialog-location//input`).first()
    }
    
    async ValidateIncidentPanelDetails(Incident_ID: string,Incident_Type: string,Incident_Sub_Type: string,location: string): Promise<void>
    {   
        await expect(this.incidentid).toContainText(Incident_ID)
        expect(Incident_Type).toContain(await this.Incidenttypecode.textContent())
        expect(Incident_Type).toContain(await this.Incidenttype.textContent())
        expect(Incident_Sub_Type).toContain(await this.Incidentsubtypecode.textContent())
        expect(Incident_Sub_Type).toContain(await this.Incidentsubtype.textContent())
        await expect(this.location).toContainText(location)
        
    }
    async RemarksHide(){
        if (await this.RemarksExpanded.isVisible())
        {
            await this.RemarksBtn.click()
        }
        else
        {
            console.log("Remarks section is already hidden")
        }
    }
    /*async RemarksExpand(){
        if (!await this.RemarksExpanded.isVisible())
        {
            await this.RemarksBtn.click()
        }
        else
        {
            console.log("Remarks section is already Expanded")
        }
    }*/
   async FilterToggleOnOff(OnorOff: string): Promise<void>
   {
        let ClassValue = await this.FilterToggleBtn.getAttribute("class")
        if(ClassValue)
        {
        const isActive = ClassValue.includes("active")
        if ((OnorOff === "On" && !isActive) || (OnorOff === "Off" && isActive)) {
            await this.FilterToggleBtn.click();
            console.log(`Toggle turned ${OnorOff}`);
          } else {
            console.log(`Toggle is already ${OnorOff}`);
          }
        }
   }
    async ValidateEventRemarks(Incident_ID: string): Promise<void>
    //,Comment,FilterCriteria)
    {
        await expect(this.incidentid).toContainText(Incident_ID) 
        //let class = "show-filter-view filter-btn"
        await this.RemarksBtn.click()
        await this.FilterToggleOnOff("On")
        //await this.FilterCriteriaChkbox("System").check()
        await this.FilterCriteriaChkbox("User Created").click({force: true})
        await this.RemarksHide()
           
    }

        async EditIncident(Incident_ID: string, IncidentType: string|null, IncidentSubType: string|null,IncidentLocation: string|null): Promise<void>
    //,Comment,FilterCriteria)
    {
     
        await expect(this.incidentid).toContainText(Incident_ID) 
        //await this.page.waitForSelector(this.incidentid);
        this.page.waitForTimeout(5000)
        //let class = "show-filter-view filter-btn"
        await this.IncidentPanelContextMenupage.incidentpanelcontextmenu(Incident_ID,"Edit")
        await this.page.waitForTimeout(2000)
        if(IncidentType)
        {
            await this.Incidenttypedit.fill(IncidentType)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
            await this.page.waitForTimeout(2000)
        }
        else{
            console.log("Incident Type is empty, so not changing it.")
        }
        if(IncidentSubType)
        {
            await this.IncidentSubtypedit.fill(IncidentSubType)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
            await this.page.waitForTimeout(2000)
        }
        else{
            console.log("Incident SubType is empty, so not changing it.")
        }
        if(IncidentLocation){
            await this.Incidentlocationedit.fill(IncidentLocation)
            await this.page.waitForTimeout(1000)
            await this.page.keyboard.press('Enter')
            await this.page.waitForTimeout(2000)            
        }
        else{
            console.log("Incident Location is empty, so not changing it.")
        }
        //await this.Incidentsubtype.
         await this.saveEditbutton.click()  
    }
   
}
export {IncidentPanel}
