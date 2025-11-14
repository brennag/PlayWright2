import testdata from '../../testdata/data.json';
import { expect, Page, Locator } from '@playwright/test';
import { CommonUtils } from '../CommonUtils'
import { error } from 'console';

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
        this.Positiondropdown = page.locator('.hxgn-inner-select__value-container').first();
        this.languagedropdown = page.locator('.hxgn-inner-select__value-container').nth(1);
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

    defaultValue = (name: string): Locator =>
        this.page.locator(`//*[text()="${name}"]/parent::*//*[contains(@class,'hxgn-inner-select__single-value')]`)

    async goTO(): Promise<void> {
        await this.page.goto(testdata.URL);
    }

    async validLogin(LoginRole: string | null, username?: string, password?: string,
        Role?: string,
        Workspace?: string,
        PositionValue?: string,
        Language?: string)
        : Promise<void> {
        switch (LoginRole) {
            case 'FCO':
                {
                    await this.userName.fill(testdata.FCOusername)
                    await this.Password.fill(testdata.FCOpassword)
                    await this.loginbutton.click();
                    await this.selectRole(testdata.FCORole)
                    await this.selectWorkspace(testdata.FCOWorkspace)
                    await this.selectPosition(testdata.FCOposition)
                    await this.selectLanguage()
                    break;

                }
            case 'Operator':
                {
                    await this.userName.fill(testdata.Operatorusername)
                    await this.Password.fill(testdata.Operatorpassword)
                    await this.loginbutton.click();
                    await this.selectRole(testdata.OperatorRole)
                    await this.selectWorkspace(testdata.OperatorWorkspace)
                    await this.selectPosition(testdata.Operatorposition)
                    await this.selectLanguage()
                    break;
                }
            case 'Supervisor':
                {
                    await this.userName.fill(testdata.Supervisorusername)
                    await this.Password.fill(testdata.Supervisorpassword)
                    await this.loginbutton.click();
                    await this.selectRole(testdata.SupervisorRole)
                    await this.selectWorkspace(testdata.SupervisorWorkspace)
                    await this.selectPosition(testdata.Supervisorposition)
                    await this.selectLanguage()
                    break;
                }
            default:
                {
                    if (username && password) {
                        await this.userName.fill(username);
                        await this.Password.fill(password);
                    }
                    await this.loginbutton.click(); // Login
                    await this.selectRole(Role)
                    await this.selectWorkspace(Workspace)
                    await this.selectPosition(PositionValue)
                    await this.selectLanguage(Language)
                    break;
                }
        }
        //To check the option to open the workspace in multiple browswers
        // await this.Openmultipletabs.click({ force: true })
        // // Click the continue button
        // await this.continuebutton.click();      
    }

    async waitForNewPageAndCheckTitle(Openmultipletabs?: boolean): Promise<Page> {
        let MapPage: Page = this.page; // default = current page
        if (Openmultipletabs == true || Openmultipletabs == undefined) {
            await this.Openmultipletabs.click({ force: true })
        }

        // Click the continue button
        await this.continuebutton.click();
        if (Openmultipletabs == true || Openmultipletabs == undefined) {
            let context = this.page.context();
            [MapPage] = await Promise.all([
                context.waitForEvent('page'),
            ])
            await expect(MapPage).toHaveTitle("Map - HxGN OnCall® Despatch");  //title changes from "OnCall Despatch"
            //  await this.page.waitForTimeout(30 * 1000)
            await this.CommonUtilspage.DismissAllNotifications(MapPage)
            await this.page.bringToFront();
        }
        if (await this.CommonUtilspage.SwitchingTabs('Create Contact').isVisible()) {
            await this.page.locator("li[title='Create Contact'] ").click();
            await expect(this.page).toHaveTitle("Create Contact - HxGN OnCall® Despatch");
            console.log("Create Contact page opened");
        }
        else if (await this.CommonUtilspage.SwitchingTabs('Incidents').isVisible()) {
            await this.CommonUtilspage.SwitchingTabs('Incidents').click()
            await expect(this.page).toHaveTitle("Incidents - HxGN OnCall® Despatch");
            console.log("Create Contact page not available for the user. Incidents page displayed");
        }
        return MapPage;
    }

    async waitForNewMapPageAfterRoleChange(): Promise<Page> {
        const context = this.page.context();

        console.log("Waiting for a new page to open...");
        let mapPage: Page | undefined;

        try {
            // Wait for a new page to open, with a timeout
            const newPagePromise = context.waitForEvent("page", { timeout: 5000 }).catch(() => null);
            const newPage = await newPagePromise;

            if (newPage) {
                console.log("A new page was detected.");
            } else {
                console.warn("No new page was detected.");
            }

            // Check all open pages for the target title
            for (const p of context.pages()) {
                try {
                    // Ensure the page has loaded before checking the title
                    await p.waitForLoadState("domcontentloaded");
                    const title = await p.title();
                    console.log(`Page title: ${title}`);
                    if (title.includes("Map - HxGN OnCall® Despatch")) {
                        mapPage = p;
                        console.log("Map page found!");
                        break;
                    }
                } catch (err) {
                    if (err instanceof Error) {
                        console.error(`Error while checking page title: ${err.message}`);
                    } else {
                        console.error("An unknown error occurred while checking page title.");
                    }
                }
            }

            if (!mapPage) {
                throw new Error("Map page not found after role change");
            }

            // Verify the title of the map page
            console.log("Verifying the map page title...");
            await expect(mapPage).toHaveTitle(/Map - HxGN OnCall® Despatch/);

            // Dismiss any notifications on the map page
            console.log("Dismissing all notifications on the map page...");
            await this.CommonUtilspage.DismissAllNotifications(mapPage);

            console.log("Returning the map page...");
            return mapPage;
        } catch (err) {
            if (err instanceof Error) {
                console.error(`An error occurred while waiting for the map page: ${err.message}`);
            } else {
                console.error("An unknown error occurred while waiting for the map page.");
            }
            throw err; // Re-throw the error to ensure it's handled by the caller
        }
    }

    // Example usage in another method
    async someFunction() {
        try {
            this.page = await this.waitForNewMapPageAfterRoleChange();

            // Ensure the page is open before proceeding
            if (!this.page || this.page.isClosed()) {
                throw new Error("The page is not available or has been closed.");
            }

            // Additional operations on the page
            await this.page.waitForLoadState("domcontentloaded");
            // ... other operations
        } catch (err) {
            console.error(`Failed to perform operations on the new map page: ${err.message}`);
            // Handle the error appropriately
        }
    }



    async selectRole(Role?: string) {
        if (Role) {
            await this.loginoptions("Role").click();
            await this.page.locator(`//*[text()="${Role}"]`).nth(-1).click();
        }
        else {
            if (await this.defaultValue('Role').isVisible()) {
                console.log(`As Role Not Provided,default Role :${await this.defaultValue('Role').textContent()} is available`)
            }
            else {
                throw error(`Please provide a role to continue as default role not available`)
            }
        }
    }

    async selectWorkspace(Workspace?: string) {
        if (Workspace) {
            await this.loginoptions("Workspace").click();
            await this.page.locator(`//*[text()="${Workspace}"]`).nth(-1).click();
        }
        else {
            if (await this.defaultValue('Workspace').isVisible()) {
                console.log(`As Workspacee Not Provided,default workspace :${await this.defaultValue('Workspace').textContent()} is available`)
            }
            else {
                throw error(`Please provide a Workspace to continue as default workspace not available`)
            }
        }

    }

    async selectPosition(Position?: string) {
        await this.loginoptions("Position").click();
        // await this.page.pause()
        if (Position) {
            if (await this.page.getByText(Position, { exact: true }).isVisible()) {
                await this.page.getByText(Position, { exact: true }).click();
            }
            else {
                console.log(`Requested Position ${Position} not available. selecting the first available position from dropdown`)
                await this.page.locator(`//*[@id="icon-option"]`).first().click()
            }
        }
        else {
            // await this.page.getByText(testdata.Operatorposition, { exact: true }).click();  
            //if position not given select the first available position
            await this.page.locator(`//*[@id="icon-option"]`).first().click()
        }
    }

    async selectLanguage(Language?: string) {
        await this.loginoptions("Language").click();
        if (Language) {
            await this.page.getByText(Language, { exact: true }).click();
        }
        else {
            //If language is not given(undefined), it will read from data file and set it to 'English - UK'            
            await this.language.click()
        }
    }
}


export { login }