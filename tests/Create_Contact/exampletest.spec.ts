// import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {test, expect} from '../../Fixtures/loginfixture'
import {AcknowledgeUnitDialog} from '../../pageobjects/acknowledgeUnitDialog'

// test('dialog validation' ,async({page, loginASOperator}) =>
test('example1',async({browser}) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const{loginpage,InvokeCommandpage,DialogOpenpage,Contactformpage, LogonUnitpage,MenuNavigationpage,DatabaseValidationspage} = pages
    // await loginpage.goTO()
    // await loginpage.validLogin(null,'vpatlola','HxGN@123456','Admin TecSOS Supervisor','Admin')
    // // await loginpage.validLogin(null,'Opuser','HxGN@123456')
    // const Mappage= await loginpage.waitForNewPageAndCheckTitle(false)
    // const pages1 = new PageObjects(Mappage)
    // const{MapFunctionpage} =pages1
    // await page.pause()
    console.log(await DatabaseValidationspage.FindUnitByStatus(7,'AS'))
    // await pages.IncidentPanelpage.EditIncident('MPS20250826000010','C01 - Violence Against the Person','CQ01 - Minor Assault - Suspect Present','Acanthus Drive, London, SE1 5HH')
    // await pages.TecSOSpage.addTecSOSRecord(TecSOSDevice)
    //await pages.TecSOSpage.searchTecSOS('+441793617777')
    // await expect(page).toHaveTitle(`newtitle`)
    // await page.locator(`#newlocatortemp`).click()
    // await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Automated Welfare Checks','Configure Welfare Checks (Incident Type/SubType)') 
 
    // await MenuNavigationpage.NavigatingToOptionsInMenu('Actions','Incident','Automated Welfare Checks','Configure Welfare Checks (Incident Type/SubType)')
    // await ClearUnitpage.ClearUnit('TESTUNIT')
    // await UnitFilterspage.ApplyingMultipleFiltersInUnitsTab(['Unit ID'],[['IRUnit1','IRUnit2']])
}
)


test('Acknowledge unitdialog gtc' ,async({browser}) =>
{
    // await loginASOperator()
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const{loginpage,DialogOpenpage}=pages
    const acknowledgeUnitDialogpage = new AcknowledgeUnitDialog({page})
    await loginpage.goTO()
    await loginpage.validLogin(null,'Opuser','HxGN@123456')
    await loginpage.waitForNewPageAndCheckTitle()
    await DialogOpenpage.DialogOpen(`Acknowledge Unit`,'Acknowledge Unit')
 
    await acknowledgeUnitDialogpage.unitIdInput().fill('AD1')
    await page.keyboard.press('Enter')
    await acknowledgeUnitDialogpage.eventIdDropdown().click()
    await acknowledgeUnitDialogpage.dropDownOption('MPS20250806000021').click()
    await acknowledgeUnitDialogpage.closeDialogButton().click()
    // await page.pause()
    // const pages1 = new PageObjects(Mappage)
    // const{NotificationSearchpage,SelectIncidentpage,CreateIncidentpage,SearchCommentspage,RemoveNewlinepage}=pages1
    // await Mappage.bringToFront()
    await context.close()
 
}
)


test('datavalidation', async({browser}) =>
{
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const{loginpage,InvokeCommandpage,DialogOpenpage,Contactformpage,ClearUnitpage, LogonUnitpage,MenuNavigationpage,DatabaseValidationspage} = pages
    // let count =await DatabaseValidationspage.getNumberofIncidentswithTypeSubtype('A02','AQ02')
    // console.log(count)
    console.log(await DatabaseValidationspage.getIncidentswithTypeSubtype('A02','AQ02'))
}
)