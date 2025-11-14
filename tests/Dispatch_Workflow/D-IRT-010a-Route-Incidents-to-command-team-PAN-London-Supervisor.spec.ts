import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/loginfixture';


test('D-IRT-010a', async ({ OperatorPage ,PANLondonSupervisorpage}) => 
{
    appendToLogFile(`\n=======================${__filename}==========================`);

    const { page: page1, mapPage: mappage1 } = PANLondonSupervisorpage;
    const { page: page2, mapPage: mappage2 } = OperatorPage;
    
    //Step1: Login as dispatcher and navigate to Incident board
    const PanLondonSupervisorPO = new PageObjects(page1);
    const operatorPO = new PageObjects(page2);
    const OperatorMapPO = new PageObjects(mappage2)

    //Step2: User selects an incident from pending/assigned queue and click on the kebab menu and select "Incident Routing".
    const [Post_code, Incidenttype, IncidentSubtype] =await operatorPO.CommonUtilspage.GetRandomPostCodeTypeSubtype();
    // const Incident_ID = await operatorPO.Contactformpage.CreateInc(Post_code,Incidenttype,IncidentSubtype);
    const Incident_ID ='MPS20251002000048'
    await operatorPO.IncidentCardContextMenupage.incidentcardcontextmenu(Incident_ID,'Incident Routing')
    if(await operatorPO.DialogOpenpage.DialogOpen('Incident Routing',null))
    {
        appendToLogFile(`Pass: The incident routing dialog is displayed.`)
    }
    else{
        appendToLogFile(`Fail: The incident routing dialog is NOT displayed.`)
    }
    
    //Step3:User selects the "PAN London Supervisor" from the "Others" section of the incident routing dialog  and clicks submit.
    await page2.pause
    if(await operatorPO.IncidentRoutingpage.isChecked(`Pan London Supervisor`))
    {
        appendToLogFile(`The Incident ${Incident_ID} is already routed to Pan London Supervisor`)
    }
    else{
        await operatorPO.IncidentRoutingpage.clickcheckBox(`Pan London Supervisor`)
    }
    await operatorPO.CommonUtilspage.submitButtoninDialog.click()
    await page2.waitForTimeout(200)
    if(!await operatorPO.DialogOpenpage.DialogOpen('Incident Routing',null))
    {
        appendToLogFile(`Pass: The incident routing dialog is closed after clicking on submit.`)
    }
    else{
        appendToLogFile(`Fail: The incident routing dialog is NOT closed after clicking on submit.`)
    }

    await mappage2.bringToFront()
    let tag ='Pan London Supervisor (SI)'
    await OperatorMapPO.SelectIncidentpage.SelectIncident(Incident_ID)
    let selectedTags = await OperatorMapPO.ContactformTagspage.contactformtags()
    if(selectedTags.includes(tag))
    {
        appendToLogFile(`Pass: the tag '${tag}' is added to Incident`)
    }
    else{
        appendToLogFile(`Fail: the tag '${tag}' is NOT added to Incident`)
    }

    //step4: Login as "PAN London Supervisor" and verify the incidentboard
    await page1.bringToFront()
    if(await PanLondonSupervisorPO.IncidentBoardSearchpage.incidentboardsearch('Pan London Supervisor',Incident_ID))
    {
        appendToLogFile(`Pass: The Incident '${Incident_ID}' displayed in the PAN London Supervisor board.`)
    }
    else{
        appendToLogFile(`Fail:The Incident '${Incident_ID}' NOT displayed in the PAN London Supervisor board. `)
    }


}
)