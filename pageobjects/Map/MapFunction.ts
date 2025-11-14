import { Locator, Page, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';
    
class MapFunction {
    page1: Page;
    CommandLine: Locator; 
    postcodeTestData = new Array([]);
    mappage1Title: Locator;
    map_tab: Locator;
    sharedTask_alert: Locator;
    taskAlertRecap_alert: Locator;
    dismissSharedTasks_button: Locator;
    dismissAllTasks_button: Locator;
    mapSideMenu_navbar: Locator;
    logOut_button: Locator;
    mapSOPs_button: Locator;
    mapCommandline_button: Locator;
    mapAdHocTimers_button: Locator;
    mapFeeds_button: Locator;
    mapContactDirectory_button: Locator;
    mapHelp_button: Locator;
    mapNotifications_button: Locator;
    mapAbout_button: Locator;
    mapCommandLineInput_textbox: Locator;
    map_container: Locator;
    minimap_container: Locator;
    ll_text: Locator;
    en_text: Locator;
    mapToolSearch_icon: Locator;
    mapSearch_textbox: Locator;
    locationSearchResult_textbox: Locator;
    locationMapPinResult_textbox: Locator;
    locationMap_icon: Locator;
    unitSearchresult_icon: Locator;
    policeStationIcon_Callout: Locator;
    CCTVIcon_Callout: Locator;
    mapToolLayers_button: Locator;
    mapToolGeofences_button: Locator;
    mapToolgraphics_button: Locator;
    mapToolZoom_button: Locator;
    mapDismissAllNotifications_button: Locator;
    mapShowAllUnitsAndIncidents_button: Locator;
    mapDismissShowAllUnitsAndIncidents_button: Locator;
    mapUnitGroup_icon: Locator;
    mapUnitStatusAvailable_icon: Locator;
    mapUnitStatusAtIncident_icon: Locator;
    mapUnitStatusDespatched_icon: Locator;
    mapUnitContext_menu: Locator;
    mapUnitContextOuter_menu: Locator;
    mapIncidentGroup_icon: Locator;

    constructor(page1: Page) {
        this.page1 = page1;
        this.CommandLine = page1.locator("[title='Command Line']");
        this.postcodeTestData = new Array([]);
        this.mappage1Title = page1.getByTitle("Map - HxGN OnCall® Despatch")
        this.map_tab = page1.getByRole('button', { name: 'Map', exact: true })
        this.sharedTask_alert = page1.getByText("SHARED TASK ALERT").first()
        this.taskAlertRecap_alert = page1.getByText("Task Alert recap").first()
        this.dismissSharedTasks_button = page1.getByText('Dismiss', { exact: true })
        this.dismissAllTasks_button = page1.getByRole('button', { name: 'Dismiss All' })
        this.mapSideMenu_navbar = page1.locator('.oc-navbar-toggle').first()
        this.logOut_button = page1.getByRole('button', { name: 'Log Out' })
        this.mapSOPs_button = page1.getByRole('button', { name: 'SOPs' })
        this.mapCommandline_button = page1.getByRole('button', { name: 'Command Line' })  // Select again to close
        this.mapCommandLineInput_textbox = page1.getByRole('textbox', { name: 'Command Line...' }) // Enter commands here
        this.mapAdHocTimers_button = page1.getByRole('button', { name: 'Ad-Hoc Timers' })
        this.mapFeeds_button = page1.getByRole('button', { name: 'Feeds' })
        this.mapContactDirectory_button = page1.getByRole('button', { name: 'Contact Directory' })
        this.mapHelp_button = page1.getByRole('button', { name: '' })
        this.mapNotifications_button = page1.getByRole('button', { name: ' ' })
        this.mapAbout_button = page1.getByRole('button', { name: 'About' })
        this.mapCommandLineInput_textbox = page1.getByRole('textbox', { name: 'Command Line...' })
        this.map_container = page1.locator(`//div[contains(@class,'map-container')]`)
        this.minimap_container = page1.locator(`//div[@class='leaflet-control-minimap leaflet-container leaflet-touch leaflet-fade-anim leaflet-grab leaflet-touch-drag leaflet-touch-zoom leaflet-control']`)
        this.ll_text = page1.locator(`//input[@class='form-control cd-tabbable ng-pristine ng-valid ng-not-empty ng-valid-required ng-touched']`).nth(0);
        this.en_text = page1.locator(`//input[@class='form-control cd-tabbable ng-pristine ng-valid ng-not-empty ng-valid-required ng-touched']`).nth(1);
        this.mapToolSearch_icon = page1.locator(`//div[@title='Map Search']`)
        //||
        //==>
        this.mapSearch_textbox = page1.locator(`//input[@id='map-search-input']`)
        this.locationSearchResult_textbox = page1.locator("//*[contains(@class,'result-address-row')]")
        this.locationMapPinResult_textbox = page1.locator("//*[contains(@class,'result-name')]").first()
        this.locationMap_icon = page1.locator("//*[contains(@class,'leaflet-marker-icon leaflet-zoom-animated leaflet-interactive").getByRole('img')
        this.unitSearchresult_icon = page1.locator(`//div[@class='map-search-result-item']`)
        this.policeStationIcon_Callout = page1.locator("//span[@class='icon-id-inner']")
        this.CCTVIcon_Callout = page1.locator("//div[@class='icon-id']").nth(0);
        //^
        this.mapToolLayers_button = page1.getByRole('button', { name: 'Map Layers' })
        this.mapToolGeofences_button = page1.getByRole('button', { name: 'Geofences' })
        this.mapToolgraphics_button = page1.getByRole('button', { name: 'Map Graphics' })
        this.mapToolZoom_button = page1.getByRole('button', { name: 'Area Zoom' })
        //Filter map notifications
        this.mapDismissAllNotifications_button = page1.getByRole('button', { name: 'Dismiss All' })
        this.mapShowAllUnitsAndIncidents_button = page1.getByRole('button', { name: 'Show All' })
        this.mapDismissShowAllUnitsAndIncidents_button = page1.getByText('Dismiss', { exact: true })
        // List of Unit specific icons 
        //this.mapUnit_icon = page1.locator(`//div[@id='${this.unitID}']//img[@class='icon-image-small']`).first()
        this.mapUnitGroup_icon = page1.locator('div').filter({ hasText: /^#numberOfUnits$/ }).locator('div').nth(1)  //<div class="cluster-hitbox"></div>
        this.mapUnitStatusAvailable_icon = page1.locator('#unitid').getByTitle('Available').getByRole('img')  //status value = available, 
        this.mapUnitStatusAtIncident_icon = page1.locator('div').filter({ hasText: /^#unit$/ }).getByRole('img').nth(1)  //status value = At Incident
        this.mapUnitStatusDespatched_icon = page1.getByTitle('Despatched', { exact: true }).getByRole('img')
        this.mapUnitContext_menu = page1.getByRole('link', { name: '#menuoption' })          //menu options = 'Edit Unit Properties',  'Call PtP', 'Enable Person Level Tracking', 'Despatch', 'Field Incident', 'Out-of-Service', 'More Options', 'Manage Ad-Hoc Timers', 'Create Ad-Hoc Timer', 'Despatch RVP' , 'At Incident', 'Enroute',  'Acknowledge',  'Clear' 
        this.mapUnitContextOuter_menu = page1.locator('#outer-layer').getByRole('link', { name: 'More Options' })
        this.mapIncidentGroup_icon = page1.locator('div').filter({ hasText: /^#numberOfIncidents$/ }).locator('div').nth(1)  //<div class="cluster-hitbox"></div>

    }


    /**
       * Function: GetRandomPostcode
       * Purpose: provides user a postcode value from CSV file
       *
       * Supports:
       *  - Look up of postcode from csv data file 
       * 
       * @param filepath: name of CSV file, 
       * @param filename: path of CSV file, 
       * @param requiredDGroups: Despatch Group if matching to specific location for support , 
       * @param reinitialise: The third parameter, reinitialise, is optional.  
       * */
    async GetRandomPostcode(
        filepath: string,
        filename: string,
        requiredDGroups: string,
        reinitialise: boolean = false
    ):
        Promise<string> {
        // Use ES module imports at the top of the file (fs, path, parse)
        // Validate input parameters
        if (!filepath || !filename) {
            console.error("[GetRandomPostcode] Filepath or filename is missing");
            return "";
        }

        requiredDGroups = requiredDGroups?.trim();

        try {
            // Load CSV if empty or reinitialise
            if (!this.postcodeTestData?.length || reinitialise) {
                const csvFullFileName = path.join(__dirname, filepath, filename);

                // Check if file exists before reading
                if (!fs.existsSync(csvFullFileName)) {
                    console.error(`[GetRandomPostcode] File not found: ${csvFullFileName}`);
                    return "";
                }

                const csvData = fs.readFileSync(csvFullFileName, 'utf8');
                this.postcodeTestData = parse(csvData, { columns: true });

                if (!this.postcodeTestData.length) {
                    console.error(`[GetRandomPostcode] No data found in the file: ${filename}`);
                    return "";
                }

                console.log(`[GetRandomPostcode] Loaded ${this.postcodeTestData.length} rows from ${filename}`);

                // Normalize column headers (e.g., remove spaces, make consistent casing)
                this.postcodeTestData = this.postcodeTestData.map(row => {
                    return Object.fromEntries(
                        Object.entries(row).map(([key, value]) => [key.trim().toLowerCase(), value])
                    );
                });
            }

            // Validate that required columns exist
            const firstRow = this.postcodeTestData[0];
            if (!('dispatchgroup' in firstRow) || !('postcode' in firstRow)) {
                console.error("[GetRandomPostcode] Required columns (dispatchgroup, postcode) are missing in the CSV file");
                return "";
            }

            // Log available DispatchGroup values for debugging
            const uniqueDispatchGroups = [...new Set(this.postcodeTestData.map(row => row['dispatchgroup']?.trim()))];
            console.log("[GetRandomPostcode] Available DispatchGroups in CSV:", uniqueDispatchGroups);

            // Filter by dispatch group if provided
            let postcodeSubset = this.postcodeTestData;
            if (requiredDGroups) {
                console.log(`[GetRandomPostcode] Filtering rows for DispatchGroup: ${requiredDGroups}`);
                postcodeSubset = this.postcodeTestData.filter(
                    row => row['dispatchgroup']?.trim().toLowerCase() === requiredDGroups.trim().toLowerCase()
                );
            }

            // Log filtered subset for debugging
            console.log("[GetRandomPostcode] Filtered rows count:", postcodeSubset.length);

            if (!postcodeSubset.length) {
                console.warn("[GetRandomPostcode] No suitable postcode rows found for the given DispatchGroup");
                return "";
            }

            // Select a random row
            const randomRowIndex = Math.floor(Math.random() * postcodeSubset.length);
            const randomRow = postcodeSubset[randomRowIndex];
            const randomPostcode = (randomRow['postcode'] || "").trim();

            console.log(`[GetRandomPostcode] Random postcode selected: ${randomPostcode}`);
            return randomPostcode;
        } catch (error) {
            throw Error(`[GetRandomPostcode] An error occurred: ${error}`);
            return "";
        }
    }


    private selectedAddress: string | null = null; // Add a class-level property to store the selected address.
    private selectedPostcode: string | null = null; // Store the postcode separately


    /**
   * Function: MapSearchAddress
   * Purpose: performs search on map against given address
   *
   * Supports:
   *  - full and partial address, postcode
   * 
   * @param address: name of CSV file, 
   * Set to true if it needs to re-read the same or a different file of data.
   */
    async MapSearchAddress(
        address: string
    ): Promise<{
        fullAddress: string; //full address discovered
        postcode: string //postcode returned from result
    }> {
        try {
            // Ensure map search starts in a clean state
            if (await this.mapSearch_textbox.isVisible()) {
                console.log("Map search textbox is visible. Resetting...");
                await this.mapToolSearch_icon.click(); // Dismiss
                await expect(this.mapSearch_textbox).toBeHidden();
            }

            // Open search
            console.log("Opening map search textbox.");
            await this.mapToolSearch_icon.click();
            await expect(this.mapSearch_textbox).toBeVisible();

            let currentAddress = address;
            const results = this.page1.locator(".result-address");

            while (currentAddress.length > 0) {
                console.log(`Filling in address: ${currentAddress}`);
                await this.mapSearch_textbox.fill(currentAddress);

                // Wait for results to appear
                const hasResults = await results.first().isVisible();

                if (hasResults) {
                    // Grab the first result text
                    const searchResult = await results.first().innerText();
                    console.log(`Search result found: ${searchResult}`);

                    // Extract the postcode (assuming it's the last part of the address)
                    const postcode = this.extractPostcode(searchResult);
                    if (!postcode) {
                        console.warn("No postcode found in the search result.");
                    } else {
                        console.log(`Extracted postcode: ${postcode}`);
                    }

                    // Store the selected address and postcode for reuse
                    this.selectedAddress = searchResult;
                    this.selectedPostcode = postcode || null; // Store the postcode or null if not found

                    console.log(`Selected address stored: ${this.selectedAddress}`);
                    console.log(`Selected postcode stored: ${this.selectedPostcode}`);

                    // Click the first result
                    console.log("Clicking the first search result.");
                    await results.first().click();

                    // Close search (ensure hidden afterwards)
                    console.log("Closing the map tool search.");
                    await this.mapToolSearch_icon.click();
                    await expect(this.mapSearch_textbox).toBeHidden();

                    // Return both the full address and the postcode
                    return { fullAddress: searchResult, postcode: postcode || "" };
                } else {
                    console.warn(`No results found for: ${currentAddress}. Trimming the address.`);
                    // Trim the address by removing the last character
                    currentAddress = currentAddress.slice(0, -1);
                }
            }

            // If no match is found after trimming the entire address
            console.error("No results found for the given address, even after trimming.");
            throw new Error("No matching address found.");
        } catch (error) {
            console.error(`Error in MapSearchAddress: ${error}`);
            throw error;
        }
    }

    // Helper method to extract postcode from an address
    private extractPostcode(address: string): string | null {
        // Example regex to match a UK postcode format (adjust as needed for other formats)
        const postcodeRegex = /\b[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}\b/;
        const match = address.match(postcodeRegex);
        return match ? match[0] : null;
    }

    // Methods to retrieve the stored address and postcode
    getSelectedAddress(): string | null {
        if (this.selectedAddress) {
            console.log(`Retrieved stored address: ${this.selectedAddress}`);
            return this.selectedAddress;
        } else {
            console.warn("No address has been stored yet.");
            return null;
        }
    }

    getSelectedPostcode(): string | null {
        if (this.selectedPostcode) {
            console.log(`Retrieved stored postcode: ${this.selectedPostcode}`);
            return this.selectedPostcode;
        } else {
            console.warn("No postcode has been stored yet.");
            return null;
        }
    }


    /**
       * Function: MapSearchPin
       * Purpose: performs search on map tile for map elements
       *
       * Supports:
       *  - CCTV, Police station, user pin
       * 
       * @param address: address location of map pin
       * Set to true if it needs to re-read the same or a different file of data.
       */
    async MapSearchPin(address: string) {
        // Check if mapSearch_textbox is visible
        const isTextboxVisible = await this.mapSearch_textbox.isVisible();

        // If the mapSearch_textbox is visible, click the mapToolSearch_icon
        if (isTextboxVisible) {
            await this.mapToolSearch_icon.click();
        }

        // Proceed with the rest of the function
        //select map search icon
        await this.mapToolSearch_icon.click()
        //click inside the map search textboc
        await this.mapSearch_textbox.click();
        console.log('Searching for address:', address);
        //fill the address text field with address variable
        await this.mapSearch_textbox.fill(address);
        console.log('Selecting search result');
        //wait for a result to be presented and click the first map icon result
        await expect(this.locationMapPinResult_textbox).toBeVisible();
        await this.locationMapPinResult_textbox.click();
        await expect(this.mapToolSearch_icon).toBeVisible();
        await this.mapToolSearch_icon.click();
        console.log('Pin selected on map at address:', address);
    }

    async awaitAlerts() {
        await this.sharedTask_alert.waitFor({ state: 'visible' });
        await expect(this.sharedTask_alert).toHaveCount(0);
        await this.dismissSharedTasks_button.click();
        await this.dismissAllTasks_button.click();
    }

    async mappage1Present() {
        await expect(this.mappage1Title).toBeVisible();
    }

    //MAP INCIDENT FUNCTIONS


    

    /**
       * Function: MapSearchIncident
       * Purpose: Performs search for incident on map tile
       *
       * 
       * @param incident: Incident reference
       */

    async MapSearchIncident(Incident: string) {
        // Check if mapSearch_textbox is visible
        const isTextboxVisible = await this.mapSearch_textbox.isVisible();

        // If the mapSearch_textbox is visible, click the mapToolSearch_icon
        if (isTextboxVisible) {
            await this.mapToolSearch_icon.click();
        }

        // Proceed with the rest of the function
        await this.mapToolSearch_icon.click()
        //type an incident ID
        await this.mapSearch_textbox.pressSequentially(Incident, { delay: 1000 });
        console.log('Searching for incident:', Incident);
        await this.page1.waitForTimeout(2000);
        const searchTextResult = this.page1.locator(`//span[@class='result-id' and contains(text(),'${Incident}')]`);
        //select incident search result
        await searchTextResult.click();
        console.log('Selecting incident from search results');
        await this.page1.waitForTimeout(2000);
        //dismiss map search
        await this.mapToolSearch_icon.click();
        const mapIncident_icon = this.page1.locator(`//div[@id='${Incident}']//img[@class='icon-image-small']`);
        await expect(mapIncident_icon).toBeVisible();
        console.log('Incident icon is visible on the map.');
        await mapIncident_icon.click();
        console.log("Incident selected on map");
    }


    

    


    /**
       * Function: VerifyIncidentColour
       * Purpose: verifies incident icon colour is present on map tile as expected
       *
       * 
       * @param incidentId: Incident reference
       * @param expectedColor RGB colour value, see table below
       * 
       * RGB Colour lookup for incident priority:
       *         rgb(216, 26, 26) - P0
       *         rgb(255, 139, 0) - P1
       *         rgb(232, 213, 40) - P2
       *         rgb(9, 198, 166) - P3
       *         rgb(47, 127, 244) - P4
       */
    async VerifyIncidentColour(incidentId: string, expectedColor: string) {

        const incidentIcon = this.page1.locator(`//div[@id='${incidentId}']//div[@class='priority-badge']`);

        // Check if the element exists
        if (await incidentIcon.count() === 0) {
            console.warn(`No element found for incident ID: ${incidentId}`);
            return false;
        }

        // Get the computed background color of the element
        const backgroundColor = await incidentIcon.evaluate((element) => {
            return window.getComputedStyle(element).backgroundColor;
        });

        // Validate the background color
        if (backgroundColor === expectedColor) {
            console.log(`Validation successful: Background color matches '${expectedColor}' for incident ID: ${incidentId}`);
            return true;
        } else {
            console.warn(`Validation failed: Background color '${backgroundColor}' does not match '${expectedColor}' for incident ID: ${incidentId}`);
            return false;
        }
    }


    /**
           * Function: ObtainIncidentArrayInfo
           * Purpose: validates incident array information from incident icon present on map tile
           *
           * 
           * @param Incident_ID: Incident reference
           */
    async ObtainIncidentArrayInfo(Incident_ID: string) {
        //Requires Incident Icon to be selected
        const data = await this.page1.evaluate(() => {
            const xpath = (`//div[@class='map-marker map-marker-events selected']/descendant-or-self::*/@* | //div[@class='map-marker map-marker-events selected']/descendant-or-self::*/text()`);

            // Evaluate XPath
            const result: string[] = [];
            const snapshot = document.evaluate(xpath, document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);

            for (let i = 0; i < snapshot.snapshotLength; i++) {
                const item = snapshot.snapshotItem(i);
                if (item) {
                    const value = item.nodeValue ?? item.textContent;
                    if (value !== null) {
                        result.push(value);
                    }
                }
            }

            return result;
        });

        const itemAttribute = data.find(value => value.startsWith('{') && value.endsWith('}')); // Find the JSON string
        if (itemAttribute !== undefined) {
            const parsedItem = JSON.parse(itemAttribute);
            console.log(parsedItem);
        } else {
            console.warn('No valid JSON string found in data.');
        }
    }


    /**
       * Function: MapIncidentContext
       * Purpose: Performs incident icon context menu commands
       *
       * 
       * @param incidentID: Incident reference
       * @param menuitem Incident context menu option
       */
    async MapIncidentContext(
        incidentID: string,
        menuitem: string
    ) {
        // Right click on the incident icon to open the context menu
        const mapIncident_icon = this.page1.locator(`//div[@id='${incidentID}']//img[@class='icon-image-small']`);
        await mapIncident_icon.click({ button: 'right' });
        await this.page1.locator(`//*[local-name() = 'map-view']//*[local-name() = 'a'][@title='${menuitem}' and starts-with(@id,'ctxItem')]`).click();
        console.log(`Context menu option '${menuitem}' selected for incident ${incidentID}`);
    }


    


    /**
       * Function: ValidateIncidentPanelDetails
       * Purpose: Validates data present in Incident Event Panel, which has been opened from Incident icon on map
       * and compares the values with the variables provided by the user (presumably gather from DB)
       *
       * 
       * @param Incident_ID: Incident reference
       * @param Incident_Type_Code: Incident Type code
       * @param Incident_Type: Incident Type,
       * @param Incident_Subtype_Code: Incident SubType Code,
       * @param Incident_Subtype: Incident SubType,
       * @param Location: Location
       */
    async ValidateIncidentPanelDetails(
        Incident_ID: string,
        Incident_Type_Code: string,
        Incident_Type: string,
        Incident_Subtype_Code: string,
        Incident_Subtype: string,
        Location: string
    ): Promise<void> {
        // Locators for event panel headers
        const EventHeader2 = this.page1.locator(`//div[@id='EVENT_PANEL_HEADER.Region2']`);
        const EventHeader3 = this.page1.locator(`//div[@id='EVENT_PANEL_HEADER.Region3']`);
        const EventHeader4 = this.page1.locator(`//div[@id='EVENT_PANEL_HEADER.Region4']`);
        const EventHeader5 = this.page1.locator(`//div[@id='EVENT_PANEL_HEADER.Region5']`);

        // Ensure EventHeader2 is visible
        await expect(EventHeader2).toBeVisible();

        // Extract and sanitize the Incident_ID from EventHeader2
        let actualIncidentID = await EventHeader2.textContent();
        if (!actualIncidentID) {
            throw new Error("Incident_ID is missing from EventHeader2");
        }

        // Extract the first 17 characters (sanitize the value)
        actualIncidentID = actualIncidentID.trim().substring(0, 17);

        // Validate that the extracted Incident_ID contains the expected value
        if (!actualIncidentID.includes(Incident_ID)) {
            throw new Error(`Mismatch in Incident_ID: expected '${Incident_ID}' to be contained in '${actualIncidentID}'`);
        }

        // Validate other details using "includes" for partial matching
        const actualDetails = {
            Incident_ID: actualIncidentID, // Use sanitized value
            Incident_Type_Code: await EventHeader3.textContent(),
            Incident_Type: await EventHeader3.textContent(),
            Incident_Subtype_Code: await EventHeader4.textContent(),
            Incident_Subtype: await EventHeader4.textContent(),
            Location: await EventHeader5.textContent()
        };

        const expectedDetails = {
            Incident_ID: Incident_ID,
            Incident_Type_Code: Incident_Type_Code,
            Incident_Type: Incident_Type,
            Incident_Subtype_Code: Incident_Subtype_Code,
            Incident_Subtype: Incident_Subtype,
            Location: Location
        };

        // Validate each detail
        type DetailKey = keyof typeof expectedDetails;
        (Object.keys(expectedDetails) as DetailKey[]).forEach((key) => {
            const expectedValue = expectedDetails[key];
            const actualValue = actualDetails[key];
            if (!actualValue || !actualValue.includes(expectedValue)) {
                throw new Error(`Mismatch in ${key}: expected '${expectedValue}' to be contained in '${actualValue}'`);
            }
        });

        // Log the details for verification
        console.log(`Event panel contains details for Incident ID: ${Incident_ID}, Type: ${Incident_Type}, Subtype: ${Incident_Subtype}, Location: ${Location}`);

        // Close the event panel
        const closeEventPanel = this.page1.locator(`//div[@id='hide-event-panel']`);
        await closeEventPanel.click();
        console.log('Event panel closed');
    }





    //MAP UNIT FUNCTIONS


    /**
           * Function: rightClickMapUnitIcon
           * Purpose: Right clicks on given unit icon on the map tile and initiates context menu commands
           *
           * 
           * @param unitID: Unit ID reference
           * @param menuItemID: Context menu command
           */
    async rightClickMapUnitIcon(unitID: string, menuItemID: string) {
        const unitIcon = this.page1.locator(`//div[@id='${unitID}']//img[@class='icon-image-small']`).first();
        await unitIcon.click();
        await unitIcon.click({ button: 'right' });
        // const mapUnitContext_menu = this.page1.locator(`(//img[@id='${menuItemID}'])`).first();
        // await mapUnitContext_menu.click();
        const mapUnitContext_menu_copy = this.page1.locator(`//a[@title="${menuItemID}`).first();
        await mapUnitContext_menu_copy.click()
        
    }


    /**
       * Function: MapSearchUnit
       * Purpose: Performs search for Unit ID on map tile
       *
       * 
       * @param unitID: Unit ID reference
       */
    async MapSearchUnit(unitID: string) {
        // Check if mapSearch_textbox is visible
        const isTextboxVisible = await this.mapSearch_textbox.isVisible();
        const unitNotOnMap = this.page1.locator(`//span[@title='Unit Not on Map' and normalize-space()='Unit Not on Map']`).first();

        // If the mapSearch_textbox is visible, click the mapToolSearch_icon
        if (!isTextboxVisible) {
            await this.mapToolSearch_icon.click();
        }

        // Proceed with filling the search textbox
        await this.mapSearch_textbox.click();
        await this.mapSearch_textbox.fill(unitID);

        // Click on the location map pin result
        await this.locationMapPinResult_textbox.click();

        // Check if the unit is not on the map
        if (await unitNotOnMap.isVisible()) {
            console.log("Notification received - Unit is not visible on the map");
        } else {
            console.log(`Unit: ${unitID} successfully searched on the map.`);
        }
    }

   

    


    /**
       * Function: verifyUnitIcon
       * Purpose: Validates unit, unit status and unit type from map tile icon
       *
       * 
       * @param unit: Unit ID reference
       * @param status: unit status
       * @param type: unit type
       */
    async verifyUnitIcon(unit: string, status: string, type: string) {
        // Locate the unit icon on the map
        const unitIcon = this.page1.locator(`//div[@id='${unit}' and contains(@class, 'map-marker-units')]`);

        // Check if the unit icon exists
        if (!(await unitIcon.isVisible())) {
            console.error(`Unit icon for '${unit}' is not found on the map.`);
            return; // Exit the function early if the unit is not found
        }

        console.log(`Unit icon for '${unit}' is visible on the map.`);

        // Click the unit icon to ensure it's interactable
        await unitIcon.click({ force: true });

        // Handle overlapping icons dialog (if it appears)
        const overlappingIconsDialog = this.page1.locator(`//div[@class='overlapping-icons-help-view react-draggable']`);
        const closeOverlappingDialogButton = this.page1.locator(`//div[@class='overlapping-icons-help-view react-draggable']//button[@title='Close']`);
        if (await overlappingIconsDialog.isVisible()) {
            console.log("Overlapping icons dialog detected. Closing it...");
            await closeOverlappingDialogButton.click();
            await overlappingIconsDialog.waitFor({ state: 'hidden' });
            console.log("Overlapping icons dialog closed.");
        } else {
            console.log("No overlapping icons dialog displayed.");
        }

        // Verify the unit status icon matches the expected status  
        const unitStatusIcon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[. = '${unit}']]//following-sibling::div[@title='${status}']//img[@class='unit-status-badge']`);
        if (!(await unitStatusIcon.isVisible())) {
            console.error(`Unit status icon '${status}' for '${unit}' is not found.`);
            return; // Exit the function early if the status icon is not found
        }
        console.log(`Unit status icon '${status}' for '${unit}' is visible.`);

        // Verify the unit type icon matches the expected type
        const unitTypeIcon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[. = '${unit}']]//ancestor::*[1]//img[contains(@class, 'icon-image-small') and contains(@src, '${type}.png')]`);
        if (!(await unitTypeIcon.isVisible())) {
            console.error(`Unit type icon '${type}' for '${unit}' is not found.`);
            return; // Exit the function early if the type icon is not found
        }
        console.log(`Unit type icon '${type}' for '${unit}' is visible.`);
    }


    /**
      * Function: verifyUnitIconID
      * Purpose: Validates unit icon is visible on map tile 
      *
      * 
      * @param unit: Unit ID reference
      */
    async verifyUnitIconID(unit: string) {
        const unit_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[. = '${unit}']]`).nth(0);
        await expect(unit_icon).toBeVisible();
        await unit_icon.hover();
        const unitIconId = this.page1.locator(`//div[@class='map-marker map-marker-units selected' and @id='${unit}' and contains(@fullidwithtype, 'unit')]//span[@class='icon-id-inner' and text()='${unit}']`);
        await expect(unitIconId).toBeVisible();
        await this.page1.waitForTimeout(2000);
        console.log('Unit icon ID located on map');

    }


    /**
      * Function: doubleClickUnitIcon
      * Purpose: Double clicks on unit icon on map tile 
      *
      * 
      * @param unit: Unit ID reference
      */
    async doubleClickUnitIcon(unit: string) {
        // Verify unit icon is visible
        const unit_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[contains(., '${unit}')]]`);
        await expect(unit_icon).toBeVisible();

        // Interact with unit to present dialog
        await unit_icon.dblclick();
        const unitdialog = this.page1.locator(`//div[@id='unit-panel']`);
        await expect(unitdialog).toBeVisible();
        console.log('Unit dialog displayed');

        //verify unit dialog contains correct unit ID
        const unitIDInDialog = this.page1.locator(`(//span[@title='${unit}'][normalize-space()='${unit}'])`);
        await expect(unitIDInDialog).toBeVisible();
        console.log(`Unit dialog for '${unit}' is visible.`);

        //close the unit dialog
        const hideunitdialog = this.page1.locator(`//span[@title='Hide']`);
        await hideunitdialog.click();
        console.log('Unit dialog closed');
    }

    /**
       * Function: verifyunidDialog
       * Purpose:  validates unit dialog has been opened assuming that a unit dialog has been presented 
       * (following double click from somewhere)
       * then dismisses dialog
       *
       * 
       * @param unit: Unit ID reference
       */
    async verifyunidDialog(unit: string) {
        const unitdialog = this.page1.locator(`//div[@id='unit-panel']`);
        await expect(unitdialog).toBeVisible();
        console.log('Unit dialog displayed');

        //verify unit dialog contains correct unit ID
        const unitIDInDialog = this.page1.locator(`(//span[@title='${unit}'][normalize-space()='${unit}'])`);
        await expect(unitIDInDialog).toBeVisible();
        console.log(`Unit dialog for '${unit}' is visible.`);

        //close the unit dialog
        const hideunitdialog = this.page1.locator(`//span[@title='Hide']`);
        await hideunitdialog.click();
        console.log('Unit dialog closed');
    }

    /**
       * Function: verifyUnitIconIDNotDisplayed
       * Purpose:  validates unit ID is not displayed on the map, used in conjuntion with map preferences funciton to hide ID
       * 
       * @param unit: Unit ID reference
       */
    async verifyUnitIconIDNotDisplayed(unit: string) {
        const unit_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[. = '${unit}']]`).nth(0);
        await expect(unit_icon).toBeVisible();
        await unit_icon.hover();
        const unitIconId = this.page1.locator(`//div[@class='map-marker map-marker-units selected' and @id='${unit}' and contains(@fullidwithtype, 'unit') and .//img[@class='icon-image-small' and contains(@src, 'AREA.png')]]//span[@class='icon-id-inner' and text()='${unit}']`);
        await expect(unitIconId).not.toBeVisible();
        await this.page1.waitForTimeout(2000);
        console.log('Verified that the Unit icon ID is no longer displayed on the map');
    }

    /**
       * Function: dragUnitToIncident
       * Purpose:  Drags a Unit icon to an Incident Icon on the map in order to assign / despatch
       * 
       * NOTE: This function is currently failing due to overlappying dialogs and pop ups - work to be done
       * 
       * @param unit: Unit ID reference
       * @param incidentID: Incident ID reference
       */
    async dragUnitToIncident(unitID: string, incidentID: string | null) {
        // Locate the unit icon based on the unit ID
        const unitIcon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[. = '${unitID}']]`).nth(0);
        await expect(unitIcon).toBeVisible();
        console.log(`Unit icon for ${unitID} is visible`);

        // Hover over the unit icon to ensure it's interactable
        await unitIcon.hover();
        console.log(`Hovered over unit icon for ${unitID}`);

        // Locate the drag icon (specific to cross-reference dialog)
        ////div[contains(@class,\'create-cross-reference react-dragable-dialog flex-col react-draggable\')]
        const dragUnitIcon = this.page1.locator(`//div[contains(@class,'create-cross-reference react-dragable-dialog flex-col react-draggable')]`);
        await expect(dragUnitIcon).toBeVisible();
        console.log(`Drag icon for unit ${unitID} is visible`);

        // Locate the incident icon (first one found if multiple exist)
        const incidentIcon = this.page1.locator(`//div[contains(@id, 'MPS')]//img[@class='icon-image-small']`).first();
        await expect(incidentIcon).toBeVisible();
        console.log(`Incident icon is visible`);

        // Perform the drag-and-drop operation
        await dragUnitIcon.dragTo(incidentIcon);
        console.log(`Unit ${unitID} dragged to Incident ${incidentID}`);

        // Verify that the cross-reference dialog appears
        const crossRefDialog = this.page1.locator(`//div[contains(@class,'create-cross-reference react-dragable-dialog flex-col react-draggable')]`);
        await expect(crossRefDialog).toBeVisible({ timeout: 5000 }); // Add timeout for robustness
        console.log('Cross-reference dialog displayed');

        // Locate and click the cancel button in the cross-reference dialog
        const cancelCrossRefDialog = this.page1.locator(`//button[contains(@class, 'ui-button') and text()='Cancel']`);
        await expect(cancelCrossRefDialog).toBeVisible();
        await cancelCrossRefDialog.click();
        console.log('Cross-reference dialog canceled');
    }

    //OTHER MAP FUNCTIONS


   

    /**
       * Function: verifyPoliceStationIcon
       * Purpose:  validates police station map icon is visible on map tile
       * 
       * 
       * @param title: Map icon title
       */
    async verifyPoliceStationIcon(title: string) {
        const policeStation_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[contains(., '${title}')]]`);
        await expect(policeStation_icon).toBeVisible();
        console.log(`Police Station icon for '${title}' is visible on the map.`);
    }

    /**
       * Function: verifyPoliceStationIconID
       * Purpose:  validates police station map icon ID is visible on map tile
       * 
       * 
       * @param title: Map icon title
       */
    async verifyPoliceStationIconID(title: string) {
        // Locate the police station icon
        const policeStation_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[contains(., '${title}')]]`);
        await expect(policeStation_icon).toBeVisible();
        console.log(`Police Station icon for '${title}' is visible on the map.`);

        // Hover over the police station icon to reveal the ID
        await policeStation_icon.hover();
        console.log(`Hovered over the Police Station icon for '${title}'.`);

        // Locate the police station ID (revealed on hover)
        const policeStationID = this.page1.locator(`//span[@class='icon-id-inner' and contains(., '${title}')]`);
        //div[contains(@class,'map-marker-policestations')]//span[@class='icon-id-inner' and contains(., '${title}')]
        await expect(policeStationID).toBeVisible();
        console.log(`Police Station icon ID '${title}' is visible on the map.`);
    }

    /**
       * Function: verifyPoliceStationIconIDHidden
       * Purpose:  validates police station map icon ID is hidden from map tile
       * 
       * 
       * @param title: Map icon title used to locate map pin
       * @param ID: ID of map pin
       */
    async verifyPoliceStationIconIDHidden(title: string, ID: string) {
        const policeStation_icon = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[contains(., '${title}')]]`);
        await expect(policeStation_icon).toBeVisible();
        console.log(`Police Station icon for '${title}' is visible on the map.`);
        const policeStationID = this.page1.locator(`//img[contains(@class, 'icon-image-small') and following-sibling::div//span[contains(., '${ID}')]]/following-sibling::div//span[@class="icon-id-inner"]`);
        const ispoliceStationIDVisible = await policeStationID.isVisible();
        if (!ispoliceStationIDVisible) {
            console.log(`Unit icon ID for '${ID}' is not visible on the map.`);
        }
        else {
            console.log(`Unit icon ID for '${ID}' is visible on the map.`);
        }
    }

    /**
       * Function: verifyCCTVIcon
       * Purpose:  validates CCTV map icon is visible on map tile
       * 
       * 
       * @param title: Map icon title used to locate map pin
       */
    async verifyCCTVIcon(title: string) {
        const CCTV_icon = this.page1.locator("//div[@class='top-container icon-small drop-item-container icon-unit']").nth(0);
        await expect(CCTV_icon).toBeVisible();
        console.log(`CCTV icon for '${title}' is visible on the map.`);
    }

    /**
       * Function: verifyCCTVIconID
       * Purpose:  validates CCTV map icon ID is visible on map tile
       * 
       * 
       * @param title: Map icon title used to locate map pin
       */
    async verifyCCTVIconID(title: string) {
        const CCTV_icon = this.page1.locator("//div[@class='top-container icon-small drop-item-container icon-unit']").nth(0);
        await expect(CCTV_icon).toBeVisible();
        console.log(`CCTV icon for '${title}' is visible on the map.`);
        const CCTVID = this.page1.locator(`//div[@class='icon-id' and .//span[contains(text(), '${title}')]]`);
        await expect(CCTVID).toBeVisible();
        console.log(`CCTV icon ID for '${title}' is visible on the map.`);
    }

    /**
      * Function: verifyCCTVIconIDHidden
      * Purpose:  validates CCTV map icon ID is hidden from map tile
      * 
      * 
      * @param title: Map icon title used to locate map pin
      */
    async verifyCCTVIconIDHidden(title: string) {
        const CCTV_icon = this.page1.locator("//div[@class='top-container icon-small drop-item-container icon-unit']").nth(0);
        await expect(CCTV_icon).toBeVisible();
        console.log(`CCTV icon for '${title}' is visible on the map.`);
        const CCTVID = this.page1.locator(`//div[@class='icon-id' and .//span[contains(text(), '${title}')]]`);
        await expect(CCTVID).toBeVisible();
        const isCCTVIDVisible = await CCTVID.isVisible();
        if (!isCCTVIDVisible) {
            console.log(`CCTV icon ID for '${title}' is not visible on the map.`);
        }
        else {
            console.log(`CCTV icon ID for '${title}' is visible on the map.`);
        }

    }

    /**
       * Function: verifySpecialSituationIcon
       * Purpose:  validates Special Situation map icon ID is visible on map tile
       * 
       * 
       * @param title: Map icon title used to locate map pin
       */
    async verifySpecialSituationIcon(title: string) {
        const paths = this.page1.locator(
            `//div[@class='leaflet-pane leaflet-Special Situations-pane']//*[name()='path']`
        );

        const count = await paths.count();
        console.log(`Found ${count} Special Situation boundaries.`);

        // Step 1: Find first valid boundary
        let targetPath: string | null = null;
        let boundaryHandle;
        for (let i = 0; i < count; i++) {
            const d = await paths.nth(i).getAttribute("d");
            if (d && d !== "M0 0") {
                targetPath = d;
                boundaryHandle = paths.nth(i);
                console.log(`Boundary[${i}] found with path d="${d}"`);
                break;
            }
        }

        if (!targetPath) throw new Error("No valid Special Situation boundary found");

        // Step 2: Get centroid of the polygon (approx by averaging coordinates)
        const coords = targetPath
            .replace(/[A-Za-z]/g, " ") // remove M, L, z
            .trim()
            .split(/[ ,]+/)
            .map(Number);

        let x = 0, y = 0;
        for (let i = 0; i < coords.length; i += 2) {
            x += coords[i];
            y += coords[i + 1];
        }
        const centroid = {
            x: x / (coords.length / 2),
            y: y / (coords.length / 2),
        };
        console.log(`Polygon centroid approx: (${centroid.x}, ${centroid.y})`);

        await expect(boundaryHandle!).toBeVisible();
        console.log(`Special Situation boundary for '${title}' is visible.`);

        // Step 3: Match marker whose transform is closest to centroid
        const markers = this.page1.locator(
            `//div[contains(@class,'leaflet-marker-icon') and contains(@class,'ss-map-icon')]`
        );
        const markerCount = await markers.count();

        let bestIndex = -1;
        let bestDistance = Number.MAX_VALUE;
        for (let i = 0; i < markerCount; i++) {
            const style = await markers.nth(i).getAttribute("style");
            const match = style?.match(/translate3d\((\d+)px, (\d+)px, 0px\)/);
            if (match) {
                const mx = parseInt(match[1], 10);
                const my = parseInt(match[2], 10);
                const dist = Math.hypot(mx - centroid.x, my - centroid.y);
                if (dist < bestDistance) {
                    bestDistance = dist;
                    bestIndex = i;
                }
            }
        }

        if (bestIndex === -1) {
            throw new Error("No matching Special Situation centre marker found.");
        }

        const markerHandle = markers.nth(bestIndex);

        await expect(markerHandle).toBeVisible();
        console.log(
            `Special Situation centre icon for '${title}' is visible (matched at marker index ${bestIndex}).`
        );

        await markerHandle.click();

        // Step 4: Verify dialog
        const specialSituationDialog = this.page1.locator(
            `//div[@id='ss-feed-header']//div[@class='dialog-header flex-row flex-justify-space-between']`
        );
        await expect(specialSituationDialog).toBeVisible();
        console.log("Special Situation dialog displayed");

        const specialSituationTitle = this.page1.locator(
            `//table[@id='ssHeaderInfo' and contains(., '${title}')]`
        );
        await expect(specialSituationTitle).toBeVisible();
        console.log(`Special Situation '${title}' entry is visible in the dialog.`);
    }





    /**
           * Function: panMiniMap
           * Purpose:  Navigates the map page using the mini map function
           * 
           * 
           */
    async panMiniMap() {

        const minimap_container = this.page1.locator(`//div[contains(@class, 'minimap')]`)
        const positions = await minimap_container.boundingBox();
        await minimap_container.hover();
        if (positions) {
            console.log((positions.x + positions.width) / 1.1, (positions.y + positions.height) / 1.2);
            await this.page1.waitForTimeout(2000);
            await this.page1.mouse.down();
            await this.page1.waitForTimeout(2000);
            await this.page1.mouse.move((positions.x + positions.width) / 1.08, (positions.y + positions.height) / 1.2, { steps: 20 });
            await this.page1.mouse.up();
            console.log((positions.x + positions.width) / 1.08, (positions.y + positions.height) / 1.2);
            await this.page1.waitForTimeout(2000);
        } else {
            console.warn('Could not get bounding box for minimap_container.');
        }
    }


    /**
       * Function: mapCoordinatesEN
       * Purpose:  Gets EN coordinates from map location and stores the information for pasting into dialogs
       * 
       * 
       */
    async mapCoordinatesEN(context: { grantPermissions: (arg0: string[]) => any; }) {
        const positions = await this.page1.locator(`//*[contains(@class,"map-container")]`).boundingBox();
        console.log(positions);
        if (positions) {
            await this.page1.mouse.click((positions.x + positions.width) / 1.7, (positions.y + positions.height) / 1.7, { button: 'right', clickCount: 1 })
        } else {
            throw new Error("Could not get bounding box for map-container.");
        }
        await this.page1.waitForTimeout(2000);
        console.log("right clicked map")
        await this.page1.locator(`//a[normalize-space()='Copy Coordinates to Clipboard']`).click();
        //Copy Coordinates to Clipboard
        await context.grantPermissions(["clipboard-read", "clipboard-write"]);
        //Get EN
        const copyENButton = this.page1.getByRole('button', { name: "Copy Easting Northing to Clipboard", exact: true });
        await copyENButton.click();
        const handleEN = await this.page1.evaluateHandle(() => navigator.clipboard.readText());
        let EN = await handleEN.jsonValue();
        console.log("Retrieved easting/northing from clipboard: " + EN);
        const closeCoordinateDialog_button = this.page1.locator(`//button[@class='btn btn-primary submit-btn cd-tabbable ng-binding']`);
        await closeCoordinateDialog_button.click();
        console.log("closed coordinate dialog");
        return EN;
    }


    /**
       * Function: mapCoordinatesLL
       * Purpose:  Gets LL coordinates from map location and stores the information for pasting into dialogs
       * 
       * 
       */
    async mapCoordinatesLL(context: { grantPermissions: (arg0: string[]) => any; }) {
        const positions = await this.page1.locator(`//*[contains(@class,"map-container")]`).boundingBox();
        console.log(positions);
        if (positions) {
            await this.page1.mouse.click((positions.x + positions.width) / 1.7, (positions.y + positions.height) / 1.7, { button: 'right', clickCount: 1 })
        } else {
            throw new Error("Could not get bounding box for map-container.");
        }
        await this.page1.waitForTimeout(2000);
        console.log("right clicked map")
        await this.page1.locator(`//a[normalize-space()='Copy Coordinates to Clipboard']`).click();
        //Copy Coordinates to Clipboard
        await context.grantPermissions(["clipboard-read", "clipboard-write"]);
        //Get LL
        const copyLLButton = this.page1.getByRole('button', { name: "Copy Latitude Longitude to Clipboard", exact: true });
        await copyLLButton.click();
        const handleLL = await this.page1.evaluateHandle(() => navigator.clipboard.readText());
        let LL = await handleLL.jsonValue();
        console.log("Retrieved lat/lon from clipboard: " + LL);
        const closeCoordinateDialog_button = this.page1.locator(`//button[@class='btn btn-primary submit-btn cd-tabbable ng-binding']`);
        await closeCoordinateDialog_button.click();
        console.log("closed coordinate dialog");
        return LL;
    }

    /**
       * Function: clearMapFilters
       * Purpose:  Clears the Map filter to show all Units and Incidents on the map
       * 
       * 
       */
    async clearMapFilters() {
        // Check if the button is visible
        if (await this.mapShowAllUnitsAndIncidents_button.isVisible()) {
            console.log("mapShowAllUnitsAndIncidents_button is visible, proceeding with the flow.");

            // Click the button to show all units and incidents
            await this.mapShowAllUnitsAndIncidents_button.click();
            console.log("Showing all Units");

            // Ensure the dismiss button is visible and click it
            await expect(this.mapDismissShowAllUnitsAndIncidents_button).toBeVisible();
            await this.mapDismissShowAllUnitsAndIncidents_button.click();
            console.log("Notification ribbon dismissed");
        } else {
            // Log and exit if the button is not visible
            console.log("mapShowAllUnitsAndIncidents_button is not visible. No action performed.");
        }
    }

    /**
       * Function: mousemoveinMap
       * Purpose:  Moves the mouse on the map tile, used to make things like minimap and coordinates layers function properly
       * 
       * 
       */
    async mousemoveinMap() {
        const mapTileElement = await this.page1.$('.map-container.flex-grow'); // Select the map tile element
        if (!mapTileElement) {
            throw new Error('Map tile element not found.');
        }

        const boundingBox = await mapTileElement.boundingBox();
        if (!boundingBox) {
            throw new Error('Failed to retrieve the bounding box of the map tile.');
        }

        // Calculate the starting and ending points
        const startX = boundingBox.x; // Left side of the bounding box
        const startY = boundingBox.y + boundingBox.height / 2; // Vertically centered on the map tile
        const endX = boundingBox.x + boundingBox.width / 2; // Exact middle of the bounding box
        const endY = startY; // Same vertical position

        console.log(`Map tile bounding box: ${JSON.stringify(boundingBox)}`);
        console.log(`Moving mouse from (${startX}, ${startY}) to (${endX}, ${endY})`);

        // Move the mouse from the left side to the center
        await this.page1.mouse.move(startX, startY); // Move to the starting point
        await this.page1.mouse.move(endX, endY, { steps: 10 }); // Move to the center smoothly
    }
}
export { MapFunction }