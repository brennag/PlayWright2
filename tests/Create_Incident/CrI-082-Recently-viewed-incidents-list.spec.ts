import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { DialogOpen } from '../../pageobjects/General/DialogOpen';
import { SetUnitOutOfService } from '../../pageobjects/Unit/SetUnitOutOfService';
const { exit } = require('process');


test('CRI-082', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)

        const{loginpage,Contactformpage,CommonUtilspage,UnitFilterspage, Incidenttabfilterspage ,DespatchUnitpage}=pages
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        // await loginpage.validLogin('Veena','HxGN@1234567','1030/Veena')
        let Mappage =await loginpage.waitForNewPageAndCheckTitle()

        //creating five incidents so that we can apply filters in recent list
        const Incidentlocation1 ='Albert Embankment, London, SE1 7AP'
        const Incidentlocation2 ='Ainsdale Drive, London, SE1 5JY'
        const Incidentlocation3 ='Achilles Close, London, SE1 5HE'
        const IncidentType1='C05 - Robbery - Personal'
        const IncidentSubType1='CQ17 - Suspect Present'
        const IncidentType2 = 'C01 - Violence Against the Person'
        const IncidentSubType2 ='CQ01 - Minor Assault - Suspect Present'
        const IncidentType3 ='C17 - Fraud'
        const IncidentSubType3 = 'CQ62 - Police Recorded'
        const IncidentType4 ='C13 - Drug Offences'
        const IncidentSubType4 = 'CQ45 - Suspect Present'
        const IncidentType5 ='C22 - Kidnap/Abduction'
        const IncidentSubType5 = 'CQ77 - Kidnap'
        
        const IncidentID1= await Contactformpage.CreateInc(Incidentlocation1,IncidentType1,IncidentSubType1)
        await Contactformpage.ClearForm()
        const IncidentID2 = await Contactformpage.CreateInc(Incidentlocation1,IncidentType2,IncidentSubType2)
        await Contactformpage.ClearForm()
        const IncidentID3 = await Contactformpage.CreateInc(Incidentlocation2,IncidentType3,IncidentSubType3)
        await Contactformpage.ClearForm()
        const IncidentID4 = await Contactformpage.CreateInc(Incidentlocation2,IncidentType4,IncidentSubType4)
        await Contactformpage.ClearForm()
        const IncidentID5 = await Contactformpage.CreateInc(Incidentlocation3,IncidentType5,IncidentSubType5)
        await Contactformpage.ClearForm()

        //Step1: As a dispatcher on the incident board, Select tab "Recent list" .
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        await page.locator(`//*[@title="Recent List"]`).click()

        //Step2: On the top right side of the tab, click on the Icon "View as a Grid" 
        if(await page.locator(`//*[@data-testid="eventsMenuBarActionsGridViewToggleButton" and @title ='View as Grid']`).isVisible())
        {
            await page.locator(`//*[@data-testid="eventsMenuBarActionsGridViewToggleButton" and @title ='View as Grid']`).click()
        }
        if(await page.locator(`//*[@data-testid="eventsMenuBarActionsGridViewToggleButton" and @title ='View as Columns']`).isVisible())
        {
            appendToLogFile('Pass: Grid view displayed')
        }else{
            appendToLogFile('Pass: Grid view NOT displayed')
        }
        
        //Step3,4 :Observe the gird and Fliter the grid by Priority, Type, Sub Type, Timer, Status, Units, Geofence.
        await Incidenttabfilterspage.clearAllfilters()
        // await page.pause()
        if(await Incidenttabfilterspage.Incidenttabfilters('Recent List',['Priority'],[['1']],2))
        {
            appendToLogFile('Pass: Filters are correctly applied based on priority')
        }
        else{ appendToLogFile('Fail: Filters are NOT correctly applied based on priority') }
        await Incidenttabfilterspage.clearAllfilters()
        if(await Incidenttabfilterspage.Incidenttabfilters('Recent List',['Priority','Type','Subtype'],[['1'],['C05','C01'],['CQ17']],1))
        {       
            appendToLogFile('Pass: Filters are correctly applied based on Type & Subtype')
        }
        else{ appendToLogFile('Pass: Filters are NOT correctly applied based on Type & Subtype') }
        await Incidenttabfilterspage.clearAllfilters()
        const Unit_ID =await DespatchUnitpage.DespatchUnit(null,IncidentID1)
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        if(typeof Unit_ID== 'string'){
        if(await Incidenttabfilterspage.Incidenttabfilters('Recent List',['Status','Units'],[['Assigned'],[Unit_ID]],1))
            {
                appendToLogFile('Pass: Filters are correctly applied based on status & Units')
            }
        else{ appendToLogFile('Fail: Filters are NOT correctly applied based on status & Units') }        
        }

        //Step5: Click on the label to sort all the incidents by Priority or Type or Subtype or Timer or Status or Incident ID (ascending or descending).
        // await page.pause()
        await page.locator(`//*[@title="Recent List"]`).click()
        await Incidenttabfilterspage.clearAllfilters()
        if(await Incidenttabfilterspage.sortByColumn('Priority','descending'))
        {
            appendToLogFile(`Pass:Sorting correctly done for priority`)
        }
        else{
            appendToLogFile(`Fail:Sorting NOT correctly done for priority`)
        }
        await Incidenttabfilterspage.removeAllSort()

        if(await Incidenttabfilterspage.sortByColumn('Incident ID','ascending'))
        {
            appendToLogFile(`Pass:Sorting correctly done for Incident ID`)
        }
        else{
            appendToLogFile(`Fail:Sorting NOT  correctly done for Incident ID`)
        }
        // await page.pause()
        
        //Step6:  Observe the Incident Tab and select few Incidents by double clicking on them. 
        await Incidenttabfilterspage.clearAllfilters()
        let Initial_count = Number(await Incidenttabfilterspage.getTabIncidentsCount('Recent List'))
        await page.locator(`//*[@title="AS"]`).click()
        await page.locator(`//*[contains(@class,'EventItem_eventDetailsPanel')]`).first().dblclick()
        await page.waitForTimeout(3000)
        let Incremental_count = await Incidenttabfilterspage.getTabIncidentsCount('Recent List')
        //let Initial_count
        if(Incremental_count == Initial_count+1)
            //if (isNaN(Initial_count) || isNaN(Incremental_count))
        {
            appendToLogFile(`Pass: The number (n) of the Recent List Tab updates according to the number of Incidents viewed `)
        }
        else
        {
            appendToLogFile(`Fail: The number (n) of the Recent List Tab  NOT updated according to the number of Incidents viewed `)
        }
        // await page.pause()
    await context.close()

        
    }


)



