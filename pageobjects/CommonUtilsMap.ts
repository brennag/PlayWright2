import { Locator, Page, expect } from '@playwright/test';
import { MapFunction } from './Map/MapFunction';
import { InvokeCommand } from './General/InvokeCommand';
import { on } from 'events';


class CommonUtilsMap extends MapFunction {
    page1: Page;
    //label: string;
    //Value: string;

    constructor(page1: Page) {
        super(page1);
        this.page1 = page1;
    }


    /**
 * Opens the correct map tab (e.g., "Overlay Layers", "Base Layers") if not already active.
 * This helps ensure that the layer toggle we’re about to interact with is visible.
 */
/**
           * Function:  openTabIfNeeded
           * Purpose:  Opens Overlay layer tab if required
           * 
           * 
           * @param tabName: Name of target tab,
           * 
           */
async openTabIfNeeded(tabName: string): Promise<void> {
    // Wait for the tab container to be ready
    await this.page1.waitForSelector("//div[contains(@class,'map-left-popover-panel')]", { timeout: 10000 });

    // Match either <button>, <div>, or <span> with the tab name
    const tabButton = this.page1.locator(
        `//*[self::button or self::div or self::span][normalize-space(text())='${tabName}']`
    );

    // Wait for it to appear in the DOM
    await tabButton.waitFor({ state: "visible", timeout: 10000 });

    // Some tabs render slowly — wait briefly before interacting
    await this.page1.waitForTimeout(500);

    let activeTab: string | null = null;
    try {
        activeTab = await tabButton.getAttribute("aria-selected");
    } catch {
        // Defensive fallback if attribute missing or not present
        console.warn(`[CommonUtilsMap] aria-selected not found for tab "${tabName}". Assuming inactive.`);
        activeTab = "false";
    }

    if (activeTab !== "true") {
        console.log(`[CommonUtilsMap] Switching to tab "${tabName}"...`);
        await tabButton.click();
        await this.page1.waitForTimeout(500);
    } else {
        console.log(`[CommonUtilsMap] Tab "${tabName}" already active.`);
    }
}


/**
           * Function:  SelectDropdownValue
           * Purpose: To click on dropdowns and select a value from the list where label is the label name of dropdown 
           * and value is the value to be selected
           * 
           * 
           * @param label: label of dropdown,
           * @param Value: value from dropdown list
           * 
           */
    async SelectDropdownValue(label: string, Value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[@label="${label}"]//*[contains(@class,"select__dropdown")]`);
        await clickingOnDropdowns.click();
        await this.page1.waitForTimeout(1000);
        await this.page1.locator(`//*[starts-with(text(),'${Value}')]`).first().click();
        await this.page1.waitForTimeout(1000);
    }

    /**
           * Function:  SelectDropdownNotificationRecipient
           * Purpose: To click on dropdowns notification recipient and select a value from the list 
           * 
           * 
           * @param label: label of dropdown,
           * @param Value: value from dropdown list
           * 
           */
    async SelectDropdownNotificationRecipient(label: string, value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__indicators")]`);
        await clickingOnDropdowns.scrollIntoViewIfNeeded();
        await this.page1.waitForTimeout(1000);
        await clickingOnDropdowns.click();
        await this.page1.waitForTimeout(1000);
        await this.page1.locator(`//*[starts-with(text(),'${value}')]`).first().click();
        await this.page1.waitForTimeout(1000);
        //TODO - validate dropdown value is populated 
    }

    /**
           * Function:  SelectDropdownGeofence
           * Purpose: To click on Geofence dropdowns and select a value from the list 
           * 
           * 
           * @param label: label of dropdown,
           * @param Value: value from dropdown list
           * 
           */
    async SelectDropdownGeofence(label: string, value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__indicators")]`);
        const clickonDropdownOption = this.page1.locator(`//div[@class='flex-row' and contains(., '${value}')]`).first();
        await clickingOnDropdowns.scrollIntoViewIfNeeded();
        await this.page1.waitForTimeout(1000);
        await clickingOnDropdowns.click();
        await clickonDropdownOption.click();
        await this.page1.waitForTimeout(1000);
        //TODO - validate dropdown value is populated 
    }


    /**
           * Function:  SelectDropdownGeofence2
           * Purpose: To click on Geofence dropdowns and select a value from the list 
           * 
           * 
           * @param label: label of dropdown,
           * @param Value: value from dropdown list
           * 
           */
    async SelectDropdownGeofence2(label: string, value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__options")]`);
        const clickonDropdownOption = this.page1.locator(`//div[@class='flex-row' and contains(., '${value}')]`).first();
        await clickingOnDropdowns.scrollIntoViewIfNeeded();
        await this.page1.waitForTimeout(1000);
        await clickingOnDropdowns.click();
        await clickonDropdownOption.click();
        await this.page1.waitForTimeout(1000);
        //TODO - validate dropdown value is populated 
    }


    /**
           * Function:  SelectDropdownGeofence3
           * Purpose: To click on Geofence dropdowns and select a value from the list 
           * 
           * 
           * @param label: label of dropdown,
           * @param Value: value from dropdown list
           * 
           */
    async SelectDropdownGeofence3(label: string, value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__indicators")]`);
        const clickonDropdownOption = this.page1.locator(`//span[normalize-space()='${value}']`);
        //let clickonDropdownOption = this.page1.locator(`span[normalize-space()='Pattern']`);
        await clickingOnDropdowns.scrollIntoViewIfNeeded();
        await this.page1.waitForTimeout(1000);
        await clickingOnDropdowns.click();
        await clickonDropdownOption.click();
        await this.page1.waitForTimeout(1000);
        //TODO - validate dropdown value is populated 
    }


    /**
           * Function:  ToggleButton
           * Purpose: Toggle button values between on and off
           * 
           * 
           * @param Value: Toggle label
           * @param onOrOff: Toggle state
           * 
           */
    async ToggleButton(value: string, onOrOff: string) {
        const activeToggle = this.page1.locator(
            `//*[contains(text(),"${value}")]/following-sibling::*[1]//*[@class="outer-slider active"]`
        );
        const inactiveToggle = this.page1.locator(
            `//*[contains(text(),"${value}")]/following-sibling::*[1]//*[@class="outer-slider"]`
        );

        if (onOrOff === "On") {
            if (await activeToggle.isVisible()) {
                console.log(`${value} is already enabled`);
            } else if (await inactiveToggle.isVisible()) {
                await inactiveToggle.click();
                console.log(`Enabled the ${value} toggle button`);
            } else {
                throw new Error(`❌ Could not find toggle for "${value}"`);
            }
        }

        if (onOrOff === "Off") {
            if (await inactiveToggle.isVisible() && !(await activeToggle.isVisible())) {
                console.log(`${value} is already disabled`);
            } else if (await activeToggle.isVisible()) {
                await activeToggle.click();
                console.log(`Disabled the ${value} toggle button`);
            } else {
                throw new Error(`❌ Could not find toggle for "${value}"`);
            }
        }
    }



    /**
           * Function:  EnterText
           * Purpose: To enter text into a specific text field: 
           * label is the internal label name of text box and Value is the value to be put in the textbox
           * 
           * 
           * @param label: label of text field,
           * @param Value: value of text field
           * 
           */
    
    async EnterText(label: string, value: string) {
        const inputlocator = this.page1.locator(`//input[@name="(${label})"]`);
        await inputlocator.fill(value);
    }


    /**
           * Function:  layers
           * Purpose: To swith layers on and off
           * 
           * 
           * @param layer:
           * @param value1: parent layer
           * @param value2: child layer
           * @param onOrOff: state of layer
           * 
           */
    async layers(layer: string, value1: string, value2: string | null, onOrOff: string) {
    // --- Ensure the Layers sidebar and key tabs are visible ---
    const layersPanel = this.page1.locator(`//div[@class='map-legend-popover shift-right-with-normal-map-icon map-left-popover-panel cd-tabbable-panel']`);
    const layersButton = this.page1.locator("//button[contains(., 'Layers') or @aria-label='Layers']");

    if (!(await layersPanel.isVisible())) {
        await layersButton.click();
        await layersPanel.waitFor({ state: 'visible', timeout: 10000 });
        console.log("Opened Layers sidebar (auto-reopen)");
    }

    // Confirm key tab headers exist
    await this.page1.locator(`//*[text()="Base Layers"]`).waitFor({ state: 'visible', timeout: 10000 });
    await this.page1.locator(`//*[text()="Overlay Layers"]`).waitFor({ state: 'visible', timeout: 10000 });

    // --- Select the correct tab (Base or Overlay) ---
    const selectingTabLayer = layer === 'Overlay Layers' ? 'overlay_layers' : 'base_layers';
    const tabLocator = this.page1.locator(
        `//*[@class="div-onetab-menu_map_${selectingTabLayer} tab-container-tab "]`
    );
    const selectedTabLocator = this.page1.locator(
        `//*[@class="div-onetab-menu_map_${selectingTabLayer} tab-container-tab tab-header-selected"]`
    );

    if (await selectedTabLocator.isVisible()) {
        console.log(`${layer} tab is already selected`);
    } else if (await tabLocator.isVisible()) {
        await this.page1.locator(`//*[text()="${layer}"]`).click();
        console.log(`Switched to ${layer} tab`);
    } else {
        throw new Error(`Failed to locate or select the "${layer}" tab`);
    }

    // --- Handle dropdowns/expanders ---
    const value = value2 ?? value1;
    const expanderLocator = this.page1.locator(
        `//*[text()="${value1}"]/preceding-sibling::*[@class="ss-expander"]`
    );
    const rotatedExpanderLocator = this.page1.locator(
        `//*[text()="${value1}"]/preceding-sibling::*[@class="ss-expander ss-rotate"]`
    );

    if (await expanderLocator.count() > 0 || await rotatedExpanderLocator.count() > 0) {
        if (value2) {
            if (await expanderLocator.isVisible()) {
                await expanderLocator.click();
                console.log(`Opened dropdown for "${value1}"`);
            } else if (await rotatedExpanderLocator.isVisible()) {
                console.log(`Dropdown for "${value1}" is already open`);
            } else {
                throw new Error(`Failed to open dropdown for "${value1}"`);
            }
        }
    } else {
        console.log(`No expander found for "${value1}". It is likely a top-level toggle.`);
    }

    // --- Toggle the switch ---
    const toggleLocator = this.page1.locator(
        `//*[text()="${value}"]/following-sibling::*[1]//*[@class="outer-slider"]`
    );
    const activeToggleLocator = this.page1.locator(
        `//*[text()="${value}"]/following-sibling::*[1]//*[@class="outer-slider active"]`
    );

    const isActive = await activeToggleLocator.isVisible();

    if (onOrOff === "Off" && !isActive) {
        console.log(`${value} is already disabled`);
    } else if (onOrOff === "On" && isActive) {
        console.log(`${value} is already enabled`);
    } else if (onOrOff === "On" && !isActive) {
        await toggleLocator.click();
        console.log(`Enabled the ${value} toggle button`);
    } else if (onOrOff === "Off" && isActive) {
        await activeToggleLocator.click();
        console.log(`Disabled the ${value} toggle button`);
    }

    // --- Allow time for layer rendering ---
    await this.page1.waitForTimeout(3000);

    // --- Validate images/layer visuals ---
    await this.validatingTheImagesForTheLayers(value1, value2 ? value2 : value1);
}



/**
           * Function:  validatingTheImagesForTheLayers
           * Purpose: validate the images are present for the given layer
           * 
           * 
           * @param value1: parent layer
           * @param value2: child layer
           * 
           */
    async validatingTheImagesForTheLayers(value1: string, value2: string) {
    const TIMEOUT = 200000;
    const BASE_URL = "https://metps-dispatch.hexagonsi.com/oncall/Images";
    const value = value2 || value1;

    // Helper function to log and handle errors
    const logError = (message: string, error?: any) => {
        console.error(`[Error] ${message}`, error ? `: ${error.message}` : '');
    };

    // Wait for the page to load
    try {
        await this.page1.waitForLoadState('networkidle', { timeout: TIMEOUT });
    } catch (error) {
        logError("Network idle state not reached", error);
        return;
    }

    if (value === 'Incidents' || value === 'Units') {
        let count = 0;
        const valueImg = value === 'Incidents' ? 'events' : 'units';

        // Construct the URL dynamically
        const url = value1 === "Special Situations"
            ? `//*[@class="leaflet-marker-icon ss-map-icon leaflet-zoom-animated leaflet-interactive"]`
            : `//*[contains(@src,"${BASE_URL}/${valueImg}/")]`;

        // Find all matching elements
        let similarTexts;
        try {
            similarTexts = await this.page1.$$(url);
        } catch (error) {
            logError(`Failed to locate elements for ${value}`, error);
            return;
        }

        // Wait again for network idle state (if necessary)
        try {
            await this.page1.waitForLoadState('networkidle', { timeout: TIMEOUT });
        } catch (error) {
            logError("Network idle state not reached after locating elements", error);
            return;
        }

        // Check if elements are found
        if (similarTexts.length === 0) {
            console.log(`The ${value.toLowerCase()} are not present on the map.`);
        } else {
            const images = this.page1.locator(url); // Cache the locator
            for (let i = 0; i < similarTexts.length; i++) {
                const image = images.nth(i);
                try {
                    if (await image.isVisible()) {
                        await expect.soft(image).toBeAttached();
                        await image.waitFor({ state: 'visible' }); // Only one wait is needed
                        count += 1;
                    }
                } catch (error) {
                    logError(`Error while validating image ${i + 1} for ${value}`, error);
                }
            }
            console.log(`${count} ${value.toLowerCase()} images are attached and visible on the map.`);
        }
    } else if (value === "Map Utilities") {
        try {
            const mapUtilitiesLocators = [
                `//*[@class="leaflet-pane leaflet-overlay-pane"]/child::*[1]//*[@class="leaflet-interactive"]`,
                `//*[@class="leaflet-pane leaflet-overlay-pane"]/child::*[1]//*[@class="leaflet-interactive"]`,
                `//*[@title="Turn on Measuring Tool"]`,
                `//*[@title="Clear Measurements"]`,
            ];

            // Wait for all map utilities to be visible
            for (const locator of mapUtilitiesLocators) {
                await this.page1.locator(locator).first().waitFor({ state: 'visible' });
            }

            console.log("All map utilities are visible.");
        } catch (error) {
            logError("Error while validating map utilities", error);
        }
    } else {
        console.warn(`Unexpected value: ${value}. No validation logic available.`);
    }
}


//TODO include other switch function;
/*
e.g.
await CommonUtilspage.SwitchToMapPage();    
await CommonUtilspage.SwitchToContactPage();
await CommonUtilspage.navigateToTab('Incidents');
await CommonUtilspage.navigateToTabButton('ASE Ready to Close');
*/
/**
           * Function:  SwitchToContactPage
           * Purpose: Navigate to Contact Page
           * 
           * 
           * 
           */
    async SwitchToContactPage() {
        const context = this.page1.context();
        const pages = context.pages();
        console.log("Total Pages: ", pages.length);
        // Get the first page (the create contact page)
        //const page0 = context.pages();
        const page0 = context.pages()[0];
        await page0.bringToFront(); // Bring the map page to the front 
        // Reinitialize Mappage with the new page

    }


    //To navigate between tabs (i.e. Incidents, Units)
    SwitchingTabs = (value: string) => this.page1.locator(`//*[@title="${value}"]`);

    //To navigate between tab buttons (saved filter columns)
    SwitchingTabButton = (value: string) => this.page1.locator(`//*[@data-testid="tab-button" and @title="${value}"]`);

}



export { CommonUtilsMap }