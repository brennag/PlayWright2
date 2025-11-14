import { CreateContactPage } from './CreateContactpage';
import { appendToLogFile } from '../../tests/testlogs';
import { Page, Locator, expect } from '@playwright/test';
import {RemoveNewline} from '../General/RemoveNewline'

class SearchComments extends CreateContactPage {
    removeNewLinePage: RemoveNewline;
    constructor(page: Page) {
        super(page);
 
    }

    async searchcomments(comment: string): Promise<string | boolean | void> {
        await this.Comments.click();
        const removeNewLinePage = new RemoveNewline()
        if (comment) {
            let isCommentFind = false;
            let commentInputText: string | null = null;

            await this.page.evaluate(() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            });

            await this.page.waitForTimeout(500);
            const noOfCommentsText = await this.page.locator(`//*[@title="Comments"]/child::*[1]`).textContent();
            const noOfComments = parseInt(noOfCommentsText || '0');
            // console.log(noOfComments)
            for (let i = 0; i < noOfComments; i++) {
                await this.page.waitForTimeout(1000);

                const remarkViewLocator = this.page.locator(`//*[@data-item-index="${i}"]//*[@id="remarkView"]`).nth(-1);
                const textLocator = this.page.locator(`//*[@data-item-index="${i}"]//*[@class="flex-row remark-text-outer"]`).nth(0);

                if (await remarkViewLocator.isVisible()) {
                    await remarkViewLocator.hover({ force: true });
                    await remarkViewLocator.scrollIntoViewIfNeeded();
                    await this.page.waitForTimeout(1000);

                    if (await remarkViewLocator.isVisible()) {
                        commentInputText = await textLocator.textContent();
                        // if(commentInputText){
                        //     commentInputText = await removeNewLinePage.normalizeText(commentInputText)
                        // }
                        // console.log(`${i}th comment`,commentInputText)
                        if (commentInputText && commentInputText.includes(comment)) {
                            console.log(`The ${comment} comment is available`);
                            isCommentFind = true;
                            break;
                        }
                    }

                    if (i + 1 === noOfComments) {
                        await this.page.locator(`//*[@class="event-panel-remarks-content"]//*[@data-test-id="virtuoso-scroller"]`).last().hover();
                        await this.page.mouse.wheel(0, 1000);
                        await this.page.waitForLoadState('domcontentloaded', { timeout: 35000 });
                    }

                    while (i + 1 < noOfComments) {
                        const nextRemarkLocator = this.page.locator(`//*[@data-item-index="${i + 1}"]//*[@id="remarkView"]`).nth(-1);

                        if (await nextRemarkLocator.isVisible()) {
                            break;
                        } else {
                            await this.page.locator(`//*[@class="event-panel-remarks-content"]//*[@data-test-id="virtuoso-scroller"]`).last().hover();
                            await this.page.mouse.wheel(0, 10);
                            await this.page.waitForLoadState('domcontentloaded', { timeout: 35000 });
                        }
                    }
                }
            }

            if (isCommentFind) {
                appendToLogFile(`Pass : ${commentInputText} contains the following comments '${comment}'`);
                return commentInputText || '';
            } else {
                appendToLogFile(`Fail : Searched comments '${comment}' not found.`);
                return false;
            }
        } else {
            console.log(`comments not provided`);
        }
    }
}

export { SearchComments };
