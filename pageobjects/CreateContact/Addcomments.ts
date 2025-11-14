import { Page } from '@playwright/test';
import { CreateContactPage } from './CreateContactpage';
import { appendToLogFile } from '../../tests/testlogs';

class AddComments extends CreateContactPage {
    constructor(page: Page) {
        super(page);
    }

    // Method to add comments
    async addcomments(comments: string): Promise<void> {
        // Click on the comments section
        await this.Comments.click();

        // Fill the last comment textbox with the provided comments
        await this.commentstextbox.last().fill(comments);

        // Press Enter to submit the comment
        await this.page.keyboard.press("Enter");

        // Wait for the comment to be processed
        await this.page.waitForTimeout(2000);

        // Log the success message
        appendToLogFile(`Pass: comments: ${comments} added successfully`);
    }
}

export { AddComments };