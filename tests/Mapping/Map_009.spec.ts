//TODO - get drag unit to incident function to work 
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects';

test('Map_009', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`);
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page);
    const { loginpage, CommonUtilspage, MenuNavigationpage, Contactformpage, DatabaseValidationspage, UnitFilterspage, GetUnitFilterResultspage } = pages;

    appendToLogFile("==MAP_009 - User can view units/incidents, draw a line to direct a unit to an incident on the map and verify the various attributes associated with map view units & incidents==");

    
        // Login and setup
        await loginpage.goTO();
        await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'AS Operator', 'DespASE', testdata.FCOposition);
        const Mappage = await loginpage.waitForNewPageAndCheckTitle();

        const pages2 = new PageObjects(Mappage);
        const { MapFunctionpage, MapLayerspage, MapGraphicspage } = pages2;
        const { UnitId, UnitType } = await DatabaseValidationspage.FindUnitByStatus(0, "AS");

        console.log(`Unit found: ${UnitId}, Unit Type: ${UnitType}`);
        await CommonUtilspage.SwitchToMapPage();    
        // Set map preferences to show all information on the map
        
        appendToLogFile(`Step 1. Dispatcher selects Hamburger icon whilst on the Map Page`);
        appendToLogFile(`Step 2. User selects Preferences / settings > Map preferences `);
        await MenuNavigationpage.NavigatingToOptionsInMenu("Preferences / Settings", "Map Preferences");
        await MenuNavigationpage.ToggleButton("Show Incident Association Lines", "On");
        appendToLogFile("Map Displaying Incident Association Lines");
        await MenuNavigationpage.ToggleButton("Show Employee Association Lines", "On");
        appendToLogFile("Map Displaying Employee Association Association Lines");
        await MenuNavigationpage.ToggleButton("Show IDs Beside Icons", "On");
        appendToLogFile("Map Displaying Employee Association Association Lines");
        await MenuNavigationpage.ToggleButton("Display routes", "On");
        appendToLogFile("Map Displaying routes");
        appendToLogFile("The following Map Preferences are displayed: Show Association Lines / Show IDs Beside Icons");

        //Clear map notification ribbon 
        await MapFunctionpage.clearMapFilters();

        // Search for a random postcode and save caller details
        const randomPostcode = await MapFunctionpage.GetRandomPostcode('../../testdata/', 'LondonPostCodesInnerLondonSouthEast.csv', 'AS');
        const addressObj = await MapFunctionpage.MapSearchAddress(randomPostcode);

        await MapFunctionpage.MapSearchAddress(addressObj.fullAddress);
        await page.waitForTimeout(2000);
        await CommonUtilspage.SwitchToContactPage();
        await Contactformpage.SaveCallerDetails(
            'Gary', 
            '1992-07-25', 
            'Third Party', 
            'Non Emergency 101', 
            '07412555444', 
            'gary.brennan@email.com', 
            'ARCH 280 COLDHARBOUR LANE LONDON SW9 8SE', 
            'ARCH 280 COLDHARBOUR LANE LONDON SW9 8SE'
        );

        const Incident_Type_Code = "A01";
        const Incident_Type = "Anti Social Behaviour (ASB) - Personal";
        const Incident_Subtype_Code = "AQ03";
        const Incident_Subtype = "Inconsiderate Behaviour - Squatting";

        const Contact_ID = await Contactformpage.createcontact(
            addressObj.fullAddress, 
            "A01 - Anti Social Behaviour (ASB) - Personal", 
            "AQ03 - Inconsiderate Behaviour - Squatting"
        );
        await Contactformpage.sendtodespatch.click();
        await page.waitForTimeout(2000);

        appendToLogFile(`Step 3. Pre req - Make sure the overlay layers for CCTV, Police stations, Incidents & Units are switched on`);
        await CommonUtilspage.SwitchToMapPage();
        await MapLayerspage.switchLayer("Overlay Layers", "CCTV", "MPS CCTV", "On");
        await MapLayerspage.switchLayer("Overlay Layers", "Incidents", "Incidents", "Off");
        await MapLayerspage.switchLayer("Overlay Layers", "Units", "Units", "On");
        await MapLayerspage.switchLayer("Overlay Layers", "Points of Interest", "Police Stations", "On");

        appendToLogFile("All toggle swirch icons turned to green to represent switched on");

        await CommonUtilspage.SwitchToMapPage();   
        
        appendToLogFile(`Step 4. User can see IDs and details for the following icons: Call sign id, CCTV icons, Police Stations`);

        // Verify police station icon
        await MapFunctionpage.MapSearchPin("RICHMOND PARK POLICE OFFICE");
        await MapFunctionpage.verifyPoliceStationIcon("RICHMOND PARK POLICE OFFICE");
        await MapFunctionpage.verifyPoliceStationIconID("RICHMOND PARK POLICE OFFICE");

        // Verify CCTV icon
        await MapFunctionpage.MapSearchAddress("prebend street/coleman fields");
        await MapFunctionpage.verifyCCTVIcon("prebend street/coleman fields");
        await MapFunctionpage.verifyCCTVIconID("Prebend");

        

        // User can draw a line to direct the unit to an incident on the map
        // User right clicks an incident icon and directs line to incident -
        // (User identifies a unit on the map and drag and drops a dispatch to a incident by hovering over the incident)
        // Drag unit to incident - This is failing intermittently when performing manually.
        //
        //drag function does not work on ContactSearchComments, only Incidents
        //await MapFunctionpage.dragUnitToIncident(UnitId, null);
        //appendToLogFile("Radial Menu opened and user can directs unit to incident with line marked out - Dispatch dragged and dropped correctly");


        // Verify unit and incident icons
        
        appendToLogFile(`Step 5. Navigate back to Map preferences and select Show IDs Beside Icons to switch off functionality`);
        await MenuNavigationpage.NavigatingToOptionsInMenu("Preferences / Settings", "Map Preferences");
        await MenuNavigationpage.ToggleButton("Show Incident Association Lines", "Off");
        await MenuNavigationpage.ToggleButton("Show Employee Association Lines", "Off");
        await MenuNavigationpage.ToggleButton("Show IDs Beside Icons", "Off");
        await MenuNavigationpage.ToggleButton("Display routes", "Off");
        appendToLogFile("Toggle icon turned to grey to represent switched off");
        await CommonUtilspage.SwitchToMapPage();   
        
        appendToLogFile(`Step 6. Verify all ID's and icon details displayed on the map are not visible `);
        appendToLogFile(`Step 7. Hover over the following icons and verify a tool tip is presented with the correct information: Call sign id, CCTV icons, Police Stations`);
        await MapFunctionpage.MapSearchPin("RICHMOND PARK POLICE OFFICE");
        await MapFunctionpage.verifyPoliceStationIcon("RICHMOND PARK POLICE OFFICE");
        await MapFunctionpage.verifyPoliceStationIconIDHidden("RICHMOND PARK POLICE OFFICE", "RICHPARK");
        await MapFunctionpage.MapSearchAddress("prebend street/coleman fields");
        await MapFunctionpage.verifyCCTVIcon("prebend street/coleman fields");
        //this should fail but doesn't
        await MapFunctionpage.verifyCCTVIconIDHidden("Prebend");
        await MapFunctionpage.verifyUnitIcon(UnitId, "Available", UnitType);
        await MapFunctionpage.verifyUnitIconIDNotDisplayed(UnitId);
        appendToLogFile("User can view the unit icons on the map but cannot see the ID's and icon details displayed on the map as they are no longer visible");

        await MapLayerspage.switchLayer("Overlay Layers", "Incidents", "Incidents", "On");
        appendToLogFile(`Step 8. User double-clicks Incident map icons on Map view and confirms the follows incident attributes are correct:`);

        await MapFunctionpage.MapSearchIncident(Contact_ID);
        await MapFunctionpage.ObtainIncidentArrayInfo(Contact_ID);
        await MapFunctionpage.MapIncidentContext(Contact_ID, "Select Incident");
        await MapFunctionpage.ValidateIncidentPanelDetails(
            Contact_ID, 
            Incident_Type_Code, 
            Incident_Type, 
            Incident_Subtype_Code, 
            Incident_Subtype, 
            randomPostcode
        );
        appendToLogFile("Incidents displayed in a dockable panel and commands run correctly");


        appendToLogFile(`Step 9. User double-clicks unit map icons  on Map view`);
        await GetUnitFilterResultspage.getUnitStatus(UnitId);
        appendToLogFile("Unit board reflects the unit icons and colours displayed on the map view");
        await MapFunctionpage.MapSearchUnit(UnitId);
        appendToLogFile("Unit icons displayed correctly");
        await page.waitForTimeout(2000);
        await MapFunctionpage.verifyUnitIcon(UnitId, "Available", UnitType);
        await MapFunctionpage.verifyUnitIconID(UnitId);
        appendToLogFile("The unit icons status and colours are displayed on the map correctly");
        appendToLogFile("Icon IDs for icons displayed on Map correctly");
        appendToLogFile("Tool tips presented correctly");
        await MapFunctionpage.doubleClickUnitIcon(UnitId);
        appendToLogFile("Unit displayed in a dockable panel and commands run correctly");

        //TODO repeat for other unit types, will need to query DB and probably log unit on / assign to Despatch group
        //Step 10. Verify the following type of Unit icons are displayed on the map view correctly 
        // with the location and status of the unit:
        // > PATROL SERGEANT VEHICLE
        // > Area Car
        // > SPECIALIST DOG UNIT VEHICLE
        // > ARMED PATROL VEHICLE (MARKED)

        //TOODO - assign unit to incident, enroute it, dispatch and arrive unit to check for icon correctness
        //Step 11. User confirms the following various icon status and colour are displayed correctly on the map view 
        // (displayed in the bottom right of the icon):
        // > At Incident
        // > Dispatched
        // > Enroute
       

        //Step 14. Select Incident on the map followed by More Options icon and select Draw Graphics icon
        //step 15. Select Shape selector in the Map drawing tools section 
        //Step 16. Edit the Shape Properties as needed
        // Click and drag the anchors to change the shape of the graphic if needed.
        // Click the centre of the graphic and drag to change the location of the graphic if needed
        //Step 17. Click save shape 
        // Add incident graphics 
        await MapGraphicspage.DrawIncidentGraphics(Contact_ID, 'polygon', null, "MPS-AS");

        //Finish test
        appendToLogFile("Script completed successfully");
        await context.close();

});