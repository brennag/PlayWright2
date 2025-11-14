//import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { test, expect } from '../../Fixtures/testfixture';
test('CRC-007', async ({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext();
        const page = await context.newPage();
        const pages=new PageObjects(page)
        const{loginpage,Contactformpage,AddCommentspage,SearchCommentspage,CloseContactpage,IncidentChronologypage,CommonUtilspage}=pages;
        await loginpage.goTO()
        await loginpage.validLogin('Operator')
        const Mappage = await loginpage.waitForNewPageAndCheckTitle()
        //await page.setViewportSize({width:1920,height:1200})
        //Creating Contact
        let [Post_code,Incidenttype,IncidentSubtype]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        await Contactformpage.SaveCallerDetails('ram','1992-07-25','Third Party','Non Emergency 101','9273739',null,'ARCH 280 COLDHARBOUR LANE LONDON SW9 8SE',null)
        const Contact_ID: string = await Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
        
        //Add Comments
        const comments: string ="CRC-007 test comments"
        await AddCommentspage.addcomments(comments)

        //Search for Comments
        await SearchCommentspage.searchcomments(comments)
        // await page.pause()

        //closing contact
        let Remark: string ='CRC-007'
        let Resolution: string ='700'
        await CloseContactpage.closecontact(Contact_ID,Remark,Resolution)
     
        
        //incident chronology check
        await IncidentChronologypage.incidentchronology(Contact_ID,Resolution)
        appendToLogFile('Test Passed')
        await context.close()
    }
) 