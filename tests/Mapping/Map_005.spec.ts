//TODO - incorporate Overlay Layer visual check function
import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_005', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==MAP_ 005 - User is able to connect to a range of open map sources==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapLayerspage } = pages2
    
    appendToLogFile(`Step 1. User navigates to the Map view page`);
    await CommonUtilspage.SwitchToMapPage();
    appendToLogFile('Map page displayed');
    
    appendToLogFile(`Step 2. Select the Layers icon situated at the top left side of the page`);
    appendToLogFile(`Step 3. Verify the Stamen Terrain view on the map page is displayed correctly`);
    await MapLayerspage.switchLayer("Base Layers", "OS Maps - Light", "On");
    appendToLogFile('Map Base Layer - OS Maps - Light enabled');
    const activeLayer = await MapLayerspage.getActiveBaseLayerName();
    if (activeLayer) {
        expect(activeLayer).toBe("OS Maps - Light");
    } else {
        throw new Error("Active layer is null");
    }
    appendToLogFile("Map Base Layer - OS Maps - Light visible on the map page");

    await MapLayerspage.switchLayer("Base Layers", "OS Roads", "On");
    appendToLogFile('Map Base Layer - OS Roads enabled');
    const activeLayer2 = await MapLayerspage.getActiveBaseLayerName();
    if (activeLayer2) {
        expect(activeLayer2).toBe("OS Roads");
    } else {
        throw new Error("Active layer is null");
    }
    appendToLogFile('Map Base Layer - OS Roads visible');
    await MapLayerspage.switchLayer("Base Layers", "OS Maps - Outdoor", "On");
    appendToLogFile('Map Base Layer - OS Maps - Outdoor enabled');
    const activeLayer3 = await MapLayerspage.getActiveBaseLayerName();
    if (activeLayer3) {
        expect(activeLayer3).toBe("OS Maps - Outdoor");
    } else {
        throw new Error("Active layer is null");
    }
    appendToLogFile('Map Base Layer - OS Maps - Outdoor visible');

    await MapLayerspage.switchLayer("Overlay Layers", "Traffic", "TRIMBLE TRAFFIC", "On");
    await page.waitForTimeout(2000);
    appendToLogFile(`Step 4. Verify the user can view the following Dynamic Published Data on the map view: Trimble Traffic`);
    const TRIMBLETRAFFICOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Traffic", ["TRIMBLE TRAFFIC"]);
    expect(TRIMBLETRAFFICOverlayVisible).toBeTruthy();
    appendToLogFile('Map Overlay Layer - Trimble Traffic enabled and visible');
    
    appendToLogFile("Script completed successfully");
    await context.close();
});
