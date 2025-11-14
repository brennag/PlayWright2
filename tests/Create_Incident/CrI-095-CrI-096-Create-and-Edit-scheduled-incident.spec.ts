import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-095 & CRI-096', async ({browser}) =>
    {       
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page)
        const{loginpage,ScheduledIncidentpage,DialogOpenpage,IncidentSearchwithDateTimepage,IncidentBoardSearchpage,MenuNavigationpage,CommonUtilspage}=pages;

        //Step1: As a dispatcher select the main OnCall Despatch menu and go to incident > create > create scheduled incident
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()
        await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Create','Create Scheduled Incident')
        // await Sidemenupage.ThreeLevelMenu('Incident','Create','Create Scheduled Incident')
        if(await DialogOpenpage.DialogOpen('Create Scheduled Incident',null)){
            appendToLogFile(`Pass: Create Scheduled Incident dialog displayed`)
        }
        else{
            appendToLogFile(`Fail: Create Scheduled Incident dialog NOT displayed`)
        }

        //Step2,3,4: Create Schedule incident with all the details, check schedule incident tab for the incident created and also the calendar
        let Incidenttitle ='CRI-095'
        let Callername='testCaller'
        let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        let incident_type_desc = Incident_Type.split(' - ')[1]; 
        // await page.pause()
        await ScheduledIncidentpage.savescheduledIncidentdetails(Post_code,Incident_Type,Incident_Sub_Type,Incidenttitle,Callername) 
        await ScheduledIncidentpage.ScheduledIncidentSaveCallerDetails('newcaller2','924823923','Phone','14 ASCOT PARK BLYTHEWOOD LANE ASCOT SL5 8E')
        await ScheduledIncidentpage.CreateScheduledIncidentTimings({hours:2},'25')
        if(await ScheduledIncidentpage.ValidateScheduleIncidentsTab({hours:2,minutes:-3},Callername,Incidenttitle))
        {
            appendToLogFile(`Pass: The scheduled incident is displayed in the list and on the calendar at the correct date and time.`)
        }
        else{
        appendToLogFile(`Fail:The scheduled incident details not correctly displayed in scheduled incidents tab`)
        }

        //Step6,7: In the Scheduled Incidents tab list, select the context menu of the Scheduled incident and select edit date and delta
        await page.locator("//button[contains(@class,'VerticalEllipsisButton')]").first().click()
        await page.locator("//li[@title='Edit']").click()
        
        await page.waitForTimeout(2000)
        let newdelta ='7'
        await expect(await DialogOpenpage.DialogOpen('Edit Scheduled Incident',null)).toBe(true)
        appendToLogFile(`The edit scheduled incident dialog is displayed.`)
        await ScheduledIncidentpage.EditScheduledIncidentdetails({minutes:10},newdelta)
        // await page.pause()
        
        if(await ScheduledIncidentpage.ValidateScheduleIncidentsTab({minutes:3},Callername,Incidenttitle))
        {
            appendToLogFile(`Pass: Scheduled Incident details are correctly changed`)
        }
        else{
            appendToLogFile(`Fail:Scheduled Incident details are NOT correctly changed`)
        }
        const incident_location = await page.locator(`//*[@role="row"]//*[contains(text(),'${Post_code}')]`).first().textContent()
        // console.log(incident_location)
        await page.waitForTimeout(3*60*1000)
        let {Year ,Month, Day,starthrs,startmin,endHrs,endmin}= await ScheduledIncidentpage.getDateTime()
        //Step8: Wait until the delta time before the incident is scheduled to start and observe the incident board for the appropriate BCU.
        if(incident_location!=null){
        const Incident_id =await IncidentSearchwithDateTimepage.incidentsearchwithdatetime([`${Day}`,`${Month}`,`${Year}`],[`${Day}`,`${Month}`,`${Year}`],[starthrs,startmin],[endHrs,endmin],incident_type_desc,incident_location)
        if(typeof Incident_id== 'string'){
        if(await IncidentBoardSearchpage.incidentboardsearch(null,Incident_id))
        {
            appendToLogFile(`Pass: Scheduled Incident ${Incident_id} is available in the Incident board`)
        }
        else{
            appendToLogFile(`Fail: Scheduled Incident ${Incident_id} is NOT available in the Incident board`)
        }
    }}
        appendToLogFile(`Test Passed`)
    await context.close()

    }
)