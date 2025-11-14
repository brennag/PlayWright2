import { expect, Page, Locator } from '@playwright/test';
//const { chromium } = require('playwright');
//const { expect } = require('@playwright/test');
import  { DatabaseValidations } from '../General/DatabaseValidations'
import { appendToLogFile } from '../../tests/testlogs';
// Set the Incident as secured for User
export class BCURoles {
    page: Page;
    TabLocator: Locator;
    TabNameLocator: Locator;
    TabNumberLocator: Locator;
    ColumnHeaderLocator: Locator;
    constructor(page: Page) {
        this.page = page;
        //this.CommonUtilspage = new CommonUtils(page)
        this.TabLocator = page.locator('[data-testid="tab-button"]')
        this.TabNameLocator = page.locator('//*[contains(@class, "TabButton_tabName")]')
        this.TabNumberLocator = page.locator('//*[contains(@class, "TabButton_tabNumber")]')
        this.ColumnHeaderLocator = page.locator('//*[contains(@class, "EventsListColumn_title")]')
    }
    async BCURole(ExpectedTabsArray: string[], IncidentsTabColumnsArray: string[]): Promise<void> {
        const ActualTabCount = await this.TabLocator.count();
        const ExpectedTabCount = ExpectedTabsArray.length;

        if (ActualTabCount !== ExpectedTabCount) {
        console.log('Number of tabs displayed is incorrect. Expected number of tabs: ', ExpectedTabCount, 'and Actual number of tabs displayed: ', ActualTabCount);
        appendToLogFile(`Number of tabs displayed is incorrect. Expected number of tabs: ${ExpectedTabCount}, and Actual number of tabs displayed: ${ActualTabCount}`);
        return; // Exit the function early
        }

        await this.page.waitForTimeout(5000);
        for (let i = 0; i < ActualTabCount; i++) {
            let ActualTabName = await this.TabNameLocator.nth(i).innerText();
            console.log(`ActualTab ${i + 1}: ${ActualTabName}`);
            
            let ExpectedTabName = ExpectedTabsArray[i];
            console.log(`ExpectedTab ${i + 1}: ${ExpectedTabsArray[i]}`);
                if (ActualTabCount == ExpectedTabCount) {
                    if (ActualTabName == ExpectedTabName) {
                        console.log(ActualTabName, 'tab is displayed as expected');
                        appendToLogFile (`${ActualTabName}, tab is displayed as expected`)
                        const Tab = await this.TabLocator.nth(i);
                        await Tab.click();
                        await this.page.waitForTimeout(5000);
                        // --- Incidents Tab Columns Validation ---
                        const ActualColumnCount = await this.ColumnHeaderLocator.count();
                        //const fullText = "Unassigned (30)";
                        for (let i = 0; i < ActualColumnCount; i++) {
                            let FullColumnName = await this.ColumnHeaderLocator.nth(i).innerText();
                            const match = FullColumnName.match(/^(.*?)\s*\(\d+\)/);
                            const ActualColumnTitle = match ? match[1] : FullColumnName;
                            //console.log(ActualColumnTitle);
                            console.log(`Column ${i + 1}: ${ActualColumnTitle}`);
                   
                            const ExpectedColumnCount = IncidentsTabColumnsArray.length;
               
                            let ExpectedColumnTitle = IncidentsTabColumnsArray[i];
                            //console.log(`ExpectedColumn ${i + 1}: ${IncidentsTabColumnsArray[i]}`);
                            if (ActualTabName == 'Recent List') {
                                const ColumnCount = await this.ColumnHeaderLocator.count();
                                if (ColumnCount == 1) {
                                    console.log('Column Count in Recent List Tab is ', ColumnCount);
                                    const ColumnName = await this.ColumnHeaderLocator.innerText();
                                    const match = ColumnName.match(/^(.*?)\s*\(\d+\)/);
                                    const ColumnTitle = match ? match[1] : ColumnName;
                                    //console.log(ColumnTitle);
                                    if (ColumnTitle == 'My History') {
                                        console.log(ColumnTitle, 'column is displayed under tab', ActualTabName);
                                        return;
                                    } else {
                                        console.log('Fail: My History column is NOT displayed under Recent List tab');
                                    }
                                } else {
                                    console.log('Fail: More than 1 column is displayed under Recent List tab');
                                }
                            } else {
                                if (ActualColumnCount == ExpectedColumnCount) {
                                    if (ActualColumnTitle == ExpectedColumnTitle || ActualColumnTitle.includes(ExpectedColumnTitle)) {
                                        console.log(ActualColumnTitle, 'column is displayed as expected');
                                        appendToLogFile(`${ActualColumnTitle},column is displayed as expected under ${ActualTabName} tab`)
                                        //return true;
                                    } else {
                                        console.log('Fail:', ActualColumnTitle, 'tab is displayed,', 'BUT Expected tab is', ExpectedColumnTitle);
                                        appendToLogFile(`Fail:, ${ActualColumnTitle}, 'tab is displayed,', 'BUT Expected tab is', ${ExpectedColumnTitle}`)
                                        //return false;
                                    }
                                } else {
                                    console.log('Number of columns displayed is incorrect. Expected number of columns: ', ExpectedColumnCount, 'and Actual number of tabs displayed: ', ActualColumnCount);
                                    appendToLogFile(`Number of columns displayed is incorrect. Expected number of columns: ', ${ExpectedColumnCount}, 'and Actual number of tabs displayed: ', ${ActualColumnCount}`)
                                    //return false;
                                }
                            }
                        }
                    }
                else {
                    console.log('Fail:', ActualTabName, 'tab is displayed,', 'BUT Expected tab is', ExpectedTabName);
                    appendToLogFile(`Fail:', ${ActualTabName}, 'tab is displayed,', 'BUT Expected tab is', ${ExpectedTabName}`)
                    //return false;
                }
            } 
        }
    }
    
    async IncidentCount() {
        const str = await this.TabNumberLocator.first().innerText();
        // Use regex to find the number inside the parentheses
        const match = str.match(/\((\d+)\)/);
        const IncidentCount = match ? match[1] : null;
        //console.log(IncidentCount);
        return IncidentCount;
    }
}
