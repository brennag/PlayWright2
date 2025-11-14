import { Locator, Page } from '@playwright/test';
import { MapFunction } from './MapFunction';
import { CommonUtilsMap } from '../CommonUtilsMap';
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { appendToLogFile } from '../../tests/testlogs';
//const exp = require("constants");

class MapLayers extends MapFunction {
    page1: Page;
    layerSearch_searchbox: Locator;
    layerSearch_icon: Locator;
    layerSaveChanges_button: Locator;
    layerRestoreDefaults_button: Locator;
    baseLayers_tab: Locator;
    osMapsLight_toggle: Locator;
    osRoads_toggle: Locator;
    osMapsOutdoor_toggle: Locator;
    overlayLayers_tab: Locator;
    incidentsLayer_toggle: Locator;
    unitsLayer_toggle: Locator;
    personLayer_toggle: Locator;
    RVPLayer_toggle: Locator;
    specialSituations_toggle: Locator;
    expandSpecialSituations_expander: Locator;
    specialSituationsPolygons_radiobutton: Locator;
    specialSituationsPoints_radiobutton: Locator;
    specialSituationsBoth_radiobutton: Locator;
    specialSituations_slidertrack: Locator;
    specialSituations_slider: Locator;
    specialSituationSlider_handle: Locator;
    opacityValue_text: Locator;
    mapUtilities_toggle: Locator;
    mapUtilities_expander: Locator;
    minimap_toggle: Locator;
    coordinates_toggle: Locator;
    measuringTool_toggle: Locator;
    page1Numbers_toggle: Locator;
    pointsOfInterest_toggle: Locator;
    pointsOfInterest_expander: Locator;
    userPins_toggle: Locator;
    policeStations_toggle: Locator;
    RNLIStations_toggle: Locator;
    LFBStations_toggle: Locator;
    TFLStations_toggle: Locator;
    communityCentres_toggle: Locator;
    placesOfWorship_toggle: Locator;
    primarySchools_toggle: Locator;
    secondarySchools_toggle: Locator;
    prisons_toggle: Locator;
    hospitals_toggle: Locator;
    defibrillator_toggle: Locator;
    petrolStations_toggle: Locator;
    MPSBoundaries_toggle: Locator;
    MPSBoundaries_expander: Locator;
    MPSBoroughs_toggle: Locator;
    MPSWards_toggle: Locator;
    MPSScottisRaSP_toggle: Locator;
    MPSBCUSectors_toggle: Locator;
    MPSBCUs_toggle: Locator;
    PBOCU_toggle: Locator;
    townCentres_toggle: Locator;
    CoLPWardClusters_toggle: Locator;
    CoLPWards_toggle: Locator;
    emergencyService_toggle: Locator;
    emergencyService_expander: Locator;
    UKPoliceForce_toggle: Locator;
    UKAmbulance_toggle: Locator;
    UKFire_toggle: Locator;
    traffic_toggle: Locator;
    traffic_expander: Locator;
    redRoutes_toggle: Locator;
    trimbleTraffic_toggle: Locator;
    motorwayMarkerPosts_toggle: Locator;
    fastRoads_toggle: Locator;
    CCTV_toggle: Locator;
    CCTV_expander: Locator;
    MPSCCTV_toggle: Locator;
    emergencyCalls_toggle: Locator;
    scheduledIncidents_toggle: Locator;
    //mapPage: Locator;

    constructor(page1: Page) {
        super(page1);
        this.page1 = page1;
        this.CommandLine = page1.locator("[title='Command Line']");
        this.layerSearch_searchbox = page1.getByRole('searchbox', { name: 'Layer Search...' })
        this.layerSearch_icon = page1.locator('div').filter({ hasText: /^Base LayersOverlay Layers\|\|OS Maps - Light\|\|OS Roads\|\|OS Maps - Outdoor$/ }).getByRole('img')
        this.layerSaveChanges_button = page1.getByRole('button', { name: 'Save Changes' })
        this.layerRestoreDefaults_button = page1.getByRole('button', { name: 'Restore DefaultsRestore' })
        this.baseLayers_tab = page1.getByText('Base Layers')
        //||
        //==>
        this.osMapsLight_toggle = page1.getByRole('listitem').filter({ hasText: '||OS Maps - Light' }).getByRole('button')
        this.osRoads_toggle = page1.getByRole('listitem').filter({ hasText: '||OS Roads' }).getByRole('button')
        this.osMapsOutdoor_toggle = page1.getByRole('listitem').filter({ hasText: '||OS Maps - Outdoor' }).getByRole('button')
        //^
        this.overlayLayers_tab = page1.getByText('Overlay Layers')
        //||
        //==>
        this.incidentsLayer_toggle = page1.getByRole('listitem').filter({ hasText: '||(Incidents)' }).getByRole('button')
        this.unitsLayer_toggle = page1.getByRole('listitem').filter({ hasText: '||Units' }).getByRole('button')
        this.personLayer_toggle = page1.getByRole('listitem').filter({ hasText: '||Persons' }).getByRole('button')
        this.RVPLayer_toggle = page1.getByRole('listitem').filter({ hasText: '||Persons' }).getByRole('button')
        this.specialSituations_toggle = page1.getByRole('listitem').filter({ hasText: '||Special' }).getByRole('button')
        this.expandSpecialSituations_expander = page1.locator('div').filter({ hasText: /^\|\|Special Situations$/ }).locator('div').first()
        //||
        //==>
        this.specialSituationsPolygons_radiobutton = page1.locator('label').filter({ hasText: 'Polygons' })
        this.specialSituationsPoints_radiobutton = page1.locator('label').filter({ hasText: 'Points' })
        this.specialSituationsBoth_radiobutton = page1.locator('label').filter({ hasText: 'Both' })
        this.specialSituations_slidertrack = page1.locator('.rc-slider-track')
        this.specialSituations_slider = page1.getByRole('slider')
        this.specialSituationSlider_handle = page1.locator("//div[@class='rc-slider-handle']")
        this.opacityValue_text = page1.locator("//output[normalize-space()]")
        //^
        this.mapUtilities_toggle = page1.getByRole('listitem').filter({ hasText: '||(Map Utilities)' }).getByRole('button')
        this.mapUtilities_expander = page1.getByRole('listitem').filter({ hasText: '||(Map Utilities)' }).locator('div').nth(1)
        //||
        //==>
        this.minimap_toggle = page1.getByRole('listitem').filter({ hasText: '||(MiniMap)' }).getByRole('button')
        this.coordinates_toggle = page1.getByRole('listitem').filter({ hasText: '||(Coordinates)' }).getByRole('button')
        this.measuringTool_toggle = page1.getByRole('listitem').filter({ hasText: '||(MeasuringTool)' }).getByRole('button')
        this.page1Numbers_toggle = page1.getByRole('listitem').filter({ hasText: '||(MeasuringTool)' }).getByRole('button')
        //^
        this.pointsOfInterest_toggle = page1.getByRole('listitem').filter({ hasText: '||(Points of Interest)' }).getByRole('button')
        this.pointsOfInterest_expander = page1.getByRole('listitem').filter({ hasText: '||(Points of Interest)' }).locator('div').nth(1)
        //||
        //==>
        this.userPins_toggle = page1.getByRole('listitem').filter({ hasText: '||(UserPins)' }).getByRole('button')
        this.policeStations_toggle = page1.getByRole('listitem').filter({ hasText: '||(Police Stations)' }).getByRole('button')
        this.RNLIStations_toggle = page1.getByRole('listitem').filter({ hasText: '||(RNLI stations)' }).getByRole('button')
        this.LFBStations_toggle = page1.getByRole('listitem').filter({ hasText: '||(LFB Stations)' }).getByRole('button')
        this.TFLStations_toggle = page1.getByRole('listitem').filter({ hasText: '||(TFL stations)' }).getByRole('button')
        this.communityCentres_toggle = page1.getByRole('listitem').filter({ hasText: '||(Community Centres)' }).getByRole('button')
        this.placesOfWorship_toggle = page1.getByRole('listitem').filter({ hasText: '||(Places of Worship)' }).getByRole('button')
        this.primarySchools_toggle = page1.getByRole('listitem').filter({ hasText: '||(Primary Schools)' }).getByRole('button')
        this.secondarySchools_toggle = page1.getByRole('listitem').filter({ hasText: '||(Secondary Schools)' }).getByRole('button')
        this.prisons_toggle = page1.getByRole('listitem').filter({ hasText: '||(Prisons)' }).getByRole('button')
        this.hospitals_toggle = page1.getByRole('listitem').filter({ hasText: '||(Hospitals)' }).getByRole('button')
        this.defibrillator_toggle = page1.getByRole('listitem').filter({ hasText: '||(Defibrillator)' }).getByRole('button')
        this.petrolStations_toggle = page1.getByRole('listitem').filter({ hasText: '||(Petrol stations)' }).getByRole('button')
        //^
        this.MPSBoundaries_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS Boundaries)' }).getByRole('button')
        this.MPSBoundaries_expander = page1.getByRole('listitem').filter({ hasText: '||(MPS Boundaries)' }).locator('div').nth(1)
        //||
        //==>
        this.MPSBoroughs_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS Boroughs)' }).getByRole('button')
        this.MPSWards_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS Wards)' }).getByRole('button')
        this.MPSScottisRaSP_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS Scottish RaSP)' }).getByRole('button')
        this.MPSBCUSectors_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS BCU Sectors)' }).getByRole('button')
        this.MPSBCUs_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS BCUs)' }).getByRole('button')
        this.PBOCU_toggle = page1.getByRole('listitem').filter({ hasText: '||(PBOCU (Aviation/Parks/' }).getByRole('button')
        this.townCentres_toggle = page1.getByRole('listitem').filter({ hasText: '||(Town Centres)' }).getByRole('button')
        this.CoLPWardClusters_toggle = page1.getByRole('listitem').filter({ hasText: '||(CoLP Ward Clusters)' }).getByRole('button')
        this.CoLPWards_toggle = page1.getByRole('listitem').filter({ hasText: '||(CoLP Wards)' }).getByRole('button')
        //^
        this.emergencyService_toggle = page1.getByRole('listitem').filter({ hasText: '||(Emergency Service' }).getByRole('button')
        this.emergencyService_expander = page1.getByRole('listitem').filter({ hasText: '||(Emergency Service' }).locator('div').nth(1)
        //||
        //==>
        this.UKPoliceForce_toggle = page1.getByRole('listitem').filter({ hasText: '||(UK Police Force)' }).getByRole('button')
        this.UKAmbulance_toggle = page1.getByRole('listitem').filter({ hasText: '||(UK Ambulance)' }).getByRole('button')
        this.UKFire_toggle = page1.getByRole('listitem').filter({ hasText: '||(UK Fire)' }).getByRole('button')
        //^
        this.traffic_toggle = page1.getByRole('listitem').filter({ hasText: '||(Traffic)' }).getByRole('button')
        this.traffic_expander = page1.getByRole('listitem').filter({ hasText: '||(Traffic)' }).locator('div').nth(1)
        //||
        //==>
        this.redRoutes_toggle = page1.getByRole('listitem').filter({ hasText: '||(Red Routes)' }).getByRole('button')
        this.trimbleTraffic_toggle = page1.getByRole('listitem').filter({ hasText: '||(TRIMBLE TRAFFIC)' }).getByRole('button')
        this.motorwayMarkerPosts_toggle = page1.getByRole('listitem').filter({ hasText: '||(Motorway Marker Posts)' }).getByRole('button')
        this.fastRoads_toggle = page1.getByRole('listitem').filter({ hasText: '||(Fast Roads)' }).getByRole('button')
        //^
        this.CCTV_toggle = page1.getByRole('listitem').filter({ hasText: '||(CCTV)' }).getByRole('button')
        this.CCTV_expander = page1.getByRole('listitem').filter({ hasText: '||(CCTV)' }).locator('div').nth(1)
        //||
        //==>
        this.MPSCCTV_toggle = page1.getByRole('listitem').filter({ hasText: '||(MPS CCTV)' }).getByRole('button')
        //^
        this.emergencyCalls_toggle = page1.getByRole('listitem').filter({ hasText: '||(Emergency Calls)' }).getByRole('button')
        this.scheduledIncidents_toggle = page1.getByRole('listitem').filter({ hasText: '||(Scheduled Incidents)' }).getByRole('button')
        //^
    }



    /**
       * Function: switchLayer
       * Purpose: changes status of layers on the map tile
       *
       * Supports:
       *  - single parent layer (no children)
       *  - parent layer (with children)
       *  - child layer from parent
       * 
       * @param layerType: "Base Layers" or "Overlay Layers"
       * @param parentLayer: e.g. "Map Utilities" or "Units"
       * @param childOrState: child layer name or "On"/"Off"
       * @param optionalState?: state of Layer On or Off 
       */


    async switchLayer(
        layerType: string,                 // "Base Layers" or "Overlay Layers"
        parentLayer: string,               // e.g. "Map Utilities" or "Units"
        childOrState: string | null,       // child layer name or "On"/"Off"
        optionalState?: string             // optional explicit On/Off
    ): Promise<void> {
        const makeMsg = (msg: string) =>
            `switchLayer - [${layerType}] parent="${parentLayer}" child="${childOrState}" state="${optionalState ?? "?"}": ${msg}`;

        const page = this.page1;
        const CommonUtilsMappage = new CommonUtilsMap(page);

        // Resolve arguments so you can call with or without a child
        let childLayer: string | null = null;
        let desiredState: string;

        if (optionalState) {
            childLayer = childOrState;
            desiredState = optionalState;
        } else {
            childLayer = null;
            desiredState = childOrState ?? "On";
        }

        const shouldEnable = desiredState.toLowerCase() === "on";
        console.log(makeMsg("Starting toggle process..."));

        // Step 1: Ensure Layers panel is visible
        const layersPanel = page.locator(`//div[contains(@class,'map-left-popover-panel')]`);
        const layersButton = page.locator(`//button[@title='Map Layers']`);

        if (!(await layersPanel.isVisible())) {
            appendToLogFile(makeMsg("Layers panel not visible — opening..."));
            await layersButton.click();
            await layersPanel.waitFor({ state: "visible", timeout: 10000 });
            appendToLogFile(makeMsg("Layers panel opened."));
        }

        // Step 2: Switch to correct tab
        await CommonUtilsMappage.openTabIfNeeded(layerType);

        // Step 3: Locate parent row
        const parentRow = page.locator(
            `xpath=//span[contains(@class,'legend-name') and normalize-space(text())='${parentLayer}']/ancestor::li[contains(@class,'layers-list-group-item')]`
        );
        await parentRow.first().waitFor({ state: "visible", timeout: 15000 });
        console.log(makeMsg(`Parent layer found: ${parentLayer}`));

        // Step 4: Handle parent toggle if no child specified
        const parentToggle = parentRow.locator(".toggle-button");
        const parentSlider = parentRow.locator(".outer-slider");

        const parentIsActive = await parentSlider.evaluateAll((els) => els.some(el => el.classList.contains("active")));
        if (!childLayer) {
            if (parentIsActive === shouldEnable) {
                appendToLogFile(makeMsg(`Parent layer already ${desiredState}.`));
            } else {
                appendToLogFile(makeMsg(`Toggling parent layer ${desiredState}...`));
                await parentToggle.first().click({ force: true });
                await page.waitForTimeout(800);
            }
            return;
        }

        // Step 5: Expand parent via .ss-expander if child expected
        const expander = parentRow.locator(".ss-expander");
        if (await expander.count()) {
            const expanded = await expander.first().evaluate((el) => el.classList.contains("ss-rotate"));
            if (!expanded) {
                console.log(makeMsg(`Expanding parent "${parentLayer}" to reveal children...`));
                await expander.first().click();
                await page.waitForTimeout(1500); // Increased wait time for DOM to update
            } else {
                console.log(makeMsg(`Parent "${parentLayer}" already expanded.`));
            }
        } else {
            console.log(makeMsg(`⚠️ No expander icon found for parent "${parentLayer}" — no children may exist.`));
        }

        // Step 6: Locate child row - FIXED APPROACH with case-insensitive search
        // Use translate() for case-insensitive matching to handle inconsistent capitalization
        const childRow = page.locator(
            `xpath=//span[contains(@class,'legend-name') and translate(normalize-space(text()), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')=translate('${childLayer}', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')]/ancestor::li[contains(@class,'layers-list-group-item')]`
        );

        // Wait for child elements to appear after expansion
        await page.waitForTimeout(500);

        const childCount = await childRow.count();
        if (childCount === 0) {
            appendToLogFile(makeMsg(`⚠️ Child layer not found: ${childLayer}`));

            // Debug: Get ALL legend names visible on the page
            const allLegendNames = await page.locator(".legend-name").allTextContents();
            console.log(makeMsg(`All visible legend names: [${allLegendNames.join(", ")}]`));

            // Try finding within the expanded section more specifically
            const expandedSection = parentRow.locator('xpath=following-sibling::*[1]//span[contains(@class,"legend-name")]');
            const expandedChildren = await expandedSection.allTextContents();
            console.log(makeMsg(`Children in expanded section: [${expandedChildren.join(", ")}]`));

            await page.screenshot({ path: `test-results/missing-child-${parentLayer}-${childLayer}.png` });
            return;
        }

        // Filter to get only the child row (not the parent with same name)
        const targetChildRow = childRow.filter({
            has: page.locator(`xpath=.//span[contains(@class,'legend-name') and normalize-space(text())='${childLayer}']`)
        }).filter({
            hasNot: page.locator(`xpath=.//span[contains(@class,'legend-name') and normalize-space(text())='${parentLayer}']`)
        });

        await targetChildRow.first().scrollIntoViewIfNeeded();
        const childToggle = targetChildRow.locator(".toggle-button");
        const childSlider = targetChildRow.locator(".outer-slider");

        const childIsActive = await childSlider.evaluateAll((els) => els.some(el => el.classList.contains("active")));

        if (childIsActive === shouldEnable) {
            appendToLogFile(makeMsg(`Child layer "${childLayer}" already ${desiredState}.`));
        } else {
            appendToLogFile(makeMsg(`Toggling child layer "${childLayer}" ${desiredState}...`));
            await childToggle.first().click({ force: true });
            await page.waitForTimeout(800);
        }

        appendToLogFile(makeMsg("✅ Completed toggle action."));

        // Step 7: Optionally close sidebar to reset UI state
        if (await layersPanel.isVisible()) {
            appendToLogFile(makeMsg("Closing Layers sidebar to reset UI state..."));
            await layersButton.click().catch(() => { });
        }
    }




    /**
       * Function: getActiveBaseLayerName
       * Purpose: Checks for visibility of base layers on the map tile
       *
       * Supports:
       *  - All three base layers
       */

    async getActiveBaseLayerName(): Promise<string | null> {
        const page = this.page1;
        const layers = page.locator("//div[contains(@class,'leaflet-layer')]");
        const count = await layers.count();

        console.log(`🗺️ Detected ${count} Leaflet layer(s) on the map.`);
        let logOutput = `\n=== Active Layer Debug (${new Date().toISOString()}) ===\n`;

        for (let i = 0; i < count; i++) {
            const layer = layers.nth(i);
            const opacity = await layer.evaluate(el => window.getComputedStyle(el).opacity);
            const sampleTile = layer.locator("img.leaflet-tile").first();
            const src = await sampleTile.getAttribute("src");

            logOutput += `  • Layer ${i}: opacity=${opacity}, src=${src ? src.substring(0, 120) : "none"}\n`;

            if (opacity === "1" && src) {
                console.log(`✅ Active layer found at index ${i}`);

                // --- URL-based tiles (easy, inspect the URL) ---
                if (src.startsWith("http")) {
                    if (/light/i.test(src)) {
                        writeDebugLog(logOutput);
                        return "OS Maps - Light";
                    }
                    if (/road/i.test(src)) {
                        writeDebugLog(logOutput);
                        return "OS Roads";
                    }
                    if (/outdoor/i.test(src)) {
                        writeDebugLog(logOutput);
                        return "OS Maps - Outdoor";
                    }
                    if (/aerial|satellite/i.test(src)) {
                        writeDebugLog(logOutput);
                        return "Aerial Imagery";
                    }
                    writeDebugLog(logOutput);
                    return "Unknown URL-based layer";
                }

                // --- Base64 tiles (draw and measure brightness as a robust heuristic) ---
                if (src.startsWith("data:image")) {
                    const allTiles = layer.locator("img.leaflet-tile");
                    const tileCount = await allTiles.count();
                    const hashes: string[] = [];

                    // Hash a few tiles for logging
                    for (let t = 0; t < Math.min(tileCount, 5); t++) {
                        const tileSrc = await allTiles.nth(t).getAttribute("src");
                        if (!tileSrc) continue;
                        const base64Part = tileSrc.split(",")[1] ?? "";
                        try {
                            const buffer = Buffer.from(base64Part, "base64");
                            const hash = crypto.createHash("sha1").update(buffer).digest("hex");
                            hashes.push(hash);
                            logOutput += `     Tile ${t} hash: ${hash}\n`;
                        } catch (err) {
                            logOutput += `     Tile ${t} hashing failed: ${(err as Error).message}\n`;
                        }
                    }

                    // Try to compute an approximate brightness from the sample tile using canvas
                    // We explicitly type the parameter to HTMLImageElement to satisfy TypeScript.
                    let averageBrightness = -1;
                    try {
                        averageBrightness = await sampleTile.evaluate((img: HTMLImageElement) => {
                            try {
                                // Use naturalWidth/naturalHeight where available
                                const w = img.naturalWidth || (img.width as number) || 256;
                                const h = img.naturalHeight || (img.height as number) || 256;

                                // Cap to reasonable size to avoid heavy memory use
                                const canvasW = Math.min(256, w);
                                const canvasH = Math.min(256, h);

                                const canvas = document.createElement("canvas");
                                canvas.width = canvasW;
                                canvas.height = canvasH;
                                const ctx = canvas.getContext("2d");
                                if (!ctx) return -1;

                                // drawImage can fail for tainted canvases (CORS), so guard with try/catch
                                ctx.drawImage(img, 0, 0, canvasW, canvasH);
                                const data = ctx.getImageData(0, 0, canvasW, canvasH).data;
                                let sum = 0;
                                for (let i = 0; i < data.length; i += 4) {
                                    // compute grayscale luminance average (R,G,B)
                                    sum += (data[i] + data[i + 1] + data[i + 2]) / 3;
                                }
                                const avg = sum / (data.length / 4);
                                return avg;
                            } catch {
                                return -1;
                            }
                        });
                    } catch (err) {
                        // evaluate may throw when canvas operations are blocked; keep -1
                        logOutput += `     Brightness evaluation failed: ${(err as Error).message}\n`;
                        averageBrightness = -1;
                    }

                    logOutput += `     Computed brightness: ${averageBrightness}\n`;
                    logOutput += `     Captured tile hashes: ${hashes.join(", ") || "none"}\n`;

                    // Heuristics based on brightness:
                    // - very bright (e.g. lots of pale background) => "Light"
                    // - mid-range => "Roads"
                    // - dark/greenish => "Outdoor"
                    if (averageBrightness >= 0) {
                        if (averageBrightness > 180) {
                            logOutput += "✅ Identified visually as OS Maps - Light\n";
                            writeDebugLog(logOutput);
                            return "OS Maps - Light";
                        }
                        if (averageBrightness > 100 && averageBrightness <= 180) {
                            logOutput += "✅ Identified visually as OS Roads\n";
                            writeDebugLog(logOutput);
                            return "OS Roads";
                        }
                        if (averageBrightness <= 100) {
                            logOutput += "✅ Identified visually as OS Maps - Outdoor\n";
                            writeDebugLog(logOutput);
                            return "OS Maps - Outdoor";
                        }
                    }

                    // If brightness not available, fallback to hash matching if you have maintained sets
                    // (you can add to knownHashes dynamically if desired)
                    const knownHashesMap: Record<string, string[]> = {
                        // example placeholders - keep empty or update as you prefer
                        light: [],
                        road: [],
                        outdoor: []
                    };

                    if (hashes.some(h => knownHashesMap.light.includes(h))) {
                        writeDebugLog(logOutput);
                        return "OS Maps - Light";
                    }
                    if (hashes.some(h => knownHashesMap.road.includes(h))) {
                        writeDebugLog(logOutput);
                        return "OS Roads";
                    }
                    if (hashes.some(h => knownHashesMap.outdoor.includes(h))) {
                        writeDebugLog(logOutput);
                        return "OS Maps - Outdoor";
                    }

                    logOutput += "⚠️ No matching known hash and brightness heuristic inconclusive — returning Unknown layer (custom)\n";
                    writeDebugLog(logOutput);
                    return "Unknown layer (custom)";
                }

                // fallback
                logOutput += "⚠️ No identifiable tile source — returning Unknown layer (custom)\n";
                writeDebugLog(logOutput);
                return "Unknown layer (custom)";
            } // end if opacity === "1" && src
        } // end for

        logOutput += "❌ No active base layer found (no layer with opacity=1)\n";
        writeDebugLog(logOutput);
        return null;

        function writeDebugLog(data: string) {
            const debugFile = path.join(process.cwd(), "test-results", "activeLayerHashes.txt");
            fs.mkdirSync(path.dirname(debugFile), { recursive: true });
            fs.writeFileSync(debugFile, data, { flag: "a" });
            console.log(data);
        }
    }








    /**
     * Function - verifyOverlayLayerVisible
     * Verifies if an overlay layer or Leaflet control is visible on the map.
     * Handles polygons, markers, images, and UI controls like Coordinates and Measuring Tool.
     * 
     * @param parentLayer - The parent layer name (e.g., "Map Utilities")
     * @param children - Array of child layer names to verify (e.g., ["Coordinates", "MiniMap"])
     * @returns Promise<boolean> - true if ALL specified layers are visible, false otherwise
     * 
     * Example usage;
     * const MPSBoroughsOverlayVisible = await MapLayerspage.verifyOverlayLayerVisible("MPS Boundaries", ["MPS Boroughs"]);
     * expect(MPSBoroughsOverlayVisible).toBeTruthy();
     */
    async verifyOverlayLayerVisible(parentLayer: string, children: string[] = []): Promise<boolean> {
        const page = this.page1;
        let allFound = true;
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        let logOutput = `\n=== Overlay Layer Verification [${timestamp}] ===\nParent: ${parentLayer}\nChildren: ${children.join(", ") || "None"}\n`;

        /**
         * Helper to check if element is truly visible (not hidden, has dimensions, in viewport)
         */
        const isElementTrulyVisible = async (
            locator: Locator,
            isSVGPath: boolean = false,
            customCondition?: (el: Locator) => Promise<boolean> | boolean
        ): Promise<boolean> => {
            try {
                const count = await locator.count();
                if (count === 0) return false;

                // --- Special handling for SVG path/polygon/group overlays ---
                if (isSVGPath) {
                    const visiblePaths = await locator.evaluateAll((els: Element[]) => {
                        const MIN_PATH_LENGTH = 10;

                        const isDrawnShape = (el: Element): boolean => {
                            const tag = el.tagName.toLowerCase();
                            const style = getComputedStyle(el);

                            // Paths and polygons
                            if (tag === "path" || tag === "polygon" || tag === "polyline") {
                                const d = el.getAttribute("d") || "";
                                const points = el.getAttribute("points") || "";
                                const stroke = style.stroke;
                                const fill = style.fill;
                                const opacity = parseFloat(style.opacity || "1");

                                return (
                                    (d.length > MIN_PATH_LENGTH || points.length > 0) &&
                                    (stroke !== "none" || fill !== "none") &&
                                    opacity > 0.05 &&
                                    !!el.closest(".leaflet-pane")
                                );
                            }

                            // Groups with visible children
                            if (tag === "g") {
                                const children = el.querySelectorAll("path, polygon, polyline");
                                return Array.from(children).some(child => isDrawnShape(child));
                            }

                            return false;
                        };

                        // Return true if at least one element (path/polygon/group) is visible
                        return els.some(el => isDrawnShape(el));
                    });

                    return visiblePaths;
                }

                // --- Handle image tiles (traffic, raster, etc.) ---
                if (locator && (await locator.first().evaluate((el: Element) => el.tagName.toLowerCase() === 'img'))) {
                    const tilesVisible = await locator.evaluateAll((els: HTMLImageElement[]) => {
                        return els.some(img => {
                            const rect = img.getBoundingClientRect();
                            const opacity = parseFloat(getComputedStyle(img).opacity || "1");
                            return (
                                rect.width > 0 &&
                                rect.height > 0 &&
                                opacity > 0.05 &&
                                img.complete &&
                                !!img.src &&
                                img.classList.contains("leaflet-tile-loaded")
                            );
                        });
                    });
                    return tilesVisible;

                }


                // --- Default handling for non-SVG controls (buttons, icons, labels, etc.) ---
                const element = locator.first();
                const visible = await element.isVisible();
                if (!visible) return false;

                const box = await element.boundingBox().catch(() => null);
                if (!box || box.width === 0 || box.height === 0) return false;

                // Optional user-supplied condition (extra checks)
                if (customCondition) {
                    const meetsCondition = await customCondition(element);
                    if (!meetsCondition) return false;
                }

                return true;
            } catch (err) {
                console.warn(`[isElementTrulyVisible] Error: ${(err as Error).message}`);
                return false;
            }
        };



        const layerSelectors: Record<string, string[]> = {
            // --- Incidents / Units ---
            "Incidents": [
                ".leaflet-marker-icon.mpCluster-events",
                ".oc-icon.oc-icon-events",
                "img[src*='incident']"
            ],
            "Scheduled Incidents": [
                ".leaflet-marker-icon[src*='scheduled']",
                ".oc-icon.oc-icon-scheduled-events"
            ],
            "Units": [
                ".leaflet-marker-icon.mpCluster-units",
                ".marker-cluster",
                ".icon-unit",
                "img[src*='unit']"
            ],
            "Persons": [
                ".leaflet-marker-icon[src*='person']",
                ".oc-icon.oc-icon-person"
            ],
            "RVPs": [
                ".leaflet-marker-icon[src*='rvp']",
                ".oc-icon.oc-icon-rvp"
            ],
            "Emergency Calls": [
                ".leaflet-marker-icon[src*='emergency-call']",
                ".oc-icon.oc-icon-emergency-call"
            ],

            // --- Map Utilities ---
            "MeasuringTool": [
                ".polyline-measure-control",
                ".polyline-measure-unicode-icon",
                ".polyline-measure-clearControl",
                "a.polyline-measure-controlOnBgColor"
            ],
            "MiniMap": [
                ".leaflet-control-minimap",
                "div[class*='leaflet-control-minimap']",
                ".leaflet-control-minimap-toggle-display"
            ],
            "Coordinates": [
                "div.leaflet-control-coordinates",
                "div[class*='leaflet-control-coordinates']",
                ".leaflet-control.leaflet-control-coordinates",
                ".leaflet-control-coordinates .labelFirst"
            ],
            "Page Numbers": [
                "div.page-number-control",
                ".leaflet-control-pagenumbers",
                "div[class*='page-number']"
            ],

            // --- Special Situations ---
            "Special Situations": [
                ".leaflet-marker-icon.ss-map-icon",
                ".oc-icon.oc-icon-special-situation"
            ],

            // --- CCTV ---
            "CCTV": [
                ".oc-icon.oc-icon-mpscctv",
                ".leaflet-marker-icon[src*='cctv']"
            ],
            "MPS CCTV": [
                ".oc-icon.oc-icon-mpscctv",
                ".leaflet-marker-icon[src*='mps-cctv']"
            ],

            // --- Points of Interest ---
            "Community Centres": ["div.leaflet-pane.leaflet-Community\\.Centres-pane svg", "img[src*='community-centre']"],
            "Defibrillator": ["div.leaflet-pane.leaflet-Defibrillator-pane svg", "img[src*='defibrillator']"],
            "Hospitals": ["div.leaflet-pane.leaflet-Hospitals-pane svg", "img[src*='hospital']"],
            "LFB Stations": ["div.leaflet-pane.leaflet-LFB\\.Stations-pane svg", "img[src*='lfb-station']"],
            "Petrol stations": ["div.leaflet-pane.leaflet-Petrol\\.stations-pane svg", "img[src*='petrol']"],
            "Places of Worship": ["div.leaflet-pane.leaflet-Places\\.of\\.Worship-pane svg", "img[src*='worship']"],
            "Police Stations": [
                ".leaflet-marker-icon.oc-icon-policestations", ".leaflet-marker-icon.map-marker-policestations",      // Standard police station icons
                "img[src*='POI_PoliceStation']", "img[src*='POI_PoliceStationNoAccess']", // Icons with image-based markers (both access & no access)
                ".leaflet-marker-icon.mapPinCluster.mpCluster-policestations", "div.mpCluster-policestations span.cluster-count",      // Clusters (grouped police station markers)
                "div.leaflet-pane.leaflet-marker-pane .oc-icon-policestations", "div.leaflet-pane.leaflet-marker-pane .map-marker-policestations", "div.leaflet-pane.leaflet-marker-pane .mapPinCluster.mpCluster-policestations"      // Fallbacks to catch map marker pane items
            ],
            "Primary Schools": ["div.leaflet-pane.leaflet-Primary\\.Schools-pane svg", "img[src*='primary-school']"],
            "Prisons": ["div.leaflet-pane.leaflet-Prisons-pane svg", "img[src*='prison']"],
            "RNLI stations": ["div.leaflet-pane.leaflet-RNLI\\.stations-pane svg", "img[src*='rnli']"],
            "Secondary Schools": ["div.leaflet-pane.leaflet-Secondary\\.Schools-pane svg", "img[src*='secondary-school']"],
            "TFL stations": ["div.leaflet-pane.leaflet-TFL\\.stations-pane svg", "img[src*='tfl']"],
            "UserPins": ["div.leaflet-pane.leaflet-UserPins-pane svg", ".user-pin-marker"],

            // --- MPS Boundaries ---
            "MPS Boroughs": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'Boroughs')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Boroughs-pane svg path"
            ],
            "MPS BCUs": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'BCUs')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.BCUs-pane svg path"
            ],
            "MPS BCU Sectors": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'BCU') and contains(@class,'Sectors')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.BCU\\.Sectors-pane svg path"
            ],
            "MPS Wards": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'Wards')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Wards-pane svg path"
            ],
            "CoLP Wards": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'CoLP') and contains(@class,'Wards')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-CoLP\\.Wards-pane svg path"
            ],
            "MPS Scottish RaSP": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Scottish')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Scottish\\.RaSP-pane svg path"
            ],
            "PBOCU (Aviation/Parks/Palaces)": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'PBOCU')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-PBOCU-pane svg path"
            ],
            // Alias for PBOCU to handle both naming conventions
            "PBOCU": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'PBOCU')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-PBOCU-pane svg path"
            ],
            "Town Centres": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Town') and contains(@class,'Centres')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-Town\\.Centres-pane svg path"
            ],
            "CoLP Ward Clusters": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Ward') and contains(@class,'Clusters')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-CoLP\\.Ward\\.Clusters-pane svg path"
            ],

            // --- Emergency Service Boundaries ---
            "UK Police Force": [
                "//div[contains(@class,'leaflet-pane leaflet-UK Police Force-pane')]//*[name()='svg']//*[name()='g']//*[name()='path']",
                "div.leaflet-pane.leaflet-UK\\.Police\\.Force-pane svg path",
                "svg.leaflet-zoom-animated path[stroke*='blue']"
            ],
            "UK Ambulance": [
                "//div[contains(@class,'leaflet-pane leaflet-UK Ambulance-pane')]//*[name()='svg']//*[name()='g']//*[name()='path']",
                "div.leaflet-pane.leaflet-UK\\.Ambulance-pane svg path",
                "svg.leaflet-zoom-animated path[stroke*='green']"
            ],
            "UK Fire": [
                "//div[contains(@class,'leaflet-pane leaflet-UK Fire-pane')]//*[name()='svg']//*[name()='g']//*[name()='path']",
                "div.leaflet-pane.leaflet-UK\\.Fire-pane svg path",
                "svg.leaflet-zoom-animated path[stroke*='red']"
            ],

            // --- Traffic ---
            "TRIMBLE TRAFFIC": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'TRIMBLE') and contains(@class,'TRAFFIC')]//img[contains(@class,'leaflet-tile') and contains(@class,'leaflet-tile-loaded')]",                  // Target all tiles inside the TRIMBLE TRAFFIC Leaflet pane
                "div.leaflet-pane.leaflet-TRIMBLE\\.TRAFFIC-pane img.leaflet-tile.leaflet-tile-loaded",                  // Fallback: CSS version (Playwright prefers this over XPath when possible)
                "img.leaflet-tile[src^='data:application']"                  // Backup for possible minified or compressed classnames

            ],
            "Fast Roads": ["div.leaflet-pane.leaflet-Fast\\.Roads-pane svg path"],
            "Red Routes": ["div.leaflet-pane.leaflet-Red\\.Routes-pane svg path"],
            "Motorway Marker Posts": ["div.leaflet-pane.leaflet-Motorway\\.Marker\\.Posts-pane svg", "img[src*='motorway-marker']"],
            "Traffic": ["div.leaflet-pane.leaflet-Traffic-pane svg", ".traffic-overlay"],

        };

        const targets = children.length ? children : [parentLayer];

        // Give map time to render after layer toggle
        // UI controls need less time, map overlays need more
        const waitTime = targets.some(t =>
            ["Coordinates", "MeasuringTool", "MiniMap", "Page Numbers"].includes(t)
        ) ? 500 : 2000;

        await page.waitForTimeout(waitTime);

        for (const target of targets) {
            const selectors = layerSelectors[target] || [];

            // Generate fallback selector if none defined
            const fallbackSelector = `div.leaflet-pane.leaflet-${target.replace(/\s+/g, "\\.")}-pane`;
            const selectorsToCheck = selectors.length > 0 ? selectors : [fallbackSelector];

            let layerFound = false;
            logOutput += `\n--- Checking: ${target} ---\n`;

            for (const selector of selectorsToCheck) {
                const locator = page.locator(selector);
                const isLeafletControl = selector.includes("leaflet-control") ||
                    selector.includes("polyline-measure") ||
                    selector.includes("page-number");

                try {
                    // --- Handle Leaflet controls (UI elements like Coordinates, Measuring Tool) ---
                    if (isLeafletControl) {
                        logOutput += `  Checking UI control: ${selector}\n`;

                        const isTrulyVisible = await isElementTrulyVisible(locator, false);
                        if (isTrulyVisible) {
                            logOutput += `  ✅ UI control visible: ${target}\n`;
                            layerFound = true;
                            break;
                        } else {
                            const count = await locator.count();
                            logOutput += `  ⚠️ UI control not visible: ${selector} (found: ${count})\n`;
                        }
                        continue;
                    }

                    // --- Handle map overlays (markers, polygons, paths) ---
                    logOutput += `  Checking map overlay: ${selector}\n`;
                    const count = await locator.count();

                    if (count > 0) {
                        // Detect if this is an SVG path selector
                        const isSVGPath = selector.includes("svg") &&
                            (selector.includes("path") || selector.includes("*[name()='path']"));

                        const isTrulyVisible = await isElementTrulyVisible(locator, isSVGPath);

                        if (isTrulyVisible) {
                            logOutput += `  ✅ Map overlay visible: ${target} (${count} element(s))\n`;
                            layerFound = true;
                            break;
                        } else {
                            logOutput += `  ⚠️ Elements exist but not truly visible: ${selector} (${count} found)\n`;
                        }
                    } else {
                        logOutput += `  ⚠️ No elements found: ${selector}\n`;
                    }
                } catch (err) {
                    logOutput += `  ❌ Error checking ${selector}: ${(err as Error).message}\n`;
                }
            }

            // Log result for this target
            if (!layerFound) {
                logOutput += `  ❌ FAILED: ${target} not visible on map\n`;
                allFound = false;

                // Take screenshot for debugging
                const screenshotPath = path.join(
                    process.cwd(),
                    "test-results",
                    `${parentLayer.replace(/\s+/g, "_")}_${target.replace(/\s+/g, "_")}_missing.png`
                );
                await page.screenshot({ path: screenshotPath, fullPage: false });
                logOutput += `  🖼️ Screenshot: ${screenshotPath}\n`;
            }
        }

        // Summary
        logOutput += `\n=== VERIFICATION RESULT ===\n`;
        logOutput += `Parent: ${parentLayer}\n`;
        logOutput += `Targets checked: ${targets.length}\n`;
        logOutput += `Status: ${allFound ? "✅ ALL VISIBLE" : "❌ SOME MISSING"}\n`;
        logOutput += `==========================================\n`;

        // Save log
        const debugFile = path.join(process.cwd(), "test-results", "overlayLayerDebug.txt");
        fs.mkdirSync(path.dirname(debugFile), { recursive: true });
        fs.writeFileSync(debugFile, logOutput, { flag: "a" });
        console.log(logOutput);

        return allFound;
    }




    /**
 * Function - verifyGeofenceLayerVisible
 * --------------------------------------
 * Checks if geofence polygons are visible on the map.
 * Specifically targets Leaflet <path> elements that represent drawn geofences.
 *
 * @param layerName - Layer name (e.g., "Geofences")
 * @returns Promise<boolean> - true if at least one geofence path is visibly rendered
 *
 * Example usage:
 * const geofencesVisible = await MapLayerspage.verifyGeofenceLayerVisible("Geofences");
 * expect(geofencesVisible).toBeTruthy();
 */
async verifyGeofenceLayerVisible(layerName: string = "Geofences"): Promise<boolean> {
    const page = this.page1;
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const logPrefix = `\n=== Geofence Visibility Check [${timestamp}] ===\n`;

    appendToLogFile(`${logPrefix}Layer: ${layerName}`);
    console.log(`🔍 Checking geofence visibility for layer: ${layerName}`);

    const layerSelectors: Record<string, string[]> = {
        "Geofences": [
            "path.leaflet-interactive",
            "svg path.leaflet-interactive",
            "div.leaflet-Geofences-pane path.leaflet-interactive"
        ]
    };

    const selectors = layerSelectors[layerName] || [
        "div.leaflet-pane:not(.leaflet-tile-pane) svg path.leaflet-interactive"
    ];

    // Give the map a moment to finish rendering
    await page.waitForTimeout(1500);

    let pathLocator: Locator | null = null;
    let pathCount = 0;
    let usedSelector = "";

    // Try each selector independently until one returns elements
    for (const selector of selectors) {
        appendToLogFile(`Trying selector: ${selector}`);
        const locator = page.locator(selector);
        const count = await locator.count();
        appendToLogFile(`  Found ${count} element(s)`);

        if (count > 0) {
            pathLocator = locator;
            pathCount = count;
            usedSelector = selector;
            break;
        }
    }

    if (pathCount === 0) {
        appendToLogFile(`❌ No geofence paths found using any selector.`);
        console.log(`❌ No geofence elements found for ${layerName}.`);

        const screenshotPath = path.join(
            process.cwd(),
            "test-results",
            `geofence-${layerName.replace(/\s+/g, "_")}-notfound.png`
        );
        await page.screenshot({ path: screenshotPath, fullPage: false });
        appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);
        return false;
    }

    appendToLogFile(`🗺️ Found ${pathCount} geofence path(s) using: ${usedSelector}`);
    await page.waitForTimeout(500);

    // Check if any of the geofences are visibly rendered
    const visible = await pathLocator!.evaluateAll((paths: Element[]) => {
        const MIN_PATH_LENGTH = 10;

        return paths.some(p => {
            const style = getComputedStyle(p as SVGPathElement);
            const d = p.getAttribute("d") || "";
            const stroke = style.stroke;
            const fill = style.fill;
            const opacity = parseFloat(style.opacity || "1");
            const fillOpacity = parseFloat(p.getAttribute("fill-opacity") || "1");
            const strokeOpacity = parseFloat(p.getAttribute("stroke-opacity") || "1");

            const hasVisibleStroke = stroke !== "none" && strokeOpacity > 0.05;
            const hasVisibleFill = fill !== "none" && fillOpacity > 0.05;

            const bbox = (p as SVGPathElement).getBoundingClientRect();
            const hasSize = bbox.width > 2 && bbox.height > 2;

            return (
                d.length > MIN_PATH_LENGTH &&
                (hasVisibleStroke || hasVisibleFill) &&
                opacity > 0.05 &&
                hasSize
            );
        });
    });

    if (visible) {
        appendToLogFile(`✅ Geofence(s) visible on map for "${layerName}".`);
        console.log(`✅ ${layerName} is visible on the map.`);
        return true;
    } else {
        appendToLogFile(`❌ Geofence paths found but not visibly rendered (may be hidden or transparent).`);
        console.log(`❌ ${layerName} elements exist but are not visibly drawn.`);

        const screenshotPath = path.join(
            process.cwd(),
            "test-results",
            `geofence-${layerName.replace(/\s+/g, "_")}-invisible.png`
        );
        await page.screenshot({ path: screenshotPath, fullPage: false });
        appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);
        return false;
    }
}



/**
 * Function - verifySpecificGeofenceVisible
 * -----------------------------------------
 * Checks if a specific named geofence is visible on the map.
 * 
 * It matches a <path> element to the tooltip by checking proximity.
 *
 * @param geofenceName - The unique geofence name (e.g. "GeoFence_1758269344106")
 * @param expectedState - "On" or "Off"
 * @returns Promise<boolean>
 */
async verifySpecificGeofenceVisible(
    geofenceName: string,
    expectedState: "On" | "Off"
): Promise<boolean> {
    const page = this.page1;
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    appendToLogFile(`\n=== Specific Geofence Visibility Check [${timestamp}] ===`);
    appendToLogFile(`Target Geofence: ${geofenceName}\nExpected State: ${expectedState}`);
    console.log(`🔍 Checking visibility of geofence "${geofenceName}" (Expected: ${expectedState})`);

    await page.waitForTimeout(1500);

    const tooltipLocator = page.locator(
        `//div[contains(@class,'leaflet-tooltip') and contains(normalize-space(.), "${geofenceName}")]`
    );

    const tooltipCount = await tooltipLocator.count();
    let tooltipVisible = false;
    let tooltipBox: DOMRect | null = null;

    if (tooltipCount > 0) {
        tooltipVisible = await tooltipLocator.isVisible();
        try {
            tooltipBox = await tooltipLocator.evaluate(el => el.getBoundingClientRect());
        } catch {
            tooltipBox = null;
        }
    }

    appendToLogFile(`Tooltip check: Found ${tooltipCount}, Visible: ${tooltipVisible}`);
    console.log(`🧭 Tooltip check - found: ${tooltipCount}, visible: ${tooltipVisible}`);

    const pathLocator = page.locator("path.leaflet-interactive");
    const pathCount = await pathLocator.count();
    let hasVisiblePath = false;

    if (pathCount > 0) {
        hasVisiblePath = await pathLocator.evaluateAll((paths: Element[], tooltipBoxJson) => {
            const MIN_PATH_LENGTH = 10;
            const MIN_VISIBLE_OPACITY = 0.05;
            const MAX_DISTANCE_PX = 500; // Tweak this based on map scale
            const tooltipBox: DOMRect | null = tooltipBoxJson ? JSON.parse(tooltipBoxJson) : null;

            function distanceBetweenRects(a: DOMRect, b: DOMRect) {
                const dx = Math.max(a.left - b.right, b.left - a.right, 0);
                const dy = Math.max(a.top - b.bottom, b.top - a.bottom, 0);
                return Math.sqrt(dx * dx + dy * dy);
            }

            return paths.some(p => {
                const d = p.getAttribute("d") || "";
                const bbox = (p as SVGPathElement).getBoundingClientRect();
                const strokeOpacity = parseFloat(p.getAttribute("stroke-opacity") || "1");
                const fillOpacity = parseFloat(p.getAttribute("fill-opacity") || "1");
                const visibleOpacity = Math.max(strokeOpacity, fillOpacity);

                if (tooltipBox) {
                    const dist = distanceBetweenRects(tooltipBox, bbox);
                    if (dist > MAX_DISTANCE_PX) return false; // not near this geofence
                }

                return (
                    d.length > MIN_PATH_LENGTH &&
                    bbox.width > 2 &&
                    bbox.height > 2 &&
                    visibleOpacity > MIN_VISIBLE_OPACITY
                );
            });
        }, tooltipBox ? JSON.stringify(tooltipBox) : null);

        appendToLogFile(`Path proximity check: ${pathCount} total, target visible: ${hasVisiblePath}`);
        console.log(`🗺️ Path check: ${pathCount} paths found, visible near tooltip: ${hasVisiblePath}`);
    } else {
        appendToLogFile(`⚠️ No geofence paths found on map.`);
        console.log(`⚠️ No geofence <path> elements found.`);
    }

    const isVisible = tooltipVisible && hasVisiblePath;
    const shouldBeVisible = expectedState === "On";

    appendToLogFile(`Visibility result — Tooltip: ${tooltipVisible}, Path: ${hasVisiblePath}, Overall: ${isVisible}`);

    if (isVisible === shouldBeVisible) {
        appendToLogFile(`✅ Geofence "${geofenceName}" matches expected state (${expectedState}).`);
        console.log(`✅ "${geofenceName}" is correctly ${expectedState}.`);
        return true;
    } else {
        appendToLogFile(`❌ Geofence "${geofenceName}" mismatch. Expected: ${expectedState}, Actual: ${isVisible ? "On" : "Off"}`);

        const screenshotPath = path.join(
            process.cwd(),
            "test-results",
            `geofence-${geofenceName.replace(/\s+/g, "_")}-${expectedState}-mismatch-${timestamp}.png`
        );
        await page.screenshot({ path: screenshotPath, fullPage: false });
        appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);
        console.log(`❌ "${geofenceName}" mismatch — screenshot captured.`);
        return false;
    }
}






    async captureOverlayLayerChanges(layerName: string): Promise<string[]> {
        // Helper function to get unique class names from the page
        const getUniqueClasses = async () => {
            return await this.page1.evaluate(() => {
                // Find all visible elements on the page
                const elements = Array.from(document.querySelectorAll('*')).filter(
                    (el) => (el as HTMLElement).offsetParent !== null // Only visible elements
                );

                // Extract class names and remove duplicates
                const classNames = elements
                    .map((el) => el.className)
                    .filter((className) => typeof className === 'string' && className.trim() !== '');

                return Array.from(new Set(classNames)); // Return unique class names
            });
        };

        // Capture the classes before turning the layer on
        const classesBefore = await getUniqueClasses();

        // Turn the layer off and then back on
        await this.switchLayer("Overlay Layers", layerName, layerName, "Off");
        await this.switchLayer("Overlay Layers", layerName, layerName, "On");

        // Capture the classes after turning the layer on
        const classesAfter = await getUniqueClasses();

        // Find the difference between the two sets of classes
        const newClasses = classesAfter.filter((className) => !classesBefore.includes(className));

        // Return the unique classes that appeared
        return newClasses;
    }


    /**
     * Function SetLayerOpacityLevel
     * Adjusts the opacity level of a specified overlay layer (child or parent),
     * compatible with the new switchLayer() behaviour that closes the panel.
     * @param layerType: Name of Overlay Tab, e.g. Overlay Layers / Base Layers
     * @param parentLayer: Name of Parent layer, e.g. MPS Boundaries
     * @param childLayer: Name of Child layer if visible, e.g. MPS Boroughs
     * @param state: Layer state, On or Off
     * @param desiredOpacity: Opacity percentage (number), e.g. 100
     * Keeps reliable keyboard-based opacity control from original implementation.
     * Example usage - await MapLayerspage.SetLayerOpacityLevel("Overlay Layers", "MPS Boundaries", "MPS Boroughs", "On", 100);
     */
    async SetLayerOpacityLevel(
        layerType: string,
        parentLayer: string,
        childLayer: string | null,
        state: string,
        desiredOpacity: number
    ): Promise<void> {
        const page = this.page1;
        const CommonUtilsMappage = new CommonUtilsMap(page);
        const MapFunctionpage = new MapFunction(page);

        const makeMsg = (msg: string) =>
            `SetLayerOpacityLevel - [${layerType}] parent="${parentLayer}" child="${childLayer ?? "None"}" state="${state}" opacity=${desiredOpacity}: ${msg}`;

        console.log(makeMsg("Starting opacity adjustment..."));
        appendToLogFile(makeMsg("Starting opacity adjustment..."));

        // --- Step 1: Ensure the target layer is ON ---
        if (state.toLowerCase() === "on") {
            if (childLayer) {
                await this.switchLayer(layerType, parentLayer, childLayer, "On");
            } else {
                await this.switchLayer(layerType, parentLayer, "On");
            }
            await page.waitForTimeout(1500); // wait for layer to render
        }

        // --- Step 2: Reopen the Layers panel if closed by switchLayer ---
        const layersPanel = page.locator(`//div[contains(@class,'map-left-popover-panel')]`);
        const layersButton = page.locator(`//button[@title='Map Layers']`);

        if (!(await layersPanel.isVisible())) {
            console.log(makeMsg("Layers panel not visible — reopening..."));
            appendToLogFile(makeMsg("Layers panel not visible — reopening..."));
            await layersButton.click({ timeout: 10000 });
            await layersPanel.waitFor({ state: "visible", timeout: 10000 });
            console.log(makeMsg("Layers panel reopened."));
        }

        // --- Step 3: Switch to correct tab ---
        await CommonUtilsMappage.openTabIfNeeded(layerType);

        // --- Step 4: Locate target layer row ---
        const targetLayerName = childLayer ?? parentLayer;
        const layerRow = page.locator(
            `//li[contains(@class,'layers-list-group-item')]//span[contains(@class,'legend-name') and normalize-space(text())='${targetLayerName}']/ancestor::li`
        );
        await layerRow.first().waitFor({ state: "visible", timeout: 10000 });
        console.log(makeMsg(`Located target layer row: ${targetLayerName}`));

        // --- Step 5: Ensure opacity control is visible ---
        const opacityLabel = layerRow.locator("label:text('Opacity')");
        await opacityLabel.waitFor({ state: "visible", timeout: 5000 });

        const opacityValueLocator = layerRow.locator("output");
        const sliderHandle = layerRow.locator(".rc-slider-handle");

        await sliderHandle.waitFor({ state: "visible", timeout: 5000 });

        const currentOpacityText = await opacityValueLocator.first().innerText();
        const currentOpacity = parseInt(currentOpacityText.replace("%", ""), 10);
        appendToLogFile(makeMsg(`Current opacity = ${currentOpacity}%`));

        // --- Step 6: Keyboard-based adjustment logic ---
        if (currentOpacity === desiredOpacity) {
            console.log(makeMsg("✅ Current opacity already matches desired value."));
            appendToLogFile(makeMsg("✅ Current opacity already matches desired value."));
            return;
        }

        console.log(makeMsg("Adjusting opacity via keyboard..."));
        appendToLogFile(makeMsg("Adjusting opacity via keyboard..."));

        // Focus on the slider handle
        await sliderHandle.first().focus();

        // Move left until 0% (at most 10 presses)
        for (let i = 0; i < 10; i++) {
            const text = await opacityValueLocator.first().innerText();
            const val = parseInt(text.replace("%", ""), 10);
            if (val <= 0) break;
            await sliderHandle.first().press("ArrowLeft");
        }

        // Move right until desired value reached (at most 20 presses)
        for (let i = 0; i < 20; i++) {
            const text = await opacityValueLocator.first().innerText();
            const val = parseInt(text.replace("%", ""), 10);
            if (val >= desiredOpacity) break;
            await sliderHandle.first().press("ArrowRight");
        }

        const finalOpacityText = await opacityValueLocator.first().innerText();
        const finalOpacity = parseInt(finalOpacityText.replace("%", ""), 10);
        console.log(makeMsg(`New opacity after adjustment = ${finalOpacity}%`));
        appendToLogFile(makeMsg(`New opacity after adjustment = ${finalOpacity}%`));

        const tolerance = 5;
        if (Math.abs(finalOpacity - desiredOpacity) > tolerance) {
            console.log(makeMsg(`⚠️ Expected ${desiredOpacity}%, got ${finalOpacity}%`));
            appendToLogFile(makeMsg(`⚠️ Expected ${desiredOpacity}%, got ${finalOpacity}%`));
        } else {
            console.log(makeMsg(`✅ Opacity successfully set to ${finalOpacity}%`));
            appendToLogFile(makeMsg(`✅ Opacity successfully set to ${finalOpacity}%`));
        }

        // --- Step 7: Close the panel to restore map UI ---
        await MapFunctionpage.mapToolLayers_button.click();
        console.log(makeMsg("Layers panel closed — opacity adjustment complete."));
        appendToLogFile(makeMsg("Layers panel closed — opacity adjustment complete."));
    }



    /**
     * Verifies the visual opacity level of a given overlay layer on the map.
     * Tries each selector independently (XPath and CSS cannot be combined in one locator).
     *
     * @param layerType - "Overlay Layers" or "Base Layers"
     * @param layerName - e.g. "MPS Boroughs"
     * @param expectedOpacity - Expected opacity value as a percentage (0–100)
     * @returns Promise<boolean> - true if within ±10% tolerance, false otherwise
     * 
     * Example usage;
     * const MPSBoroughsopacity100 = await MapLayerspage.verifyOverlayLayerOpacity("Overlay Layers", "MPS Boroughs", 100);
     * expect(MPSBoroughsopacity100).toBeTruthy();
     */
    async verifyOverlayLayerOpacity(
        layerType: string,
        layerName: string,
        expectedOpacity: number
    ): Promise<boolean> {
        const page = this.page1;
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const tolerance = 10;

        appendToLogFile(`\n=== Overlay Layer Opacity Check [${timestamp}] ===`);
        appendToLogFile(`Parent: ${layerType}`);
        appendToLogFile(`Child: ${layerName}`);
        appendToLogFile(`Expected: ${expectedOpacity}% (±${tolerance}%)`);

        // Reuse layerSelectors from verifyOverlayLayerVisible
        const layerSelectors: Record<string, string[]> = {
            // --- MPS Boundaries ---
            "MPS Boroughs": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'Boroughs')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Boroughs-pane svg path"
            ],
            "MPS BCUs": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'BCUs')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.BCUs-pane svg path"
            ],
            "MPS BCU Sectors": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'BCU') and contains(@class,'Sectors')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.BCU\\.Sectors-pane svg path"
            ],
            "MPS Wards": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'MPS') and contains(@class,'Wards')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Wards-pane svg path"
            ],
            "CoLP Wards": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'CoLP') and contains(@class,'Wards')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-CoLP\\.Wards-pane svg path"
            ],
            "MPS Scottish RaSP": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Scottish')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-MPS\\.Scottish\\.RaSP-pane svg path"
            ],
            "PBOCU (Aviation/Parks/Palaces)": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'PBOCU')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-PBOCU-pane svg path"
            ],
            "PBOCU": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'PBOCU')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-PBOCU-pane svg path"
            ],
            "Town Centres": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Town') and contains(@class,'Centres')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-Town\\.Centres-pane svg path"
            ],
            "CoLP Ward Clusters": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Ward') and contains(@class,'Clusters')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-CoLP\\.Ward\\.Clusters-pane svg path"
            ],

            // --- Emergency Service Boundaries ---
            "UK Police Force": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'UK') and contains(@class,'Police')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-UK\\.Police\\.Force-pane svg path"
            ],
            "UK Ambulance": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'UK') and contains(@class,'Ambulance')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-UK\\.Ambulance-pane svg path"
            ],
            "UK Fire": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'UK') and contains(@class,'Fire')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-UK\\.Fire-pane svg path"
            ],

            // --- Traffic ---
            "TRIMBLE TRAFFIC": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'TRIMBLE')]//img[contains(@class,'leaflet-tile')]",
                "div.leaflet-TRIMBLE\\.TRAFFIC-pane img.leaflet-tile"
            ],
            "Fast Roads": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Fast')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-Fast\\.Roads-pane svg path"
            ],
            "Red Routes": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Red')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-Red\\.Routes-pane svg path"
            ],
            "Traffic": [
                "//div[contains(@class,'leaflet-pane') and contains(@class,'Traffic')]//*[name()='svg']//*[name()='path']",
                "div.leaflet-Traffic-pane svg path"
            ],

            // --- Special Situations ---
            "Special Situations": [
                ".leaflet-marker-icon.ss-map-icon",
                "path[stroke*='#']"
            ],
        };

        const selectors = layerSelectors[layerName] || [];

        if (selectors.length === 0) {
            appendToLogFile(`⚠️ No dedicated selector found for "${layerName}". Using fallback.`);
            selectors.push("div.leaflet-pane svg path");
        }

        // Try each selector independently until we find elements
        let pathLocator = null;
        let pathCount = 0;
        let usedSelector = "";

        for (const selector of selectors) {
            appendToLogFile(`Trying selector: ${selector}`);
            const locator = page.locator(selector);
            const count = await locator.count();

            appendToLogFile(`  Found ${count} element(s)`);

            if (count > 0) {
                pathLocator = locator;
                pathCount = count;
                usedSelector = selector;
                break;
            }
        }

        // If still nothing, try generic fallback
        if (pathCount === 0) {
            appendToLogFile(`⚠️ No paths found with any selector, scanning all Leaflet panes...`);
            const fallbackLocator = page.locator("div.leaflet-pane svg path");
            pathCount = await fallbackLocator.count();
            pathLocator = fallbackLocator;
            usedSelector = "div.leaflet-pane svg path (fallback)";
        }

        // Check if layer should be invisible at 0% opacity
        if (expectedOpacity === 0 && pathCount === 0) {
            appendToLogFile(`✅ "${layerName}" correctly invisible (no paths rendered at 0%).`);
            return true;
        }

        if (pathCount === 0) {
            appendToLogFile(`❌ "${layerName}" not found - no SVG paths visible on map.`);

            // Screenshot for debugging
            const screenshotPath = path.join(
                process.cwd(),
                "test-results",
                `opacity-check-no-elements-${layerName.replace(/\s+/g, "_")}.png`
            );
            await page.screenshot({ path: screenshotPath, fullPage: false });
            appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);

            return false;
        }

        appendToLogFile(`🗺️ Found ${pathCount} path(s) using: ${usedSelector}`);

        // Wait a moment for any animations to settle
        await page.waitForTimeout(500);

        // Compute average opacity from stroke-opacity and fill-opacity attributes
        const opacities = await pathLocator!.evaluateAll((paths: Element[]) =>
            paths.map((p: Element) => {
                const strokeOpacity = p.getAttribute("stroke-opacity");
                const fillOpacity = p.getAttribute("fill-opacity");

                return {
                    stroke: strokeOpacity ? parseFloat(strokeOpacity) : NaN,
                    fill: fillOpacity ? parseFloat(fillOpacity) : NaN,
                };
            })
        );

        const valid = opacities.filter(o => !isNaN(o.stroke) || !isNaN(o.fill));

        if (valid.length === 0) {
            appendToLogFile(`⚠️ Found ${pathCount} paths but none have opacity attributes.`);
            appendToLogFile(`   This layer may not support opacity, or uses CSS-based opacity.`);
            return false;
        }

        // Calculate average opacity (prefer stroke-opacity, fallback to fill-opacity)
        const avgOpacity = valid.reduce((sum, o) => {
            const opacity = !isNaN(o.stroke) ? o.stroke : o.fill;
            return sum + (opacity * 100);
        }, 0) / valid.length;

        appendToLogFile(`Found ${valid.length}/${pathCount} paths with opacity values`);
        appendToLogFile(`Average opacity = ${avgOpacity.toFixed(1)}%`);

        // Check against expected value with tolerance
        const diff = Math.abs(avgOpacity - expectedOpacity);
        const withinTolerance = diff <= tolerance;

        if (withinTolerance) {
            appendToLogFile(`✅ "${layerName}" opacity within tolerance`);
            appendToLogFile(`   Expected: ${expectedOpacity}%, Got: ${avgOpacity.toFixed(1)}%, Diff: ${diff.toFixed(1)}%`);
            return true;
        } else {
            appendToLogFile(`❌ "${layerName}" opacity mismatch`);
            appendToLogFile(`   Expected: ${expectedOpacity}%, Got: ${avgOpacity.toFixed(1)}%, Diff: ${diff.toFixed(1)}%`);
            appendToLogFile(`   Tolerance: ±${tolerance}%`);

            // Screenshot for debugging
            const screenshotPath = path.join(
                process.cwd(),
                "test-results",
                `opacity-mismatch-${layerName.replace(/\s+/g, "_")}-expected${expectedOpacity}.png`
            );
            await page.screenshot({ path: screenshotPath, fullPage: false });
            appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);

            return false;
        }
    }



    /**
 * Verifies that at least one geofence on the map has the expected opacity level.
 * This accounts for multiple geofences being present with different opacity values.
 * Uses fill-opacity as the visibility measure.
 * 
 * @param layerName: always Geofences
 * @param expectedOpacity: desired opacity percentage as a number, e.g. 0 or 100
 */

    async verifyGeofenceLayerOpacity(
    layerName: string,
    expectedOpacity: number
): Promise<boolean> {
    const page = this.page1;
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const tolerance = 10;

    appendToLogFile(`\n=== Geofence Opacity Check [${timestamp}] ===`);
    appendToLogFile(`Layer: ${layerName}`);
    appendToLogFile(`Expected: At least one geofence with ${expectedOpacity}% opacity (±${tolerance}%)`);

    // Give Leaflet time to update after slider change
    await page.waitForTimeout(1000);

    const selectors = [
        "div.leaflet-pane svg path.leaflet-interactive",
        "path.leaflet-interactive"
    ];

    let pathLocator: Locator | null = null;
    let pathCount = 0;
    let usedSelector = "";

    for (const selector of selectors) {
        const locator = page.locator(selector);
        const count = await locator.count();
        appendToLogFile(`  Trying selector: ${selector} → Found ${count}`);
        if (count > 0) {
            pathLocator = locator;
            pathCount = count;
            usedSelector = selector;
            break;
        }
    }

    if (!pathLocator || pathCount === 0) {
        appendToLogFile(`❌ No geofence paths found in DOM.`);
        return expectedOpacity === 0;
    }

    // Extract fill-opacity values with detailed logging
    const opacityData = await pathLocator.evaluateAll((paths: Element[]) =>
        paths.map((p, index) => {
            const fillOpacity = p.getAttribute("fill-opacity");
            const fill = p.getAttribute("fill");
            const stroke = p.getAttribute("stroke");
            return {
                index,
                fill,
                stroke,
                fillOpacity,
                fillOpacityNum: parseFloat(fillOpacity || "NaN"),
                fillOpacityPercent: parseFloat(fillOpacity || "NaN") * 100
            };
        })
    );

    appendToLogFile(`📊 Found ${opacityData.length} path elements:`);
    opacityData.forEach(d => {
        if (!isNaN(d.fillOpacityNum)) {
            appendToLogFile(`   [${d.index}] fill-opacity="${d.fillOpacity}" (${d.fillOpacityPercent.toFixed(1)}%)`);
        }
    });

    const validOpacities = opacityData.filter(d => !isNaN(d.fillOpacityNum));

    if (validOpacities.length === 0) {
        appendToLogFile(`⚠️ No valid fill-opacity values found. Assuming layer invisible.`);
        return expectedOpacity === 0;
    }

    // Check if ANY geofence matches the expected opacity (within tolerance)
    const matchingGeofences = validOpacities.filter(d => {
        const diff = Math.abs(d.fillOpacityPercent - expectedOpacity);
        return diff <= tolerance;
    });

    appendToLogFile(`🔍 Checking for geofences with opacity ${expectedOpacity}% (±${tolerance}%):`);
    appendToLogFile(`   Found ${matchingGeofences.length} matching geofence(s) out of ${validOpacities.length} total`);

    if (matchingGeofences.length > 0) {
        appendToLogFile(`✅ At least one geofence has the expected opacity:`);
        matchingGeofences.forEach(d => {
            appendToLogFile(`   - Geofence [${d.index}]: ${d.fillOpacityPercent.toFixed(1)}%`);
        });
        return true;
    }

    // Special handling for fully transparent
    if (expectedOpacity === 0) {
        const nearZero = validOpacities.filter(d => d.fillOpacityPercent < 1);
        if (nearZero.length > 0) {
            appendToLogFile(`✅ Found ${nearZero.length} geofence(s) with near-zero opacity (≈0%).`);
            return true;
        }
    }

    appendToLogFile(`❌ No geofence found with expected opacity ${expectedOpacity}%.`);
    appendToLogFile(`   All detected opacities: [${validOpacities.map(d => d.fillOpacityPercent.toFixed(1) + '%').join(', ')}]`);
    
    const screenshotPath = path.join(
        process.cwd(),
        "test-results",
        `geofence-opacity-mismatch-${expectedOpacity}-${timestamp}.png`
    );
    await page.screenshot({ path: screenshotPath, fullPage: false });
    appendToLogFile(`📸 Screenshot saved: ${screenshotPath}`);

    return false;
}

/**
 * Function - GeofenceLabelVisible
 * --------------------------------------
 * Checks if any geofence labels (tooltips) containing the specified text are visible on the map.
 * Specifically targets Leaflet <div> elements that represent geofence labels.
 *
 * @param labelText - The text to partially match against label names (e.g., "GeoFence_").
 * @returns Promise<boolean> - true if at least one matching label is visible on the map, false otherwise.
 *
 * Example usage:
 * const labelVisible = await MapLayersPage.GeofenceLabelVisible("GeoFence_");
 * expect(labelVisible).toBeTruthy();
 */
async GeofenceLabelVisible(labelText: string): Promise<boolean> {
    const page = this.page1;
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const logPrefix = `\n=== Geofence Label Visibility Check [${timestamp}] ===\n`;

    appendToLogFile(`${logPrefix}Label Text: ${labelText}`);
    console.log(`🔍 Checking visibility for geofence labels containing: ${labelText}`);

    // Define a selector for geofence tooltips/labels
    const labelSelector = `div.leaflet-tooltip.leaflet-zoom-animated`;
    
    // Give the map a moment to finish rendering
    await page.waitForTimeout(1500);

    console.log("[GeofenceLabelVisible] Locating labels on the map...");
    const labelLocator = page.locator(labelSelector);

    // Check if any labels are visible
    const labelCount = await labelLocator.count();
    console.log(`[GeofenceLabelVisible] Found ${labelCount} label(s) on the map.`);
    appendToLogFile(`[GeofenceLabelVisible] Found ${labelCount} label(s) on the map.`);

    if (labelCount === 0) {
        appendToLogFile(`❌ No labels found on the map.`);
        console.log(`❌ No labels found on the map.`);
        return false;
    }

    // Check if any label contains the specified text
    const matchingLabelLocator = labelLocator.filter({
        hasText: new RegExp(labelText, 'i'), // Case-insensitive search
    });

    const matchingLabelCount = await matchingLabelLocator.count();
    const isAnyLabelVisible = matchingLabelCount > 0;

    if (isAnyLabelVisible) {
        appendToLogFile(`✅ Found ${matchingLabelCount} label(s) containing "${labelText}" visible on the map.`);
        console.log(`✅ Found ${matchingLabelCount} label(s) containing "${labelText}" visible on the map.`);
        return true;
    } else {
        appendToLogFile(`❌ No labels containing "${labelText}" are visible on the map.`);
        console.log(`❌ No labels containing "${labelText}" are visible on the map.`);

        const screenshotPath = path.join(
            process.cwd(),
            "test-results",
            `geofence-label-${labelText.replace(/\s+/g, "_")}-notfound.png`
        );
        await page.screenshot({ path: screenshotPath, fullPage: false });
        appendToLogFile(`🖼️ Screenshot saved: ${screenshotPath}`);
        return false;
    }
}



}
export { MapLayers }