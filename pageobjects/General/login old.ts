import testdata from '../../testdata/data.json';
import { expect, Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils'

class login {
    page: Page;
    userName: Locator;
    Password: Locator;
    loginbutton: Locator;
    Positiondropdown: Locator;
    languagedropdown: Locator;
    language: Locator;
    continuebutton: Locator;
    multipletabsSelector: Locator;
    workspaceScreensText: Locator;
    YesButtonInWorkspaceScreensDialog: Locator;
    NoButtonInWorkspaceScreensDialog: Locator;
    menuButton: Locator;
    commandLineButton: Locator;
    Openmultipletabs: Locator
    CommonUtilspage: CommonUtils;

    constructor(page: Page) {
        this.page = page;

        // Store locators in variables
        this.userName = page.locator('#username');
        this.Password = page.locator("[name='password']");
        this.loginbutton = page.getByRole('button', { name: 'Log In' });
        //this.Positiondropdown = page.locator('.hxgn-inner-select__value-container').first();
        //this.languagedropdown = page.locator('.hxgn-inner-select__value-container').nth(1);
        this.language = page.getByText(testdata.language, { exact: true }).last();
        this.continuebutton = page.getByRole('button', { name: 'Continue' });
        this.multipletabsSelector = page.locator("button[class='ui-button primary-button']");
        this.workspaceScreensText = page.locator(`//*[text()="The workspace you are opening contains 1 other screens. Would you like to open these screens in new tabs?"]`);
        this.YesButtonInWorkspaceScreensDialog = page.getByText(`Yes`);
        this.NoButtonInWorkspaceScreensDialog = page.getByRole('button', { name: 'No', disabled: false });
        this.menuButton = page.locator(`//*[@class="oc-navbar-toggle"]`);
        this.commandLineButton = page.locator(`//*[@title="Command Line"]`);
        this.CommonUtilspage = new CommonUtils(page);
        this.Openmultipletabs = page.locator(`//*[contains (@class,"hxgn-checkbox")]//input[@id="showMultipleScreensId"]`)
    }
    // Methods to locate elements dynamically
    loginoptions = (name: string): Locator =>
        this.page.locator(`//*[text()="${name}"]/parent::*//*[contains(@class,"hxgn-inner-select__value-container")]`);


    async goTO(): Promise<void> {
        await this.page.goto(testdata.URL);
    }

    async validLogin(username: string, password: string, 
        Role: string|null,
        Workspace: string|null, 
        PositionValue: string|null,
        Language: string|null) 
        : Promise<void> 
        {
        await this.userName.fill(username);
        await this.Password.fill(password);
        await this.loginbutton.click(); // Login
        if (Role) {
        await this.loginoptions("Role").click();
        await this.page.locator(`//*[text()="${Role}"]`).nth(-1).click();
    }

    if (Workspace) {
        await this.loginoptions("Workspace").click();
        await this.page.locator(`//*[text()="${Workspace}"]`).nth(-1).click();
    }

    if (PositionValue) {
        // Assuming there's a dropdown or input for Workspace
        await this.loginoptions("Position").click(); // Example
        //await this.page.getByText(PositionValue, { exact: true }).click();
        await this.page.getByText(PositionValue, { exact: true }).click();
    }
    // Handle Language if not null
    if (Language) {
         await this.loginoptions("Language").click(); 
         await this.page.getByText(Language, { exact: true }).click();
        }
        else{//If language is not given(null), it will read from data file and set it to 'English - UK'
            await this.language.click()
        }
        
    //To check the option to open the workspace in multiple browswers
    await this.Openmultipletabs.click({ force: true })
    // Click the continue button
    await this.continuebutton.click();
       
    }

    async waitForNewPageAndCheckTitle():  Promise<Page> {
 
        // let openTabs, totalTabs;
        let context = this.page.context();
        let MapPage:any;
        let actions='yes'
        // await this.page.pause();
       
        while(true){
            context = this.page.context();
            const openTabs = context.pages();
            const totalTabs = openTabs.length;
 
            if(await this.workspaceScreensText.isVisible()){
                await expect(this.workspaceScreensText).toBeVisible({timeout:200000});
                // actions = actions.toLowerCase();
                await this.workspaceScreensText.waitFor({state:'visible'});
                if(actions == "yes"){
                    try {
                        [ MapPage ] = await Promise.all([ this.page.waitForEvent('popup', { timeout: 60000 }), this.YesButtonInWorkspaceScreensDialog.click() ]);
                        await MapPage.waitForLoadState('domcontentloaded', { timeout: 120000 });
                        break;
                        // return  newPage ;
                      } catch (error) {
                          console.error(`Error clicking on ${this.YesButtonInWorkspaceScreensDialog} and opening new tab :`, error);
                          throw error;
                      }
                    }
                else if(actions == "no"){
                    await this.workspaceScreensText.waitFor({state:'visible'});
                    await this.NoButtonInWorkspaceScreensDialog.click();
                    break;
                }
            }
            else if(totalTabs === 2){
                console.log(totalTabs);
               
                MapPage = openTabs[1]; //await context.waitForEvent('page');
                await MapPage.waitForLoadState();
                break;
            }
 
            // else if(await this.menuButton.isVisible() && !(await this.workspaceScreensText.isVisible()) && totalTabs == 1 && this.page.url() === this.pageurl&&await this.commandLineButton.isVisible()){
            //     console.log(`No new page`);
            //     break;
            // }
        
        }
    await expect(MapPage).toHaveTitle("Map - HxGN OnCall® Despatch");
    await this.page.waitForTimeout(30*1000)
    await this.CommonUtilspage.DismissAllNotifications(MapPage)
    await this.page.bringToFront();
    await this.page.locator("li[title='Create Contact'] ").click();
    await expect(this.page).toHaveTitle("Create Contact - HxGN OnCall® Despatch");
    console.log("Create Contact page opened");
    return MapPage; 
 }
}

export {login}