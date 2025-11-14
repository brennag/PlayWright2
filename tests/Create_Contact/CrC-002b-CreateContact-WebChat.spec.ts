//import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/testfixture';



test('CRC-002b', async ({browser}) =>
    {  
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page);
        const{loginpage,Contactformpage,SearchCommentspage,IncidentChronologypage,RemoveNewlinepage,CommonUtilspage}=pages;
        //Step1: Login with the FCO role
      
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        // await loginpage1.validLogin(null,'vpatlola','HxGN@123456',testdata.OperatorRole,testdata.OperatorWorkspace,testdata.Operatorposition)
        // await loginpage1.multipletabs()
        const Mappage = await loginpage.waitForNewPageAndCheckTitle()
        appendToLogFile("Pass: Successfully logged in as FCO");
        //await page.setViewportSize({width:1920,height:1200})
        //Step2: Create Contact using Webchat as source and verify location 
        // let Post_code= await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS')
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        
        await Contactformpage.SaveCallerDetails('Test',null,null,'Webchat','74383920',null,null,null)
        // const Contact1 = await Contactformpage.createcontact('210 DENMARK HILL LONDON SE5 8DX','C12','CQ43')
        
        const Contact1 = await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
        // console.log("Pass:Contact created using the Webchat source")
        appendToLogFile("Pass: Contact created using the Webchat source");

        //Step3: Verify the contact is created successfully with comments against the contact and chronology are correct andd contact information validated
        const comments ='created the contact at'
        // await page.pause()
        await SearchCommentspage.searchcomments(comments)
        await expect(page.locator("//div[@class='ct-event-header']//span[contains(text(),'|')]")).toContainText(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/); // regex to check the info contains date and time format
        const headercontent = await page.locator("//div[@class='ct-event-header']//span[contains(text(),'|')]").textContent()
        if(headercontent!=null){
        const Datetime=(await RemoveNewlinepage.removenewline(headercontent)).trim()
        appendToLogFile(`Pass: Date and Time and status '${Datetime}' displayed in Contact Information form`);
        }
       
        await IncidentChronologypage.incidentchronology(Contact1,'Contact created:')
        appendToLogFile('Test Passed')
        await context.close()
        
    }
)