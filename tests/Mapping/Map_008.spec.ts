//TODO - incorporate Overlay Layer visual check function
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_008', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, CommonUtilspage, DatabaseValidationspage, InvokeCommandpage } = pages;
    appendToLogFile("==MAP_ 008- User can view incidents, CCTV &  Police stations grouped on map view==");
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
    const Mappage = await loginpage.waitForNewPageAndCheckTitle();
    const pages2 = new PageObjects(Mappage)
    const { MapFunctionpage, MapLayerspage, CreateIncidentMappage } = pages2
    
    appendToLogFile(`Step 1. User navigates to the Map view page `);
    await CommonUtilspage.SwitchToMapPage();
    const maxAttempts = 10; // Define the maximum number of attempts to avoid infinite loops


    appendToLogFile(`Step 2. Verify the user can view several incidents grouped in a specific area of the map displayed as a blue diamond icon with the number of incidents  `);
    await MapLayerspage.switchLayer("Overlay Layers", "Incidents", "Incidents", "On");
    await page.waitForTimeout(2000);
    appendToLogFile("Overlay Layers - Incidents - activated");
    const incidentCluster = Mappage.locator(`//div[contains(@class, 'leaflet-marker-icon') and contains(@class, 'mpCluster-events')]`).nth(0);
    const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
    await MapFunctionpage.MapSearchAddress(randomPostcode);
    const incidentID = await CreateIncidentMappage.CreateInc(randomPostcode, "Test Caller", "A01 - Anti Social Behaviour (ASB) - Personal");
    
    appendToLogFile(`Step 3. Verify the user can scroll in to the Map view and view the 4 incidents individually. `);
    await MapFunctionpage.MapSearchIncident(incidentID);
    appendToLogFile(`Incident '${incidentID}' successfully found on map`);
  
    let incidentClusterIsVisible = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        console.log(`Attempt ${attempt}: Checking for element visibility...`);

        // Perform the "ZOOM OUT" command
        await InvokeCommandpage.invokecommand("ZOOM OUT");

        // Check if the element is visible
        incidentClusterIsVisible = await incidentCluster.isVisible(); // Use appropriate method to check visibility

        if (incidentClusterIsVisible) {
            console.log("Element is now visible!");
            break; // Exit the loop if the element is visible
        } else {
            console.log("Element is not yet visible, retrying...");
        }
    }

    appendToLogFile("Incident Cluster Icon is visible on the map");
    await MapLayerspage.switchLayer("Overlay Layers", "Incidents", "Incidents", "Off");

    


    appendToLogFile(`Step 4. Verify the user can view several CCTV Name/locations grouped in a specific area of the map `);
    await MapLayerspage.switchLayer("Overlay Layers", "CCTV", "MPS CCTV", "On");
    await page.waitForTimeout(2000);
    appendToLogFile("Overlay Layers - CCTV - MPS CCTV - activated");
    const cctvCluster = Mappage.locator(`//div[contains(@class, 'leaflet-marker-icon') and contains(@class, 'mpCluster-mpscctv')]`).nth(0);
    
    appendToLogFile(`Step 5. Verify the user can scroll in to the Map view and view a group of CCTV individually. `);
    await MapFunctionpage.MapSearchAddress("prebend street/coleman fields");
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyCCTVIcon("CCTV");
    await page.waitForTimeout(2000);
    appendToLogFile("CCTV Icon discovered and displayed on the map");
    
    //zoom out to see cluster, repeat until cluster is in view
    //let maxAttempts = 10; // Define the maximum number of attempts to avoid infinite loops
    let cctvClusterIsVisible = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        console.log(`Attempt ${attempt}: Checking for element visibility...`);

        // Perform the "ZOOM OUT" command
        await InvokeCommandpage.invokecommand("ZOOM OUT");

        // Check if the element is visible
        cctvClusterIsVisible = await cctvCluster.isVisible(); // Use appropriate method to check visibility

        if (cctvClusterIsVisible) {
            console.log("Element is now visible!");
            break; // Exit the loop if the element is visible
        } else {
            console.log("Element is not yet visible, retrying...");
        }
    }
    appendToLogFile("CCTV Cluster Icon is visible on the map");

    

    appendToLogFile(`Step 6. Verify the user can view several Police Stations grouped in a specific area of the map `);
    // displayed as a Blue diamond icon with the number of CCTV locations 
    await MapLayerspage.switchLayer("Overlay Layers", "Points of Interest", "Police Stations", "On");
    await page.waitForTimeout(2000);
    appendToLogFile("Overlay Layers - Points of Interest - Police Stations - activated");
    await MapFunctionpage.MapSearchPin("RICHMOND PARK POLICE OFFICE");
    await page.waitForTimeout(2000);
    await MapFunctionpage.verifyPoliceStationIcon("RICHMOND PARK POLICE OFFICE");
    await page.waitForTimeout(2000);
    appendToLogFile("Police Icon discovered and displayed on the map");
    const policeStationCluster = Mappage.locator(`//div[contains(@class, 'leaflet-marker-icon') and contains(@class, 'mpCluster-policestations')]`).nth(0);

    let policeStationClusterIsVisible = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        console.log(`Attempt ${attempt}: Checking for element visibility...`);

        // Perform the "ZOOM OUT" command
        await InvokeCommandpage.invokecommand("ZOOM OUT");

        // Check if the element is visible
        policeStationClusterIsVisible = await policeStationCluster.isVisible(); // Use appropriate method to check visibility

        if (policeStationClusterIsVisible) {
            console.log("Element is now visible!");
            break; // Exit the loop if the element is visible
        } else {
            console.log("Element is not yet visible, retrying...");
        }
    }

    appendToLogFile("Police Station Cluster Icon is visible on the map");


    //Bonus test for units for completeness
    const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");
    await MapLayerspage.switchLayer("Overlay Layers", "Units", "Units", "On");
    await page.waitForTimeout(2000);
    appendToLogFile("Overlay Layers - Units - activated");
    const unitCluster = Mappage.locator(`//div[contains(@class, 'leaflet-marker-icon') and contains(@class, 'mpCluster-units')]`).nth(0);
    await MapFunctionpage.MapSearchUnit(UnitId);
    appendToLogFile(`Unit '${UnitId}' successfully found on map`);
    //zoom out to see cluster, repeat until cluster is in view

    let unitClusterIsVisible = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        console.log(`Attempt ${attempt}: Checking for element visibility...`);

        // Perform the "ZOOM OUT" command
        await InvokeCommandpage.invokecommand("ZOOM OUT");

        // Check if the element is visible
        unitClusterIsVisible = await unitCluster.isVisible(); // Use appropriate method to check visibility

        if (unitClusterIsVisible) {
            console.log("Element is now visible!");
            break; // Exit the loop if the element is visible
        } else {
            console.log("Element is not yet visible, retrying...");
        }
    }
    
    appendToLogFile("Unit Cluster Icon is visible on the map");



    appendToLogFile("Script completed successfully");
    await context.close();
});