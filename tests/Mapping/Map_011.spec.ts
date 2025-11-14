//Ran successfully 10/09
import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_011', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==MAP_ 011 - User can view London Boroughs on the map==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapLayerspage } = pages2
    
    appendToLogFile(`Step 1. Select Map tab`);
    await CommonUtilspage.SwitchToMapPage();
    appendToLogFile("Map view displayed");

    await page.waitForTimeout(2000);
    
    appendToLogFile(`Step 2. Select Layers icon `);
    appendToLogFile(`Step 3. Select Overlay Layers`);
    appendToLogFile(`Step 4. Select Special Situation layer button if not already selected`);
    await MapLayerspage.switchLayer("Overlay Layers", "Special Situations", "On");
    await page.waitForTimeout(2000);
    const SpecialSituationsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Special Situations");
    expect(SpecialSituationsOverlayVisible).toBeTruthy();

    appendToLogFile("Special situation layer switch is on");
    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "MPS Boroughs", "On");
    await page.waitForTimeout(2000);
    
    appendToLogFile(`Step 5. Verify the user can see the boroughs on the map view all displayed and separated by different colours`);
    const MPSBoroughsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS Boroughs"]);
    expect(MPSBoroughsOverlayVisible).toBeTruthy();
    appendToLogFile("Boroughs displayed correctly");
    
    appendToLogFile(`Step 6. Select Opacity percentage to 0% and witness the colours of the borough reduce and not visible`);
    await MapLayerspage.SetLayerOpacityLevel("Overlay Layers", "MPS Boundaries", "MPS Boroughs", "On", 0);
    await page.waitForTimeout(3000);
    const boroughsOpacityOK = await MapLayerspage.verifyOverlayLayerOpacity("Overlay Layers", "MPS Boroughs", 0);
    expect(boroughsOpacityOK).toBeTruthy();
    appendToLogFile("✅ Verified that MPS Boroughs opacity correctly set to 0%");
    
    appendToLogFile(`Step 7. Select Opacity percentage to 100% and witness the colours of the borough come back and become more distinct in colour on top of the base map`);
    await MapLayerspage.SetLayerOpacityLevel("Overlay Layers", "MPS Boundaries", "MPS Boroughs", "On", 100);
    await page.waitForTimeout(3000);
    const MPSBoroughsopacity100 = await MapLayerspage.verifyOverlayLayerOpacity("Overlay Layers", "MPS Boroughs", 100);
    expect(MPSBoroughsopacity100).toBeTruthy();
    appendToLogFile("✅ Verified that MPS Boroughs opacity correctly set to 100%");
    
    appendToLogFile(`Step 8. Select Special Situation layer button to set to off`);
    await MapLayerspage.switchLayer("Overlay Layers", "Special Situations", "Off");
    await page.waitForTimeout(2000);
    
    appendToLogFile(`Step9. User witnesses the borough colours disappear`);
    const SpecialSituationsNotVisible = await MapLayerspage.verifyOverlayLayerVisible("Overlay Layers", ["Special Situations"]);
    expect(SpecialSituationsNotVisible).toBeFalsy();
    appendToLogFile("Special situation layer button is greyed out for off");

    appendToLogFile("Script completed successfully");
    await context.close();
});