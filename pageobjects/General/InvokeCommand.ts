import { Page, Locator } from 'playwright'; // Import Playwright types

class InvokeCommand {
    page: Page;
    CommandLine: Locator;
    InputCommand: Locator;
    entercommandlocator: Locator;
    commandlineselect: Locator;

    constructor(page: Page) {
        this.page = page;
        this.CommandLine = page.locator("[title='Command Line']");
        this.InputCommand = page.getByPlaceholder('Command Line...');
        this.entercommandlocator = page.locator(`//*[contains(@class,'CommandLine_cmdInputWrapper')]//input`);
        this.commandlineselect = page.locator("[title='Command Line']");
    }

    public async invokecommand(Command: string | null): Promise<void> {
    if (!Command) {
        console.log("Command is not provided. Please enter a command!");
        return;
    }

    // Ensure the command line is visible, but don't fail if 'Create Contact' is missing
    if (!(await this.commandlineselect.isVisible())) {
        const createContactLocator = this.page.locator(`//li[@title='Create Contact']`);
        
        if (await createContactLocator.count() > 0) {
            try {
                await createContactLocator.click();
            } catch (error) {
                console.error("Failed to click 'Create Contact':", error);
            }
        } else {
            console.warn("'Create Contact' tab not found. Proceeding without clicking it.");
        }
    }

    const classAttr = await this.commandlineselect.getAttribute("class");
    const isActive = classAttr?.includes("tab-header-selected");

    if (isActive) {
        try {
            await this.InputCommand.fill(Command);
            await this.page.keyboard.press('Enter');
            console.log(`"${Command}" command is executed`);
        } catch (error) {
            console.error("Error executing command:", error);
        }
        await this.CommandLine.click();
        return;
    }

    // Otherwise, activate and run command
    try {
        await this.CommandLine.click();

        // Use explicit wait for the input field to become visible
        const inputLocator = (await this.InputCommand.isVisible({ timeout: 120000 })) 
            ? this.InputCommand 
            : this.entercommandlocator;

        await inputLocator.fill(Command);
        await this.page.keyboard.press('Enter');
        console.log(`"${Command}" command is executed`);
    } catch (error) {
        console.error("Failed to execute command:", error);
    }

    await this.CommandLine.click();
    await this.page.waitForTimeout(2000);
}

  
    public async invokecommandOLD(Command: string | null): Promise<void> {
        // Check if the command line is visible; if not, click to make it visible
        if (!(await this.commandlineselect.isVisible())) {
            await this.page.locator(`//li[@title='Create Contact']`).click();
        }

        // Get the class attribute of the command line to determine its state
        const buttonClicked = await this.commandlineselect.getAttribute("class");

        if (Command === null) {
            console.log("Command is not provided. Please enter a command!");
            return;
        } else {
            if (buttonClicked === 'docked-view-toggle tab-container-view ng-scope tab-header-selected active') {
                // If the command line is already active, fill the command and execute it
                await this.InputCommand.fill(Command);
                await this.page.keyboard.press('Enter');
                console.log(`"${Command}" command is executed`);
                await this.CommandLine.click();
            } else {
                // If the command line is not active, activate it and execute the command
                await this.CommandLine.click();

                if (await this.InputCommand.isVisible()) {
                    await this.InputCommand.fill(Command);
                } else if (await this.entercommandlocator.isVisible()) {
                    await this.entercommandlocator.fill(Command);
                }

                await this.page.keyboard.press('Enter');
                console.log(`"${Command}" command is executed`);
                await this.CommandLine.click();
                await this.page.waitForTimeout(2000);
            }
        }
    }
}
export {InvokeCommand}