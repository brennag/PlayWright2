import { test as base, expect, Page } from '@playwright/test';
import { appendToLogFile, appendToLogFileMsgOnly } from '../testlogs';


// Keep the exact name: step
export async function step<T>(desc: string, fn: () => Promise<T> | T): Promise<T> {
  appendToLogFile(desc);
  // Use base.step (from @playwright/test), not your custom test, to avoid cycles
  return await base.step(desc, async () => await fn());
}

export const formatMs = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const millis = ms % 1000;
  return `${minutes}:${seconds.toString().padStart(2, '0')}.${millis.toString().padStart(3, '0')}`;
};

type Fixtures = {
  testTimer: { stop: (label?: string) => void };
};

export const test = base.extend<Fixtures>({
  // depend on 'page' so we can capture screenshots
  testTimer: async ({ page }, use, testInfo) => {
    const start = Date.now();
    const specPath = testInfo.file || '(unknown file)';
    const safeTitle = testInfo.title.replace(/[^\w.-]+/g, '_');

    // START banner before the test body runs
    appendToLogFileMsgOnly(`\n=================== START: ${specPath} ===================\n`);

    const timer = {
      stop: (label = 'Script completed successfully') => {
        const dur = Date.now() - start;
        appendToLogFile(`${label}. Duration: ${formatMs(dur)}`);
      }
    };

    await use(timer);

    // FINALLY: log status+duration and, if failed/timedOut/interrupted, capture screenshot
    const dur = Date.now() - start;
    const status = testInfo.status ?? 'unknown';

    appendToLogFile(
      `Script ${status === 'passed' ? 'Status: Completed successfully' : `Status: Failed: ${status}`}. Duration: ${formatMs(dur)}`
    );
    appendToLogFileMsgOnly(`=================== FINISH: ${specPath} ===================\n\n`);
  },
});

// ---- Centralised failure screenshot (runs while page is still alive) ----
test.afterEach(async ({ page }, testInfo) => {
  // Capture only on unexpected outcomes (covers failed, timedOut, interrupted, flake on retry, etc.)
      const specPath = testInfo.file || '(unknown file)';
    const safeTitle = testInfo.title.replace(/[^\w.-]+/g, '_');

  if (testInfo.status === testInfo.expectedStatus) return;

      const errMsg = testInfo.error?.message ?? 'Unknown error';
      appendToLogFile(`Test failed with error: ${errMsg}`);
      try {
        const shotPath = `screenshots/failure-${safeTitle}-${Date.now()}.png`;
        const buffer = await (page as Page).screenshot({ path: shotPath, fullPage: true });
        await testInfo.attach('failure-screenshot', { body: buffer, contentType: 'image/png' });
        appendToLogFile(`Screenshot captured for failure: ${shotPath}`);
      } catch (shotErr: any) {
        appendToLogFile(`Could not capture screenshot: ${shotErr?.message || shotErr}`);
      }
});

export { expect };
