//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';



test('D-IBC-0022 - Incident Board - contact record [negative test]', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,CommonUtilspage, Contactformpage, DialogOpenpage, ContactformSOPSearchpage, IncidentCardContextMenupage}=pages;

        //Step1: Dispatcher creates an incident and dispatches it
        await loginpage.goTO()
        // await loginpage.validLogin('Operator')
        await loginpage.validLogin('Operator')
        const Mappage =await loginpage.waitForNewPageAndCheckTitle()
       
        const pages1 = new PageObjects(Mappage)
        const{SelectIncidentpage, IncidentBoardSearchpage}= pages1
        //Step 2: Navigate to Create Contact tab and create a Contact.

        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Contact_ID =await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
        //step 3: Navigate to incident Board and Search for the above created contact 
        if( ! await IncidentBoardSearchpage.incidentboardsearch(null,Contact_ID))
        {
            appendToLogFile(`Pass:Contact ${Contact_ID} not found on the Incident board`)}
            else
            {
              appendToLogFile(`Fail:Contact ${Contact_ID}  found on the Incident board`)  
            }


       
        await context.close()
    }
)