import { Locator, Page, expect } from '@playwright/test';
import { MapFunction } from './MapFunction';
import { InvokeCommand } from '../General/InvokeCommand';
import { CommonUtilsMap } from '../CommonUtilsMap';
import { appendToLogFile } from '../../tests/testlogs';


class MapGraphics extends MapFunction {
  page1: Page;
  mapGraphicsEditor_button: Locator;
  searchMapGraphics_searchbox: Locator;
  searchMapGraphics_searchicon: Locator;
  allMapGraphics_toggle: Locator;
  mapGraphicsLabels_toggle: Locator;
  mapGraphicsStrokes_toggle: Locator;
  mapGraphicsEditor_dialog: Locator;
  closeMapGraphicsEditorDialog_button: Locator;
  searchShapes_searchbox: Locator;
  createShape_button: Locator;
  shapeID_textbox: Locator;
  agencies_dropdown: Locator;
  agencyMPS_selection: Locator;
  dispatchGroups_dropdown: Locator;
  dispatchGroup_selection: Locator;
  style_dropdown: Locator;
  addShape_button: Locator;
  addText_button: Locator;
  addIcon_button: Locator;
  shapeSelector_button: Locator;
  drawRectangle_button: Locator;
  drawPolygon_button: Locator;
  drawCircle_button: Locator;
  drawLine_button: Locator;
  addPoint_button: Locator;
  donutCircle_button: Locator;
  keepSeparate_button: Locator;
  styleLineType_dropdown: Locator;
  lineStyleSolid_selection: Locator;
  lineStyleDashed_selection: Locator;
  lineStyleDots_selection: Locator;
  fillType_dropdown: Locator;
  fillTypeSolid_selection: Locator;
  fillTypePattern_selection: Locator;
  lineWeight_dropdown: Locator;
  lineWeight1Pixel_selection: Locator;
  lineWeight2Pixel_selection: Locator;
  lineWeight3Pixel_selection: Locator;
  lineWeight4Pixel_selection: Locator;
  lineWeight5Pixel_selection: Locator;
  fillTypePattern_dropdown: Locator;
  fillTypePatternHatch1_selection: Locator;
  fillTypePatternHatch2_selection: Locator;
  fillTypePatternHatch3_selection: Locator;
  fillTypePatternHatch4_selection: Locator;
  fillTypePatternHatch5_selection: Locator;
  fillTypePatternHatch6_selection: Locator;
  fillTypePatternHatch7_selection: Locator;
  fillTypePatternHatch8_selection: Locator;
  lineColour_dropdown: Locator;
  lineColour_Slidertrack: Locator;
  lineColour_slider: Locator;
  lineColourCyan_selection: Locator;
  lineColourIndigo_selection: Locator;
  lineColourLightGreen_selection: Locator;
  lineColourDarkGreen_selection: Locator;
  lineColourOrange_selection: Locator;
  lineColourRed_selection: Locator;
  lineColourPurple_selection: Locator;
  lineColourBlue_selection: Locator;
  lineColourMaroon_selection: Locator;
  lineColourPink_selection: Locator;
  lineColourYellow_selection: Locator;
  lineColourGold_selection: Locator;
  lineColourMoreColours_button: Locator;
  RGBSliders_dialog: Locator;
  closeRGBSlidersDialog_button: Locator;
  red_slidertrack: Locator;
  red_slider: Locator;
  red_textbox: Locator;
  redValueUp_button: Locator;
  redValueDown_button: Locator;
  green_slidertrack: Locator;
  green_slider: Locator;
  green_textbox: Locator;
  greenValueUp: Locator;
  greenValueDown: Locator;
  blue_slidertrack: Locator;
  blue_slider: Locator;
  blue_textbox: Locator;
  blueValueUp: Locator;
  blueValueDown: Locator;
  currentColour_swatch: Locator;
  hexColour_textbox: Locator;
  colourOpacity_slidertrack: Locator;
  colourOpacity_slider: Locator;
  RGBDialogApply_button: Locator;
  RGBDialogCancel_button: Locator;
  fillColour_dropdown: Locator;
  fillColour_Slidertrack: Locator;
  fillColour_slider: Locator;
  fillColourCyan_selection: Locator;
  fillColourIndigo_selection: Locator;
  fillColourLightGreen_selection: Locator;
  fillColourDarkGreen_selection: Locator;
  fillColourOrange_selection: Locator;
  fillColourRed_selection: Locator;
  fillColourPurple_selection: Locator;
  fillColourBlue_selection: Locator;
  fillColourMaroon_selection: Locator;
  fillColourPink_selection: Locator;
  fillColourYellow_selection: Locator;
  fillColourGold_selection: Locator;
  fillColourMoreColours_button: Locator;
  mapGraphicsDialogCancel_button: Locator;
  mapGraphicsDialogSaveShape_button: Locator;
  //label: string;
  //Value: string;

  constructor(page1: Page) {
    super(page1);
    this.page1 = page1;
    this.mapGraphicsEditor_button = page1.getByRole('button', { name: 'Open Editor' })
    this.searchMapGraphics_searchbox = page1.getByRole('searchbox', { name: 'Search Map Graphics...' })
    this.searchMapGraphics_searchicon = page1.locator('extended-map-graphics-legend').getByRole('img')
    this.allMapGraphics_toggle = page1.getByRole('listitem').filter({ hasText: 'All Map Graphics' }).getByRole('button')
    this.mapGraphicsLabels_toggle = page1.getByRole('listitem').filter({ hasText: 'Map Graphics Labels' }).getByRole('button')
    this.mapGraphicsStrokes_toggle = page1.getByRole('listitem').filter({ hasText: 'Map Graphics Strokes' }).getByRole('button')
    this.mapGraphicsEditor_dialog = page1.getByText('Map Graphics Editor')
    this.closeMapGraphicsEditorDialog_button = page1.getByText('X', { exact: true })
    this.searchShapes_searchbox = page1.getByRole('searchbox', { name: 'Search shapes' })
    this.createShape_button = page1.getByTestId('search-list-button')
    this.shapeID_textbox = page1.locator('#shape-name')
    this.agencies_dropdown = page1.locator('.flex-col > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container').first()
    this.agencyMPS_selection = page1.getByText('MPS', { exact: true })
    this.dispatchGroups_dropdown = page1.locator('div:nth-child(3) > .flex-col-item > .flex-col > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container')
    this.dispatchGroup_selection = page1.getByText('ASE', { exact: true })
    this.style_dropdown = page1.locator('div').filter({ hasText: /^Select\.\.\.$/ }).nth(1)
    this.addShape_button = page1.getByRole('button', { name: 'Add Shape' })
    this.addText_button = page1.getByRole('button', { name: 'Add Text' })
    this.addIcon_button = page1.getByRole('button', { name: 'Add Icon' })
    this.shapeSelector_button = page1.getByRole('button', { name: 'Shape selector' })
    this.drawRectangle_button = page1.getByRole('button', { name: 'Draw rectangle' })
    this.drawPolygon_button = page1.getByRole('button', { name: 'Draw polygon' })
    this.drawCircle_button = page1.getByRole('button', { name: 'Draw circle' })
    this.drawLine_button = page1.getByRole('button', { name: 'Draw line' })
    this.addPoint_button = page1.getByRole('button', { name: 'Add a Point' })
    this.donutCircle_button = page1.getByRole('button', { name: 'Donut Circle' })
    this.keepSeparate_button = page1.getByRole('button', { name: 'Keep Separate' })
    this.styleLineType_dropdown = page1.locator('.graphic--text > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container')
    this.lineStyleSolid_selection = page1.locator('#react-select-13-option-0').getByText('Solid')
    this.lineStyleDashed_selection = page1.getByText('Dashed')
    this.lineStyleDots_selection = page1.getByText('Dots')
    this.fillType_dropdown = page1.locator('.flex-row > div:nth-child(2) > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container')
    this.fillTypeSolid_selection = page1.locator('#react-select-14-option-0').getByText('Solid')
    this.fillTypePattern_selection = page1.locator('#fillType_pattern')
    this.lineWeight_dropdown = page1.locator('div:nth-child(2) > div > div > #HxgnSelector > .hxgn-inner-select__control > .hxgn-inner-select__value-container')
    this.lineWeight1Pixel_selection = page1.getByText('1 pixel')
    this.lineWeight2Pixel_selection = page1.locator('#react-select-15-option-1')
    this.lineWeight3Pixel_selection = page1.locator('#react-select-15-option-2')
    this.lineWeight4Pixel_selection = page1.locator('#react-select-15-option-3')
    this.lineWeight5Pixel_selection = page1.locator('#react-select-15-option-4')
    this.fillTypePattern_dropdown = page1.locator('div').filter({ hasText: /^Choose one$/ }).first()
    this.fillTypePatternHatch1_selection = page1.getByRole('cell', { name: 'hatch1' }).locator('rect')
    this.fillTypePatternHatch2_selection = page1.getByRole('cell', { name: 'hatch2' }).locator('rect')
    this.fillTypePatternHatch3_selection = page1.getByRole('cell', { name: 'hatch3' }).locator('rect')
    this.fillTypePatternHatch4_selection = page1.getByRole('cell', { name: 'hatch4' }).locator('rect')
    this.fillTypePatternHatch5_selection = page1.getByRole('cell', { name: 'hatch5' }).locator('rect')
    this.fillTypePatternHatch6_selection = page1.getByRole('cell', { name: 'hatch6' }).locator('rect')
    this.fillTypePatternHatch7_selection = page1.getByRole('cell', { name: 'hatch7' }).locator('rect')
    this.fillTypePatternHatch8_selection = page1.getByRole('cell', { name: 'hatch8' }).locator('rect')
    this.lineColour_dropdown = page1.locator('div').filter({ hasText: /^Cyan 100%$/ }).first()
    this.lineColour_Slidertrack = page1.locator('.rc-slider-track')
    this.lineColour_slider = page1.getByRole('slider')
    this.lineColourCyan_selection = page1.getByTitle('Cyan')
    this.lineColourIndigo_selection = page1.getByTitle('Indigo')
    this.lineColourLightGreen_selection = page1.getByTitle('Green', { exact: true })
    this.lineColourDarkGreen_selection = page1.getByTitle('Dark Green')
    this.lineColourOrange_selection = page1.getByTitle('Orange')
    this.lineColourRed_selection = page1.getByTitle('Red')
    this.lineColourPurple_selection = page1.getByTitle('Purple')
    this.lineColourBlue_selection = page1.getByTitle('Blue')
    this.lineColourMaroon_selection = page1.getByTitle('Maroon')
    this.lineColourPink_selection = page1.getByTitle('Pink')
    this.lineColourYellow_selection = page1.getByTitle('Yellow')
    this.lineColourGold_selection = page1.getByTitle('Gold')
    this.lineColourMoreColours_button = page1.getByText('More Colours')
    this.RGBSliders_dialog = page1.getByText('RGB Sliders')
    this.closeRGBSlidersDialog_button = page1.getByText('X', { exact: true }).nth(1)
    this.red_slidertrack = page1.locator('.rc-slider-rail').first()
    this.red_slider = page1.locator('div').filter({ hasText: /^Red$/ }).getByRole('slider')
    this.red_textbox = page1.locator('div').filter({ hasText: /^Red$/ }).getByRole('textbox')
    this.redValueUp_button = page1.locator('div').filter({ hasText: /^Red$/ }).locator('b').first()
    this.redValueDown_button = page1.locator('div').filter({ hasText: /^Red$/ }).locator('b').nth(1)
    this.green_slidertrack = page1.locator('div:nth-child(4) > .flex-row > .rc-slider > .rc-slider-rail')
    this.green_slider = page1.locator('div').filter({ hasText: /^Green$/ }).getByRole('slider')
    this.green_textbox = page1.locator('div').filter({ hasText: /^Green$/ }).getByRole('textbox')
    this.greenValueUp = page1.locator('div').filter({ hasText: /^Green$/ }).locator('i').first()
    this.greenValueDown = page1.locator('div').filter({ hasText: /^Green$/ }).locator('b').nth(1)
    this.blue_slidertrack = page1.locator('div:nth-child(5) > .flex-row > .rc-slider > .rc-slider-rail')
    this.blue_slider = page1.locator('div').filter({ hasText: /^Blue$/ }).getByRole('slider')
    this.blue_textbox = page1.locator('div').filter({ hasText: /^Blue$/ }).getByRole('textbox')
    this.blueValueUp = page1.locator('div').filter({ hasText: /^Blue$/ }).locator('b').first()
    this.blueValueDown = page1.locator('div').filter({ hasText: /^Blue$/ }).locator('b').nth(1)
    this.currentColour_swatch = page1.locator('.rgb-sliders > div:nth-child(6) > div').first()
    this.hexColour_textbox = page1.locator('div').filter({ hasText: /^Hex ColourOpacity100%$/ }).getByRole('textbox')
    this.colourOpacity_slidertrack = page1.locator('.flex-col > .flex-row > .rc-slider')
    this.colourOpacity_slider = page1.locator('div').filter({ hasText: /^100%$/ }).getByRole('slider')
    this.RGBDialogApply_button = page1.getByRole('button', { name: 'Apply' })
    this.RGBDialogCancel_button = page1.getByRole('button', { name: 'Cancel' }).nth(1)
    this.fillColour_dropdown = page1.locator('div').filter({ hasText: /^Cyan 50%$/ }).first()
    this.fillColour_Slidertrack = page1.locator('.rc-slider-rail')
    this.fillColour_slider = page1.getByRole('slider')
    this.fillColourCyan_selection = page1.getByTitle('Cyan')
    this.fillColourIndigo_selection = page1.getByTitle('Indigo')
    this.fillColourLightGreen_selection = page1.getByTitle('Green', { exact: true })
    this.fillColourDarkGreen_selection = page1.getByTitle('Dark Green')
    this.fillColourOrange_selection = page1.getByTitle('Orange')
    this.fillColourRed_selection = page1.getByTitle('Red')
    this.fillColourPurple_selection = page1.getByTitle('Purple')
    this.fillColourBlue_selection = page1.getByTitle('Blue')
    this.fillColourMaroon_selection = page1.getByTitle('Maroon')
    this.fillColourPink_selection = page1.getByTitle('Pink')
    this.fillColourYellow_selection = page1.getByTitle('Yellow')
    this.fillColourGold_selection = page1.getByTitle('Gold')
    this.fillColourMoreColours_button = page1.getByText('More Colours')
    this.mapGraphicsDialogCancel_button = page1.getByRole('button', { name: 'Cancel' })
    this.mapGraphicsDialogSaveShape_button = page1.getByRole('button', { name: 'Save shape' })

  }


  /**
       * Function: DrawIncidentGraphics
       * Purpose: Draw graphics on the map
       *
       * Supports:
       *  - 'circle' | 'rectangle' | 'polygon',
       * 
       * @param incidentID: Incident ID,
       * @param graphicsType: 'circle' | 'rectangle' | 'polygon',
       * @param address: Address string
       * @param despatchGroup: Despatch Group
       */
  async DrawIncidentGraphics(
    incidentID: string,
    graphicsType: 'circle' | 'rectangle' | 'polygon',
    address: string | null,
    despatchGroup: string
  ) {
    if (!incidentID || !graphicsType) {
      throw new Error(`Invalid input parameters. incidentID=${incidentID}, graphicsType=${graphicsType}`);
    }

    const uniqueDrawingName = `Drawing_${Date.now()}`;
    const mapIncidentIcon = this.page1.locator(
      `//div[@id='${incidentID}']//img[@class='icon-image-small']`
    );

    // === Step 1 & 2: Open Graphics Editor ===
    await this.openGraphicsEditor(mapIncidentIcon);

    // === Step 3: Create Shape ===
    await this.startShapeCreation();

    // === Step 4: Enter Shape ID ===
    await this.enterShapeID(uniqueDrawingName);

    // === Step 5: Select Agency (MPS) ===
    await this.selectDropdownOption(
      `//div[contains(@title,'all')]//div[contains(@class,'hxgn-inner-select__indicators')]`,
      `//div[contains(@class, 'hxgn-inner-select__menu-list') and .//div[text()='MPS']]`
    );

    // === Step 6: Select Despatch Group (e.g. MPS-AS) ===
    await this.selectDropdownOption(
      `//span[normalize-space(text())='Despatch Groups']/ancestor::div[1]//div[contains(@class, 'hxgn-inner-select__indicators')]`,
      `//div[contains(@class, 'hxgn-inner-select__option') and contains(@class, 'hxgn-inner-select__option--is-focused') and starts-with(text(), '${despatchGroup}')]`
    );

    // === Step 7: Select Shape Tool ===
    switch (graphicsType) {
      case 'circle':
        await this.drawCircle(address);
        break;
      case 'rectangle':
        await this.drawRectangle();
        break;
      case 'polygon':
        await this.drawPolygon();
        break;
    }

    // === Step 8: Save Shape ===
    await this.saveAndVerifyGraphic(uniqueDrawingName);

    await this.closeGraphicsEditor();
  }

  private async openGraphicsEditor(mapIncidentIcon: Locator) {
    await mapIncidentIcon.click();
    await this.mapToolgraphics_button.click();

    const graphicsEditorButton = this.page1.locator(`//button[normalize-space()='Open Editor']`);
    const graphicsEditor = this.page1.locator(`//div[@class='map-graphics-panel-header']`);

    await graphicsEditorButton.click();
    await graphicsEditor.waitFor({ state: 'visible' });
    appendToLogFile('Graphics editor is open');
  }

  private async startShapeCreation() {
    const createShapeButton = this.page1.locator(`//span[normalize-space()='Create Shape']`);
    await createShapeButton.click();
    appendToLogFile("Create Shape clicked");
  }

  private async enterShapeID(uniqueDrawingName: string) {
    const shapeIDInput = this.page1.locator(`//input[@id='shape-name']`);
    await shapeIDInput.fill(uniqueDrawingName);
    appendToLogFile(`Shape ID set to: ${uniqueDrawingName}`);
  }

  private async drawCircle(address: string | null) {
    const drawCircleButton = this.page1.locator(`//button[contains(@title,'Draw circle')]`);
    await drawCircleButton.click();
    appendToLogFile("Circle tool selected");

    if (address) {
      const circleAddressInput = this.page1.locator(`//div[@id='LOCATION-INPUT-FIELD']//input[@type='text']`);
      await circleAddressInput.fill(address);
      appendToLogFile(`Address field filled: ${address}`);

      const verifyAddressButton = this.page1.locator(`//button[@id='verifyButton']`);
      await verifyAddressButton.click();
      appendToLogFile("Address verified");

      const acceptButton = this.page1.locator(`//button[contains(@class, 'btn-primary') and text()='Accept']`);
      await acceptButton.click();
    }

    const radiusInput = this.page1.locator(`//input[contains(@class, 'value-input')]`);
    await radiusInput.fill("10");
    appendToLogFile("Circle radius entered");

    const submitRadiusButton = this.page1.locator(`//button[normalize-space()='Submit']`);
    await submitRadiusButton.click();
    appendToLogFile("Circle drawn on map");
  }

  private async drawRectangle() {
    const drawRectangleButton = this.page1.locator(`//button[@title='Draw rectangle']`);
    await drawRectangleButton.click();
    appendToLogFile("Rectangle tool selected");

    const mapContainer = this.page1.locator(`//div[contains(@class,'map-container')]`);
    const box = await mapContainer.boundingBox();
    if (!box) throw new Error('Could not get bounding box for map container.');

    await this.page1.mouse.move(box.x + 300, box.y + 300);
    await this.page1.mouse.down();
    await this.page1.mouse.move(box.x + 700, box.y + 500);
    await this.page1.mouse.up();
    appendToLogFile("Rectangle drawn on map");
  }

  private async drawPolygon(): Promise<void> {
    const drawPolygonButton = this.page1.locator(`//button[@title='Draw polygon']`);
    await drawPolygonButton.click();
    appendToLogFile("Polygon tool selected");

    const mapContainer = this.page1.locator(`//div[contains(@class,'map-container')]`);
    const box = await mapContainer.boundingBox();
    if (!box) throw new Error('Could not get bounding box for map container.');

    // Center of the hexagon
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;
    const radius = 100; // Distance from center to each vertex

    // Calculate hexagon vertices
    const hexagonVertices: { x: number; y: number }[] = [];
    for (let i = 0; i < 6; i++) {
        const angle = Math.PI / 3 * i; // 60 degrees in radians
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        hexagonVertices.push({ x, y });
    }

    // Simulate hexagon clicks
    for (const vertex of hexagonVertices) {
        await this.page1.mouse.click(vertex.x, vertex.y);
    }

    // Close hexagon by clicking the first two vertex again
    await this.page1.mouse.click(hexagonVertices[0].x, hexagonVertices[0].y);
    await this.page1.mouse.click(hexagonVertices[1].x, hexagonVertices[1].y);

    appendToLogFile("Polygon drawn on map");
}

  private async saveAndVerifyGraphic(uniqueDrawingName: string) {
    const saveButton = this.page1.locator(`//button[@id='graphics_save']`);
    await saveButton.waitFor({ state: 'visible' });
    await saveButton.click();
    appendToLogFile("Save button clicked");

    const graphicListItem = this.page1.locator(
      `//div[contains(@class, 'list-row-style') and contains(@class, 'cd-tabbable') and @title='${uniqueDrawingName}']`
    );
    await graphicListItem.waitFor({ state: 'visible' });
    appendToLogFile(`Graphic "${uniqueDrawingName}" verified in the graphics list`);
  }

  private async closeGraphicsEditor(): Promise<void> {
    const dismissNotificationButton = this.page1.locator(`//button[@class='btn notification-area-btn btn-clearall-notificationcard']`);
    const closeGraphicsEditorButton = this.page1.locator(`//span[@id='map-graphics-close']`);
    const cancelGraphicsEditorButton = this.page1.locator(`//button[@id='graphics_cancel']`);

    // Check for and dismiss the notification button if it exists
    if (await dismissNotificationButton.isVisible()) {
      await dismissNotificationButton.click();
      appendToLogFile("Dismissed notification before closing the graphics editor.");
    }

    // Check if the close button is visible
    if (await closeGraphicsEditorButton.isVisible()) {
      await closeGraphicsEditorButton.click();
      appendToLogFile("Graphics editor closed using the close button.");
    } else if (await cancelGraphicsEditorButton.isVisible()) {
      await cancelGraphicsEditorButton.click();
      appendToLogFile("Graphics editor closed using the cancel button.");
    } else {
      throw new Error("Neither the close button nor the cancel button is visible.");
    }
  }

  private async selectDropdownOption(dropdownLocator: string, optionLocator: string) {
    const dropdown = this.page1.locator(dropdownLocator);
    const option = this.page1.locator(optionLocator);

    await dropdown.waitFor({ state: 'visible' });
    await dropdown.click();
    await option.waitFor({ state: 'visible' });
    await option.click();
    //fails to read text content
    //const text = await option.textContent();
    appendToLogFile(`Dropdown option selected`);
  }



}
export { MapGraphics }