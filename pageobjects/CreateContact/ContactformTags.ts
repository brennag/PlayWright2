import {Page,Locator} from '@playwright/test'
class ContactformTags{
  page: Page;
  tagsbutton: Locator;
  showonlyselectedtoggle: Locator;

    constructor(page: Page){
        this.page=page;
        this.tagsbutton=page.locator("#EVENT_PANEL_TAGS")
        this.showonlyselectedtoggle =page.locator("div[id='event-panel-tags'] button[class='toggle-button']")
    }

   //this method will return an array of selected tags 
   async contactformtags(): Promise<string[]> {
    await this.tagsbutton.click();
    await this.page.waitForTimeout(5000)
    await this.showonlyselectedtoggle.click();

    // Get all elements with the class 'tag selected'
    const elements = await this.page.$$(".tag.selected");

    if (elements.length === 0) {
        console.log("No elements with class 'tag selected' found.");
        return []; // Return an empty array if no elements are found
    }

    const textContents: string[] = [];
    for (let element of elements) {
        const text = await element.textContent();
        if (text !== null) {
            textContents.push(text); // Push the text into the array
        }
    }
    console.log(`Selected tags: ${textContents}`);
    return textContents; // Return the array of text contents
}
}
export {ContactformTags}