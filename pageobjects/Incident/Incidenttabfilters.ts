import { Page, Locator } from '@playwright/test';
class Incidenttabfilters{
    page: Page;
    clearAllbutton: Locator;
    constructor(page)
    {
        this.page=page;
        this.clearAllbutton = page.locator(`//*[@data-testid="columnFilterMenuClearAllButton"]`)
    }


    async clearAllfilters(): Promise<void>
    {
    let filteredcolumns: string[] =[]
    let filteredcolumn = await this.page.locator(`//*[contains(@class,"grid-column-header filtered")]`)
    if(await filteredcolumn.count()!=0){
        for(let i=0;i<await filteredcolumn.count();i++){
            let text=await filteredcolumn.nth(i).getAttribute('aria-label')
            text && filteredcolumns.push(text);
        }
        for(let i=0;i<filteredcolumns.length;i++){
         await this.page.locator(`//*[@title="Filter by: ${filteredcolumns[i]}"]`).click();
         await this.clearAllbutton.click()
         await this.page.locator(`//*[@title="Filter by: ${filteredcolumns[i]}"]`).click();
    }
    }
    }
    //dropdown is a list of column names eg: ['type','Priority'], Values is a list of lists eg: [['A01',''C02],['0','1']], expected rows is the no of result rows expected
    async Incidenttabfilters(
        tabname: string | null, 
        dropdown: string[], 
        values: string[][], 
        expectedrows: number | null
    ): Promise<boolean> {
        // Click on the specified tab if `tabname` is provided
        if (tabname) {
            await this.page.locator(`//*[@title="${tabname}"]`).click();
        }
    
        // Collect all column headers
        const allcolumns: string[] = [];
        const columnLocator = this.page.locator(`//*[@class="grid-column-header"]//*[contains(@class,"ColumnHeader_labelText")]`);
        for (let i = 0; i < await columnLocator.count(); i++) {
            const columnText = await columnLocator.nth(i).textContent();
            if (columnText) {
                allcolumns.push(columnText.trim());
            }
        }
    
        // Apply filters for each dropdown (column name)
        for (let i = 0; i < dropdown.length; i++) {
            const columnName = dropdown[i];
            const filterValues = values[i];
    
            // Open the filter dropdown for the current column
            await this.page.locator(`//*[@title="Filter by: ${columnName}"]`).click();
    
            // Select each filter value for the current column
            for (const value of filterValues) {
                await this.page.locator(`//*[text()="${value}"]/preceding-sibling::input`).click({ timeout: 5000 });
                await this.page.waitForTimeout(1000);
            }
    
            // Close the dropdown filter
            await this.page.locator(`//*[@title="Filter by: ${columnName}"]`).click();
            await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });
        }
    
        // Wait for the grid to load after applying filters
        await this.page.waitForTimeout(5000);
        await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });
    
        // Validate the filtered rows if `expectedrows` is provided
        if (expectedrows !== null) {
            const resultRowsCount = await this.page.locator(`//*[contains(@class,"GridRow_grid-row")]`).count();
            console.log('result_rows:', resultRowsCount);
    
            if (resultRowsCount === expectedrows) {
                console.log(`Filters correctly applied.`);
                return true;
            } else {
                console.log(`Filters NOT correctly applied. Expected rows: ${expectedrows}, but got: ${resultRowsCount}`);
                return false;
            }
        }
    
        // If no `expectedrows` is provided, assume success
        return true;
    }

    async getTabIncidentsCount(tabname: string)
    {
        await this.page.locator(`//*[@title="${tabname}"]`).click()
        let text = await this.page.locator(`//*[@data-automation="tabId=${tabname}"]//*[contains(@class,'TabButton_tabNumber')]`).textContent()
        let IncidentsCount
        if(text!=null){
         IncidentsCount = parseInt(text.replace(/[()]/g, ""));
        }
        return IncidentsCount;
    }

    async sortByColumn(Column: string, sorttype: 'ascending' | 'descending'): Promise<boolean> {
        const selector = `//*[@title="${Column}"]/following-sibling::*[contains(@class,'ColumnHeader_sortIndicatorWrapper')]//*[local-name()='svg' and contains(@class, 'SortDirection')]`;
        let found = true;
    
        if (sorttype === 'ascending') {
            // Check if the sort indicator is visible
            if (await this.page.locator(selector).isVisible()) {
                const sortIndicator = await this.page.locator(selector).getAttribute('class');
                console.log(sortIndicator);
    
                if (sortIndicator && sortIndicator.includes('asc')) {
                    console.log('Sorting already is in ascending order');
                } else if (sortIndicator && sortIndicator.includes('desc')) {
                    await this.page.locator(`//*[@title="${Column}"]`).click();
                    await this.page.waitForTimeout(1000); // Ensure the UI updates
                    await this.page.locator(`//*[@title="${Column}"]`).click();
                }
            } else {
                // If no sort indicator is visible, click to sort
                await this.page.locator(`//*[@title="${Column}"]`).click();
            }
    
            // Validate sorting in ascending order
            const resultRows = await this.page.locator(`//*[@data-automation="header=${Column}"]`);
            for (let i = 0; i < (await resultRows.count()) - 1; i++) {
                const currentText = (await resultRows.nth(i).textContent())?.trim();
                const nextText = (await resultRows.nth(i + 1).textContent())?.trim();
    
                console.log(`currentText${i}: ${currentText} \nnextText${i + 1}: ${nextText}`);
    
                if (currentText && nextText && currentText > nextText) {
                    console.log(`Fail: Sorting NOT correctly done in ascending order`);
                    found = false;
                }
            }
            return found;
        } else if (sorttype === 'descending') {
            // Check if the sort indicator is visible
            if (await this.page.locator(selector).isVisible()) {
                const sortIndicator = await this.page.locator(selector).getAttribute('class');
                console.log(sortIndicator);
    
                if (sortIndicator && sortIndicator.includes('desc')) {
                    console.log('Sorting already is in descending order');
                } else if (sortIndicator && sortIndicator.includes('asc')) {
                    await this.page.locator(`//*[@title="${Column}"]`).click();
                }
            } else {
                // If no sort indicator is visible, click twice to sort in descending order
                await this.page.locator(`//*[@title="${Column}"]`).click();
                await this.page.waitForTimeout(1000); // Ensure the UI updates
                await this.page.locator(`//*[@title="${Column}"]`).click();
            }
    
            // Validate sorting in descending order
            const resultRows = await this.page.locator(`//*[@data-automation="header=${Column}"]`);
            for (let i = 0; i < (await resultRows.count()) - 1; i++) {
                const currentText = (await resultRows.nth(i).textContent())?.trim();
                const nextText = (await resultRows.nth(i + 1).textContent())?.trim();
    
                console.log(`currentText${i}: ${currentText} \nnextText${i + 1}: ${nextText}`);
    
                if (currentText && nextText && currentText < nextText) {
                    console.log(`Fail: Sorting NOT correctly done in descending order`);
                    found = false;
                }
            }
            return found;
        }
    
        // Return false if sort type is invalid (shouldn't happen due to type constraint)
        return false;
    }

    async removeAllSort()
    {
        let sortedColumns: string[] =[]
        let sortedColumn =  this.page.locator(`//*[local-name()='svg' and contains(@class, 'SortDirection')]/parent::*/preceding-sibling::*[@title]`)
        if(await sortedColumn.count()>0)
        {
            for(let i=0;i<await sortedColumn.count();i++)
            {
                const title = await sortedColumn.nth(i).getAttribute('title');
                if (title) {
                    sortedColumns.push(title);
                }
            }  
            console.log(sortedColumns) 
            

            for (const title of sortedColumns) {
                const headerLocator = this.page.locator(`//*[@title="${title}"]`);
        
                // Keep clicking header until its sort icon disappears
                // (meaning it's no longer sorted)
                while (await this.page.locator(`//*[local-name()='svg' and contains(@class, 'SortDirection')]/parent::*/preceding-sibling::*[@title='${title}']`).isVisible()) {
                    await headerLocator.click();
                    // Optional: add a small wait to let UI update
                    await this.page.waitForTimeout(200);
                }
                console.log(`Sorting removed from column: ${title}`);
            }    
        }
    }
}



export {Incidenttabfilters}