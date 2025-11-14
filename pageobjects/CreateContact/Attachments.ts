import { Page, Locator, expect } from '@playwright/test';
import { Contactform } from './Contactform';
import { appendToLogFile } from '../../tests/testlogs';

class Attachments {
    page: Page;
    Contactformpage: Contactform;
    Attachments: Locator;
    AddAttachBtn: string;
    fileInputLocator: Locator;
    attachmentDialog: Locator;
    attachButton: Locator;
    attachedFile: Locator;
    label: Locator;
    DeleteButton: Locator;
    ConfirmationPopUp: Locator;
    File: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Contactformpage = new Contactform(page);
        this.Attachments = page.locator('div.event-panel-wrapper.selected > div.event-panel-content-header.border');
        this.AddAttachBtn = '//button[text()="Add Attachment"]';
        this.fileInputLocator = page.locator('input[type="file"]');
        this.attachmentDialog = page.locator('div.attachments-restriction.flex-col');
        this.attachButton = page.locator('div.attachments-restriction >> button:has-text("Attach")');
        this.attachedFile = page.locator('//*[@class="ReactVirtualized__Table__row"]');
        this.label = page.locator('label[for="attachment-panel-tbl-row-chkbox-0"]');
        this.DeleteButton = page.locator('button.hxgn-button.cd-tabbable', { hasText: 'Delete Attachment' });
        this.ConfirmationPopUp = page.locator('//*[@class="modal-confirm-pose-group"]');
        this.File = page.locator('//*[@class="ReactVirtualized__Table__row"]');
    }

    async AttachFile(FileName: string): Promise<boolean | undefined> {
        await this.Contactformpage.attachments.click();

        await this.page.waitForTimeout(5000);
        const AttachmentsHeader = await this.Attachments.innerText();
        if (AttachmentsHeader === 'Attachments') {
            console.log('Attachments page is opened');

            // Upload the file
            await this.fileInputLocator.setInputFiles(FileName); // Specify the file you want to upload
            const attachmentDialogContent = await this.attachmentDialog.innerText();
            if (attachmentDialogContent.includes("Set Security Group Access")) {
                console.log('Set Security Group Access dialog is opened');
                await this.attachButton.click();
                await this.page.waitForTimeout(5000);

                const attachedFileVisible = await this.attachedFile.isVisible();
                await this.page.waitForTimeout(5000);
                if (attachedFileVisible) {
                    console.log('File', FileName, 'is attached and visible');
                    appendToLogFile(`Pass: File ${FileName} attached to the incident/contact`);

                    // Select the attachment and delete it
                    await this.label.click();
                    await this.page.waitForTimeout(5000);
                    await this.DeleteButton.click();
                    await this.page.waitForTimeout(5000);
                    const ConfirmationPopUpVisible = await this.ConfirmationPopUp.isVisible();
                    if (ConfirmationPopUpVisible) {
                        await this.page.locator('//*[@class="btn submit-btn btn-primary"]').click();
                        await this.page.waitForTimeout(10000);

                        const isFileVisible = await this.File.isVisible();
                        if (!isFileVisible) {
                            console.log('File', FileName, 'is Deleted');
                            appendToLogFile(`Pass: File ${FileName} is deleted from the incident/contact`);
                            return true;
                        } else {
                            console.log('File', FileName, 'is NOT Deleted');
                            appendToLogFile(`Fail: File ${FileName} is not deleted from the incident/contact`);
                            return false;
                        }
                    }
                } else {
                    console.log('File', FileName, 'is NOT attached');
                }
            } else {
                console.log('Set Security Group Access dialog is NOT opened');
            }
        } else {
            console.log('Attachments page is NOT opened');
        }
    }
}

export { Attachments };