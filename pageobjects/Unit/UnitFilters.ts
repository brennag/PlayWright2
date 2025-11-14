import { Page, Locator } from '@playwright/test';

class UnitFilters {
    page: Page;
    UnitsTab: Locator;
    FilterButton: Locator;
    ClearAllFiltersButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.UnitsTab = page.locator("li[title='Units']");
        this.FilterButton = page.locator(`//*[@title="Filters"]`);
        this.ClearAllFiltersButton = page.locator(`//*[@data-testid="unitBoardFilterPopoverFormClearFiltersButton"]`);
    }

    // Locator for tab names in filters
    private tabNameInFilters = (tabName: string): Locator =>
        this.page.locator(`//*[@title="Filter by: ${tabName}"]`);

    async ApplyingMultipleFiltersInUnitsTab(dropdown: string[], values: string[][]): Promise<void> {
        // Click on the Units tab
        let allrowsMatched = true;
        await this.UnitsTab.click();

        // Wait for the search bar to appear
        await this.page.locator(`//*[contains(@class,'SearchBar_searchBarInput')]`).waitFor();
        await this.page.waitForTimeout(2000)
        // Check if filters are visible and clear them
        if (await this.page.locator("//button[contains(@class,'UnitBoardFilter')]").isVisible()) {
            await this.FilterButton.click();
            await this.ClearAllFiltersButton.click();
        }

        // Collect all column headers
        const allcolumns: string[] = [];
        const column = this.page.locator(`//*[@class="grid-column-header "]//*[contains(@class,"ColumnHeader_labelText")]`);
        for (let i = 0; i < await column.count(); i++) {
            allcolumns.push((await column.nth(i).textContent()) || '');
        }

        // Apply filters
        for (let i = 0; i < dropdown.length; i++) {
            await this.tabNameInFilters(dropdown[i]).click();
            for (let k = 0; k < values[i].length; k++) {
                let dropdownattribute = await this.tabNameInFilters(dropdown[i]).locator(`xpath=.//button[contains(@class,'header-filter-indicator')]`).getAttribute('class')
                if (!dropdownattribute?.includes('active')) {
                    await this.tabNameInFilters(dropdown[i]).click();
                }
                const textValue = values[i][k]
                const SearchTxt = this.page.locator(`//*[text()="${textValue}"]/preceding-sibling::input`)
                // Check if the specific text exists in the dropdown
                const textExists: boolean = (await this.page.locator(`//*[text()="${textValue}"]`).count()) > 0;
                // console.log(await this.page.locator(`//*[text()="${textValue}"]`).count(), textValue)
                if (textExists) {
                    await SearchTxt.click({ timeout: 5000 })
                    //await this.page.locator(`//*[text()="${values[i][k]}"]/preceding-sibling::input`).click({ timeout: 5000 });
                    await this.page.waitForTimeout(1000);
                }
                else {
                    console.log(`Text ${textValue} does not exists in the drop down.`)
                    allrowsMatched = false
                    return
                }
                await this.tabNameInFilters(dropdown[i]).click();
                await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });
            }

            await this.page.waitForTimeout(5000);
            await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });

            // Validation
            const regex = /Showing (\d+) results/;
            const textLocator = await this.page.locator(`//*[contains(@class,"UnitsSearch_resultsText")]`).textContent();
            const match = textLocator?.match(regex);
            const noOfRows = match ? Number(match[1]) : 0;
            console.log(`No of rows: ${noOfRows}`);

            //let allrowsMatched = true;

            if (noOfRows > 0) {
                for (let i = 0; i < noOfRows; i++) {
                    if (await this.page.locator(`//*[@data-item-index="${i}"]`).isVisible()) {
                        // await this.page.locator(`//*[@data-item-index="${i}"]//*[@type="checkbox"]`).click();
                        for (let j = 0; j < dropdown.length; j++) {
                            const index = allcolumns.indexOf(dropdown[j]);
                            const text = await this.page
                                .locator(`//*[@data-item-index="${i}"]//*[@data-testid='gridColumnCell']`)
                                .nth(index)
                                .textContent();
                            if (!values[j].includes(text || '')) {
                                console.log(`Fail: Unit Filters NOT correctly applied. Found "${text}" in row "${i}"`);
                                allrowsMatched = false;
                            }
                        }
                        // await this.page.locator(`//*[@data-item-index="${i}"]//*[@type="checkbox"]`).click();
                        while (i + 1 < noOfRows) {
                            if (await this.page.locator(`//*[@data-item-index="${i + 1}"]`).isVisible()) {
                                break;
                            } else {
                                await this.page.locator(`//*[@id="grid-scrollbar"]`).hover();
                                await this.page.mouse.wheel(0, 10);
                                await this.page.waitForTimeout(500);
                                await this.page.waitForLoadState('domcontentloaded', { timeout: 35000 });
                            }
                        }
                    }
                }
                if (allrowsMatched) {
                    console.log(`Pass: Unit filters correctly applied`);
                }
            } else {
                console.log(`No results found after applying Unit filters`);
            }
        }
    }

    async ApplyingFilterByUnitID(unitID: string): Promise<void> {
        // Step 1: Click on the Units tab
        await this.UnitsTab.click();

        // Step 2: Wait for the search bar to appear
        await this.page.locator(`//*[contains(@class,'SearchBar_searchBarInput')]`).waitFor();
        await this.page.waitForTimeout(2000);

        // Step 3: Check if filters are visible and clear them
        if (await this.page.locator("//button[contains(@class,'UnitBoardFilter')]").isVisible()) {
            await this.FilterButton.click();
            await this.ClearAllFiltersButton.click();
            console.log(`Cleared all existing filters.`);
        }

        // Step 4: Open the "Unit ID" dropdown filter
        const unitIDFilter = this.tabNameInFilters("Unit ID");
        await unitIDFilter.click();

        // Step 5: Search for the specific unitID in the dropdown
        const unitIDOption = this.page.locator(`//*[text()="${unitID}"]/preceding-sibling::input`);
        const unitIDExists = (await this.page.locator(`//*[text()="${unitID}"]`).count()) > 0;

        if (unitIDExists) {
            await unitIDOption.click({ timeout: 5000 });
            console.log(`Selected Unit ID: ${unitID}`);
        } else {
            console.log(`Unit ID "${unitID}" does not exist in the dropdown.`);
            return;
        }

        // Step 6: Close the filter dropdown to apply the filter
        await unitIDFilter.click();
        await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });
        await this.page.waitForTimeout(5000);

        // Step 7: Validate the filtered results
        const regex = /Showing (\d+) results/;
        const resultsText = await this.page.locator(`//*[contains(@class,"UnitsSearch_resultsText")]`).textContent();
        const match = resultsText?.match(regex);
        const noOfRows = match ? Number(match[1]) : 0;

        if (noOfRows > 0) {
            console.log(`Filtered results found: ${noOfRows} rows.`);
            let unitFound = false;

            for (let i = 0; i < noOfRows; i++) {
                const unitRow = this.page.locator(`//*[@data-item-index="${i}"]`);
                const unitIDCell = unitRow.locator(`//div[@data-testid="unitsTextRoot" and contains(@data-automation, "unitId='${unitID}'")]//span[@title='${unitID}']//span//span[text()='${unitID}']`);

                if (await unitIDCell.isVisible()) {
                    // Step 8: Double-click the specific unitID
                    await unitIDCell.dblclick();
                    console.log(`Double-clicked on unit with ID: ${unitID}`);
                    unitFound = true;
                    break;
                }

                // Scroll to load more rows if necessary
                if (i + 1 < noOfRows) {
                    const nextRow = this.page.locator(`//*[@data-item-index="${i + 1}"]`);
                    if (!(await nextRow.isVisible())) {
                        await this.page.locator(`//*[@id="grid-scrollbar"]`).hover();
                        await this.page.mouse.wheel(0, 10); // Scroll down
                        await this.page.waitForTimeout(500);
                        await this.page.waitForLoadState('domcontentloaded', { timeout: 35000 });
                    }
                }
            }

            if (!unitFound) {
                console.log(`Unit ID "${unitID}" was not found in the results.`);
            }
        } else {
            console.log(`No results found after applying the Unit ID filter.`);
        }

        // Step 9: Clear the filter after validation
        if (await this.page.locator("//button[contains(@class,'UnitBoardFilter')]").isVisible()) {
            await this.FilterButton.click();
            await this.ClearAllFiltersButton.click();
            console.log(`Filters cleared successfully.`);
        }
    }

    async SearchUnitsAndValidateColumn(columnToValidate: string, searchText: string): Promise<void> {
    // Click on the Units tab
    await this.UnitsTab.click();

    // Wait for the search bar to appear
    const searchBox = this.page.locator(`//input[@id='ocd-panel-search-input']`);
    await searchBox.waitFor();
    await this.page.waitForTimeout(2000);

    // Clear the search box and enter the search text
    await searchBox.fill('');
    await searchBox.fill(searchText);  //re-using fill
    console.log(`Searching for text: "${searchText}"`);

    // Wait for search results to load
    await this.page.waitForLoadState('domcontentloaded', { timeout: 200000 });
    await this.page.waitForTimeout(5000);

    // Collect all column headers to find the index of the column to validate
    const allColumns: string[] = [];
    const columnHeaders = this.page.locator(`//*[@class="grid-column-header "]//*[contains(@class,"ColumnHeader_labelText")]`);
    for (let i = 0; i < await columnHeaders.count(); i++) {
        allColumns.push((await columnHeaders.nth(i).textContent()) || '');
    }

    // Find the index of the column to validate
    const columnIndex = allColumns.indexOf(columnToValidate);
    if (columnIndex === -1) {
        console.log(`Column "${columnToValidate}" not found in the table.`);
        return;
    }

    // Validate the filtered results
    const regex = /Showing (\d+) results/;
    const resultsText = await this.page.locator(`//*[contains(@class,"UnitsSearch_resultsText")]`).textContent();
    const match = resultsText?.match(regex);
    const noOfRows = match ? Number(match[1]) : 0;

    console.log(`Number of rows found: ${noOfRows}`);
    if (noOfRows === 0) {
        console.log(`No results found for search text: "${searchText}"`);
        return;
    }

    let atLeastOneMatch = false;

    // Iterate through each row and validate the data in the specified column
    for (let i = 0; i < noOfRows; i++) {
        const row = this.page.locator(`//*[@data-item-index="${i}"]`);
        if (await row.isVisible()) {
            // Get the text content of the specified column in the current row
            const cellText = await row
                .locator(`//*[@data-testid='gridColumnCell']`)
                .nth(columnIndex)
                .textContent();

            // Check if the cell text matches the search text
            if (cellText?.includes(searchText)) {
                console.log(`Match found: Row ${i} in column "${columnToValidate}" contains the search text "${searchText}".`);
                atLeastOneMatch = true;
            }

            // Handle scrolling for subsequent rows if necessary
            if (i + 1 < noOfRows) {
                const nextRow = this.page.locator(`//*[@data-item-index="${i + 1}"]`);
                if (!(await nextRow.isVisible())) {
                    await this.page.locator(`//*[@id="grid-scrollbar"]`).hover();
                    await this.page.mouse.wheel(0, 10); // Scroll down
                    await this.page.waitForTimeout(500);
                    await this.page.waitForLoadState('domcontentloaded', { timeout: 35000 });
                }
            }
        }
    }

    // Final validation result
    if (atLeastOneMatch) {
        console.log(`Pass: At least one row in column "${columnToValidate}" matches the search text "${searchText}".`);
    } else {
        console.log(`Fail: No rows in column "${columnToValidate}" match the search text "${searchText}".`);
    }

}

    async getFirstAvailableUnit(): Promise<string | boolean>
    {
        let Unit_ID;
        await this.ApplyingMultipleFiltersInUnitsTab(['Status'],[['Available']])
        if(await this.page.locator(`//*[@data-automation="header=Unit ID"]`).first().isVisible())
        {
            
            let text = await this.page.locator(`//*[@data-automation="header=Unit ID"]`).first().textContent()
            if(text){
             Unit_ID =text.trim()
            }
            else{
                return false
            }
            return Unit_ID
        }
        else{
            console.log(`There are no available units`)
            return false
        }
        
    }


    async selectUnit(Unit_ID: string)
    {
        const checkboxlocator =`//*[@data-automation="${Unit_ID}"]/parent::*[@data-automation="header=Unit ID"]/preceding-sibling::*//*[@type="checkbox"]`
       if(await this.page.locator(checkboxlocator).isVisible())
       {
            if(!await this.page.locator(checkboxlocator).isChecked())
            {
                await this.page.locator(checkboxlocator).click()
            }
            console.log(`Unit '${Unit_ID}' Selected successfully`)
            return true
       }
       else{
            console.log(`Unit '${Unit_ID}' Not Selected`)
            return false
       }
    }
}
export { UnitFilters };
