import { Page, Locator, expect } from '@playwright/test';
import { DialogOpen } from './DialogOpen';

class MenuNavigation {
  page: Page;
  menuicon: Locator;
  sideMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuicon = page.locator("//*[@class='oc-navbar-toggle']");
    this.sideMenu = this.page.locator(`//command-menu[@id='command-menu']`);
  }

  async OpenMenu(): Promise<void> {

    // Clicking on menu button
    if (await this.page.locator(`//*[@class="oc-navbar-toggle"]//*[@class="icon-bar"]`).nth(0).isVisible()) {
      await this.menuicon.click();
      console.log('Side Menu Opened');
      expect(this.sideMenu).toBeVisible();
      console.log('Side Menu is visible');
    }
    else {
      console.log('Side Menu already opened');
      expect(this.sideMenu).toBeVisible();
      console.log('Side Menu is visible');
    }

  }

  async NavigatingToOptionsInMenu(first?: string, second?: string, third?: string, fourth?: string, fifth?: string): Promise<boolean> {
    const DialogOpenPage = new DialogOpen(this.page);

    const list: string[] = [];
    if (first) list.push(first);
    if (second) list.push(second);
    if (third) list.push(third);
    if (fourth) list.push(fourth);
    if (fifth) list.push(fifth);

    // Log the number of menu options provided
    console.log(`Number of options provided in Menu: ${list.length}`);
    console.log(`Menu options: ${list.join(', ')}`);

    // Clicking on menu button
    await this.OpenMenu();
    console.log('Menu button clicked.');

    // Navigating through the menu options
    for (let i = 0; i < list.length - 1; i++) {
      const currentOption = list[i];
      console.log(`Navigating to option '${currentOption}' (index ${i}).`);

      if (currentOption) {
        // Find all collapsible elements in the menu
        const numberOfSimilarText = await this.page.$$(`//*[@id="menu-body"]//*[@class="Collapsible"]`);
        console.log(`Found ${numberOfSimilarText.length} collapsible elements in the menu.`);

        for (let j = 0; j < numberOfSimilarText.length; j++) {
          // Get the text content of the current collapsible element
          const text = await this.page.locator(`//*[@id="menu-body"]//*[@class="Collapsible"]`).nth(j).textContent();
          console.log(`Checking collapsible element ${j}: '${text?.trim()}'`);

          if (text?.includes(currentOption)) {
            console.log(`Match found for '${currentOption}' in collapsible element ${j}.`);

            // Check if the dropdown for the current option is already open
            if (await this.page.locator(`//*[@class="Collapsible__trigger is-open"]//*[text()="${currentOption}"]`).isVisible()) {
              console.log(`Dropdown for '${currentOption}' is already open.`);
            } else if (await this.page.locator(`//*[@class="Collapsible__trigger is-closed"]//*[text()="${currentOption}"]`).isVisible()) {
              console.log(`Dropdown for '${currentOption}' is closed. Clicking to open it.`);
              await this.page.locator(`//*[@class="Collapsible__trigger is-closed"]//*[text()="${currentOption}"]`).click();
            }

            // Exit the inner loop since the match was found
            break;
          }
        }
      }

      // Wait for 1 second before proceeding to the next option
      await this.page.waitForTimeout(1000);
      console.log(`Finished processing option '${currentOption}' (index ${i}).`);
    }

    // Handle the last option in the list
    const lastOption = list[list.length - 1];
    console.log(`Handling the last option in the list: '${lastOption}'`);

    if (lastOption) {
      // Check if the last option is a collapsible menu item that is open
      const isCollapsibleOpen = await this.page.locator(
        `//span[contains(@class, 'Collapsible__trigger') and contains(@class, 'is-open')]//div[@class='cd-tabbable' and text()="${lastOption}"]`
      ).isVisible();

      // Check if the last option is a collapsible menu item that is closed
      const isCollapsibleClosed = await this.page.locator(
        `//span[contains(@class, 'Collapsible__trigger') and contains(@class, 'is-closed')]//div[@class='cd-tabbable' and text()="${lastOption}"]`
      ).isVisible();

      // Check if the last option is a non-collapsible menu item
      const isNonCollapsible = await this.page.locator(
        `//div[@class="menu-leaf cd-tabbable menu-leaf-no-buttons" and text()="${lastOption}"]`
      ).isVisible();

      if (isCollapsibleOpen) {
        // If the last option is a collapsible menu item and is already open
        console.log(`The last option '${lastOption}' is a collapsible menu item and is already expanded. No action needed.`);
      } else if (isCollapsibleClosed) {
        // If the last option is a collapsible menu item but is closed, expand it
        console.log(`The last option '${lastOption}' is a collapsible menu item but is currently closed. Expanding it now.`);
        await this.page.locator(
          `//span[contains(@class, 'Collapsible__trigger') and contains(@class, 'is-closed')]//div[@class='cd-tabbable' and text()="${lastOption}"]`
        ).click();
      } else if (isNonCollapsible) {
        // If the last option is a non-collapsible menu item, click it directly
        console.log(`The last option '${lastOption}' is a non-collapsible menu item. Clicking it now.`);
        await this.page.locator(
          `//div[@class="menu-leaf cd-tabbable menu-leaf-no-buttons" and text()="${lastOption}"]`
        ).click();
      } else {
        // If the last option is not found in the menu
        console.error(`The last option '${lastOption}' was not found in the side menu.`);
      }
    } else {
      console.error(`No option was provided to handle in the side menu.`);
    }
  }

  async ToggleButton(value: string, OnorOff: 'On' | 'Off'): Promise<void> {
    // Locate the toggle button element based on the provided value
    const togglebutton = this.page.locator(`//*[text()="${value}"]/preceding-sibling::*[contains(@class, "outer-slider cd-tabbable")]`);
    console.log(`Attempting to locate the toggle button for '${value}'.`);

    // Retrieve the "class" attribute of the toggle button to determine its current state
    const classValue = await togglebutton.getAttribute("class");
    console.log(`Class attribute of the toggle button for '${value}': ${classValue}`);

    // Check if the class attribute is found; log an error if not
    if (!classValue) {
      console.error("Toggle button class attribute is not found.");
      return; // Exit the function if the class attribute is missing
    }

    // Determine if the toggle button is currently active (i.e., in the "On" state)
    const isActive = classValue.includes("active");
    console.log(`Current state of the toggle button for '${value}': ${isActive ? "On" : "Off"}`);

    // Log the desired state of the toggle button
    console.log(`Desired state for the toggle button '${value}': ${OnorOff}`);

    // Check if the toggle button's current state matches the desired state
    if ((OnorOff === "On" && !isActive) || (OnorOff === "Off" && isActive)) {
      // If the current state does not match the desired state, click the toggle button to change its state
      await togglebutton.click();
      console.log(`The toggle button for '${value}' has been turned ${OnorOff}.`);
    } else {
      // If the current state matches the desired state, log that no action is needed
      console.log(`The toggle button for '${value}' is already in the desired state (${OnorOff}). No action taken.`);
    }
  }
}

export { MenuNavigation };