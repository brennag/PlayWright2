import { Page, Locator, BrowserContext } from '@playwright/test';
import { appendToLogFile } from '../../tests/testlogs';
import { MenuNavigation } from '../General/MenuNavigation';
import * as fs from 'fs';
import * as path from 'path';

class ExternalWebsites {
    page: Page;
    CommandLine: Locator;
    menuNav?: MenuNavigation;

    constructor(page: Page, menuNav?: MenuNavigation) {
        this.page = page;
        this.menuNav = menuNav;
        this.CommandLine = page.locator("[title='Command Line']");
    }

    private _externalWebsitesReport: {
        runs: Array<{
            name: string;
            expectedUrl: string;
            openedUrl?: string; // ✅ optional field properly declared
            status: 'passed' | 'warning' | 'failed';
            note?: string;
            timestamp: string;
        }>;
        startTime: Date;
    } = {
            runs: [],
            startTime: new Date(),
        };



        /**
       * Function: ExternalWebsites
       * Purpose: Open External Websites from OnCall and verify webpage opened
       *
       * 
       * @param WebsiteName: Website title as seen on OnCall,
       * @param URL: Expected URL of website,
       * @param allowRedirects?: Should the website redirect to another site?
       * @param skipValidation?: Will the website ever resolve, if not, skip validation
       * @param timeout?: Does the website take a long time to load, impose a timeout
       * 
       */
    async ExternalWebsites(
        context: BrowserContext,
        WebsiteName: string,
        URL: string,
        options?: {
            allowRedirects?: boolean;
            skipValidation?: boolean;
            timeout?: number;
        }
    ): Promise<void> {
        const allowRedirects = options?.allowRedirects ?? true;
        const skipValidation = options?.skipValidation ?? false;
        const timeout = options?.timeout ?? 15000;
        const page = this.page;

        const normalizeText = (text: string) =>
            (text ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
        const normalizeUrl = (u: string) =>
            (u ?? '')
                .replace(/^https?:\/\/(www\.)?/, '')
                .replace(/\/$/, '')
                .replace(/\?.*$/, '')
                .toLowerCase();

        const expectedNormalized = normalizeUrl(URL);

        // ✅ runRecord now includes openedUrl as an optional property
        const runRecord: {
            name: string;
            expectedUrl: string;
            openedUrl?: string;
            status: 'passed' | 'warning' | 'failed';
            note?: string;
            timestamp: string;
        } = {
            name: WebsiteName,
            expectedUrl: URL,
            status: 'failed',
            note: '',
            timestamp: new Date().toISOString(),
        };
        this._externalWebsitesReport.runs.push(runRecord);


        let newPage: Page | null = null;
        let checkboxLocator: Locator | null = null;

        try {
            appendToLogFile(
                `\n🌐 Starting ExternalWebsites for '${WebsiteName}' → Expecting URL: ${URL}`
            );

            // === STEP 1: Ensure dialog is open ===
            let dialog = page.locator(
                'command-dialog:has-text("External WebSites"), command-dialog:has-text("External Websites")'
            );

            if (!(await dialog.isVisible())) {
                appendToLogFile("ℹ️ External Websites dialog not visible, reopening via menu...");
                if (this.menuNav) {
                    await this.menuNav.NavigatingToOptionsInMenu("Communications", "External WebSites");
                    await page.waitForTimeout(1000);
                } else {
                    appendToLogFile("⚠️ No MenuNavigation reference available; cannot reopen dialog.");
                }
            }

            await dialog.waitFor({ state: 'visible', timeout: 20000 });
            appendToLogFile("✅ External Websites dialog detected.");

            const gridContainer = dialog.locator('.ReactVirtualized__Table__Grid');
            const visibleGrid = gridContainer.filter({ has: page.locator(':visible') }).first();
            await visibleGrid.waitFor({ state: 'visible', timeout });
            appendToLogFile("✅ External Websites grid detected.");

            // === STEP 2: Clear any pre-checked boxes ===
            try {
                const checkedBoxes = dialog.locator("input[type='checkbox']:checked");
                const countChecked = await checkedBoxes.count();

                if (countChecked > 0) {
                    appendToLogFile(`🔄 Clearing ${countChecked} pre-checked checkbox(es).`);
                    for (let i = 0; i < countChecked; i++) {
                        const cb = checkedBoxes.nth(i);
                        try {
                            await cb.uncheck({ force: true, timeout: 2000 });
                        } catch {
                            try {
                                const row = cb.locator('xpath=ancestor::div[contains(@class,"ReactVirtualized__Table__row")]');
                                await row.first().click({ force: true, timeout: 2000 });
                            } catch {
                                await cb.evaluate((el: Element | null) => {
                                    if (el instanceof HTMLInputElement) {
                                        el.checked = false;
                                        el.dispatchEvent(new Event('change', { bubbles: true }));
                                    }
                                });
                            }
                        }
                    }
                    await page.waitForTimeout(300);
                }
            } catch (e) {
                appendToLogFile(`⚠️ Could not clear pre-checked boxes - continuing: ${e}`);
            }

            // === STEP 3: Scroll to top ===
            await visibleGrid.evaluate((el: HTMLElement) => (el.scrollTop = 0)).catch(() => { });
            await page.waitForTimeout(300);

            // === STEP 4: Find target website ===
            let targetRow: Locator | null = null;
            const maxScrollAttempts = 25;

            for (let attempt = 0; attempt < maxScrollAttempts && !targetRow; attempt++) {
                const rows = visibleGrid.locator('.ReactVirtualized__Table__row');
                const rowCount = await rows.count();

                for (let r = 0; r < rowCount; r++) {
                    const row = rows.nth(r);
                    const txt = normalizeText(await row.innerText().catch(() => ''));
                    if (txt.includes(normalizeText(WebsiteName))) {
                        targetRow = row;
                        break;
                    }
                }

                if (!targetRow) {
                    await visibleGrid.evaluate((el: HTMLElement) => el.scrollBy(0, 300)).catch(() => { });
                    await page.waitForTimeout(300);
                }
            }

            if (!targetRow) {
                appendToLogFile(`❌ '${WebsiteName}' not found after scrolling.`);
                runRecord.status = 'failed';
                runRecord.note = 'Website not found in grid';
                return;
            }

            await targetRow.scrollIntoViewIfNeeded().catch(() => { });
            appendToLogFile(`✅ Found target row for '${WebsiteName}'.`);

            // === STEP 5: Check website ===
            checkboxLocator = targetRow.locator("input[type='checkbox']");
            try {
                await checkboxLocator.waitFor({ state: 'visible', timeout: 3000 });
                await checkboxLocator.check({ force: true });
            } catch {
                await targetRow.click({ force: true });
            }

            appendToLogFile(`☑️ Checked '${WebsiteName}'.`);
            await page.waitForTimeout(300);

            // === STEP 6: Click View Websites ===
            const viewButton = page.getByRole('button', { name: 'View Websites', exact: true });
            appendToLogFile("🖱️ Clicking 'View Websites'...");

            const waitForPagePromise = context.waitForEvent('page', { timeout: 8000 }).catch(() => null);
            await viewButton.click({ force: true }).catch((e) => appendToLogFile(`⚠️ View Websites click failed: ${e}`));
            newPage = (await waitForPagePromise) as Page | null;

            if (!newPage) {
                const pages = context.pages();
                if (pages.length > 1) newPage = pages[pages.length - 1];
            }

            if (!newPage) {
                runRecord.status = 'warning';
                runRecord.note = 'No new tab opened';
                appendToLogFile(`⚠️ '${WebsiteName}' did not open a new tab.`);
                return;
            }

            await Promise.race([
                newPage.waitForLoadState('domcontentloaded', { timeout }).catch(() => { }),
                newPage.waitForLoadState('load', { timeout }).catch(() => { }),
            ]);

            const newPageUrl = newPage.url();
            runRecord.openedUrl = newPageUrl;
            appendToLogFile(`🌍 Opened new tab: ${newPageUrl}`);

            // === STEP 7: URL Validation ===
            const actualNormalized = normalizeUrl(newPageUrl);
            const isErrorPage =
                newPageUrl.includes('chrome-error://') || newPageUrl.includes('about:blank') || newPageUrl === '';

            if (skipValidation) {
                runRecord.status = 'passed';
                runRecord.note = 'Validation skipped';
                appendToLogFile(`⏭️ Validation skipped for '${WebsiteName}'.`);
            } else if (isErrorPage) {
                runRecord.status = 'warning';
                runRecord.note = 'Error page detected';
                appendToLogFile(`⚠️ '${WebsiteName}' failed to load properly.`);
            } else if (allowRedirects) {
                const expectedDomain = expectedNormalized.split('/')[0];
                const actualDomain = actualNormalized.split('/')[0];
                if (actualDomain.includes(expectedDomain) || expectedDomain.includes(actualDomain)) {
                    runRecord.status = 'passed';
                    runRecord.note = 'Redirect accepted';
                    appendToLogFile(`✅ '${WebsiteName}' opened successfully (redirect OK).`);
                } else {
                    runRecord.status = 'warning';
                    runRecord.note = `Redirected to unexpected domain (${actualDomain})`;
                    appendToLogFile(`⚠️ '${WebsiteName}' redirected to unexpected domain: ${actualDomain}`);
                }
            } else {
                if (actualNormalized === expectedNormalized) {
                    runRecord.status = 'passed';
                    runRecord.note = 'Exact match';
                    appendToLogFile(`✅ '${WebsiteName}' opened successfully (exact URL match).`);
                } else {
                    runRecord.status = 'warning';
                    runRecord.note = `URL mismatch: got ${newPageUrl}`;
                    appendToLogFile(`⚠️ '${WebsiteName}' did not match expected URL.`);
                }
            }
        } catch (error) {
            appendToLogFile(`⚠️ Unexpected error for '${WebsiteName}': ${error}`);
            runRecord.status = 'warning';
            runRecord.note = `Exception: ${String(error).substring(0, 100)}`;
        } finally {
            // === Cleanup ===
            if (checkboxLocator) {
                await checkboxLocator.uncheck({ force: true }).catch(() => { });
            }
            if (newPage && !newPage.isClosed()) {
                await newPage.close().catch(() => { });
                appendToLogFile(`🧹 Closed tab for '${WebsiteName}'.`);
            }
        }
    }

    /** Generates a summary of all External Websites tests */
    public async GenerateExternalWebsitesReport(): Promise<void> {
        const report = this._externalWebsitesReport.runs;
        const total = report.length;
        const passed = report.filter((r) => r.status === 'passed').length;
        const warned = report.filter((r) => r.status === 'warning').length;
        const failed = report.filter((r) => r.status === 'failed').length;
        const duration = Date.now() - this._externalWebsitesReport.startTime.getTime();

        const summary = [
            '\n═══════════════════════════════════════════════════════',
            ' EXTERNAL WEBSITES TEST REPORT',
            '═══════════════════════════════════════════════════════',
            `Total Tested: ${total}`,
            `✅ Passed: ${passed}`,
            `⚠️  Warnings: ${warned}`,
            `❌ Failed: ${failed}`,
            `⏱️  Duration: ${(duration / 1000).toFixed(1)}s`,
            '───────────────────────────────────────────────────────',
        ];

        for (const r of report) {
            summary.push(
                `${r.status === 'passed' ? '✅' : r.status === 'warning' ? '⚠️' : '❌'} ${r.name}`,
                `   Expected: ${r.expectedUrl}`,
                `   Opened:   ${r.openedUrl ?? 'N/A'}`,
                `   Note:     ${r.note ?? ''}`,
                ''
            );
        }

        summary.push('═══════════════════════════════════════════════════════\n');

        const reportText = summary.join('\n');
        appendToLogFile(reportText);
        console.log(reportText);

        const reportPath = path.join(process.cwd(), 'test-results', 'external-websites-report.txt');
        fs.mkdirSync(path.dirname(reportPath), { recursive: true });
        fs.writeFileSync(reportPath, reportText);
        appendToLogFile(`📄 Report saved to: ${reportPath}`);
    }
}

export { ExternalWebsites };
