//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';

test("D-IBC-0021 - Incident Board - create adhoc Filter", async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    await loginpage.goTO()
    await loginpage.validLogin(null,'AU3','Ingr.112233')
   // await loginpage.validLogin('operator')
    await loginpage.waitForNewPageAndCheckTitle()
 
    //const CreateNewTab = page.locator('//*[@title="Create New Tab"]');
    //const CreateNewTabbtn = page.locator('//*[@data-testid="tabsImportModalCreateNewTabButton"]');
    const CreateNewTabbtn = page.locator('//*[contains(@data-testid,"CreateOrImportTabButton")]')
    const CreateTab = page.locator('//*[contains(@data-testid,"CreateNewTabButton")]')

    const CreateNewTabHeaderLocator = page.locator('//*[contains(@class,"TabEditorModal_title")]');
    //const CreateNewTabHeaderLocator = page.locator('//button[contains(@data-testid,"tabsImportModalCreateNewTabButton")]')
    const TabNameInput = page.locator('//*[@id="tab_name"]');
    //const AddGrouplink = page.locator('//*[@data-automation="actionId=add-group"]');
    //const AgencyFilter = page.locator('//*[@class="ant-select-selection-overflow"]');
    const ColumnHeaderText = page.locator('//*[contains(@class,"ColumnEditor_headerTex")]');
    const ColumnNameInput = page.locator('//*[@id="tab_columns_0_name"]');
    const CreateTabBtn = page.locator('//*[contains(@class,"ant-btn-primary")]');
    const DeleteTab = page.locator('//*[@title="Delete Tab"]');
    const RemoveTabDialog = page.locator('//*[contains(@class,"ant-modal-body")]');
    const DeleteEntirelyBtn = page.locator('//*[@data-testid="tabsDeleteConfirmationDeleteTabButton"]');
    await CommonUtilspage.navigateToTab("Incidents")
    //await firstTab.bringToFront();
    await page.waitForTimeout(10000);
    //await page.pause()
    // Create New Tab on Incidents Board
    
    if (await CreateNewTabbtn.isVisible()) {
        await CreateNewTabbtn.click();
        await page.waitForTimeout(5000)
        if(await CreateTab.isVisible())
        {  await CreateTab.click();}
        else {
            appendToLogFile(`Fail: Create New Tab dialog itself is dispalyed, instead of the popup`)
        }

    } else {
        appendToLogFile('Fail: Create New Tab button is not found');
    }

    //Keyin details of the column on the New Tab dialog.
    const CreateNewTabHeaderText = await CreateNewTabHeaderLocator.innerText();
    //console.log(CreateNewTabHeader);
    if (CreateNewTabHeaderText == 'Create New Tab') {
        appendToLogFile('Pass: Create New Tab page is opened');
    } else {
        appendToLogFile('Fail: Create New Tab page is not opened');
    }
    //await page.pause()
    const TabName = 'Test';
    await TabNameInput.fill(TabName);
    await page.getByRole('tab', { name: "Columns" }).click();
    if ((await ColumnHeaderText.innerText()) == 'Column 1') {
        appendToLogFile('Pass: Create Column page is opened');
    } else {
        appendToLogFile('Fail: Create Column page is not opened');
    }
    await page.waitForTimeout(5000);
    await ColumnNameInput.fill('Test Column');
    await page.waitForTimeout(5000);
    //await CreateTabBtn.scrollIntoViewIfNeeded();
    if (await CreateTabBtn.isEnabled()) {
        console.log('Create Tab button is enabled');
        await CreateTabBtn.click();
        //await CreateTabBtn.click();
        await page.waitForTimeout(5000);
        const NewTabCreated = page.locator(`//*[@title="${TabName}"]`);
        if (await NewTabCreated.isVisible()) {
            appendToLogFile(`Pass: New tab '${TabName}' is created and displayed on Incidents board`);
            await DeleteTab.click();
            await page.waitForTimeout(10000);
            if (await RemoveTabDialog.isVisible()) {
                console.log('Remove Tab dialog is opened');
                await DeleteEntirelyBtn.click();
                await page.waitForTimeout(10000);
                if (await NewTabCreated.isVisible()) {
                    appendToLogFile(`Fail: New tab '${TabName}' is NOT deleted from Incidents board`);
                } else {
                    appendToLogFile(`Pass: New tab '${TabName}' is deleted from Incidents board`);
                }
            } else {
                appendToLogFile('Fail: Remove Tab dialog is not opened');
            }
        }
        else {
            appendToLogFile('Fail: New tab is not created on Incidents board');
        }
    } else {
        console.log('Fail: Create Tab button is disabled');
    }
    await context.close()
})      
