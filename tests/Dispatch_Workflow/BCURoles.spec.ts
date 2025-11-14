//import { test, expect } from '@playwright/test';
import { test, expect } from '../../Fixtures/testfixture';
//import testdata from '../../testdata/data.json'; // Import JSON directly
import BCURoles from '../../testdata/BCURoles.json'
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
//import { DatabaseValidations } from '../../pageobjects/General/DatabaseValidations'

//test("D-IBC-001, D-IBC-002, D-IBC-004, D-IBC-005, D-IBC-006, D-IBC-007, D-IBC-008, D-IBC-009, D-IBC-0023, D-IBC-0010, D-IBC-0013, D-IBC-0015, D-IBC-0016, D-IBC-0017", async () => {
test('BCU Roles', async ({ browser }) => {

    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext()
    const page = await context.newPage()
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage, CommonUtilspage, DatabaseValidationspage, logoutpage, BCURolespage } = pages
    await loginpage.goTO()
    const BCUUsersArray = BCURoles.LoginUsername;
    const BCUUsersPasswordArray = BCURoles.LoginPassword;
    const BCUUserRoleName = BCURoles.RoleName;
    const BCUUserWorkspace = BCURoles.Workspace;
    const UserCount = BCUUsersArray.length;

    for (let i = 0; i < UserCount; i++) {
        // i=1
        console.log(`Looping for User ${i + 1}....`);
        let Username = BCUUsersArray[i];
        //const Username = data.LoginUsername;
        let Password = BCUUsersPasswordArray[i];
        let Role = BCUUserRoleName[i];
        let Workspace = BCUUserWorkspace[i]


        await loginpage.validLogin(null, Username, Password, Role, Workspace);
        await loginpage.waitForNewPageAndCheckTitle()
        // await page.pause()
        //Get the Login user name from application
        const SideMenu = await page.locator('button[ng-show="!ssc.isShowingSideMenu"]');
        await SideMenu.click();
        const RoleName = await page.locator('span.name-appearance').innerText();
        console.log('Login successful with role:', RoleName);
        appendToLogFile(`Login successful with role: ${RoleName}`)
        const closeButton = await page.locator('div.close-btn');
        await closeButton.click();
        // --- BCU Roles ---
        await CommonUtilspage.SwitchingTabs('Incidents').click()
        // await page.pause()
        const RoleDataArray = BCURoles.RoleData //as unknown as RoleGroup[];
        const group = RoleDataArray[i]; // Accessing each group (WA, CN)
        const DGroup = group.DGroup; // Get the DGroup name (WA or CN)
        const ExpectedTabsArray = group.ExpectedTabs; // Get the ExpectedTabs array
        const IncidentsTabColumnsArray = BCURoles.IncidentsTabColumns;
        await BCURolespage.BCURole(ExpectedTabsArray, IncidentsTabColumnsArray);
        const IncidentCount = await BCURolespage.IncidentCount();
        console.log('Total Incident count for DGroup', DGroup, 'is:', IncidentCount);
        // --- Database Validations ---
        let DBIncidentCount: any
        DBIncidentCount = await DatabaseValidationspage.DBValidationForIncidentCounts(DGroup)
        if (IncidentCount == DBIncidentCount) {

            console.log('Pass: Incident count in the application and in the database are same');
            appendToLogFile(`Pass: Incident count in the application and in the database are same: ${DBIncidentCount}`)

        } else {

            console.log(`Fail: Incident count in the application and in the database are NOT same. Incident Count in Application: ${IncidentCount} and Incident Count in Database: ${DBIncidentCount}`);
            appendToLogFile(`Fail: Incident count in the application and in the database are NOT same. Incident Count in Application: ${IncidentCount} and Incident Count in Database: ${DBIncidentCount}`)
        }
        // await page.pause()
        //Logout Application
        await logoutpage.logout()

        //Login with different User

        await page.locator('button:has-text("New Session")').click();
        appendToLogFile(`Logged out as user: ${RoleName}`)
        await page.waitForTimeout(10000);

    }
await context.close()
})








