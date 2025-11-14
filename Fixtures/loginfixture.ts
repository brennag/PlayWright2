import { test as base,expect} from './testfixture';
import { Page,BrowserContext } from '@playwright/test';
import testdata from '../testdata/data.json';
import{login} from '../pageobjects/General/login';
import fs from 'fs';

type MyFixtures = {
  OperatorPage: { page: Page; mapPage: Page };
  SupervisorPage: { page: Page; mapPage: Page };
  FCOpage: {page:Page; mapPage: Page};
  METCCpage: {page:Page; mapPage: Page};
  PANLondonSupervisorpage: {page:Page; mapPage: Page}
  FirearmsOperatorpage: {page:Page; mapPage: Page}
  CTCOperatorpage: {page:Page; mapPage: Page}
  TecSOSSupervisorpage: {page:Page; mapPage: Page}
};

export const test = base.extend<MyFixtures>({

  OperatorPage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin('Operator')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });

    await context.close();
  },

  SupervisorPage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin('Supervisor')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });

    await context.close();
  },

  FCOpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin('FCO')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });
    await context.close();
  },

  METCCpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin(null,'D-IBC-0016','Cad@123456','MetCC FC Duty Officer','METCC FC Bow Duty Officer')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });
    await context.close();
  },

  PANLondonSupervisorpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin(null,'PanLondonSup','Ingr.112233','Pan London Supervisor','Pan London Supervisor')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });
    await context.close();
  },

  FirearmsOperatorpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin(null,'FirearmsOp','Ingr.112233','Firearms Operator','DespFirearms')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });
    await context.close();
  },
    CTCOperatorpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin(null,'CTCOperator','Cad@123456','CTC Operator','CTC')
    const mapPage = await loginPage.waitForNewPageAndCheckTitle();
    await use({ page, mapPage });
    await context.close();
  },

    TecSOSSupervisorpage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    await loginPage.validLogin(null,'TecSOS1','Ingr.112233','Admin TecSOS Supervisor','Admin')
    const mapPage =await loginPage.waitForNewPageAndCheckTitle(false);
    await expect(page).toHaveTitle("Map - HxGN OnCall® Despatch");
    await use({ page,mapPage });
    await context.close();
  },




});

export { expect } 

/*
// Define the structure of the role credentials
type RoleCredentials = {
    username: string;
    password: string;
    position: string;
    role: string;
    workspace: string;
};

// Define the LoginFixtures type
type LoginFixtures = {
  loggedInPage: Page;
  secondPage: Page;
  loginPage: login;
  loginRole: keyof typeof roles;
  operatorPage: Page;
  supervisorPage: Page;
  fcoPage: Page;
};


// Define the roles and their credentials
const roles: Record<string, RoleCredentials> = {
    Operator: {
        username: testdata.Operatorusername,
        password: testdata.Operatorpassword,
        position: testdata.Operatorposition,
        role: testdata.OperatorRole,
        workspace: testdata.OperatorWorkspace,
    },
    FCO: {
        username: testdata.FCOusername,
        password: testdata.FCOpassword,
        position: testdata.FCOposition,
        role: testdata.FCORole,
        workspace: testdata.FCOWorkspace,
    },
    Supervisor: {
        username: testdata.Supervisorusername,
        password: testdata.Supervisorpassword,
        position: testdata.Supervisorposition,
        role: testdata.SupervisorRole,
        workspace: testdata.SupervisorWorkspace,
    },
    Default: {
        username: '',
        password: '',
        position: '',
        role: '',
        workspace: '',
    },
};

// Main test
export const test = base.extend<LoginFixtures>({
  loginRole: ['Operator', { option: true }],

  loginPage: async ({ page }, use) => {
    const loginPage = new login(page);
    await loginPage.goTO();
    await use(loginPage);
  },

  loggedInPage: async ({ loginPage, loginRole }, use) => {
    if (loginRole === 'Default') {
      await loginPage.page.waitForURL(/oncall\/Dispatcher$/);
      await use(loginPage.page);
      return;
    }

    const creds = roles[loginRole];
    if (!creds.username || !creds.password) {
      throw new Error(`Missing credentials for role: ${loginRole}`);
    }
    await loginPage.validLogin(null,creds.username, creds.password, creds.role, creds.workspace, creds.position);
    await use(loginPage.page);
  },

  secondPage: async ({ loginPage }, use) => {
    const secondPage = await loginPage.waitForNewPageAndCheckTitle();
    await use(secondPage);
  },

  // Independent fixture for Operator
  operatorPage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    const creds = roles.Operator;
    await loginPage.validLogin(null,creds.username, creds.password, creds.role, creds.workspace, creds.position);
    const Mappage =await loginPage.waitForNewPageAndCheckTitle();
    await use({page,Mappage});
    await context.close();
  },

  // Independent fixture for Supervisor
  supervisorPage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    const creds = roles.Supervisor;
    await loginPage.validLogin(null,creds.username, creds.password, creds.role, creds.workspace, creds.position);
    await loginPage.waitForNewPageAndCheckTitle();
    await use(page);
    await context.close();
  },

  // Independent fixture for FCO
  fcoPage: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new login(page);
    await loginPage.goTO();
    const creds = roles.FCO;
    await loginPage.validLogin(null,creds.username, creds.password,creds.role, creds.workspace,creds.position);
    await use(page);
    await context.close();
  },
});

export const operatorTest = test.extend({
  loginRole: 'Operator',
});

export const fcoTest = test.extend({
  loginRole: 'FCO',
});

export const supervisorTest = test.extend({
  loginRole: 'Supervisor',
});
export { expect } from '@playwright/test';*/
// import { test as baseTest } from '@playwright/test';
// type MyFixtures = {
//   loginASOperator: () => Promise<void>;
// };

// export const test = baseTest.extend<MyFixtures>({
//   loginASOperator: async ({ page }, use) => {
//     // Define a custom login helper
//     const login = async () => {
//       await page.goto('https://metps-dispatch.hexagonsi.com/oncall');
//       await page.fill('#username', 'vpatlola');
//       await page.fill('#password', 'HxGN@123456');
//       await page.getByRole('button', { name: 'Log In' }).click();
//       await page.getByRole('button', { name: 'Continue' }).click()
//     };

//     // Make the helper available in tests
//     await use(login);
//   },
// });

