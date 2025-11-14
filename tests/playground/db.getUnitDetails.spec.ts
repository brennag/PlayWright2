import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data2.json';
import { appendToLogFile } from "../testlogs.ts";
import { PageObjects } from '../../pageobjects/PageObjects.ts'
import { DatabaseValidations } from '../../pageobjects/General/DatabaseValidations.ts';

test('FetchUnitDetailsDB', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { DatabaseValidationspage } = pages;

    const unitDetails = await DatabaseValidationspage.FetchUnitDetailsDB('AD1'); 
   // appendToLogFile(JSON.stringify(unitDetails, null, 2));         
       

for (const [key, value] of Object.entries(unitDetails)) {
  if (typeof value === 'object' && !Array.isArray(value)) {
    console.log(`\n${key}:`);
    for (const [k, v] of Object.entries(value)) {
      console.log(`  ${k}: ${v}`);
    }
  } else if (Array.isArray(value)) {
    console.log(`\n${key}:`);
    value.forEach((item, i) => {
      console.log(`  [${i + 1}] ${JSON.stringify(item)}`);
    });
  } else {
    console.log(`${key}: ${value}`);
  }
}


    
    appendToLogFile("Script RM-MP-002 completed successfully.");
    await context.close();
});

