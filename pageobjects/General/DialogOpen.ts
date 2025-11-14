// This is to check whether a dialog has opened or not. it will return true if dialog correctly opened, false if not opened.
import { Page } from 'playwright'; // Import Playwright's Page type
import { InvokeCommand } from './InvokeCommand'; // Import the InvokeCommand class
import { appendToLogFile } from '../../tests/testlogs'; // Import the appendToLogFile function

export class DialogOpen {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Checks whether a dialog has opened or not.
     * @param Dialogname - Name of the dialog to check.
     * @param Command - Command to invoke the dialog if it is not already open.
     * @returns A promise that resolves to `true` if the dialog is displayed, otherwise `false`.
     */
    public async DialogOpen(Dialogname: string, Command: string| null): Promise<boolean> {
        const Invokecommandpage = new InvokeCommand(this.page);

        // Wait for a short duration before performing checks
        await this.page.waitForTimeout(2000);

        // Check if the dialog is already visible
        const dialogLocator = this.page.locator(`//*[contains(@class,'dialog-header')]//*[contains(text(),'${Dialogname}')]`);
        if (await dialogLocator.isVisible()) {
            console.log(`Dialog "${Dialogname}" displayed`);
            return true;
        } else {
            if (Command) {
                console.log(`Dialog "${Dialogname}" NOT displayed. Invoking the dialog using command.`);
                await Invokecommandpage.invokecommand(Command);

                // Wait for the dialog to be visible after invoking the command
                await this.page.waitForTimeout(2000);

                const isDialogVisible = await dialogLocator.isVisible();
                if (isDialogVisible) {
                    console.log(`Dialog "${Dialogname}" displayed after invoking the command`);
                    return true;
                } else {
                    console.log(`Dialog "${Dialogname}" STILL NOT displayed after invoking the command`);
                    return false;
                }
            }
        }

        return false; // Default return if no command is provided and dialog is not visible
    }
}
  module.exports={DialogOpen}