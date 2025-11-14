// scripts/find-unused-pageobject-functions-v2.ts
const fs = require('fs');
const path = require('path');

/** Recursively collect .ts/.js files under dir */
function getAllFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) getAllFiles(full, fileList);
    else if (full.endsWith('.ts') || full.endsWith('.js')) fileList.push(full);
  }
  return fileList;
}

/** Find top-level exported functions and const => arrow functions */
function findTopLevelFunctions(content) {
  const functions = new Set();

  // export function foo(...) { ... }
  const reExportFn = /export\s+(?:async\s+)?function\s+([A-Za-z_]\w*)\s*\(/g;
  let m;
  while ((m = reExportFn.exec(content)) !== null) functions.add(m[1]);

  // const foo = (...) => { or let/var
  const reConstArrow = /(?:const|let|var)\s+([A-Za-z_]\w*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>/g;
  while ((m = reConstArrow.exec(content)) !== null) functions.add(m[1]);

  return Array.from(functions);
}

/** Extract classes with their bodies (handles nested braces) */
function extractClasses(content) {
  const classes = []; // { name, body }
  const classRe = /class\s+([A-Za-z_]\w*)[^{]*\{/g;
  let m;
  while ((m = classRe.exec(content)) !== null) {
    const className = m[1];
    const start = m.index + m[0].length - 1; // position of '{'
    // find matching closing brace
    let depth = 0;
    let i = start;
    for (; i < content.length; i++) {
      const ch = content[i];
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) {
          break;
        }
      }
    }
    const body = content.slice(start + 1, i); // inside braces
    classes.push({ name: className, body });
    classRe.lastIndex = i + 1;
  }
  return classes;
}

/** From a class body, extract method names (skip constructor) */
function extractMethodsFromClassBody(body) {
  const methods = new Set();
  // matches method signatures like:
  // async foo(...) {   or   private async foo(...) {   or   foo(...) : Promise<void> {
  const methodRe = /^[\s\t]*(?:public|private|protected|static|async|\s)*\s*([A-Za-z_]\w*)\s*\([^)]*\)\s*(?::[^\{]*)?\s*\{/mg;
  let m;
  while ((m = methodRe.exec(body)) !== null) {
    const name = m[1];
    if (name !== 'constructor') methods.add(name);
  }
  return Array.from(methods);
}

/** Main function */
function findUnusedPageObjectFunctions(pageObjectsDir, testsDir) {
  const pageFiles = getAllFiles(pageObjectsDir);
  const testFiles = getAllFiles(testsDir);
  const allTestContent = testFiles.map(f => fs.readFileSync(f, 'utf8')).join('\n');

  const report = [];

  for (const filePath of pageFiles) {
    const content = fs.readFileSync(filePath, 'utf8');

    // 1) top-level exported functions & const arrow funcs
    const topLevelFuncs = findTopLevelFunctions(content);

    // 2) class methods
    const classes = extractClasses(content);
    const classMethods = [];
    for (const c of classes) {
      const methods = extractMethodsFromClassBody(c.body);
      classMethods.push({ className: c.name, methods });
    }

    // collect all candidate function names with some context
    const candidates = [];

    topLevelFuncs.forEach(fn => candidates.push({ name: fn, type: 'top-level', className: null }));

    classMethods.forEach(cm => {
      cm.methods.forEach(m => candidates.push({ name: m, type: 'class-method', className: cm.className }));
    });

    // analyze each candidate
    const fileResults = { file: filePath, unused: [], internalOnly: [], usedInTests: [] };

    for (const cand of candidates) {
      const name = cand.name;
      const className = cand.className;

      // 1) test usage heuristics:
      // - ClassName.methodName  (ExternalWebsitesPage.ExternalWebsites)
      // - instance.methodName   (someVar.ExternalWebsites) -- we can't know instance names, so also search for ".methodName" with word boundary
      // - direct method call in test: methodName(  (less reliable, but included)
      const patterns = [];

      if (className) {
        // allow matches like ClassName.method or instanceOfClass.method
        patterns.push(new RegExp(`\\b${className}\\b\\s*\\.\\s*${name}\\b`)); // ClassName.method
      }
      // .methodName(  or .methodName  (property access)
      patterns.push(new RegExp(`\\.${name}\\b`, 'g'));
      // direct call: methodName(
      patterns.push(new RegExp(`\\b${name}\\s*\\(`, 'g'));

      let usedInTests = false;
      for (const p of patterns) {
        if (p.test(allTestContent)) {
          usedInTests = true;
          break;
        }
      }

      // 2) internal usage inside same page object file
      // look for: this.name(  OR name(  OR .name(
      // But ignore the method's own declaration location by removing it temporarily
      // remove the function/method declaration snippet around the first occurrence to avoid matching itself
      let contentWithoutDef = content;
      // try to remove method definition lines if present (best-effort)
      const defRe = cand.type === 'class-method'
        ? new RegExp(`[\\s\\S]{0,100}?(?:async\\s+)?${name}\\s*\\([^)]*\\)\\s*(?:[:][^{]*)?\\{`, 'm')
        : new RegExp(`(?:export\\s+)?(?:async\\s+)?function\\s+${name}\\s*\\(`, 'm');
      contentWithoutDef = contentWithoutDef.replace(defRe, '');

      const internalPatterns = [
        new RegExp(`this\\.${name}\\s*\\(`),
        new RegExp(`\\b${name}\\s*\\(`),
        new RegExp(`\\.${name}\\b`)
      ];

      let usedInternally = false;
      for (const p of internalPatterns) {
        if (p.test(contentWithoutDef)) {
          usedInternally = true;
          break;
        }
      }

      // Decide category
      if (usedInTests) {
        fileResults.usedInTests.push({ name, className });
      } else if (usedInternally) {
        // candidate to be private (internal-only)
        fileResults.internalOnly.push({ name, className });
      } else {
        fileResults.unused.push({ name, className });
      }
    }

    // only add files that have any findings
    if (fileResults.unused.length || fileResults.internalOnly.length) {
      report.push(fileResults);
    }
  }

  // Print a friendly report
  if (report.length === 0) {
    console.log('✅ No unused or internal-only Page Object functions found (based on heuristics).');
    return;
  }

  console.log('🚨 Analysis results (heuristic):\n');
  for (const r of report) {
    console.log(`📄 ${r.file}`);
    if (r.internalOnly.length) {
      console.log('   🔒 Internal-only (used only inside this file) — consider marking private or removing:');
      for (const item of r.internalOnly) {
        const label = item.className ? `${item.className}.${item.name}` : item.name;
        console.log(`     - ${label}`);
      }
    }
    if (r.unused.length) {
      console.log('   ❌ Unused (not used in tests or internally):');
      for (const item of r.unused) {
        const label = item.className ? `${item.className}.${item.name}` : item.name;
        console.log(`     - ${label}`);
      }
    }
    console.log('');
  }

  console.log('ℹ️ Note: This is a best-effort, regex-based scan. For 100% accuracy use a TypeScript AST-based analysis (I can provide that next).');
}

// Adjust paths as needed:
findUnusedPageObjectFunctions('./pageobjects', './tests');
