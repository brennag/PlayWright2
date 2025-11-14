import fs from "fs";
import path from "path";

/**
 * Builds a daily log file path like: TestResult_250909.txt
 */
function getLogFilePath(): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const fileName = `TestResult_${year}${month}${day}.txt`;
    
  return path.resolve(
    __dirname,
    "../testlogs-console",
    fileName
  );
}

/**
 * Formats timestamp as "YYYY-MM-DD HH:mm:ss"
 */
function formatTimestamp(): string {
  const now = new Date();
  const date = now.toISOString().split("T")[0]; // YYYY-MM-DD
  const time = now.toTimeString().split(" ")[0]; // HH:MM:SS
  return `${date} ${time}`;
}

/**
 * 
 * Does not appear to be implemented - DELETE? 
 */
function callerFile(): string {
  const stack = new Error().stack?.split("\n") ?? [];

  // stack[0] = Error
  // stack[1] = at callerFile
  // stack[2] = at appendToLogFile
  // stack[3] = actual caller

  // Matches:
  //  at C:\...\filename1.spec.ts:26:24  // returns filename1.spec.ts:26
  //  at openSideMenu (C:\...\filename2.spec.ts:85:20) returns filename2.spec.ts:85
  const re = /\s*at (?:.+?\s+\()?(.+?):(\d+):(\d+)\)?/;

  // Skip frames from this file/func so we get the *real* caller
  const thisFile = __filename.replace(/\\/g, "/").toLowerCase();
  for (const line of stack.slice(1)) {
    const m = line.match(re);
    if (!m) continue;

    let file = m[1].replace(/['"]+$/g, ""); // strip trailing quotes if any
    const lineNo = m[2];

    // Skip our own module frames
    const norm = file.replace(/\\/g, "/").toLowerCase();
    if (norm.includes(path.basename(thisFile)) || line.includes("callerFile") || line.includes("appendToLogFile")) {
      continue;
    }

    return `${path.basename(file)}:${lineNo}`; // or return file + ":" + lineNo for full path
  }
  return "unknown";
}

/**
 * Appends a message to the daily log file.
 */
export function appendToLogFile(message: string): void {
  const filePath = getLogFilePath();

  // Ensure folder exists
  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  const logLine = `[${formatTimestamp()}] ${message}\n`;
  //console.log(logLine);
  fs.appendFileSync(filePath, logLine, "utf8");
}

export function appendToLogFileMsgOnly(message: string): void {
  const filePath = getLogFilePath();

  // Ensure folder exists
  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  console.log(message);
  fs.appendFileSync(filePath, message, "utf8");
}
