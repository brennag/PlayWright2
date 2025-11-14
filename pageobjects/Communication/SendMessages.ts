import { Locator, Page, expect } from '@playwright/test';
import { appendToLogFile } from '../../tests/testlogs';
import { MenuNavigation } from '../General/MenuNavigation';
import { CommonUtils } from '../CommonUtils';


class sendMessages {
  page: Page;
  CommandLine: Locator;
  Commonutilspage: CommonUtils;

  constructor(page: Page) {
    this.page = page;
    this.CommandLine = page.locator("[title='Command Line']");
    this.Commonutilspage = new CommonUtils(page);
  }

  /**
   * Function: sendSMSFromContactForm
   * Purpose: Handles creation and sending of an SMS message from the Create Contact Form.
   *
   * Supports:
   *  - Sending via a predefined message template.
   *  - Sending via manual message entry if no predefined message is given.
   */
  async sendSMSFromContactForm(
    phoneNumberValue: string,
    predefinedMessageOption?: string | null,
    messageText?: string | null
  ): Promise<void> {
    const MenuNavigationpage = new MenuNavigation(this.page);

    // === Element Locators ===
    const phoneNumberField = this.page.locator(
      `//div[@class='flex-row']//input[@ng-model='dialog.req.customField1String']`
    );
    const predefinedMessageDropdown = this.page.locator(
      `//div[@id='SEND_SMS.Region3']//div[contains(@class,'flex-col flex-grow')]`
    );
    const displayFormattedMessage = this.page.locator(`//button[@title='Display Formatted Message']`);
    const messageTextArea = this.page.locator(`//textarea[@ng-model='dialog.req.creStateData.customField4']`);
    const submitButton = this.page.locator(`//button[@title='Submit']`);

    try {
      // === Step 1: Ensure Send SMS Dialog is Open ===
      const isPhoneNumberFieldVisible = await phoneNumberField.isVisible();
      if (!isPhoneNumberFieldVisible) {
        console.log("Navigating to 'Communications > Send SMS' menu.");
        appendToLogFile("Navigating to 'Communications > Send SMS' menu.");
        await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "Send SMS");
        await expect(phoneNumberField).toBeVisible({ timeout: 10000 });
      } else {
        console.log("Phone number field already visible. Skipping navigation.");
        appendToLogFile("Phone number field already visible. Skipping navigation.");
      }

      // === Step 2: Fill Phone Number Field ===
      const phoneNumberFieldValue = await phoneNumberField.inputValue();
      if (!phoneNumberFieldValue) {
        console.log(`Filling phone number field with: ${phoneNumberValue}`);
        appendToLogFile(`Filling phone number field with: ${phoneNumberValue}`);
        await phoneNumberField.fill(phoneNumberValue);
        console.log(`Phone number ${phoneNumberValue} entered successfully.`);
        appendToLogFile(`Phone number ${phoneNumberValue} entered successfully.`);
      } else {
        console.log(`Phone number field already populated with: ${phoneNumberFieldValue}`);
        appendToLogFile(`Phone number field already populated with: ${phoneNumberFieldValue}`);
      }

      // Known issue: App may revert to Contact Form when phone entered
      await this.page.waitForTimeout(1000);

      // === Step 3: Handle Message Content ===
      if (predefinedMessageOption) {
        // === Option A: Use Predefined Message ===
        console.log(`Selecting predefined message: '${predefinedMessageOption}'`);
        appendToLogFile(`Selecting predefined message: '${predefinedMessageOption}'`);

        const predefinedMessageOptions = this.page.locator(
          `//div[contains(@class, 'hxgn-inner-select__option') and text()='${predefinedMessageOption}']`
        );

        await expect(predefinedMessageDropdown).toBeVisible({ timeout: 5000 });
        await expect(predefinedMessageDropdown).toBeEnabled({ timeout: 5000 });
        await predefinedMessageDropdown.click();

        await expect(predefinedMessageOptions).toBeVisible({ timeout: 5000 });
        await predefinedMessageOptions.click();

        console.log("Displaying formatted message based on template.");
        appendToLogFile("Displaying formatted message based on template.");

        await expect(displayFormattedMessage).toBeEnabled({ timeout: 5000 });
        await displayFormattedMessage.click();
        await this.page.waitForTimeout(500);

      } else if (messageText) {
        // === Option B: Enter Manual Message Text ===
        console.log("No predefined message provided, entering custom message text.");
        appendToLogFile("No predefined message provided, entering custom message text.");

        await expect(messageTextArea).toBeVisible({ timeout: 5000 });
        await messageTextArea.fill(messageText);
        console.log(`Entered message text: "${messageText}"`);
        appendToLogFile(`Entered message text: "${messageText}"`);
      } else {
        // === Option C: No Message Provided ===
        console.error("❌ Neither predefinedMessageOption nor messageText provided.");
        appendToLogFile("❌ Neither predefinedMessageOption nor messageText provided.");
        throw new Error("Message content is required to send SMS.");
      }

      // === Step 4: Submit the SMS ===
      console.log("Submitting the SMS message.");
      appendToLogFile("Submitting the SMS message.");

      await expect(submitButton).toBeEnabled({ timeout: 5000 });
      await submitButton.click();

      console.log("✅ SMS has been successfully submitted.");
      appendToLogFile("✅ SMS has been successfully submitted.");
    } catch (error) {
      console.error("❌ An error occurred while sending the SMS:", error);
      appendToLogFile(`❌ An error occurred while sending the SMS: ${String(error)}`);
      throw error;
    }
  }





    /**
 * Function: sendEmailFromContactForm
 * Purpose: Handles creation and sending of an Email message from the "Create Contact" form.
 * 
 * ToDo:
 *  - Create a reusable `sendEmail` helper function (for other parts of the app).
 *  - Add a similar function for sending SMS messages.
 */
async sendEmailFromContactForm(
  emailAddressValue: string,
  incidentNumber: string | null,
  templateValue: string | null,
  subject: string,
  messageText: string | null
): Promise<void> {
  const MenuNavigationpage = new MenuNavigation(this.page);
  const Commonutilspage = this.Commonutilspage; // assuming it's already defined in the class

  // Locators
  const emailAddressField = this.page.locator(
    `//input[contains(@class, 'form-control') and contains(@class, 'ng-valid-required')]`
  );
  const eventDropdown = this.page.locator(
    `//div[contains(@class, 'flex-col') and contains(@class, 'event-select')]`
  );
  const applyTemplateButton = this.page.locator(`//button[@title='Apply Template']`);
  const submitButton = this.page.locator(`//button[@title='Submit']`);
  const subjectField = this.page.locator(`//input[contains(@id, 'SEND_EMAIL.Region3')]`);
  const messageTextField = this.page.locator(`//textarea[contains(@id, 'SEND_EMAIL.Region8')]`);

  try {
    // === Step 1: Navigate to the Send Email form if not already open ===
    const isEmailAddressFieldVisible = await emailAddressField.isVisible();
    if (!isEmailAddressFieldVisible) {
      console.log("Navigating to 'Communications > Send Email' menu.");
      appendToLogFile("Navigating to 'Communications > Send Email' menu.");
      await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "Send Email");
      await expect(emailAddressField).toBeVisible({ timeout: 10000 });
    } else {
      console.log("Email form already open. Skipping navigation.");
      appendToLogFile("Email form already open. Skipping navigation.");
    }

    // === Step 2: Fill email address if empty ===
    const emailAddressFieldValue = await emailAddressField.inputValue();
    if (!emailAddressFieldValue) {
      console.log(`Filling email address: ${emailAddressValue}`);
      appendToLogFile(`Filling email address: ${emailAddressValue}`);
      await emailAddressField.fill(emailAddressValue);
    } else {
      console.log(`Email address field already contains: ${emailAddressFieldValue}`);
      appendToLogFile(`Email address field already contains: ${emailAddressFieldValue}`);
    }

    // TODO: Investigate issue — field may reset when filled (UI reverting to Contact form)
    // Temporary safeguard:
    await this.page.waitForTimeout(1000);

    // === Step 3: Select Event / Incident Number ===
    await expect(eventDropdown).toBeVisible({ timeout: 5000 });
    if (incidentNumber) {
      console.log(`Selecting Incident Number: ${incidentNumber}`);
      appendToLogFile(`Selecting Incident Number: ${incidentNumber}`);
      await Commonutilspage.SelectDropdownValue("Incident Number", incidentNumber);
    } else {
      console.log("No incident number provided — skipping dropdown selection.");
      appendToLogFile("No incident number provided — skipping dropdown selection.");
    }

    // === Step 4: Apply template (if provided) ===
    if (templateValue) {
      console.log(`Applying template: ${templateValue}`);
      appendToLogFile(`Applying template: ${templateValue}`);
      await Commonutilspage.SelectDropdownValue("Template", templateValue);
      await applyTemplateButton.click();
      await this.page.waitForTimeout(1500);

      // Verify template populated fields
      await expect(subjectField).toHaveValue(/.+/, { timeout: 5000 });
      await expect(messageTextField).toHaveValue(/.+/, { timeout: 5000 });
      console.log("✅ Template applied — subject and message populated.");
      appendToLogFile("✅ Template applied — subject and message populated.");
    } else {
      console.log("No template provided — manually filling subject and message fields.");
      appendToLogFile("No template provided — manually filling subject and message fields.");

      // === Step 5: Manually fill subject and message ===
      const currentSubject = await subjectField.inputValue().catch(() => "");
      const currentMessage = await messageTextField.inputValue().catch(() => "");

      if (!currentSubject && subject) {
        await subjectField.fill(subject);
        console.log(`Filled subject: ${subject}`);
        appendToLogFile(`Filled subject: ${subject}`);
      } else {
        console.log("Subject already populated — skipping.");
        appendToLogFile("Subject already populated — skipping.");
      }

      if (!currentMessage && messageText) {
        await messageTextField.fill(messageText);
        console.log("Filled message text.");
        appendToLogFile("Filled message text.");
      } else {
        console.log("Message text already populated — skipping.");
        appendToLogFile("Message text already populated — skipping.");
      }
    }

    // === Step 6: Submit form ===
    await expect(submitButton).toBeEnabled({ timeout: 5000 });
    await submitButton.click();
    console.log("📤 Email successfully submitted.");
    appendToLogFile("📤 Email successfully submitted.");

  } catch (error) {
    console.error("❌ An error occurred while sending the Email:", error);
    appendToLogFile(`❌ An error occurred while sending the Email: ${String(error)}`);
    throw error; // optionally rethrow if you want test to fail
  }
}

}
export { sendMessages }