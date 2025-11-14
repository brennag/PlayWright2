import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_006', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage } = pages;
    appendToLogFile("==MAP_ 006 - User can access mapping at the premises level / address==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, MapLayerspage, InvokeCommandpage } = pages2

    appendToLogFile(`Step 1. (Dispatcher) User navigates to the Map view page `);
    await CommonUtilspage.SwitchToMapPage();
    appendToLogFile("Map page displayed");

    //zoom out x 2
    for (let i = 0; i < 2; i++) {
        await InvokeCommandpage.invokecommand("ZOOM OUT");
    }

    appendToLogFile(`Step 2. Select the Layers icon situated at the top left side of the page`);
    await MapLayerspage.switchLayer("Base Layers", "OS Maps - Light", "On");
    appendToLogFile('Map Base Layer - OS Maps - Light enabled');
    appendToLogFile(`Step 3. Verify the Stamen Terrain view on the map page is displayed correctly`);
    const activeLayer = await MapLayerspage.getActiveBaseLayerName();
    if (activeLayer) {
        expect(activeLayer).toBe("OS Maps - Light");
    } else {
        throw new Error("Active layer is null");
    }
    appendToLogFile("Map Base Layer - OS Maps - Light visible on the map page");  //substitute for The Stamen Terrain view on the map page is displayed correctly
    
    appendToLogFile(`Step 4. Select Overlay Layers `);
    appendToLogFile(`Step 5. Verify the list of Overlay Layers listed below are available and can be selected and correctly appear on the map`);
    /*
    Verify the list of Overlay Layers listed below are available and can be selected and correctly appear on the map view when filtered:
    > Incidents
    > Units 
    > Scheduled Incidents
    > Persons
    > Special Situations
    > Coordinates
    > MiniMap
    > Emergency Call Queue (requires LifeX interface to populate incoming phone info ringing, answered)
    */

    appendToLogFile(`Step 6. User can select multiple overlay layers against the base layer Stamen Terrain`);
    await MapLayerspage.switchLayer("Overlay Layers", "Map Utilities", "Coordinates", "On");
    await page.waitForTimeout(2000);
    await MapFunctionpage.mousemoveinMap();
    await page.waitForTimeout(1000);
    const CoordinatesOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Map Utilities", ["Coordinates"]);
    expect(CoordinatesOverlayVisible).toBeTruthy();
    appendToLogFile("Coordinates overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "Map Utilities", "MiniMap", "On");
    await page.waitForTimeout(2000);
    await MapFunctionpage.mousemoveinMap();
    await page.waitForTimeout(1000);
    const MiniMapOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Map Utilities", ["MiniMap"]);
    expect(MiniMapOverlayVisible).toBeTruthy();
    appendToLogFile("MiniMap overlay layer enabled and displayed on the map page");
    
    await MapLayerspage.switchLayer("Overlay Layers", "Incidents", "On");
    await page.waitForTimeout(2000);
    const IncidentsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Incidents");
    expect(IncidentsOverlayVisible).toBeTruthy();  
    appendToLogFile("Incidents overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "Units", "On");
    await page.waitForTimeout(2000);
    const UnitsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Units");
    expect(UnitsOverlayVisible).toBeTruthy(); 
    appendToLogFile("Units overlay layer enabled and displayed on the map page");
    
    await MapLayerspage.switchLayer("Overlay Layers", "Special Situations", "On");
    await page.waitForTimeout(2000);
    const SpecialSituationsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Special Situations");
    expect(SpecialSituationsOverlayVisible).toBeTruthy(); 
    appendToLogFile("Special Situations overlay layer enabled and displayed on the map page");
    
    //No Person icons or Emergency Calls available on the map at present

    appendToLogFile(`Step 7. The user can view and select MPS Polygon list on the Overlay layers tab provided and see them correctly displayed.`);
    /*
    //Step 7. The user can view and select the following MPS Polygon list on the Overlay layers tab provided and see them correctly displayed once filtered on the map.
    Verify all polygon borders are blue and filled in white. 
    Confirm all Polygons when selected produces a tooltip of the Borough or areas name 
    > BCUs  - Basic Command Areas  (OnCall : Dispatch Groups)
    > BCU Sectors (OnCall : Beats)
    > MPS Boroughs
    > MPS Wards (OnCall: ESZs)
    > RaSP (Royal and Special Protection) Scottish Areas
    > PBOCU (Aviation Layer, Royal Parks, Royal Palaces)
    > UK Police Force Boundaries
    > UK Ambulance Service Boundaries
    > UK Fire and Rescue Service Boundaries
    Verify the Polygon overlay layers support an opacity setting (0% = not visible to 100% displayed on top of the Base Map)
    */
    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "MPS Boroughs", "On");
    await page.waitForTimeout(2000);
    const MPSBoroughsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS Boroughs"]);
    expect(MPSBoroughsOverlayVisible).toBeTruthy();
    appendToLogFile("MPS Boroughs overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "MPS BCUs", "On");
    await page.waitForTimeout(2000);
    const MPSBCUsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS BCUs"]);
    expect(MPSBCUsOverlayVisible).toBeTruthy();
    appendToLogFile("MPS BCUs overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "MPS BCU Sectors", "On");
    await page.waitForTimeout(2000);
    const MPSBCUSectorsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS BCU Sectors"]);
    expect(MPSBCUSectorsOverlayVisible).toBeTruthy();
    appendToLogFile("MPS BCU Sectors overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "MPS Wards", "On");
    await page.waitForTimeout(2000);
    const MPSWardsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS Wards"]);
    expect(MPSWardsOverlayVisible).toBeTruthy();
    appendToLogFile("MPS Wards overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "CoLP Wards", "On");
    await page.waitForTimeout(2000);
    const CoLPWardsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["CoLP Wards"]);
    expect(CoLPWardsOverlayVisible).toBeTruthy();
    appendToLogFile("CoLP Wards overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "PBOCU (Aviation/Parks/Palaces)", "On");
    await page.waitForTimeout(2000);
    const PBOCUOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["PBOCU (Aviation/Parks/Palaces)"]);
    expect(PBOCUOverlayVisible).toBeTruthy();
    appendToLogFile("PBOCU (Aviation/Parks/Palaces) overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "Town Centres", "On");
    await page.waitForTimeout(2000);
    const TownCentresOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["Town Centres"]);
    expect(TownCentresOverlayVisible).toBeTruthy();
    appendToLogFile("Town Centres overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "MPS Boundaries", "CoLP Ward Clusters", "On");
    await page.waitForTimeout(2000);// Wait for polygon to render (optional but recommended)
    const CoLPWardClustersOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["CoLP Ward Clusters"]);
    expect(CoLPWardClustersOverlayVisible).toBeTruthy();
    appendToLogFile("CoLP Ward Clusters overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "Emergency Service Boundaries", "UK Police Force", "On");
    await page.waitForTimeout(2000);
    const UKPoliceForceOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Emergency Service Boundaries", ["UK Police Force"]);
    expect(UKPoliceForceOverlayVisible).toBeTruthy();
    appendToLogFile("UK Police Force overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "Emergency Service Boundaries", "UK Ambulance", "On");
    await page.waitForTimeout(2000);
    const UKAmbulanceOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Emergency Service Boundaries", ["UK Ambulance"]);
    expect(UKAmbulanceOverlayVisible).toBeTruthy();
    appendToLogFile("UK Ambulance overlay layer enabled and displayed on the map page");

    await MapLayerspage.switchLayer("Overlay Layers", "Emergency Service Boundaries", "UK Fire", "On");
    await page.waitForTimeout(2000);
    const UKFireOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("Emergency Service Boundaries", ["UK Fire"]);
    expect(UKFireOverlayVisible).toBeTruthy();
    appendToLogFile("UK Fire overlay layer enabled and displayed on the map page");


    appendToLogFile("List of Overlay layers displayed and filter on the map page correctly");
    appendToLogFile("Multiple overlay layers selected against base layer Stamen Terrain");
    
    
    appendToLogFile(`Step 8. Note: Minimap currently displayed on Map view`);
    // Select the zoom into map icon below the Geofences icon and draw a rectangle and verify the map is zoomed in for the area drawn
    await MapFunctionpage.panMiniMap();

    //TODO - Rework the last steps once defect 17783 is resolved, as per update on bug, this is not resolved, but bug is closed

    appendToLogFile(`Step 9. Note: First Contact (Calltakers) should not be able to see units.  `);
    //TODO - create functions to check step 11
    // The workspaces for FCO and FC Enhanced must restrict access to the Units map layer so it cannot be turned on
    // Login as a Calltaker (First Contact 2 Screen - FCO Screen 1)


    appendToLogFile(`Step 10. Navigate to the Create Contact tab`);

    appendToLogFile(`Step 11. Select Map Layers icon on the map and verify the Calltaker user is not able to see units Overlay layer `);

    appendToLogFile("Script completed successfully");
    await context.close();
});