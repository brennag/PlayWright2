import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_007', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==MAP_ 007- User can view the point data as MapPins correctly==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, MapLayerspage } = pages2
    
    appendToLogFile(`Step 1. User navigates to the Map view page`);
    await CommonUtilspage.SwitchToMapPage();
    
    appendToLogFile(`Step 2. User selects Layers Icon followed by Overlay Layers and selects Police Stations layer filter`);
    await MapLayerspage.switchLayer("Overlay Layers", "Points of Interest", "Police Stations", "On");
    await page.waitForTimeout(2000);
    const PoliceStationsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Points of Interest", ["Police Stations"]);
    expect(PoliceStationsOverlayVisible).toBeTruthy();
    appendToLogFile("Overlay Layers - Points of Interest - Police Stations - activated and visible on the map page");
    await MapFunctionpage.MapSearchPin("RICHMOND PARK POLICE OFFICE");
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyPoliceStationIcon("RICHMOND PARK POLICE OFFICE");
    await page.waitForTimeout(2000);
    appendToLogFile("Police Icon discovered and displayed on the map");
    await MapLayerspage.switchLayer("Overlay Layers", "Points of Interest", "Police Stations", "Off");
    await page.waitForTimeout(1000);
    const PoliceStationsOverlayNotVisible = await MapLayerspage.verifyOverlayLayerVisible("Points of Interest", ["Police Stations"]);
    await page.waitForTimeout(1000);
    expect(PoliceStationsOverlayNotVisible).toBeFalsy();
    appendToLogFile("Overlay Layers - Points of Interest - Police Stations - deactivated and hidden from the map page");
    
    appendToLogFile(`Step 3. User selects Layers Icon followed by Overlay Layers and selects CCTV layer filter`);
    await MapLayerspage.switchLayer("Overlay Layers", "CCTV", "MPS CCTV", "On");
    await page.waitForTimeout(2000);
    const CCTVOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("CCTV");
    expect(CCTVOverlayVisible).toBeTruthy();
    appendToLogFile("Overlay Layers - CCTV - MPS CCTV - activated and displaying on the map page");
    await MapFunctionpage.MapSearchAddress("prebend street/coleman fields");
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyCCTVIcon("CCTV");
    appendToLogFile("CCTV Icon discovered and displayed on the map");
    await MapLayerspage.switchLayer("Overlay Layers", "CCTV", "MPS CCTV", "Off");
    await page.waitForTimeout(1000);
    const CCTVOverlayNotVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS CCTV");
    await page.waitForTimeout(1000);
    expect(CCTVOverlayNotVisible).toBeFalsy();
    appendToLogFile("Overlay Layers - CCTV - MPS CCTV - deactivated and hidden from the map page");
    
    appendToLogFile(`Step 4. Verify Point Interest data is correctly displayed on the map`);
    appendToLogFile("Script completed successfully");
    await context.close();
});