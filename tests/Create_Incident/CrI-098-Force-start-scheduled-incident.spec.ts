import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-098', async ({browser}) =>
    {       
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page)
        const{loginpage,ScheduledIncidentpage,DialogOpenpage,IncidentSearchwithDateTimepage,IncidentBoardSearchpage,CommonUtilspage,MenuNavigationpage}=pages
        
        //Step1: As a dispatcher select the main OnCall Despatch menu and go to incident > create > create scheduled incident
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Create','Create Scheduled Incident')
        if(await DialogOpenpage.DialogOpen('Create Scheduled Incident',null)){
            appendToLogFile(`Pass: Create Scheduled Incident dialog displayed`)
        }
        else{
            appendToLogFile(`Fail: Create Scheduled Incident dialog NOT displayed`)
        }

        //Step2,3,4: Create Schedule incident with all the details, check schedule incident tab for the incident created and also the calendar
        let Incidenttitle ='CRI-097'
        let Callername='callernew2'
        let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        let incident_type_desc = Incident_Type.split(' - ')[1]; 
        await ScheduledIncidentpage.savescheduledIncidentdetails(Post_code,Incident_Type,Incident_Sub_Type,Incidenttitle,Callername) 
        await ScheduledIncidentpage.ScheduledIncidentSaveCallerDetails('newcaller2','924823923','Phone','14 ASCOT PARK BLYTHEWOOD LANE ASCOT SL5 8E')
        await ScheduledIncidentpage.CreateScheduledIncidentTimings({hours:2},'25')
        if(await ScheduledIncidentpage.ValidateScheduleIncidentsTab({hours:2,minutes:-3},Callername,Incidenttitle)){
            appendToLogFile(`Pass: The scheduled incident is displayed in the list and on the calendar at the correct date and time.`)
        }
        else{
            appendToLogFile(`Fail:The scheduled incident details not correctly displayed in scheduled incidents tab`)
        }
        const incident_location = await page.locator(`//*[@role="row"]//*[contains(text(),'${Post_code}')]`).first().textContent()
        //Step5: In the Scheduled Incidents tab list, select the context menu of the scheduled incident and select start.
        await page.locator("//button[contains(@class,'VerticalEllipsisButton')]").first().click()
        await page.locator("//li[@title='Start Incident']").click()     
        await expect(page.locator(`//div[contains(@class,'ConfirmationModal_confirmationDiv')]//span`)).toContainText(`Are you sure you want to start the scheduled incident?`)
        await page.locator(`//div[contains(@class,'ConfirmationModal')]//button[@data-testid="ok"]`).click()  
        await page.waitForTimeout(60000) 
        //validating schedule incident started and deleted from the list
        await page.locator(`//input[@placeholder='Search Scheduled Incidents...']`).fill(Callername)
        await page.waitForTimeout(2000)
        if(!await page.locator(`//div[@role='row' and contains(@class,'GridRow_grid-row')]`).isVisible())
        {
            appendToLogFile(`Pass: Scheduled Incident is Started and not available in the list`)
        }
        else{
            appendToLogFile(`Fail: Scheduled Incident is NOT Started and available in the list`)
        }

        let {Year ,Month, Day,starthrs,startmin,endHrs,endmin}= await ScheduledIncidentpage.getDateTime({minutes:-5})
        if(incident_location!=null)
        {
        const Incident_id =await IncidentSearchwithDateTimepage.incidentsearchwithdatetime([`${Day}`,`${Month}`,`${Year}`],[`${Day}`,`${Month}`,`${Year}`],[starthrs,startmin],[endHrs,endmin],incident_type_desc,incident_location)
        console.log(Incident_id)
        if(typeof Incident_id== 'string'){
        let incident_status= await IncidentBoardSearchpage.incidentboardsearch('AS',Incident_id)
        if(incident_status=='Unassigned'){
            appendToLogFile(`Pass: the scheduled incident is created now in the correct BCU and is displayed in the unassigned column.`)
        }
        
        else{
            appendToLogFile(`Fail: the scheduled incident is NOT displayed in the unassigned column.`)
        }
    }}
       appendToLogFile(`Test passed`) 
    await context.close()

    }

)