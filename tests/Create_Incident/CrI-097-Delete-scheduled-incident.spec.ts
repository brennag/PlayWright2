import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';


test('CRI-097', async ({browser}) =>
    {       
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page)
        const{loginpage,ScheduledIncidentpage,DialogOpenpage,CommonUtilspage, MenuNavigationpage}=pages
        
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

        ////Step2,3,4: Create Schedule incident with all the details, check schedule incident tab for the incident created and also the calendar
        let Incidenttitle ='CRI-097'
        let Callername='callernew2'
        let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        await ScheduledIncidentpage.savescheduledIncidentdetails(Post_code,Incident_Type,Incident_Sub_Type,Incidenttitle,Callername) 
        await ScheduledIncidentpage.ScheduledIncidentSaveCallerDetails('newcaller2','924823923','Phone','14 ASCOT PARK BLYTHEWOOD LANE ASCOT SL5 8E')
        await ScheduledIncidentpage.CreateScheduledIncidentTimings({hours:2},'25')
        if(await ScheduledIncidentpage.ValidateScheduleIncidentsTab({hours:2,minutes:-3},Callername,Incidenttitle)){
            appendToLogFile(`Pass: The scheduled incident is displayed in the list and on the calendar at the correct date and time.`)
        }
        else{
            appendToLogFile(`Fail:The scheduled incident details not correctly displayed in scheduled incidents tab`)
        }

        //Step5: In the Scheduled Incidents tab list, select the context menu of the Scheduled incident and select delete.
        await page.locator("//button[contains(@class,'VerticalEllipsisButton')]").first().click()
        await page.locator("//li[@title='Close Contact']").click()
        await expect(page.locator(`//div[contains(@class,'ConfirmationModal_confirmationDiv')]//span`)).toContainText(`Are you sure you want to cancel this incident?`)
        await page.locator(`//div[contains(@class,'ConfirmationModal')]//button[@data-testid="ok"]`).click()
        
        //checking whether incident deleted
        await page.locator(`//input[@placeholder='Search Scheduled Incidents...']`).fill(Callername)
        await page.waitForTimeout(2000)
        if(!await page.locator(`//div[@role='row' and contains(@class,'GridRow_grid-row')]`).isVisible())
        {
            appendToLogFile(`Pass: Scheduled Incident is deleted and not available in the list`)
        }
        else{
            appendToLogFile(`Fail: Scheduled Incident is NOT deleted and available in the list`)
        }
    await context.close()

    }
)