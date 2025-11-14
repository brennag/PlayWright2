import { test, expect, Page } from '@playwright/test';
//import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { error, time } from 'console';
import { AcknowledgeUnit } from '../../pageobjectsJS/Unit/AcknowledgeUnit';


test('D-MCI-001', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, IncidentChronologypage,logoutpage,IncidentCardContextMenupage,DespatchUnitpage
              ,AcknowledgeUnitpage, EnrouteUnitPage,ArriveUnitpage, ClearUnitpage, AssignResultCodeNewpage,CloseIncidentpage}=pages;

        //Step1: Login to OnCall dispatch as Call taker and start creating an incident in using the "Contact Form".
        //Click on the button "Create Contact" and after a minute or so click on "Send to Dispatch"
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        await loginpage.waitForNewPageAndCheckTitle()
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        let Contact_Id = await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
        // const contact_creation_time = await getSystemDate()
        // console.log(contact_creation_time)

        //Step2:Verify incident creation time
        if(await IncidentChronologypage.incidentchronology(Contact_Id,'Contact created:',false)){
            const IncidentCreationTimeinChronology = await getDateTimefromChronology(page,'Contact created:')
            console.log('IncidentCreationTimeinChronology',IncidentCreationTimeinChronology)
            if(await compareTimes(IncidentCreationTimeinChronology,30) )
            {
                appendToLogFile(`Pass: The Contact creation time is stamped correctly`)
            }
            else{
                appendToLogFile(`Fail: The Contact creation time is NOT stamped correctly`)
            }
        }
        else{
            appendToLogFile(`Fail: Contact created comment Not available`)
        }
        
        //Step3: Verify the Incident Allocation time
        await page.waitForTimeout(60*1000)
        await Contactformpage.sendtodespatch.click()
        if(await IncidentChronologypage.incidentchronology(Contact_Id,'Contact changed to incident:',false))
        {
            const IncidentupdationTimeinChronology = await getDateTimefromChronology(page,'Contact changed to incident:')
            console.log('IncidentupdationTimeinChronology',IncidentupdationTimeinChronology)
            if(await compareTimes(IncidentupdationTimeinChronology,30) )
            {
                appendToLogFile(`Pass: The Contact updation  to Incident time is stamped correctly`)
            }
            else{
                appendToLogFile(`Fail: The Contact updation  to Incident time is NOT stamped correctly`)
            }
        }
        else{
            appendToLogFile(`Fail: Contact updated to Incident comment Not available`)
        }


        //Step4: Change the role to despatcher or login with a user which has despatcher role.
        await logoutpage.logout()
        await page.waitForTimeout(5000)
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        await loginpage.waitForNewPageAndCheckTitle()


        //Step5: Verify the incident Dispatch time
        await IncidentCardContextMenupage.incidentcardcontextmenu(Contact_Id,'Despatch Unit')
        const result = await DespatchUnitpage.DespatchUnit(null, Contact_Id);
        let UnitId: string='';
        if (typeof result === 'string') {
            UnitId = result;
        }
        if(UnitId)
        {
            appendToLogFile(`Pass: Unit '${UnitId}' despatched corrrectly for Incident ${Contact_Id}'`)
            if(await IncidentChronologypage.incidentchronology(Contact_Id,`Unit Despatched: ${UnitId}`,false))
            {
                const UnitDespatchTimeinChronology = await getDateTimefromChronology(page,`Unit Despatched: ${UnitId}`)
                console.log('UnitDespatchTimeinChronology',UnitDespatchTimeinChronology)
                if(await compareTimes(UnitDespatchTimeinChronology,30) )
                {
                    appendToLogFile(`Pass: The Unit Despatch time is stamped correctly`)
                }
                else{
                    appendToLogFile(`Fail: The Unit Despatch time is NOT stamped correctly`)
                }
            }
            else{
            appendToLogFile(`Fail: Unit Despatched: ${UnitId} comment Not available`)
            }
        }
        else{
            appendToLogFile(`Fail: Unit '${UnitId}' NOT despatched corrrectly for Incident ${Contact_Id}'`)
        }
        


        //Step6: Verify the unit Acknowledge time
        if(await AcknowledgeUnitpage.acknowledgeUnit(UnitId,Contact_Id,null,null))
        {
            appendToLogFile(`Pass: Unit ${UnitId} acknowledged correctly`)
            if(await IncidentChronologypage.incidentchronology(Contact_Id,`Unit ID: ${UnitId}, Status: AK`,false))
            {
                const UnitacknowledgeTimeinChronology = await getDateTimefromChronology(page,`Unit ID: ${UnitId}, Status: AK`)
                console.log('UnitacknowledgeTimeinChronology',UnitacknowledgeTimeinChronology)
                if(await compareTimes(UnitacknowledgeTimeinChronology,30) )
                {
                    appendToLogFile(`Pass: The Unit acknowledged time is stamped correctly`)
                }
                else{
                    appendToLogFile(`Fail: The Unit acknowledged time is NOT stamped correctly`)
                }
            }
            else{
            appendToLogFile(`Fail: 'Unit ID: ${UnitId}, Status: AK' comment Not available`)
            }            
        }
        else{
            appendToLogFile(`Fail: Unit ${UnitId} NOT acknowledged correctly`)
        }

        //Step7:Verify the unit Enroute time
        if(await EnrouteUnitPage.enrouteUnit(UnitId,Contact_Id,null,null))
        {
            appendToLogFile(`Pass: Unit ${UnitId} enrouted correctly`)
            if(await IncidentChronologypage.incidentchronology(Contact_Id,`Unit ID: ${UnitId}, Status: ER`,false))
            {
                const UnitEnrouteTimeinChronology = await getDateTimefromChronology(page,`Unit ID: ${UnitId}, Status: ER`)
                console.log('UnitEnrouteTimeinChronology',UnitEnrouteTimeinChronology)
                if(await compareTimes(UnitEnrouteTimeinChronology,30) )
                {
                    appendToLogFile(`Pass: The Unit enrouted time is stamped correctly`)
                }
                else{
                    appendToLogFile(`Fail: The Unit enrouted time is NOT stamped correctly`)
                }
            }
            else{
            appendToLogFile(`Fail: 'Unit ID: ${UnitId}, Status: ER' comment Not available`)
            }            
        }
        else{
            appendToLogFile(`Fail: Unit ${UnitId} NOT enrouted correctly`)
        } 
        
        //Step8: Verify the unit Arrival time
        if(await ArriveUnitpage.ArriveUnit(UnitId,Contact_Id))
        {
            appendToLogFile(`Pass: Unit ${UnitId} arrived at Incident correctly`)
            if(await IncidentChronologypage.incidentchronology(Contact_Id,`Unit ID: ${UnitId}, Status: AT`,false))
            {
                const UnitArriveTimeinChronology = await getDateTimefromChronology(page,`Unit ID: ${UnitId}, Status: AT`)
                console.log('UnitArriveTimeinChronology',UnitArriveTimeinChronology)
                if(await compareTimes(UnitArriveTimeinChronology,30) )
                {
                    appendToLogFile(`Pass: The Unit acknowledged time is stamped correctly`)
                }
                else{
                    appendToLogFile(`Fail: The Unit acknowledged time is NOT stamped correctly`)
                }
            }
            else{
            appendToLogFile(`Fail: 'Unit ID: ${UnitId}, Status: AK' comment Not available`)
            }            
        }
        else{
            appendToLogFile(`Fail: Unit ${UnitId} NOT arrived at incident correctly`)
        }

        await IncidentChronologypage.closedialogbutton.click()
        //step 9: Verify the Incident Closing time
        //clearing unit before closing
        await ClearUnitpage.ClearUnit(UnitId, Contact_Id)
        await IncidentCardContextMenupage.incidentcardcontextmenu(Contact_Id,'Close')
        let Result_code ='A01 - Anti Social Behaviour (ASB) - Personal'
        let Result_Classification='No crime - Contact Record'
        let Qualifier='205 - Rowdy Behaviour'
        let Resolution='700 - Detain/Detained'
        let tag ='Supervisor - Ready to Close'
        await AssignResultCodeNewpage.assignresultcode(Contact_Id,Result_code,Result_Classification,Qualifier,Resolution,tag)

        //login as supervisor to close incident
        await logoutpage.logout()
        await page.waitForTimeout(2000)
        await loginpage.goTO()
        await loginpage.validLogin('Supervisor')
        await loginpage.waitForNewPageAndCheckTitle()
        if(await CloseIncidentpage.closeIncident(Contact_Id,Result_code,Result_Classification,Qualifier,Resolution,tag))
        {
            appendToLogFile(`Pass: Incident is closed correctly`)
            if(await IncidentChronologypage.incidentchronology(Contact_Id,`Incident closed`,false))
            {
                const IncidentCloseTimeinChronology = await getDateTimefromChronology(page,`Incident closed`)
                console.log('IncidentCloseTimeinChronology',IncidentCloseTimeinChronology)
                if(await compareTimes(IncidentCloseTimeinChronology,60) )
                {
                    appendToLogFile(`Pass: The Incident  time is stamped correctly`)
                }
                else{
                    appendToLogFile(`Fail: The Unit acknowledged time is NOT stamped correctly`)
                }
            }
            else{
                appendToLogFile(`Fail: Incident closed comment not available in chronology`)
            }
        }
        else{
            appendToLogFile(`Fail: Incident NOT closed correctly`)
        }       
await context.close()
    }
)

async function getDateTimefromChronology(page: Page,Comment: string){
    const timeinChronology =( await page.locator(` //*[contains(@title,'${Comment}')]/ancestor::*[contains(@class,'Table__row') and @role='row'] //*[@aria-describedby="header-timestamp"]`).textContent()) ?? ""
    console.log(Comment, timeinChronology)
    return timeinChronology

    
}

// Parse 'DD/MM/YYYY HH:mm:ss' to Date object
function parseDate(dateStr: string): Date {
    const [datePart, timePart] = dateStr.split(" ");
    const [day, month, year] = datePart.split("/").map(Number);
    const [hours, minutes, seconds] = timePart.split(":").map(Number);
    return new Date(year, month - 1, day, hours, minutes, seconds);
}

function compareTimes(uiDateStr: string,delay: number): boolean {
    let uiDate = parseDate(uiDateStr);
    // Get current system time and add 1 hour
    const systemDate = new Date();
    // systemDate.setHours(systemDate.getHours() + 1);
    console.log('systemDate',systemDate)
    // Difference in milliseconds
    const diffMs = Math.abs(systemDate.getTime() - uiDate.getTime());
    console.log('diffMs',diffMs)
    return diffMs <= delay * 1000;
}