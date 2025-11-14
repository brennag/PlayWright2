import { Locator, Page, expect } from '@playwright/test';
import { DialogOpen } from './DialogOpen';
import { appendToLogFile } from "../../tests/testlogs";

class Admin {
    page1: Page;
    adminSideMenu_Button: Locator;
    level1_accordian: Locator;
    specialSituationTypes_title: Locator;
    specialSituation_map: Locator;
    specialSituationLocation_textbox: Locator;
    specialSituationLocation_picklist: Locator;
    specialSituationLocationPin_icon: Locator;
    addSSBoundary_button: Locator;
    drawBoundaryPolygon_button: Locator;
    ssOK_button: Locator;
    addSSRow_button: Locator;
    specialSituationOutsidePolygon_error: Locator;
    specialSituationSave_button: Locator;

    constructor(page1: Page) {
        this.page1 = page1;
        this.adminSideMenu_Button = page1.locator(`//button[@id='adminMenuBtn']`);
        this.level1_accordian = page1.locator(`//*[local-name() = 'a'][contains(normalize-space(.), '') and @aria-expanded='true' and @class='accordion-toggle' and @class='accordion-toggle' and @data-toggle='collapse']`);
        // Special Situation fields
        this.specialSituationTypes_title = page1.locator(`//span[normalize-space()='Special situation types']`);
        this.specialSituation_map = page1.locator(`//div[@id='map']`);
        this.specialSituationLocation_textbox = page1.locator(`//div[@id='LOCATION-INPUT-FIELD']//input[@type='text']`);
        this.specialSituationLocation_picklist = page1.locator(`//*[local-name() = 'angwrap-dialog-location']//*[local-name() = 'div'][@class='location-result cd-tabbable handle-own-tab-out' and contains(normalize-space(.), '')]`);
        this.specialSituationLocationPin_icon = page1.locator(`//*[local-name() = 'area-map']//*[local-name() = 'img'][@class='leaflet-marker-icon leaflet-zoom-animated leaflet-interactive' and @tabindex='0']`);
        // TODO - get XY values from location pin for function
        this.addSSBoundary_button = page1.locator(`//*[local-name() = 'button'][normalize-space(.) = 'Add boundary']`);
        this.drawBoundaryPolygon_button = page1.locator(`//a[@title='Draw Polygon']`);
        this.ssOK_button = page1.locator(`//*[local-name() = 'special-situation-tab']//*[local-name() = 'input'][@class='btn btn-default btn-primary btn-right cd-tabbable' and @value='OK']`);
        this.addSSRow_button = page1.locator(`//*[local-name() = 'special-situation-tab']//*[local-name() = 'input'][contains(@class,'btn') and @value='Add row']`);
        this.specialSituationOutsidePolygon_error = page1.locator(`//*[local-name() = 'special-situation-tab']//*[local-name() = 'div'][@class='alert alert-warning no-selected-group-warning ng-scope ng-animate ng-leave ng-leave-active']`);
        this.specialSituationSave_button = page1.locator(`//input[@value='Save']`);
    }


    async navigateMenu(first: string | null, second: string | null, third: string | null): Promise<void> {
        const DialogOpenPage = new DialogOpen(this.page1);

        // Click on the menu button to open the side menu (if not already open)
        if (!(await this.adminSideMenu_Button.isVisible())) {
            console.log("Opening the side menu...");
            await this.adminSideMenu_Button.click();
            await this.page1.waitForTimeout(1000); // Wait for the menu animation to complete
        } else {
            console.log("Side menu is already open.");
        }

        // Helper function to find and click an accordion header
        const clickAccordionHeader = async (headerText: string) => {
            const headerLocator = this.page1.locator(
                `//div[contains(@class, 'panel-heading')]//a[contains(@class, 'accordion-toggle') and .//span[normalize-space(.)="${headerText}"]]`
            );

            const contentPanelLocator = this.page1.locator(
                `//div[contains(@class, 'panel-heading')]//a[contains(@class, 'accordion-toggle') and .//span[normalize-space(.)="${headerText}"]]/following-sibling::div[contains(@class, 'panel-collapse')]`
            );

            // Check if the accordion is expanded by verifying the visibility of its content panel
            const isContentVisible = await contentPanelLocator.isVisible();

            if (!isContentVisible) {
                console.log(`Expanding accordion: ${headerText}`);
                await headerLocator.scrollIntoViewIfNeeded();
                await headerLocator.click();
                await this.page1.waitForTimeout(500); // Wait for the animation to complete
            } else {
                console.log(`Accordion "${headerText}" is already expanded.`);
            }
        };

        // Helper function to click a submenu item
        const clickSubmenuItem = async (submenuText: string) => {
            const submenuLocator = this.page1.locator(
                `//li[contains(@class, "admin-menu") and .//span[normalize-space()="${submenuText}"]]`
            );

            if (await submenuLocator.isVisible()) {
                console.log(`Clicking submenu item: ${submenuText}`);
                await submenuLocator.scrollIntoViewIfNeeded();
                await submenuLocator.click();
                await this.page1.waitForTimeout(500); // Wait for any navigation or loading
            } else {
                throw new Error(`Submenu item "${submenuText}" not found.`);
            }
        };

        // Build the list of menu options to navigate
        const menuOptions = [first, second, third].filter(option => option !== null && option !== undefined);
        console.log(`Number of options provided in Menu: ${menuOptions.length}`);

        for (let i = 0; i < menuOptions.length; i++) {
            const currentOption = menuOptions[i];
            console.log(`Navigating to menu option: ${currentOption}`);

            if (i === menuOptions.length - 1) {
                // If this is the last option, it is a submenu item
                await clickSubmenuItem(currentOption!);
            } else {
                // Otherwise, it is an accordion header
                await clickAccordionHeader(currentOption!);
            }
        }
    }


    async createSpecialSituation(
        location: string,
        lineType: string | null,
        fillType: string | null,
        lineWeight: number | null,
        fillPattern: string | null,
        lineColour: string | null,
        fillColour: string | null,
        icon: string | null,
        priority: string | null,
        requestor: string | null,
        requestorID: string | null,
        expiration: string | null,
        keyword: string | null,
        addInfo: string | null,
        description: string | null
    ): Promise<void> {
        // Ensure the Special Situation page is visible
        expect(await this.specialSituationTypes_title.isVisible()).toBeTruthy();
        // Ensure the map is visible
        expect(await this.specialSituation_map.isVisible()).toBeTruthy();

        // Fill location and select from picklist
        await this.specialSituationLocation_textbox.fill(location);
        await this.specialSituationLocation_picklist.nth(0).click();
        //record location selected from picklist
        //console.log("location selected from picklist: " + await this.specialSituationLocation_picklist.nth(0).textContent());
        //store selected location for further test use
        //const selectedLocation = await this.specialSituationLocation_picklist.nth(0).textContent();
        expect(await this.specialSituationLocationPin_icon.isVisible()).toBeTruthy();

        // Add boundary
        await this.addSSBoundary_button.click();
        await this.drawBoundaryPolygon_button.click();

        // Get bounding box details for the map
        const boundingBox = await this.specialSituation_map.boundingBox();
        if (!boundingBox) {
            throw new Error("Unable to retrieve the bounding box of the map.");
        }

        // Calculate the center of the bounding box
        const centerX = boundingBox.x + boundingBox.width / 2;
        const centerY = boundingBox.y + boundingBox.height / 2;

        // Define the hexagon points around the center
        const hexagonRadius = Math.min(boundingBox.width, boundingBox.height) * 0.3; // 30% of the smaller dimension
        const hexagonPoints = Array.from({ length: 6 }, (_, i) => {
            const angle = (Math.PI / 3) * i; // 60-degree increments
            return {
                x: centerX + hexagonRadius * Math.cos(angle),
                y: centerY + hexagonRadius * Math.sin(angle),
            };
        });

        // Simulate mouse clicks to draw the hexagon
        for (const point of hexagonPoints) {
            await this.page1.mouse.click(point.x, point.y);
        }

        // Close the hexagon by clicking the first point again
        await this.page1.mouse.click(hexagonPoints[0].x, hexagonPoints[0].y);

        // Wait for 2 seconds
        await this.page1.waitForTimeout(2000);

        // Confirm and save the special situation
        await this.ssOK_button.click();
        await this.addSSRow_button.click();

        
        await this.specialSituationSave_button.click();
        console.log("Special Situation added");
        

    }
}


 async function openSideMenu(page: Page): Promise<void> {
    appendToLogFile("Opening side menu...");
    const menuIcon = page.locator('//*[@class="oc-navbar-toggle"]');
    await menuIcon.click();
    await page.waitForTimeout(1000); // Wait for menu animation to complete
    //await menuIcon.click(); // Ensure menu remains open
    appendToLogFile("Side menu opened");
}

async function openAdminView(page: Page): Promise<Page> {
    appendToLogFile("Opening Admin View...");
    const adminDropdown = page.locator(
        '//button[@class="btn command-menu-div command-menu-dropdown"]'
    );
    if (await adminDropdown.isVisible()) {
        appendToLogFile("Admin dropdown is visible");
        await adminDropdown.hover(); // Keep the mouse over the dropdown to prevent collapse
        await adminDropdown.click(); // Open the dropdown
        appendToLogFile("Admin dropdown opened.");
    } else {
        appendToLogFile("Admin dropdown is not visible");
        console.error("Admin dropdown is not visible. Ensure the menu is expanded.");
        throw new Error("Failed to open Admin dropdown.");
    }

    const adminViewButton = page.locator('//button[@title="Admin View"]');
    await adminViewButton.scrollIntoViewIfNeeded();

    const [adminTab] = await Promise.all([
        page.waitForEvent("popup"),
        adminViewButton.click({ force: true }),
    ]);

    appendToLogFile("Admin View popup detected");
    return adminTab;
}


export { Admin, openAdminView, openSideMenu };