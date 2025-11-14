import { Locator, Page, expect } from '@playwright/test';
import { MapFunction } from './MapFunction';
import { CommonUtilsMap } from '../CommonUtilsMap';
import { appendToLogFile } from '../../tests/testlogs';
//const exp = require("constants");

class GeoFence extends MapFunction {
    page1: Page;
    mapToolGeofences_button: Locator;
    geofence_dialog: Locator;
    geofenceEditor_dialog: Locator;
    openGeofenceEditor_button: Locator;
    closeGeofenceEditorDialog_button: Locator;
    geofenceSettings_button: Locator;
    showlabelsOfShapes_toggle: Locator;
    showAllGeofences_toggle: Locator;
    opacityGeofences_slider: Locator;
    opacitySliderBoundary_rail: Locator;
    opacityGeofence_sliderhandle: Locator;
    opacityGeofence_sliderhandleFocus: Locator;
    opacityValue_text: Locator;
    showActiveGeofences_toggle: Locator;
    groupByGraphicsTemplate_toggle: Locator;
    searchGeofence_textbox: Locator;
    geofence_list: Locator;
    searchGeofence_icon: Locator;
    geofenceList_button: Locator;
    createGeofence_button: Locator;
    updatedGeofence_burgermenu: Locator;
    editGeofence_button: Locator;
    notificationSettings_button: Locator;
    incidentCreation_checkbox: Locator;
    unitEnter_checkbox: Locator;
    unitExit_checkbox: Locator;
    submit_button: Locator;
    genericGeofence_notification: Locator;
    geofence_notification: Locator;
    geofenceNotification_dialog: Locator;
    geofenceIncidentInside_notification: Locator;
    geofenceUnitEntered_notification: Locator;
    geofenceUnitExited_notification: Locator;
    deleteGeofence_button: Locator;
    confirmDeleteGeofence_dialog: Locator;
    ok_button: Locator;
    geofenceName_textbox: Locator;
    geofenceDescription_textbox: Locator;
    geofenceAgencies_dropdown: Locator;
    geogenceAgencyValue_textbox: Locator;
    geofenceAgenciesdropdown_selection: Locator;
    geofenceDespatchGroup_textbox: Locator;
    geofenceShapeCircle_button: Locator;
    geofenceShapePolygon_button: Locator;
    geofenceShapeRectangle_button: Locator;
    saveGeofence_button: Locator;
    cancelGeofence_button: Locator;
    geofenceDuplicateID_dialog: Locator;


    constructor(page1: Page) {
        super(page1);
        this.page1 = page1;
        //TODO - generalise buttons, checkboxes, dropdowns, etc. to use common utils functions
        //this.button = page1.getByRole('button', { name: `${this.buttonName}`, exact: true });
        //this.checkbox = page1.getByRole('checkbox', { name: `${this.checkboxName}`, exact: true });

        this.mapToolGeofences_button = page1.locator("//button[contains(@title,'Geofences')]")
        this.geofence_dialog = page1.locator("//div[@class='geofence-popover shift-right-with-normal-map-icon map-left-popover-panel cd-tabbable-panel']")
        this.geofenceEditor_dialog = page1.locator("//div[@class='geofence-editor-panel cd-tabbable-panel']")
        this.openGeofenceEditor_button = page1.getByRole('button', { name: 'Open Editor' })
        this.closeGeofenceEditorDialog_button = page1.getByText('X', { exact: true })
        this.geofenceSettings_button = page1.locator('div').filter({ hasText: /^Geofence EditorX$/ }).locator('div').nth(3)
        //||
        //==>
        this.showlabelsOfShapes_toggle = page1.locator('div').filter({ hasText: /^Show Labels of Shapes$/ }).getByRole('button')
        this.showAllGeofences_toggle = page1.locator('div').filter({ hasText: /^Show All Geofences$/ }).getByRole('button')
        this.opacityGeofences_slider = page1.locator("//div[@class='rc-slider opacity-slider']")
        this.opacitySliderBoundary_rail = page1.locator("//div[contains(@class,'rc-slider-rail')]")
        this.opacityGeofence_sliderhandle = page1.locator("//div[@class='rc-slider-handle']")
        this.opacityGeofence_sliderhandleFocus = page1.locator("//div[@class='rc-slider-handle rc-slider-handle-click-focused']")
        this.opacityValue_text = page1.locator("//output[normalize-space()]")
        this.showActiveGeofences_toggle = page1.locator('div').filter({ hasText: /^Show Only Active Geofences$/ }).getByRole('button')
        this.groupByGraphicsTemplate_toggle = page1.locator('div').filter({ hasText: /^Group By Graphic Template$/ }).getByRole('button')
        //^
        this.searchGeofence_textbox = page1.locator("(//input[@placeholder='Search Geofence...'])[1]")
        this.geofence_list = page1.locator('.geofence-search')
        this.searchGeofence_icon = page1.locator('.search-bar-search-icon')
        this.geofenceList_button = page1.locator("//span[@class='geofence-label']")
        this.createGeofence_button = page1.locator(`//div[@class='cd-tabbable cd-clickable' and .//span[text()='Create Geofence']]`)
        //old create geofence button - page1.getByText('Create Geofence')
        this.updatedGeofence_burgermenu = page1.locator("(//div[@class='hamburger-slider cd-tabbable '])")
        this.editGeofence_button = page1.getByText('Edit', { exact: true })
        this.notificationSettings_button = page1.getByText('Notification Settings', { exact: true })
        //||
        //==>
        //Notification dialog settings    
        this.incidentCreation_checkbox = page1.locator("(//div[@class='hxgn-checkbox cd-tabbable'])[1]")
        this.unitEnter_checkbox = page1.locator("(//div[@class='hxgn-checkbox cd-tabbable'])[2]")
        this.unitExit_checkbox = page1.locator("(//div[@class='hxgn-checkbox cd-tabbable'])[3]")
        this.submit_button = page1.getByRole('button', { name: 'Submit', exact: true })
        this.genericGeofence_notification = page1.locator("(//div[@class='ui-notification-content flex-col flex-grow'])")
        this.geofence_notification = page1.locator('#ui-notifications-area div').filter({ hasText: 'SHARED TASK ALERT Geofence' }).first()
        this.geofenceNotification_dialog = page1.locator(`//span[contains(text(), 'Geofence Notification Settings')]`);
        this.geofenceIncidentInside_notification = page1.locator("(//div[@class='ui-notification-content flex-col flex-grow'])").filter({ hasText: 'Incident ID = MPS' }).first()
        this.geofenceUnitEntered_notification = page1.locator("(//div[@class='ui-notification-content flex-col flex-grow'])").filter({ hasText: 'entered geofence' }).first()
        this.geofenceUnitExited_notification = page1.locator("(//div[@class='ui-notification-content flex-col flex-grow'])").filter({ hasText: 'exited geofence' }).first()
        //^    
        this.deleteGeofence_button = page1.getByText('Delete', { exact: true })
        this.confirmDeleteGeofence_dialog = page1.getByText('Do you want to delete Geofence?OkCancel')
        this.ok_button = page1.getByRole('button', { name: 'OK' })

        //||
        //==>
        this.geofenceName_textbox = page1.locator("//input[@id='fenceName']")
        this.geofenceDescription_textbox = page1.locator("//input[@id='fenceDescription']")
        this.geofenceAgencies_dropdown = page1.locator("(//*[name()='path'])[23]")
        this.geogenceAgencyValue_textbox = page1.locator('.flex-col > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container').first()
        this.geofenceAgenciesdropdown_selection = page1.getByText('MPS', { exact: true })
        this.geofenceDespatchGroup_textbox = page1.locator(`//*[text()="Despatch Groups"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__value-container")]`)
        //||
        //==>
        //Generic button for shape, save and cancel
        //this.geofenceOperation_button = page1.locator(`//button[@id="${label}"]`) //'label_polygon', 'label_circle', 'label_rectangle', 'fence_cancel', 'fence_save'
        this.geofenceShapeCircle_button = page1.getByRole('button', { name: 'Circle' })
        this.geofenceShapePolygon_button = page1.getByRole('button', { name: 'Polygon' })
        this.geofenceShapeRectangle_button = page1.getByRole('button', { name: 'Rectangle' })

        this.saveGeofence_button = page1.locator(`//button[@id='fence_save']`)
        //page1.getByRole('button', { name: 'Save Geofence' })
        this.cancelGeofence_button = page1.getByRole('button', { name: 'Cancel' })
        this.geofenceDuplicateID_dialog = page1.getByRole('heading', { name: 'Duplicate geofence ID found.' })



    }

    /**
           * Function:  OpenGeofenceDialog
           * Purpose:  Opens the Geofence Dialog
           * 
           * 
           */

    async OpenGeofenceDialog() {
        try {
            // Open Geofences panel
            console.log("🔄 Attempting to open the Geofences panel...");
            await this.mapToolGeofences_button.click();

            // Wait for the Geofences dialog to become visible
            await expect(this.geofence_dialog).toBeVisible({ timeout: 5000 });

            console.log("✅ Geofences panel is visible after clicking the button.");
            appendToLogFile("✅ Geofences panel is visible after clicking the button.");
        } catch (error) {
            console.error("❌ Failed to open the Geofences panel:", error);
            appendToLogFile("✅ Geofences panel is visible after clicking the button.");
            if (error instanceof Error) {
                throw new Error("OpenGeofenceDialog failed: " + error.message);
                appendToLogFile("OpenGeofenceDialog failed: " + error.message);
            } else {
                throw new Error("OpenGeofenceDialog failed with an unknown error.");
                appendToLogFile("OpenGeofenceDialog failed with an unknown error.");
            }
        }
    }





    /**
           * Function:  SetOpacityLevelWithKeyboard
           * Purpose:  Adjusts the opacity of a given geofence using the keyboard control
           * 
           * @param geofence:  Name of Geofence
           * @param desiredOpacity: Desired Geofence opacity level
           * 
           * NOTE: REPLACE WITH SetGeofenceOpacityLevel function below
           */
    //Reviewed and updated - 23/09/2025 - GB
    //Set opacity level of Geofence using keyboard arrows
    async SetOpacityLevelWithKeyboard(geofence: string, desiredOpacity: number) {
        try {
            // Validate parameters
            this.validateOpacityParameters(geofence, desiredOpacity);

            // Open the Geofences panel
            await this.mapToolGeofences_button.click();
            await expect(this.geofence_dialog).toBeVisible();
            console.log(`[SetOpacityLevelWithKeyboard] Geofences panel is visible.`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Geofences panel is visible.`);

            // Search for the specified geofence
            console.log(`[SetOpacityLevelWithKeyboard] Searching for geofence: "${geofence}".`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Searching for geofence: "${geofence}".`);
            await this.searchGeofence_textbox.fill(geofence);
            await this.searchGeofence_textbox.press('Enter');
            await this.page1.waitForTimeout(2000); // Wait for search results to update

            // Wait for the geofence to appear in the list
            console.log(`[SetOpacityLevelWithKeyboard] Waiting for geofence "${geofence}" to appear.`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Waiting for geofence "${geofence}" to appear.`);
            const geofenceListItem = this.page1.getByTitle(geofence); // Refined locator to avoid ambiguity
            await expect(geofenceListItem).toBeVisible({ timeout: 5000 });
            console.log(`[SetOpacityLevelWithKeyboard] Geofence "${geofence}" found in the list.`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Geofence "${geofence}" found in the list.`);

            // Get the current opacity value
            const currentOpacity = await this.getCurrentOpacity();
            console.log(`[SetOpacityLevelWithKeyboard] Current opacity is: ${currentOpacity}%.`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Current opacity is: ${currentOpacity}%.`);

            // Check if adjustment is necessary
            if (currentOpacity === desiredOpacity) {
                console.log(`[SetOpacityLevelWithKeyboard] Opacity already at ${desiredOpacity}%. Skipping adjustment.`);
                appendToLogFile(`[SetOpacityLevelWithKeyboard] Opacity already at ${desiredOpacity}%. Skipping adjustment.`);
                return;
            }

            // Adjust the opacity using keyboard
            await this.adjustOpacityWithKeyboard(currentOpacity, desiredOpacity);

        } catch (error) {
            console.error(`[SetOpacityLevelWithKeyboard] Error details:`, error);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] Error details:` + error);
            throw new Error(`[SetOpacityLevelWithKeyboard] Failed to set opacity for "${geofence}" to ${desiredOpacity}%. Cause: ${(error as Error).message}`);
        } finally {
            // Ensure editor is closed regardless of success/failure
            if (await this.geofence_dialog.isVisible()) {
                try {
                    console.log(`[SetOpacityLevelWithKeyboard] Closing the Geofence Editor...`);
                    appendToLogFile(`[SetOpacityLevelWithKeyboard] Closing the Geofence Editor...`);
                    await this.closeGeofenceEditor();
                    console.log(`[SetOpacityLevelWithKeyboard] Geofence editor closed.`);
                    appendToLogFile(`[SetOpacityLevelWithKeyboard] Geofence editor closed.`);
                } catch (closeError) {
                    console.error(`[SetOpacityLevelWithKeyboard] Failed to close geofence editor:`, closeError);
                    appendToLogFile(`[SetOpacityLevelWithKeyboard] Failed to close geofence editor:` + closeError);
                }
            }
        }
    }


    /**
 * Function: SetGeofenceOpacityLevel
 * ----------------------------------
 * Adjusts the opacity level of a specified Geofence using keyboard input.
 * 
 * Behaves similarly to SetLayerOpacityLevel but tailored for the Geofences panel.
 * 
 * @param geofence - Name of the Geofence
 * @param desiredOpacity - Desired Geofence opacity percentage (e.g. 100)
 * 
 * Example usage:
 * await Geofencepage.SetGeofenceOpacityLevel("MyTestFence", 80);
 */
    async SetGeofenceOpacityLevel(geofence: string, desiredOpacity: number): Promise<void> {
        const page = this.page1;
        const makeMsg = (msg: string) => `[SetGeofenceOpacityLevel] Geofence="${geofence}" Opacity=${desiredOpacity}: ${msg}`;

        console.log(makeMsg("Starting opacity adjustment..."));
        appendToLogFile(makeMsg("Starting opacity adjustment..."));

        try {
            // --- Step 1: Open the Geofences panel ---
            console.log(makeMsg("Checking if Geofences dialog is already visible..."));
            appendToLogFile("Checking if Geofences dialog is already visible...");
            if (await this.geofence_dialog.isVisible()) {
                console.log(makeMsg("Geofence dialog is already visible. Skipping click on mapToolGeofences_button."));
                appendToLogFile(makeMsg("Geofence dialog is already visible. Skipping click on mapToolGeofences_button."));
            } else {
                console.log(makeMsg("Geofence dialog is not visible. Clicking mapToolGeofences_button to open it..."));
                await this.mapToolGeofences_button.click();
                await expect(this.geofence_dialog).toBeVisible({ timeout: 10000 });
                appendToLogFile(makeMsg("Geofences panel is now visible."));
            }

            // --- Step 2: Search for the specific geofence ---
            console.log(makeMsg(`Searching for geofence "${geofence}"...`));
            appendToLogFile(`Searching for geofence "${geofence}"...`);
            await this.searchGeofence_textbox.fill(geofence);
            await this.searchGeofence_textbox.press("Enter");
            await page.waitForTimeout(1500);

            const geofenceListItem = page.getByTitle(geofence);
            await expect(geofenceListItem).toBeVisible({ timeout: 5000 });
            appendToLogFile(makeMsg(`Geofence "${geofence}" found in list.`));

            // --- Step 3: Locate the specific geofence’s opacity slider row ---
            console.log(makeMsg("Locating opacity slider for target geofence..."));
            appendToLogFile("Locating opacity slider for target geofence...");
            const geofenceRow = page.locator(
                `//li[contains(@class,'layers-list-group-item')]//label[@title='${geofence}']/ancestor::li`
            );
            await expect(geofenceRow).toBeVisible({ timeout: 5000 });

            // --- Step 4: Locate the slider and output inside this row ---
            const sliderHandle = geofenceRow.locator(".rc-slider-handle");
            const opacityValueLocator = geofenceRow.locator("output");

            await sliderHandle.waitFor({ state: "visible", timeout: 5000 });
            const currentOpacityText = await opacityValueLocator.innerText();
            const currentOpacity = parseInt(currentOpacityText.replace("%", ""), 10);
            appendToLogFile(makeMsg(`Current opacity = ${currentOpacity}%`));

            // --- Step 5: Adjust opacity via keyboard ---
            if (currentOpacity === desiredOpacity) {
                console.log(makeMsg("✅ Current opacity already matches desired value."));
                appendToLogFile(makeMsg("✅ Current opacity already matches desired value."));
                return;
            }

            console.log(makeMsg("Adjusting opacity using keyboard input..."));
            appendToLogFile(makeMsg("Adjusting opacity using keyboard input..."));

            await sliderHandle.focus();

            // Move to minimum first
            for (let i = 0; i < 15; i++) {
                const valText = await opacityValueLocator.innerText();
                const val = parseInt(valText.replace("%", ""), 10);
                if (val <= 0) break;
                await sliderHandle.press("ArrowLeft");
                await page.waitForTimeout(50);
            }

            // Move right until desired value
            for (let i = 0; i < 30; i++) {
                const valText = await opacityValueLocator.innerText();
                const val = parseInt(valText.replace("%", ""), 10);
                if (val >= desiredOpacity) break;
                await sliderHandle.press("ArrowRight");
                await page.waitForTimeout(50);
            }

            // --- Step 6: Validate final value ---
            const finalOpacityText = await opacityValueLocator.innerText();
            const finalOpacity = parseInt(finalOpacityText.replace("%", ""), 10);
            const tolerance = 5;

            console.log(makeMsg(`New opacity after adjustment = ${finalOpacity}%`));
            appendToLogFile(makeMsg(`New opacity after adjustment = ${finalOpacity}%`));

            if (Math.abs(finalOpacity - desiredOpacity) > tolerance) {
                console.log(makeMsg(`⚠️ Expected ${desiredOpacity}%, got ${finalOpacity}% (outside tolerance)`));
                appendToLogFile(makeMsg(`⚠️ Expected ${desiredOpacity}%, got ${finalOpacity}% (outside tolerance)`));
            } else {
                console.log(makeMsg(`✅ Opacity successfully set to ${finalOpacity}%`));
                appendToLogFile(makeMsg(`✅ Opacity successfully set to ${finalOpacity}%`));
            }

        } catch (error) {
            console.error(makeMsg(`❌ Error occurred: ${(error as Error).message}`));
            appendToLogFile(makeMsg(`❌ Error occurred: ${(error as Error).message}`));
            throw error;

        } finally {
            // --- Step 7: Close Geofence editor panel ---
            try {
                if (await this.mapToolGeofences_button.isVisible()) {
                    console.log(makeMsg("Closing Geofence dialog..."));
                    await this.mapToolGeofences_button.click();
                    console.log(makeMsg("Geofence dialog closed."));
                    appendToLogFile(makeMsg("Geofence dialog closed."));
                }
            } catch (closeErr) {
                console.error(makeMsg(`⚠️ Error closing Geofence dialog: ${(closeErr as Error).message}`));
                appendToLogFile(makeMsg(`⚠️ Error closing Geofence dialog: ${(closeErr as Error).message}`));
            }
        }
    }


    /**
           * Function:  validateOpacityParameters
           * Purpose:  Validates the opacity of a given geofence is done so within working parameters
           * 
           * @param geofence:  Name of Geofence
           * @param desiredOpacity: Desired Geofence opacity level
           * 
           */
    private validateOpacityParameters(geofence: string, desiredOpacity: number) {
        if (!geofence) {
            throw new Error("Geofence name is required.");
            appendToLogFile("Geofence name is required.");
        }
        if (desiredOpacity < 0 || desiredOpacity > 100) {
            throw new Error(`Desired opacity (${desiredOpacity}) must be a value between 0 and 100.`);
            appendToLogFile(`Desired opacity (${desiredOpacity}) must be a value between 0 and 100.`);
        }
    }

    private async getCurrentOpacity(): Promise<number> {
        const currentOpacityText = await this.opacityValue_text.innerText();
        return parseInt(currentOpacityText.replace("%", ""));
    }

    private async adjustOpacityWithKeyboard(currentOpacity: number, desiredOpacity: number) {
        const keyPresses = desiredOpacity - currentOpacity;
        const direction = keyPresses > 0 ? 'ArrowRight' : 'ArrowLeft';
        const steps = Math.abs(keyPresses);

        console.log(`[SetOpacityLevelWithKeyboard] Adjusting opacity from ${currentOpacity}% to ${desiredOpacity}% using ${steps} "${direction}" key presses.`);
        appendToLogFile(`[SetOpacityLevelWithKeyboard] Adjusting opacity from ${currentOpacity}% to ${desiredOpacity}% using ${steps} "${direction}" key presses.`);

        // Focus on the slider and adjust opacity
        await this.opacityGeofence_sliderhandle.focus();
        for (let i = 0; i < steps; i++) {
            await this.opacityGeofence_sliderhandle.press(direction);
            const newOpacity = await this.getCurrentOpacity();
            console.log(`[SetOpacityLevelWithKeyboard] New opacity is: ${newOpacity}%.`);
            appendToLogFile(`[SetOpacityLevelWithKeyboard] New opacity is: ${newOpacity}%.`);

            // Break early if the desired opacity is reached
            if (newOpacity === desiredOpacity) {
                console.log(`[SetOpacityLevelWithKeyboard] Desired opacity (${desiredOpacity}%) reached.`);
                appendToLogFile(`[SetOpacityLevelWithKeyboard] Desired opacity (${desiredOpacity}%) reached.`);
                break;
            }
        }
    }


    /**
           * 
           *  Function:  closeGeofenceEditor
           * Purpose:  Closes the Geofence Editor
           * 
           * 
           */
    async closeGeofenceEditor() {
        const CloseGeofenceEditorButton = this.page1.locator(`//div[@class='geofence-close-panel']`);

        // Ensure the close button is visible
        await expect(CloseGeofenceEditorButton).toBeVisible();

        while (await this.page1.locator(`//*[@id="ui-notifications-area"]`).isVisible()) {
            // Check if the "Dismiss All" button is visible
            if (await this.page1.getByRole('button', { name: 'Dismiss All' }).isVisible()) {
                await this.page1.getByRole('button', { name: 'Dismiss All' }).click();
            } else {
                break;
            }

            // Wait for potential new notifications to appear
            await this.page1.waitForTimeout(15000);
        }

        // Click the Close Geofence Editor button
        await CloseGeofenceEditorButton.click({ force: true });
        console.log(`Geofence editor closed.`);
        appendToLogFile(`Geofence editor closed.`);
    }


    /**
           * NOTE: Not currently implemented, but is worth doing
           * 
           *  Function:  SetOpacityLevelWithMouse
           * Purpose:  Sets the opacity of a given geofence using the mouse function
           * 
           * @param geofence:  Name of Geofence
           * @param desiredOpacity: Desired Geofence opacity level
           * 
           */
    //Reviewed - 04/09/2025
    //Set opacity level of Geofence using mouse drag
    async SetOpacityLevelWithMouse(geofence: string, desiredOpacity: number) {
        // Validate parameters
        if (!geofence) {
            throw new Error("Geofence name is required.");
            appendToLogFile("Geofence name is required.");
        }
        if (desiredOpacity < 0 || desiredOpacity > 100) {
            throw new Error("Desired opacity must be a value between 0 and 100.");
            appendToLogFile("Desired opacity must be a value between 0 and 100.");
        }

        // Open Geofences panel
        await this.mapToolGeofences_button.click();
        await expect(this.geofence_dialog).toBeVisible();
        console.log("Geofences panel is visible");
        appendToLogFile("Geofences panel is visible");

        // Search for the specified geofence
        await this.searchGeofence_textbox.click();
        await this.searchGeofence_textbox.fill(geofence);
        await this.searchGeofence_textbox.press('Enter');
        console.log(`Searching for geofence: "${geofence}"`);
        appendToLogFile(`Searching for geofence: "${geofence}"`);

        // Wait for the geofence to appear in the list
        const geofenceListItem = this.page1.locator(`//label[normalize-space()='${geofence}']`);
        await expect(geofenceListItem).toBeVisible({ timeout: 5000 });
        console.log(`Geofence "${geofence}" found in the list`);
        appendToLogFile(`Geofence "${geofence}" found in the list`);

        // Get the current opacity value
        const currentOpacityText = await this.opacityValue_text.innerText();
        if (!currentOpacityText) {
            throw new Error("Failed to retrieve the current opacity value.");
        }
        const currentOpacity = parseInt(currentOpacityText.replace("%", ""), 10);
        console.log(`Current opacity is: ${currentOpacity}%`);
        appendToLogFile(`Current opacity is: ${currentOpacity}%`);

        // Check if the current opacity already matches the desired value
        if (currentOpacity === desiredOpacity) {
            console.log(`Current opacity is equal to desired opacity (${desiredOpacity}%). No changes needed.`);
            appendToLogFile(`Current opacity is equal to desired opacity (${desiredOpacity}%). No changes needed.`);
            return;

        }

        // Get the bounding box of the slider rail
        const boundingBox = await this.opacitySliderBoundary_rail.boundingBox();
        if (!boundingBox) {
            throw new Error("Failed to retrieve the bounding box of the opacity slider rail.");
        }
        console.log("Bounding box of the slider rail retrieved.");
        appendToLogFile("Bounding box of the slider rail retrieved.");

        // Calculate the target position for the desired opacity
        const sliderWidth = boundingBox.width;
        const targetX = boundingBox.x + (desiredOpacity / 100) * sliderWidth;

        // Drag the slider handle to the target position
        const sliderHandleBoundingBox = await this.opacityGeofence_sliderhandle.boundingBox();
        if (!sliderHandleBoundingBox) {
            throw new Error("Failed to retrieve the bounding box of the slider handle.");
            appendToLogFile("Failed to retrieve the bounding box of the slider handle.");
        }

        const sliderHandleCenterX = sliderHandleBoundingBox.x + sliderHandleBoundingBox.width / 2;
        const sliderHandleCenterY = sliderHandleBoundingBox.y + sliderHandleBoundingBox.height / 2;

        console.log(`Dragging slider handle from (${sliderHandleCenterX}, ${sliderHandleCenterY}) to (${targetX}, ${sliderHandleCenterY}).`);
        appendToLogFile(`Dragging slider handle from (${sliderHandleCenterX}, ${sliderHandleCenterY}) to (${targetX}, ${sliderHandleCenterY}).`);

        // Perform the drag-and-drop operation
        await this.page1.mouse.move(sliderHandleCenterX, sliderHandleCenterY);
        await this.page1.mouse.down();
        await this.page1.mouse.move(targetX, sliderHandleCenterY);
        await this.page1.mouse.up();

        // Verify the new opacity value
        const newOpacityText = await this.opacityValue_text.innerText();
        if (!newOpacityText) {
            throw new Error("Failed to retrieve the new opacity value after dragging.");
            appendToLogFile("Failed to retrieve the new opacity value after dragging.");
        }
        const newOpacity = parseInt(newOpacityText.replace("%", ""), 10);
        console.log(`New opacity is: ${newOpacity}%`);
        appendToLogFile(`New opacity is: ${newOpacity}%`);

        if (newOpacity === desiredOpacity) {
            console.log(`Opacity successfully updated to ${desiredOpacity}%.`);
            appendToLogFile(`Opacity successfully updated to ${desiredOpacity}%.`);
        } else {
            console.warn(`Opacity adjustment did not reach the desired value. Current opacity is ${newOpacity}%.`);
            appendToLogFile(`Opacity adjustment did not reach the desired value. Current opacity is ${newOpacity}%.`);
        }
    }


    //Geofence Editor functions

    /**
           * Function:  UpdateGeofenceDescription
           * Purpose:  Adjust the description of a given geofence within the Geofence Editor
           * 
           * @param description:  Description of Geofence
           * 
           */
    //Reviewed - 04/09/2025
    //Update Geofence description field
    async UpdateGeofenceDescription(description: string) {
        // Validate the description parameter
        if (!description || description.trim() === "") {
            throw new Error("Description cannot be empty or null.");
            appendToLogFile("Description cannot be empty or null.");
        }

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Fill in the new description
        await this.geofenceDescription_textbox.fill(description);
        console.log(`Geofence description updated to: "${description}"`);
        appendToLogFile(`Geofence description updated to: "${description}"`);

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }


    /**
           * Function:  UpdateGeofenceStyle
           * Purpose:  Adjust the Geofence style
           * 
           * @param style: Geofence Style element
           * @param value: user variable value
           * 
           */
    //Reviewed - 04/09/2025
    //Update Geofence style - Line Type
    async UpdateGeofenceStyle(style: string, value: string) {
        // Validate parameters
        if (!style || style.trim() === "") {
            throw new Error("Style cannot be empty or null.");
            appendToLogFile("Style cannot be empty or null.");
        }
        if (!value || value.trim() === "") {
            throw new Error("Value cannot be empty or null.");
            appendToLogFile("Value cannot be empty or null.");
        }

        const commonUtilsMapPage = new CommonUtilsMap(this.page1);

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Use the utility function to select the dropdown value
        await commonUtilsMapPage.SelectDropdownGeofence(style, value);
        console.log(`Geofence style "${style}" updated to: "${value}"`);
        appendToLogFile(`Geofence style "${style}" updated to: "${value}"`);

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }

    /**
           * Function:  UpdateGeofenceStyle2
           * Purpose:  Adjust the Geofence style items, which cannot be adjusted using UpdateGeofenceStyle
           * 
           * @param style: Geofence Style element
           * @param value: user variable value
           * 
           */
    //Reviewed - 04/09/2025
    //Update Geofence style - Line Colour, Fill Colour
    async UpdateGeofenceStyle2(style: string, value: string) {
        // Validate parameters
        if (!style || style.trim() === "") {
            throw new Error("Style cannot be empty or null.");
            appendToLogFile("Style cannot be empty or null.");
        }
        if (!value || value.trim() === "") {
            throw new Error("Value cannot be empty or null.");
            appendToLogFile("Value cannot be empty or null.");
        }

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Locate the dropdown for the specified style
        const dropdownLocator = this.page1.locator(
            `//*[text()="${style}"]/following-sibling::*//*[contains(@class,"graphic--arrow--zone")]`
        );
        await dropdownLocator.click();
        console.log(`Opened dropdown for style: "${style}"`);
        appendToLogFile(`Opened dropdown for style: "${style}"`);

        // Select the value from the dropdown
        const valueLocator = this.page1.locator(`//div[@title='${value}']`).first();
        await valueLocator.click();
        console.log(`Selected value "${value}" for style "${style}"`);
        appendToLogFile(`Selected value "${value}" for style "${style}"`);

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }

    /**
           * Function:  UpdateGeofenceStyle3
           * Purpose:  Adjust the Geofence style items, which cannot be adjusted using UpdateGeofenceStyle or UpdateGeofenceStyle2
           * 
           * @param style: Geofence Style element
           * @param value: user variable value
           * 
           */
    //Reviewed - 04/09/2025
    //Update Geofence style - Fill Type
    async UpdateGeofenceStyle3(style: string, value: string) {
        // Validate parameters
        if (!style || style.trim() === "") {
            throw new Error("Style cannot be empty or null.");
            appendToLogFile("Style cannot be empty or null.");
        }
        if (!value || value.trim() === "") {
            throw new Error("Value cannot be empty or null.");
            appendToLogFile("Value cannot be empty or null.");
        }

        const commonUtilsMapPage = new CommonUtilsMap(this.page1);

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Use the utility function to select the dropdown value
        await commonUtilsMapPage.SelectDropdownGeofence3(style, value);
        console.log(`Geofence style "${style}" updated to: "${value}"`);
        appendToLogFile(`Geofence style "${style}" updated to: "${value}"`);

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }


    /**
           * Function:  UpdateGeofenceStyle4
           * Purpose:  Adjust the Geofence style items, which cannot be adjusted using UpdateGeofenceStyle 
           * or UpdateGeofenceStyle2 or UpdateGeofenceStyle3
           * 
           * @param style: Geofence Style element
           * @param value: user variable value
           * 
           */
    //Reviewed - 04/09/2025
    //Update Geofence style - Fill Pattern
    async UpdateGeofenceStyle4(style: string, value: string) {
        // Validate parameters
        if (!style || style.trim() === "") {
            throw new Error("Style cannot be empty or null.");
            appendToLogFile("Style cannot be empty or null.");
        }
        if (!value || value.trim() === "") {
            throw new Error("Value cannot be empty or null.");
            appendToLogFile("Value cannot be empty or null.");
        }

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Locate the dropdown for the specified style
        const dropdownLocator = this.page1.locator(
            `//*[text()="${style}"]/following-sibling::*//*[contains(@class,"graphic--arrow--zone")]`
        );
        await dropdownLocator.click();
        console.log(`Opened dropdown for style: "${style}"`);
        appendToLogFile(`Opened dropdown for style: "${style}"`);

        // Locate and select the SVG element for the specified value
        const svgLocator = this.page1.locator(
            `//td[@title="${value}"]//div[@class='flex-row ']//*[name()='svg']//*[contains(@class,'hbar thing')]`
        ).first();
        await svgLocator.click();
        console.log(`Selected fill pattern "${value}" for style "${style}"`);
        appendToLogFile(`Selected fill pattern "${value}" for style "${style}"`);

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }


    //TODO - unify the above 4 functions into one with a type parameter
    /*
    Examples = 
    await geofencePage.UpdateGeofenceStyleUnified('Fill Type', 'Solid', 'dropdown');
    await geofencePage.UpdateGeofenceStyleUnified('Fill Pattern', 'Striped', 'svg');
    await geofencePage.UpdateGeofenceStyleUnified('Fill Type', 'Gradient', 'utility', commonUtilsMap.SelectDropdownGeofence3.bind(commonUtilsMap)        );
    The function accepts a type parameter to determine how the dropdown interaction is handled:
    'dropdown': For simple dropdowns (e.g., UpdateGeofenceStyle and UpdateGeofenceStyle2).
    'utility': For cases where a utility function is used to handle dropdown interaction (e.g., UpdateGeofenceStyle3).
    'svg': For dropdowns involving SVG elements (e.g., UpdateGeofenceStyle4).
    */
    /**
            * Function:  UpdateGeofenceStyleUnified
            * Purpose:  Adjust ALL the Geofence style items, replacing
            * UpdateGeofenceStyle / UpdateGeofenceStyle2 / UpdateGeofenceStyle3
            * 
            * @param style: Geofence Style element
            * @param value: user variable value
            * @param type:  'dropdown' | 'svg' | 'utility' dropdown type
            * 
            */
    async UpdateGeofenceStyleUnified(style: string, value: string, type: 'dropdown' | 'svg' | 'utility', utilityFunction?: (style: string, value: string) => Promise<void>) {
        // Validate parameters
        if (!style || style.trim() === "") {
            throw new Error("Style cannot be empty or null.");
            appendToLogFile("Style cannot be empty or null.");
        }
        if (!value || value.trim() === "") {
            throw new Error("Value cannot be empty or null.");
            appendToLogFile("Value cannot be empty or null.");
        }

        // Click on the burger menu to edit the geofence
        await this.updatedGeofence_burgermenu.click();
        console.log("Clicked on the geofence burger menu.");
        appendToLogFile("Clicked on the geofence burger menu.");

        // Click the edit button
        await this.editGeofence_button.click();
        console.log("Clicked on the edit geofence button.");
        appendToLogFile("Clicked on the edit geofence button.");

        // Handle different styles of dropdown interaction
        if (type === 'dropdown') {
            // Locate the dropdown for the specified style
            const dropdownLocator = this.page1.locator(
                `//*[text()="${style}"]/following-sibling::*//*[contains(@class,"graphic--arrow--zone")]`
            );
            await dropdownLocator.click();
            console.log(`Opened dropdown for style: "${style}"`);
            appendToLogFile(`Opened dropdown for style: "${style}"`);

            // Select the value from the dropdown
            const valueLocator = this.page1.locator(`//div[@title='${value}']`).first();
            await valueLocator.click();
            console.log(`Selected value "${value}" for style "${style}"`);
            appendToLogFile(`Selected value "${value}" for style "${style}"`);
        } else if (type === 'svg') {
            // Locate the dropdown for the specified style
            const dropdownLocator = this.page1.locator(
                `//*[text()="${style}"]/following-sibling::*//*[contains(@class,"graphic--arrow--zone")]`
            );
            await dropdownLocator.click();
            console.log(`Opened dropdown for style: "${style}"`);
            appendToLogFile(`Opened dropdown for style: "${style}"`);

            // Locate and select the SVG element for the specified value
            const svgLocator = this.page1.locator(
                `//td[@title="${value}"]//div[@class='flex-row ']//*[name()='svg']//*[contains(@class,'hbar thing')]`
            ).first();
            await svgLocator.click();
            console.log(`Selected fill pattern "${value}" for style "${style}"`);
            appendToLogFile(`Selected fill pattern "${value}" for style "${style}"`);
        } else if (type === 'utility') {
            if (!utilityFunction) {
                throw new Error("Utility function must be provided for 'utility' type.");
                appendToLogFile("Utility function must be provided for 'utility' type.");
            }

            // Use the provided utility function to handle the dropdown interaction
            await utilityFunction(style, value);
            console.log(`Utility function applied for style "${style}" with value "${value}"`);
            appendToLogFile(`Utility function applied for style "${style}" with value "${value}"`);
        } else {
            throw new Error(`Unsupported type: ${type}. Use 'dropdown', 'svg', or 'utility'.`);
            appendToLogFile(`Unsupported type: ${type}. Use 'dropdown', 'svg', or 'utility'.`);
        }

        // Save the changes
        await this.saveGeofence_button.click();
        console.log("Clicked on the save button.");
        appendToLogFile("Clicked on the save button.");

        // Verify success notification
        await expect(
            this.genericGeofence_notification.filter({ hasText: 'Geofence updated successfully' }).first()).toBeVisible();
        console.log("Geofence updated successfully notification is visible.");
        appendToLogFile("Geofence updated successfully notification is visible.");
    }


    /**
           * Function:  DeleteGeofenceFromEditor
           * Purpose:  Delete a Geofence
           * 
           * @param uniqueGeofenceName: Geofence name
           * 
           */
    //Reviewed - 08/09/2025
    //Delete Geofence from Geofence Editor
    async DeleteGeofenceFromEditor(uniqueGeofenceName: string) {
        // Step 0: Check and dismiss any blocking dialog
        const blockingDialog = this.page1.locator("//div[@class='dialog flex-col main-command-dialog-container movable-dialog']");
        const closeButton = this.page1.locator("//button[normalize-space()='Close']");
        if (await blockingDialog.isVisible()) {
            console.log("⚠️ Blocking dialog detected. Attempting to dismiss it...");
            appendToLogFile("⚠️ Blocking dialog detected. Attempting to dismiss it...");
            await closeButton.click();
            await expect(blockingDialog).toBeHidden({ timeout: 3000 });
            console.log("✅ Blocking dialog dismissed.");
            appendToLogFile("✅ Blocking dialog dismissed.");
        } else {
            console.log("ℹ️ No blocking dialog detected.");
            appendToLogFile("ℹ️ No blocking dialog detected.");
        }

        // Step 1: Ensure Geofence Editor is open
        if (await this.geofenceEditor_dialog.isVisible()) {
            console.log("✅ Geofence Editor is already open.");
            appendToLogFile("✅ Geofence Editor is already open.");
        } else if (await this.geofence_dialog.isVisible()) {
            console.log("ℹ️ Geofence dialog is visible, opening Geofence Editor directly...");
            appendToLogFile("ℹ️ Geofence dialog is visible, opening Geofence Editor directly...");
            await this.openGeofenceEditor_button.click();
            await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 5000 });
            console.log("✅ Geofence Editor is now visible.");
            appendToLogFile("✅ Geofence Editor is now visible.");
        } else {
            console.log("ℹ️ Opening Geofences panel from the map tool...");
            appendToLogFile("ℹ️ Opening Geofences panel from the map tool...");
            await this.mapToolGeofences_button.click();
            await expect(this.geofence_dialog).toBeVisible();
            console.log("✅ Geofences panel is visible.");
            appendToLogFile("✅ Geofences panel is visible.");
            console.log("Clicking on the 'Open Geofence Editor' button...");
            appendToLogFile("Clicking on the 'Open Geofence Editor' button...");
            await this.openGeofenceEditor_button.click();
            await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 5000 });
            console.log("✅ Geofence Editor is now visible.");
            appendToLogFile("✅ Geofence Editor is now visible.");
        }

        // Step 2: Try to delete the geofence
        try {
            console.log(`🚀 Starting deletion process for geofence: ${uniqueGeofenceName}`);
            appendToLogFile(`🚀 Starting deletion process for geofence: ${uniqueGeofenceName}`);

            // Search for the geofence
            await this.searchGeofence_textbox.click();
            console.log("Clicked on the search textbox.");
            appendToLogFile("Clicked on the search textbox.");
            await this.searchGeofence_textbox.fill(uniqueGeofenceName);
            console.log(`Filled search textbox with: ${uniqueGeofenceName}`);
            appendToLogFile(`Filled search textbox with: ${uniqueGeofenceName}`);
            await this.searchGeofence_textbox.press("Enter");
            console.log("Pressed 'Enter' to search for the geofence.");
            appendToLogFile("Pressed 'Enter' to search for the geofence.");

            // Locate the geofence in the list
            const geofenceLocator = this.geofenceList_button.filter({ hasText: uniqueGeofenceName });
            await geofenceLocator.waitFor({ state: "visible", timeout: 5000 });
            console.log(`✅ Geofence "${uniqueGeofenceName}" is visible in the list.`);
            appendToLogFile(`✅ Geofence "${uniqueGeofenceName}" is visible in the list.`);
            await expect(geofenceLocator).toHaveText(uniqueGeofenceName);

            // Select the geofence
            await geofenceLocator.click();
            console.log(`Clicked on geofence "${uniqueGeofenceName}" in the list.`);
            appendToLogFile(`Clicked on geofence "${uniqueGeofenceName}" in the list.`);

            // Delete it
            await this.updatedGeofence_burgermenu.click();
            console.log("Clicked on the burger menu for the geofence.");
            appendToLogFile("Clicked on the burger menu for the geofence.");
            await this.deleteGeofence_button.click();
            console.log("Clicked on the delete button.");
            appendToLogFile("Clicked on the delete button.");
            await this.confirmDeleteGeofence_dialog.click();
            console.log("Confirmed geofence deletion in the dialog.");
            appendToLogFile("Confirmed geofence deletion in the dialog.");
            await this.ok_button.click();
            console.log("Clicked OK to finalize the deletion.");
            appendToLogFile("Clicked OK to finalize the deletion.");

            // Verify deletion success
            const successNotification = this.genericGeofence_notification.filter({ hasText: "Geofence deleted successfully" }).first();
            await expect(successNotification).toBeVisible({ timeout: 5000 });
            console.log("✅ Success notification is visible: Geofence deleted successfully.");
            appendToLogFile("✅ Success notification is visible: Geofence deleted successfully.");

            // Verify it’s no longer listed
            await expect.soft(this.geofenceList_button.filter({ hasText: uniqueGeofenceName })).toHaveCount(0);
            console.log(`✅ Geofence "${uniqueGeofenceName}" is no longer visible in the list.`);
            appendToLogFile(`✅ Geofence "${uniqueGeofenceName}" is no longer visible in the list.`);
        } catch (error) {
            console.error(`❌ Failed to delete geofence "${uniqueGeofenceName}":`, error);
            appendToLogFile(`❌ Failed to delete geofence "${uniqueGeofenceName}":` + error);
            throw error;
        }
    }



    /**
           * Function:  OpenGeofenceEditor
           * Purpose:  Open Geofence Editor
           * 
           * 
           */
    //Reviewed - 04/09/2025
    //Open Geofence Editor dialog
    async OpenGeofenceEditor() {
        try {
            // Step 1: Ensure Geofence Editor is open
            if (await this.geofenceEditor_dialog.isVisible()) {
                console.log("✅ Geofence Editor is already open.");
                appendToLogFile("✅ Geofence Editor is already open.");
            }
            else if (await this.geofence_dialog.isVisible()) {
                console.log("ℹ️ Geofence dialog is visible, opening Geofence Editor directly...");
                appendToLogFile("ℹ️ Geofence dialog is visible, opening Geofence Editor directly...");
                await this.openGeofenceEditor_button.click();
                await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 5000 });
                console.log("✅ Geofence Editor is now visible.");
                appendToLogFile("✅ Geofence Editor is now visible.");
            }
            else {
                console.log("ℹ️ Opening Geofences panel from the map tool...");
                appendToLogFile("ℹ️ Opening Geofences panel from the map tool...");
                await this.mapToolGeofences_button.click();
                await expect(this.geofence_dialog).toBeVisible();
                console.log("✅ Geofences panel is visible.");
                appendToLogFile("✅ Geofences panel is visible.");
                console.log("Clicking on the 'Open Geofence Editor' button...");
                appendToLogFile("Clicking on the 'Open Geofence Editor' button...");
                await this.openGeofenceEditor_button.click();
                await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 5000 });
                console.log("✅ Geofence Editor is now visible.");
                appendToLogFile("✅ Geofence Editor is now visible.");
            }
        } catch (error) {
            console.error("Failed to open the Geofence Editor:", error);
            appendToLogFile("Failed to open the Geofence Editor:", error);
            throw error; // Re-throw the error to fail the test if something goes wrong
        }
    }


    /**
           * Function:  CreateGeoFenceStart
           * Purpose:  Begin Geofence Creation process, should fill Name, Description and Agency 
           * 
           * @param geofenceID: GeoFence Name
           * @param description: Description for GeoFence
           * 
           */
    async CreateGeoFenceStart(geofenceID: string, description: string): Promise<void> {
        try {
            console.log(`[CreateGeoFenceStart] Starting creation for ID: ${geofenceID}, description: "${description}"`);
            appendToLogFile(`[CreateGeoFenceStart] Starting creation for ID: ${geofenceID}, description: "${description}"`);

            // Step 1: Open Geofences panel
            await this.mapToolGeofences_button.click();
            await expect(this.geofence_dialog).toBeVisible({ timeout: 10000 });
            console.log("[CreateGeoFenceStart] Geofences panel is visible.");
            appendToLogFile("[CreateGeoFenceStart] Geofences panel is visible.");

            // Step 2: Open Geofence Editor
            await this.openGeofenceEditor_button.click();
            await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 10000 });
            console.log("[CreateGeoFenceStart] Geofence Editor is visible.");
            appendToLogFile("[CreateGeoFenceStart] Geofence Editor is visible.");

            // Step 3: Create new Geofence
            await this.createGeofence_button.click();

            // Step 4: Fill details
            await this.geofenceName_textbox.fill(geofenceID);
            console.log(`[CreateGeoFenceStart] Geofence ID set: ${geofenceID}`);
            appendToLogFile(`[CreateGeoFenceStart] Geofence ID set: ${geofenceID}`);

            await this.geofenceDescription_textbox.fill(description);
            console.log(`[CreateGeoFenceStart] Description set: ${description}`);
            appendToLogFile(`[CreateGeoFenceStart] Description set: ${description}`);

            // Step 5: Select agency (MPS)
            await this.geogenceAgencyValue_textbox.click();
            await this.geofenceAgenciesdropdown_selection.click();
            console.log("[CreateGeoFenceStart] Agency set to MPS.");
            appendToLogFile("[CreateGeoFenceStart] Agency set to MPS.");

            console.log(`[CreateGeoFenceStart] Completed setup for Geofence '${geofenceID}'.`);
            appendToLogFile(`[CreateGeoFenceStart] Completed setup for Geofence '${geofenceID}'.`);
        } catch (error) {
            console.error(`[CreateGeoFenceStart] Failed to create geofence ID: ${geofenceID}. Error:`, error);
            appendToLogFile(`[CreateGeoFenceStart] Failed to create geofence ID: ${geofenceID}. Error: ${error instanceof Error ? error.message : String(error)}`);
            throw error; // rethrow so the test fails properly
        }
    }




    /**
               * Function:  GeofencePanelFail
               * Purpose:  Validation for Geofence button not available due to permissions
               * 
               * 
               */
    async GeofencePanelFail() {
        await expect(this.mapToolGeofences_button).toHaveCount(0);
        console.log("Geofence map button is NOT visible");
        appendToLogFile("Geofence map button is NOT visible");

    }


    /**
           * Function:  GeofenceEditorFail
           * Purpose:  Validation for Geofence Editor not available due to permissions
           * 
           * NOTE: Not currently implemented, use it for permission restriction tests
           * 
           */
    async GeofenceEditorFail() {
        await this.mapToolGeofences_button.click();
        await expect(this.geofence_dialog).toBeVisible();
        console.log("Geofences panel is visible");
        appendToLogFile("Geofences panel is visible");
        await expect(this.openGeofenceEditor_button).toHaveCount(0);
        console.log("Geofence Editor button is NOT visible");
        appendToLogFile("Geofence Editor button is NOT visible");
    }


    /**
           * Function:  SelectDropdown
           * Purpose:  Used to select Geofence Dropdown values on GeoFence Editor
           * 
           * @param label: dropdown option 
           * @paarm value: dropdown value
           * 
           */
    async SelectDropdown(label: string, value: string) {
        const clickingOnDropdowns = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__indicators")]`);
        await clickingOnDropdowns.click();
        await this.page1.waitForTimeout(1000);
        await this.page1.locator(`//*[starts-with(text(),'${value}')]`).first().click();
        await this.page1.waitForTimeout(1000);
    }





    /**
           * Function:  SelectDGs
           * Purpose:  Used to select Geofence Despatch Group(s) on GeoFence Editor
           * 
           * @param label: DG dropdown option 
           * @paarm value: DG dropdown value(s) array
           * 
           */
    //Reviewed - 04/09/2025
    //Select Despatch Group(s) for Geofence creation
    async SelectDGs(label: string, values: string[]) {
        try {
            console.log(`Starting the process to select despatch groups for label: "${label}"`);
            appendToLogFile(`Starting the process to select despatch groups for label: "${label}"`);

            // Locate the dropdown based on the label
            const dropdownLocator = this.page1.locator(`//*[text()="${label}"]/following-sibling::*//*[contains(@class,"hxgn-inner-select__value-container hxgn-inner-select__value-container--is-multi")]`);

            for (const value of values) {
                console.log(`Clicking on the dropdown to select value: "${value}"`);
                appendToLogFile(`Clicking on the dropdown to select value: "${value}"`);
                await dropdownLocator.click();

                // Wait for the dropdown options to be visible
                const optionLocator = this.page1.locator(`//*[starts-with(text(),'${value}')]`).first();
                console.log(`Waiting for the option "${value}" to be visible`);
                appendToLogFile(`Waiting for the option "${value}" to be visible`);
                await optionLocator.waitFor({ state: 'visible', timeout: 5000 });

                // Select the desired option
                console.log(`Selecting the option: "${value}"`);
                appendToLogFile(`Selecting the option: "${value}"`);
                await optionLocator.click();
            }

            console.log(`Successfully selected despatch groups: ${values.join(", ")}`);
            appendToLogFile(`Successfully selected despatch groups: ${values.join(", ")}`);
        } catch (error) {
            console.error(`Failed to select despatch groups for label: "${label}" with values: ${values.join(", ")}`, error);
            appendToLogFile(`Failed to select despatch groups for label: "${label}" with values: ${values.join(", ")}` + error);
            throw error; // Re-throw the error to ensure the test fails if something goes wrong
        }
    }



    /**
           * Function:  CreateGeofenceShape
           * Purpose:  Used to Create a Geofence Shape
           * Supports: circle / polygon / rectangle
           * 
           * TODO - expand to more shapes
           * 
           * @param shape: The desired shape of the Geofence
           * 
           */
    async CreateGeofenceShape(shape: string) {
        try {
            //const { PageObjects } = require('../../pageobjects/PageObjects');
            //const Mappage = new PageObjects(this.page1).Mappage;

            console.log(`[${new Date().toISOString()}] Starting geofence creation for shape: ${shape}`);
            appendToLogFile(`[${new Date().toISOString()}] Starting geofence creation for shape: ${shape}`);

            // Ensure any interfering dialog is closed
            const interferingDialog = await this.page1.$('.dialog-selector'); // Replace with the actual selector for the dialog
            if (interferingDialog) {
                console.log("Interfering dialog detected. Closing it...");
                appendToLogFile("Interfering dialog detected. Closing it...");
                await this.page1.click('.dialog-close-button'); // Replace with the actual close button selector
                await this.page1.waitForTimeout(500); // Wait briefly to ensure the dialog is closed
            }

            // Get the bounding box of the map tile
            const mapTileElement = await this.page1.$('.map-container.flex-grow'); // Select the map tile element
            if (!mapTileElement) {
                throw new Error('Map tile element not found.');
                appendToLogFile('Map tile element not found.');
            }
            const boundingBox = await mapTileElement.boundingBox();
            if (!boundingBox) {
                throw new Error('Failed to retrieve the bounding box of the map tile.');
                appendToLogFile('Failed to retrieve the bounding box of the map tile.');
            }

            // Calculate the center point of the map tile
            const centerX = boundingBox.x + boundingBox.width / 2;
            const centerY = boundingBox.y + boundingBox.height / 2;
            console.log(`Map tile bounding box: ${JSON.stringify(boundingBox)}`);
            appendToLogFile(`Map tile bounding box: ${JSON.stringify(boundingBox)}`);
            console.log(`Map tile center point: (${centerX}, ${centerY})`);
            appendToLogFile(`Map tile center point: (${centerX}, ${centerY})`);

            switch (shape.toLowerCase()) {
                case 'polygon': {
                    console.log("Selecting the Polygon geofence tool...");
                    appendToLogFile("Selecting the Polygon geofence tool...");
                    await this.geofenceShapePolygon_button.click();

                    console.log("Drawing the Polygon geofence...");
                    appendToLogFile("Drawing the Polygon geofence...");

                    // Define the radius for the polygon (scaled to half the original size)
                    const radius = 150; // Original radius was 300
                    const numberOfSides = 5; // Change this value if you want a different polygon

                    // Calculate the points of the polygon using trigonometry
                    const points: { x: number; y: number }[] = [];
                    for (let i = 0; i < numberOfSides; i++) {
                        const angle = (2 * Math.PI * i) / numberOfSides;
                        const x = centerX + radius * Math.cos(angle);
                        const y = centerY + radius * Math.sin(angle);
                        points.push({ x, y });
                    }

                    // Click on each point to draw the polygon
                    for (const point of points) {
                        await this.page1.mouse.click(point.x, point.y);
                        console.log(`Clicked point at (${point.x}, ${point.y})`);
                        appendToLogFile(`Clicked point at (${point.x}, ${point.y})`);
                    }

                    // Close the polygon by either clicking the first point again or triggering the polygon completion
                    console.log("Closing the polygon...");
                    appendToLogFile("Closing the polygon...");
                    await this.page1.mouse.click(points[0].x, points[0].y); // Click the first point again
                    await this.page1.mouse.click(points[1].x, points[1].y); // Click the second point again

                    console.log("Polygon geofence created successfully.");
                    appendToLogFile("Polygon geofence created successfully.");
                    break;
                }

                case 'circle': {
                    console.log("Selecting the Circle geofence tool...");
                    appendToLogFile("Selecting the Circle geofence tool...");
                    await this.geofenceShapeCircle_button.click();

                    console.log("Drawing the Circle geofence...");
                    appendToLogFile("Drawing the Circle geofence...");

                    // Define the scaled positions for the circle (half the original size)
                    const sourcePosition = { x: centerX - 75, y: centerY - 75 }; // Half of the original offset
                    const targetPosition = { x: centerX + 75, y: centerY + 75 }; // Half of the original offset

                    await this.map_container.click();
                    await this.map_container.dragTo(this.map_container, {
                        force: true,
                        sourcePosition,
                        targetPosition,
                    });

                    console.log("Circle geofence created successfully.");
                    appendToLogFile("Circle geofence created successfully.");
                    break;
                }

                case 'rectangle': {
                    console.log("Selecting the Rectangle geofence tool...");
                    appendToLogFile("Selecting the Rectangle geofence tool...");
                    await this.geofenceShapeRectangle_button.click();

                    console.log("Drawing the Rectangle geofence...");
                    appendToLogFile("Drawing the Rectangle geofence...");

                    // Define the scaled positions for the rectangle (half the original size)
                    const sourcePosition = { x: centerX - 75, y: centerY - 75 }; // Half of the original offset
                    const targetPosition = { x: centerX + 75, y: centerY + 75 }; // Half of the original offset

                    await this.map_container.click();
                    await this.map_container.dragTo(this.map_container, {
                        force: true,
                        sourcePosition,
                        targetPosition,
                    });

                    console.log("Rectangle geofence created successfully.");
                    appendToLogFile("Rectangle geofence created successfully.");
                    break;
                }

                default:
                    throw new Error(`Invalid shape: ${shape}. Supported shapes are 'polygon', 'circle', and 'rectangle'.`);
                    appendToLogFile(`Invalid shape: ${shape}. Supported shapes are 'polygon', 'circle', and 'rectangle'.`);
            }
        } catch (error) {
            console.error(`[${new Date().toISOString()}] Failed to create geofence for shape: ${shape}`);
            appendToLogFile(`[${new Date().toISOString()}] Failed to create geofence for shape: ${shape}`);
            console.error(error);
            throw new Error(`Error creating geofence shape '${shape}': ${error instanceof Error ? error.message : String(error)}`);
            appendToLogFile(`Error creating geofence shape '${shape}': ${error instanceof Error ? error.message : String(error)}`);
        }
    }


    /**
           * Function:  SaveGeofence
           * Purpose:  Used to Save a Geofence
           * 
           * 
           * @param uniqueGeofenceName: Name of the Geofence
           * 
           */

    //Reviewed - 04/09/2025
    //Save Geofence after creation
    async SaveGeofence(uniqueGeofenceName: string) {
        try {
            //const { PageObjects } = require('../../pageobjects/PageObjects');
            //const Mappage = new PageObjects(this.page1).Mappage;

            console.log(`Saving geofence: ${uniqueGeofenceName}`);
            appendToLogFile(`Saving geofence: ${uniqueGeofenceName}`);

            // Wait for the save button to be visible
            console.log("Waiting for the save button to be visible...");
            appendToLogFile("Waiting for the save button to be visible...");
            await expect(this.saveGeofence_button).toBeVisible();

            // Check if the save button is enabled
            const isSaveButtonEnabled = await this.saveGeofence_button.isEnabled();
            if (!isSaveButtonEnabled) {
                console.error(`Save button is not enabled for geofence "${uniqueGeofenceName}". Cannot proceed with saving.`);
                appendToLogFile(`Save button is not enabled for geofence "${uniqueGeofenceName}". Cannot proceed with saving.`);
                throw new Error(`Save button is disabled. Geofence "${uniqueGeofenceName}" cannot be saved.`);
                appendToLogFile(`Save button is disabled. Geofence "${uniqueGeofenceName}" cannot be saved.`);
            }

            console.log("Save button is enabled. Clicking the save button...");
            appendToLogFile("Save button is enabled. Clicking the save button...");
            await this.saveGeofence_button.click();

            // Wait for the success notification to appear
            const successMessage = 'Geofence created successfully';
            console.log("Waiting for the success notification...");
            appendToLogFile("Waiting for the success notification...");
            await expect(
                this.genericGeofence_notification.filter({ hasText: successMessage }).first()).toBeVisible();
            console.log(`Geofence "${uniqueGeofenceName}" saved successfully`);
            appendToLogFile(`Geofence "${uniqueGeofenceName}" saved successfully`);
        } catch (error) {
            console.error(`Failed to save geofence "${uniqueGeofenceName}".`, error);
            appendToLogFile(`Failed to save geofence "${uniqueGeofenceName}".` + error);
            throw error; // Re-throw the error to ensure the test fails
        }
    }


    /**
           * Function:  SearchGeofence
           * Purpose:  Used to Search for a Geofence
           * 
           * 
           * @param geofenceID: Name of the Geofence
           * 
           */
    //updated, built in scenario of if the dialog is already open - 23/09/2025 GB
    //Search for a Geofence in the Geofence panel
    async SearchGeofence(geofenceID: string) {
        try {
            console.log(`[SearchGeofence] Starting search for geofence with ID: ${geofenceID}`);
            appendToLogFile(`[SearchGeofence] Starting search for geofence with ID: ${geofenceID}`);

            // Check if the Geofence panel is already visible
            const isGeofenceDialogVisible = await this.geofence_dialog.isVisible();
            if (!isGeofenceDialogVisible) {
                console.log(`[SearchGeofence] Geofence dialog is not visible. Clicking the Geofence panel button...`);
                appendToLogFile(`[SearchGeofence] Geofence dialog is not visible. Clicking the Geofence panel button...`);
                await this.mapToolGeofences_button.click();

                console.log("[SearchGeofence] Waiting for the Geofence panel to become visible...");
                appendToLogFile("[SearchGeofence] Waiting for the Geofence panel to become visible...");
                await expect(this.geofence_dialog).toBeVisible({ timeout: 10000 });
                console.log("[SearchGeofence] Geofence panel is now visible.");
                appendToLogFile("[SearchGeofence] Geofence panel is now visible.");
            } else {
                console.log("[SearchGeofence] Geofence panel is already visible. Skipping the button click.");
                appendToLogFile("[SearchGeofence] Geofence panel is already visible. Skipping the button click.");
            }

            // Interact with the search textbox
            console.log("[SearchGeofence] Clicking the search textbox...");
            appendToLogFile("[SearchGeofence] Clicking the search textbox...");
            await this.searchGeofence_textbox.click();

            console.log(`[SearchGeofence] Filling the search textbox with geofence ID: ${geofenceID}`);
            appendToLogFile(`[SearchGeofence] Filling the search textbox with geofence ID: ${geofenceID}`);
            await this.searchGeofence_textbox.fill(geofenceID);

            console.log("[SearchGeofence] Pressing 'Enter' to execute the search...");
            appendToLogFile("[SearchGeofence] Pressing 'Enter' to execute the search...");
            await this.searchGeofence_textbox.press('Enter');

            // Wait for the search results to appear
            console.log("[SearchGeofence] Waiting for the search results to load...");
            appendToLogFile("[SearchGeofence] Waiting for the search results to load...");
            await expect(
                this.geofence_list.filter({ hasText: geofenceID }).first()
            ).toBeVisible({ timeout: 10000 });

            console.log(`[SearchGeofence] Geofence with ID "${geofenceID}" found successfully.`);
            appendToLogFile(`[SearchGeofence] Geofence with ID "${geofenceID}" found successfully.`);
        } catch (error) {
            console.error(`[SearchGeofence] Failed to search for geofence with ID "${geofenceID}".`, error);
            appendToLogFile(`[SearchGeofence] Failed to search for geofence with ID "${geofenceID}".` + error);
            throw error; // Re-throw the error to ensure the test fails
        }
    }


    /**
           * Function:  SearchGeofenceInEditor
           * Purpose:  Used to Search for a Geofence within the Geofence Editor
           * 
           * 
           * @param geofenceID: Name of the Geofence
           * 
           */
    //Reviewed - 04/09/2025
    // Search for a Geofence in the Geofence editor popup
    async SearchGeofenceInEditor(geofenceID: string) {
    try {
        console.log(`[SearchGeofenceInEditor] Starting search for geofence with ID: ${geofenceID}`);
        appendToLogFile(`[SearchGeofenceInEditor] Starting search for geofence with ID: ${geofenceID}`);

        // Interact with the search textbox
        console.log("[SearchGeofenceInEditor] Clicking the search textbox...");
        appendToLogFile("[SearchGeofenceInEditor] Clicking the search textbox...");
        await this.searchGeofence_textbox.click();

        console.log(`[SearchGeofenceInEditor] Filling the search textbox with geofence ID: ${geofenceID}`);
        appendToLogFile(`[SearchGeofenceInEditor] Filling the search textbox with geofence ID: ${geofenceID}`);
        await this.searchGeofence_textbox.fill(geofenceID);

        console.log("[SearchGeofenceInEditor] Pressing 'Enter' to execute the search...");
        appendToLogFile("[SearchGeofenceInEditor] Pressing 'Enter' to execute the search...");
        await this.searchGeofence_textbox.press('Enter');

        // Wait for the search results to appear
        console.log("[SearchGeofenceInEditor] Waiting for the geofence to appear in the list...");
        appendToLogFile("[SearchGeofenceInEditor] Waiting for the geofence to appear in the list...");
        await expect(this.geofenceList_button).toBeVisible({
            timeout: 10000, // Wait up to 10 seconds for the geofence to appear
        });

        console.log("[SearchGeofenceInEditor] Validating that the geofence ID matches...");
        appendToLogFile("[SearchGeofenceInEditor] Validating that the geofence ID matches...");
        await expect(this.geofenceList_button).toHaveText(geofenceID);

        // Click on the geofence in the list
        console.log(`[SearchGeofenceInEditor] Clicking on the geofence with ID: ${geofenceID}`);
        appendToLogFile(`[SearchGeofenceInEditor] Clicking on the geofence with ID: ${geofenceID}`);
        await this.geofenceList_button.click();

        console.log(`[SearchGeofenceInEditor] Geofence with ID "${geofenceID}" selected successfully.`);
        appendToLogFile(`[SearchGeofenceInEditor] Geofence with ID "${geofenceID}" selected successfully.`);
    } catch (error) {
        console.error(`[SearchGeofenceInEditor] ❌ Failed to search for or select geofence with ID "${geofenceID}".`, error);
        appendToLogFile(`[SearchGeofenceInEditor] ❌ Failed to search for or select geofence with ID "${geofenceID}".` + error);
        throw error; // Re-throw the error to ensure the test fails
    }
}



    /**
          * Function:  GeofenceVisibleOnMap
          * Purpose:  Verify Geofence is visible on the map after creation
          * 
          * 
          * @param uniqueGeofenceName: Name of the Geofence
          * 
          */
    //Reviewed - 04/09/2025
    //
    async GeofenceVisibleOnMap(uniqueGeofenceName: string) {
        try {
            console.log(`Checking if geofence "${uniqueGeofenceName}" is visible on the map...`);
            appendToLogFile(`Checking if geofence "${uniqueGeofenceName}" is visible on the map...`);

            // Construct a safe locator for the geofence on the map
            const geofenceOnMapLocator = this.page1.locator(
                `//*[local-name() = 'div'][starts-with(@class,'leaflet-tooltip') and contains(@class,'leaflet-zoom-animated leaflet-tooltip') and contains(normalize-space(.), "${uniqueGeofenceName}")]`
            );

            // Wait for the geofence to become visible
            await expect(geofenceOnMapLocator).toBeVisible({
                timeout: 10000, // Wait up to 10 seconds for the geofence to appear
            });

            console.log(`Geofence "${uniqueGeofenceName}" is visible on the map.`);
            appendToLogFile(`Geofence "${uniqueGeofenceName}" is visible on the map.`);
        } catch (error) {
            console.error(`Geofence "${uniqueGeofenceName}" is not visible on the map.`);
            appendToLogFile(`Geofence "${uniqueGeofenceName}" is not visible on the map.`);
            throw error; // Re-throw the error to ensure the test fails
        }
    }


    /**
          * Function:  RightClickOnGeofence
          * Purpose:  Right clicks on Geofence on the map tile
          * 
          * 
          * @param uniqueGeofenceName: Name of the Geofence
          * 
          * NOTE - function works, but sometimes selects units or incidents on the geofence, need to not select those.
          */
    async RightClickOnGeofence(uniqueGeofenceName: string) {
        // Locate the geofence tooltip element
        const geofencePathLocator = this.page1.locator(
            `//*[local-name() = 'div'][starts-with(@class,'leaflet-tooltip') and contains(@class,'leaflet-zoom-animated leaflet-tooltip') and contains(normalize-space(.), "${uniqueGeofenceName}")]`
        );

        // Ensure the geofence is visible
        await expect(geofencePathLocator).toBeVisible({ timeout: 15000 });

        // Get the bounding box of the geofence
        const box = await geofencePathLocator.boundingBox();
        if (!box) {
            throw new Error(`❌ Could not resolve polygon for geofence "${uniqueGeofenceName}"`);
            appendToLogFile(`❌ Could not resolve polygon for geofence "${uniqueGeofenceName}"`);
        }

        // Locate all icons within the geofence
        const iconLocators = this.page1.locator(`img.icon-image-small`);
        const iconCount = await iconLocators.count();
        const iconBoxes: { x: number; y: number; width: number; height: number }[] = [];

        for (let i = 0; i < iconCount; i++) {
            const iconBox = await iconLocators.nth(i).boundingBox();
            if (iconBox) {
                iconBoxes.push(iconBox);
            }
        }

        // Calculate a safe click position within the geofence
        const candidatePositions = [
            { x: box.x + box.width / 2, y: box.y + box.height / 2 }, // Center
            { x: box.x + box.width / 2 - 10, y: box.y + box.height / 2 - 10 }, // Top-left offset
            { x: box.x + box.width / 2 + 10, y: box.y + box.height / 2 - 10 }, // Top-right offset
            { x: box.x + box.width / 2 - 10, y: box.y + box.height / 2 + 10 }, // Bottom-left offset
            { x: box.x + box.width / 2 + 10, y: box.y + box.height / 2 + 10 }, // Bottom-right offset
        ];

        let safePosition = null;

        for (const position of candidatePositions) {
            let isSafe = true;

            for (const iconBox of iconBoxes) {
                if (
                    position.x >= iconBox.x &&
                    position.x <= iconBox.x + iconBox.width &&
                    position.y >= iconBox.y &&
                    position.y <= iconBox.y + iconBox.height
                ) {
                    isSafe = false;
                    break;
                }
            }

            if (isSafe) {
                safePosition = position;
                break;
            }
        }

        // Perform the right-click if a safe position was found
        if (safePosition) {
            await this.page1.mouse.click(safePosition.x, safePosition.y, { button: 'right' });
            console.log(`✅ Right-clicked geofence "${uniqueGeofenceName}" at position (${safePosition.x}, ${safePosition.y})`);
            appendToLogFile(`✅ Right-clicked geofence "${uniqueGeofenceName}" at position (${safePosition.x}, ${safePosition.y})`);
        } else {
            throw new Error(
                `❌ Could not find a safe position to right-click within geofence "${uniqueGeofenceName}".` +
                ` Detected ${iconBoxes.length} icons within the geofence.`
            );
            appendToLogFile(
                `❌ Could not find a safe position to right-click within geofence "${uniqueGeofenceName}".` +
                ` Detected ${iconBoxes.length} icons within the geofence.`
            );
        }

        // Verify that the context menu appeared
        const contextMenu = this.page1.locator(
            `//div[contains(@class, 'leaflet-contextmenu') and contains(@style, 'display: block')]`
        );
        await expect(contextMenu).toBeVisible({ timeout: 5000 });
    }




    /**
           * Function:  SelectContextMenuOption
           * Purpose:  Navigates Geofence Context menu following Right clicks on Geofence on the map tile
           * 
           * 
           * @param option: Geofence context menu option
           * 
           */
    //select context menu option from geofence context menu
    async SelectContextMenuOption(option: string) {
        const contextMenuOption = this.page1.locator(`//div[contains(@class, "leaflet-contextmenu")]//a[contains(@class, "leaflet-contextmenu-item") and normalize-space(text())="${option}"]`);
        await contextMenuOption.click();
        console.log("Context menu option " + option + " selected successfully");
        appendToLogFile("Context menu option " + option + " selected successfully");
    }





    /**
          * Function:  SendMessageToUnits
          * Purpose:  Sends message to units within Geofence
          * 
          * 
          * @param genfenceID: Name of Geofence,
          * @param unitID: Unit ID,
          * @param subject: Message subject,
          * @param message: Message body,
          * @param filePath: Message attachment file path: 
          * 
          */
    //file path must be passed as parameter like this example;;
    //'C:/PlayWright/Automated Testing/tests/tests_GB/starwars.txt'
    async SendMessageToUnits(
        genfenceID: string,
        unitID: string,
        subject: string,
        message: string,
        filePath: string
    ) {
        // Locators
        const sendMessageToUnits_dialog = this.page1.locator("//div[contains(@class, 'send-message-dialog')]");
        const recipients_list = this.page1.locator("//div[@class='selected-recipients-list flex-row']");
        const subject_textbox = this.page1.locator("//input[@id='msg-subject']");
        const messageBody_textbox = this.page1.locator("//textarea[@id='msg-text']");
        const attachMedia_button = this.page1.locator("//img[@class='add-icon cd-tabbable']");
        //const AddAttachmentButton = this.page1.getByRole('button', { name: 'Add Attachment' });
        const sendMessage_button = this.page1.locator(`//button[normalize-space()='Send Message']`);
        const noUnitsInGeofence_notification = this.page1.locator(`//div[normalize-space()='No units in selected geofence(s)']`);
        //const messageSent_notification = this.page1.locator(`//div[normalize-space()='Message sent to units : '${genfenceID}]`);

        // Ensure the dialog is visible
        await expect(sendMessageToUnits_dialog).toBeVisible();

        // Verify recipients list
        await expect(recipients_list).toHaveText(`${genfenceID} UNITS`);

        // Fill in subject and message body
        await subject_textbox.fill(subject);
        await messageBody_textbox.fill(message);

        // Add attachment
        const [fileChooser] = await Promise.all([
            this.page1.waitForEvent('filechooser'), // Wait for the file chooser event
            attachMedia_button.click(), // Trigger the file chooser
        ]);

        // Set the file to be uploaded
        await fileChooser.setFiles(filePath);

        // Assert the send button is enabled
        await expect(sendMessage_button).toBeEnabled();

        // Send the message
        await sendMessage_button.click();

        //failure scenario if no units are visible in geofence
        if (await noUnitsInGeofence_notification.isVisible()) {
            console.log("No units in selected geofence notification received");
            appendToLogFile("No units in selected geofence notification received");
            return;
        }
        //else {
        //wait for message successfully sent notification
        //example notification text: "Message sent to units : GeoFence_1759142534941"
        //  await expect(messageSent_notification).toBeVisible({ timeout: 3000});
        //}

        console.log("Message sent to Geofence Unit(s)");
        appendToLogFile("Message sent to Geofence Unit(s)");
    }






    /**
           * Function:  SetAllGeofenceNotifications
           * Purpose:  Set Geofence Notification attributes
           * 
           * 
           * @param geofenceID: Name of Geofence,
           * @param recipients: recipient of notification(s)
           * 
           */
    async SetAllGeofenceNotifications(geofenceID: string, recipients: string) {
        // Validate input parameters
        if (!geofenceID || !recipients) {
            throw new Error(`Invalid parameters: geofenceID=${geofenceID}, recipients=${recipients}`);
            appendToLogFile(`Invalid parameters: geofenceID=${geofenceID}, recipients=${recipients}`);
        }

        const CommonUtilsMappage = new CommonUtilsMap(this.page1);

        // Search for the geofence
        await this.searchGeofence_textbox.click();
        await this.searchGeofence_textbox.fill(geofenceID);
        await this.searchGeofence_textbox.press('Enter');

        // Wait for the geofence to appear in the list and verify
        await expect(this.geofenceList_button).toBeVisible();
        console.log("Geofence list button should be visible");
        appendToLogFile("Geofence list button should be visible");
        await expect(this.geofenceList_button).toHaveText(geofenceID);
        console.log(`Expected geofence list to contain ID: ${geofenceID}`);
        appendToLogFile(`Expected geofence list to contain ID: ${geofenceID}`);

        // Click on the geofence in the list
        await this.geofenceList_button.click();

        // Wait for the geofence editor to be ready
        await expect(this.geofenceEditor_dialog).toBeVisible();
        console.log("Geofence editor dialog visible");
        appendToLogFile("Geofence editor dialog visible");

        // Update and delete geofence from editor
        await this.updatedGeofence_burgermenu.click();
        await expect(this.notificationSettings_button).toBeVisible();
        console.log("Notification settings button should be visible");
        appendToLogFile("Notification settings button should be visible");
        await this.notificationSettings_button.click();

        // Wait for notification settings to load
        await expect(this.geofenceNotification_dialog).toBeVisible();
        console.log("Geofence notification dialog is visible");
        appendToLogFile("Geofence notification dialog is visible");

        // Set notification options
        await this.incidentCreation_checkbox.click();
        await this.unitEnter_checkbox.click();
        await this.unitExit_checkbox.click();

        // Set recipients for notifications
        try {
            await CommonUtilsMappage.SelectDropdownNotificationRecipient("Notification Recipients", recipients);
        } catch (error) {
            console.error(`Failed to set recipients: ${recipients}`, error);
            appendToLogFile(`Failed to set recipients: ${recipients}` + error);
            throw error; // Re-throw the error to fail the test
        }

        // Submit the changes
        await expect(this.submit_button).toBeVisible();
        console.log("Submit button should be visible");
        appendToLogFile("Submit button should be visible");
        await this.submit_button.click();
    }


    /**
          * Function:  CheckGeofenceNotification
          * Purpose:  Check for appearance of Geofence Notifications
          * 
          * 
          * @param baseText: text string to search for if mentioned,
          * @param geofenceID?: Geofence ID if mentioned,
          * @param incidentID?: Incident ID if mentioned,
          * @param unitID?: Unit ID if mentioned
          * 
          */
    async CheckGeofenceNotification(
        baseText: string,
        geofenceID?: string,
        incidentID?: string,
        unitID?: string
    ) {
        if (!baseText) throw new Error("baseText is required");

        const notifications = this.page1.locator(".ui-notification-content.flex-col.flex-grow");
        const timeoutMs = 60_000; // Increased timeout to 60 seconds
        const normalize = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

        const expectedParts = [
            normalize(baseText),
            ...(geofenceID ? [normalize(geofenceID)] : []),
            ...(incidentID ? [normalize(incidentID)] : []),
            ...(unitID ? [normalize(unitID)] : [])
        ];

        await expect.poll(
            async () => {
                const snapshot = await notifications.allTextContents();
                const normalized = snapshot.map(t => normalize(t || ""));

                // Debugging logs
                console.log("🔍 Captured notifications (raw):", snapshot);
                appendToLogFile("🔍 Captured notifications (raw):" + snapshot);
                console.log("🔍 Captured notifications (normalized):", normalized);
                appendToLogFile("🔍 Captured notifications (normalized):"+ normalized);
                console.log("🔍 Expected parts:", expectedParts);
                appendToLogFile("🔍 Expected parts:" + expectedParts);

                // Find the first notification that contains all parts
                const match = normalized.find(text =>
                    expectedParts.every(part => text.includes(part))
                );

                return match ? "FOUND" : null;
            },
            {
                timeout: timeoutMs,
                message: `Waiting for a notification containing: ${expectedParts.join(", ")}`
            }
        ).toBe("FOUND");

        console.log(`✅ Notification found with parts: ${expectedParts.join(", ")}`);
        appendToLogFile(`✅ Notification found with parts: ${expectedParts.join(", ")}`);
    }


    /**
               * Function:  AssertNoGeofenceNotification
               * Purpose:  Check for lack of Geofence Notifications
               * 
               * 
               * @param baseText: text string to search for if mentioned,
               * @param geofenceID?: Geofence ID if mentioned,
               * @param incidentID?: Incident ID if mentioned,
               * @param unitID?: Unit ID if mentioned
               * 
               */
    async AssertNoGeofenceNotification(
        baseText: string,
        geofenceID?: string,
        incidentID?: string,
        unitID?: string
    ) {
        if (!baseText) throw new Error("baseText is required");

        const notifications = this.page1.locator(
            "xpath=(//div[@class='ui-notification-content flex-col flex-grow'])"
        );

        const timeoutMs = 30_000;
        const pollIntervalMs = 400;

        const normalize = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

        const unexpectedParts = [
            normalize(baseText),
            ...(geofenceID ? [normalize(geofenceID)] : []),
            ...(incidentID ? [normalize(incidentID)] : []),
            ...(unitID ? [normalize(unitID)] : [])
        ];

        const deadline = Date.now() + timeoutMs;
        let lastSnapshot: string[] = [];

        while (Date.now() < deadline) {
            // Safely gather notification texts (may be empty)
            try {
                lastSnapshot = await notifications.allTextContents();
            } catch {
                lastSnapshot = [];
            }

            // Normalize each notification text once
            const normalizedNotifications = lastSnapshot.map(t => normalize(t || ''));

            // Check each notification to ensure none contain all unexpected parts
            const foundUnexpectedNotification = normalizedNotifications.some(text =>
                unexpectedParts.every(part => text.includes(part))
            );

            if (foundUnexpectedNotification) {
                console.error("❌ Unexpected notification found:", lastSnapshot);
                appendToLogFile("❌ Unexpected notification found:" + lastSnapshot);
                throw new Error(
                    `Unexpected notification containing: ${unexpectedParts.join(', ')} ` +
                    `was found.\nLast notifications: ${JSON.stringify(lastSnapshot)}`
                );
            }

            // No unexpected notifications found yet — wait and retry
            await new Promise(r => setTimeout(r, pollIntervalMs));
        }

        // Success — no unexpected notifications were found within the timeout
        console.log(`✅ No notifications matched the unexpected parts: ${unexpectedParts.join(', ')}`);
        appendToLogFile(`✅ No notifications matched the unexpected parts: ${unexpectedParts.join(', ')}`);
    }






    /**
 * Function: ToggleGeofence
 * Purpose: Safely toggle a specific geofence between ON and OFF states.
 *
 * @param geofenceName - The name of the geofence to toggle
 * @param onOrOff - Desired toggle state ("On" or "Off")
 *
 * Behavior:
 * - Checks the current toggle state before changing it.
 * - Does not interact with the toggle if it’s already in the desired state.
 * - Logs all actions to both console and log file.
 */
async ToggleGeofence(geofenceName: string, onOrOff: "On" | "Off"): Promise<void> {
    const page = this.page1;

    // Locate the geofence row by its label title
    const geofenceRow = page.locator(`//label[@title="${geofenceName}"]/ancestor::li`);
    await expect(geofenceRow).toBeVisible({ timeout: 5000 });

    const activeToggle = geofenceRow.locator('.outer-slider.active');
    const inactiveToggle = geofenceRow.locator('.outer-slider:not(.active)');

    const logMsg = (msg: string) => {
        console.log(msg);
        appendToLogFile(msg);
    };

    logMsg(`🔍 Checking toggle state for geofence "${geofenceName}"...`);

    const isActive = await activeToggle.isVisible();

    if (onOrOff === "On") {
        if (isActive) {
            logMsg(`✅ Geofence "${geofenceName}" is already ON. No action taken.`);
        } else {
            logMsg(`🟢 Enabling geofence "${geofenceName}"...`);
            await inactiveToggle.click();
            await expect(activeToggle).toBeVisible({ timeout: 5000 });
            logMsg(`✅ Geofence "${geofenceName}" has been enabled.`);
        }
    } else if (onOrOff === "Off") {
        if (!isActive) {
            logMsg(`✅ Geofence "${geofenceName}" is already OFF. No action taken.`);
        } else {
            logMsg(`🔴 Disabling geofence "${geofenceName}"...`);
            await activeToggle.click();
            await expect(inactiveToggle).toBeVisible({ timeout: 5000 });
            logMsg(`✅ Geofence "${geofenceName}" has been disabled.`);
        }
    } else {
        const errMsg = `❌ Invalid state "${onOrOff}" provided. Use "On" or "Off".`;
        logMsg(errMsg);
        throw new Error(errMsg);
    }

    // Close the Geofence dialog to restore map visibility
    await this.mapToolGeofences_button.click();
    logMsg(`📘 Closed Geofence dialog after toggling "${geofenceName}".`);
}


    async CreateAndSaveGeofence(geofenceID: string, description: string): Promise<boolean> {
    try {
        console.log(`[CreateAndSaveGeofence] Starting creation for ID: ${geofenceID}, description: "${description}"`);

        // Step 1: Open Geofences panel
        await this.mapToolGeofences_button.click();
        await expect(this.geofence_dialog).toBeVisible({ timeout: 10000 });
        console.log("[CreateAndSaveGeofence] Geofences panel is visible.");

        // Step 2: Open Geofence Editor
        await this.openGeofenceEditor_button.click();
        await expect(this.geofenceEditor_dialog).toBeVisible({ timeout: 10000 });
        console.log("[CreateAndSaveGeofence] Geofence Editor is visible.");

        // Step 3: Create new Geofence
        await this.createGeofence_button.click();

        // Step 4: Fill details
        await this.geofenceName_textbox.fill(geofenceID);
        console.log(`[CreateAndSaveGeofence] Geofence ID set: ${geofenceID}`);

        await this.geofenceDescription_textbox.fill(description);
        console.log(`[CreateAndSaveGeofence] Description set: ${description}`);

        // Step 5: Select agency (MPS)
        await this.geogenceAgencyValue_textbox.click();
        await this.geofenceAgenciesdropdown_selection.click();
        console.log("[CreateAndSaveGeofence] Agency set to MPS.");

        console.log(`[CreateAndSaveGeofence] Completed setup for Geofence '${geofenceID}'.`);

        // Step 6: Save the Geofence
        console.log("Waiting for the save button to be visible...");
        await expect(this.saveGeofence_button).toBeVisible();

        // Check if the save button is enabled
        const isSaveButtonEnabled = await this.saveGeofence_button.isEnabled();
        if (!isSaveButtonEnabled) {
            console.error(`Save button is not enabled for geofence "${geofenceID}". Cannot proceed with saving.`);
            return false; // Return false if the save button is not enabled
        }

        console.log("Save button is enabled. Clicking the save button...");
        await this.saveGeofence_button.click();

        // Wait for the success notification to appear
        const successMessage = 'Geofence created successfully';
        console.log("Waiting for the success notification...");
        await expect(
            this.genericGeofence_notification.filter({ hasText: successMessage }).first()).toBeVisible();
        console.log(`Geofence "${geofenceID}" saved successfully`);

        // Return true indicating success
        return true;
    } catch (error) {
        console.error(`[CreateAndSaveGeofence] Failed to create and save geofence "${geofenceID}". Error:`, error);
        return false; // Return false if any error occurs
    }
}
}
export { GeoFence }