import { test, expect, Page, BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from '../testlogs';
import { PageObjects } from '../../pageobjects/PageObjects';
import { openSideMenu, openAdminView } from '../../pageobjects/General/Admin';

// Helper method to log details for each test.step
const step = async <T>(desc: string, fn: () => Promise<T>): Promise<T> => {
    appendToLogFile(desc);
    return await test.step(desc, fn);
};


test('==MAP_ 014 - User can view Warning markers (special situations) on the map view==', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

        const pages = new PageObjects(page);
        const { loginpage, ChangeRolepage } = pages;

        await step('1. Login with username and password, then enter the details for User Roles and Workspace', async () => {
            await loginpage.goTO();
            await loginpage.validLogin(
                null,
                testdata.FCOusername,
                testdata.FCOpassword,
                'AS Operator',
                'DespASE',
                testdata.FCOposition
            );
        });

        const mapPage = await step('2. Continue the login process and Wait for the map page to load', async () => {
            return await loginpage.waitForNewPageAndCheckTitle();
        });

        const { MapFunctionpage } = new PageObjects(mapPage);

        const randomPostcode = await step('3. Get a random postcode', async () => {
            return await MapFunctionpage.GetRandomPostcode(
                '../../testdata/',
                'LondonPostCodesInnerLondonSouthEast.csv',
                'AS'
            );
        });

        await step('4. Change role to Admin (ICF)', async () => {
            await ChangeRolepage.changerole('Admin (ICF) (BCU ALL (WRITE) - Administrator (ICF))', 'Admin');
            await page.waitForTimeout(1000);
        });

        const adminTab = await step('5. Click side menu and open in AdminView', async () => {
            appendToLogFile('5.1 Open Side menu');
            await openSideMenu(page);

            appendToLogFile('5.2 Open AdminView');
            const tab: Page = await openAdminView(page);

            appendToLogFile('5.3 Verify URL');
            await expect(tab).toHaveURL(/\/oncall\/Administrator$/); // waits and is resilient to versioned base
            appendToLogFile('Admin page navigation successful.');
            return tab;
        });
        appendToLogFile(`Step 1. User selects the Hamburger icon`);
        await step("6. Create Special Situation in Admin'", async () => {
            const adminPage = new PageObjects(adminTab).Adminpage;

            appendToLogFile('6.1 Navigate to menu Data management->Geographic->Situation');
            await adminPage.navigateMenu('Data Management', 'Geographic', 'Special Situation');

            appendToLogFile(`6.2 createSpecialSituation for post code ${randomPostcode}`);
            appendToLogFile(`Step 2. User to create a Risk information / special situation to appear on the Map.`);
            // User selects drop down arrow next to log out and selects 
            // Administrator > within the menu on left hand side select Data Management >  Geographic > Special Situation
            // Complete all mandatory information fields 
            // Select the Boundary field and select draw polygon icon on the map below the + / - icons and select Save 
            await adminPage.createSpecialSituation(
                randomPostcode,
                null, null, null, null, null, null, null, null, null, null, null, null, null, null
            );
            appendToLogFile('Special Situation created in Admin.');

            appendToLogFile('6.3 close adminTab');
            await adminTab.close();
        });

        await step('7. Change role back to AS Operator, DespASE', async () => {
            await ChangeRolepage.changerole('AS Operator (BCU - AS - Despatch Operator)', 'DespASE');
            await page.waitForTimeout(1000);
        });

        appendToLogFile('8. Wait for map page after role change');
        const MappageAfterRoleChange = await loginpage.waitForNewMapPageAfterRoleChange();

        appendToLogFile('9. Re-initialize PageObjects');
        const pagesAfterRoleChange = new PageObjects(MappageAfterRoleChange);
        const {
            MapFunctionpage: MapFunctionpageAfterRoleChange,
            MapLayerspage: MapLayerspageAfterRoleChange,
        } = pagesAfterRoleChange;

        appendToLogFile('10. Check the map for Special Situation icon');
        await MapLayerspageAfterRoleChange.switchLayer(
            'Overlay Layers',
            'Special Situations',
            'Special Situations',
            'On'
        );

        await step('11. Search on map for postcode', async () => {
            await MapFunctionpageAfterRoleChange.MapSearchAddress(randomPostcode);
            await page.waitForTimeout(2000);
        });
        appendToLogFile(`Step 3. Verify the user can see Risk Information icon on the map  `);
        // (triangular icon in red with exclamation) and can select the icon to view the details of the risk
        await step('12. Verify Special Situation icon is displayed', async () => {
            await MapFunctionpageAfterRoleChange.verifySpecialSituationIcon(randomPostcode);
            appendToLogFile('Special Situation icon verified on the map.');
        });

});
