import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('GC-004', async ({ browser }) => {
    appendToLogFile(`\n=======================${__filename}==========================`)
    const context = await browser.newContext();
    const page = await context.newPage();
    const pages = new PageObjects(page)
    const { loginpage, Contactformpage } = pages;
    appendToLogFile('==GC-004 - Location search using MPS provided gazetteer service - Industry recognised transport hub shortcodes==')
    await loginpage.goTO();
    await loginpage.validLogin(null, testdata.FCOusername,testdata.FCOpassword,'AS Operator','DespASE', testdata.FCOposition);
    await loginpage.waitForNewPageAndCheckTitle();
    //Step 1. User navigates to create contact/incident form and start creating the contact/incident
    //Step 2. User types the Industry recognised transport hub shortcodes in the address field
    // example of shortcodes: PAD, LHR etc
    await Contactformpage.createcontact(
        "LHR", //London Heathrow Airport
        "A01 - Anti Social Behaviour (ASB) - Personal", 
        "AQ01 - Inconsiderate Behaviour - Illegal Encampments"
    );
    await Contactformpage.sendtodespatch.click();
    appendToLogFile("Script GC-004 completed successfully.");
    await context.close();
});

/*
Sample data;
Name	                        CRS	TFL_ID	Tube/DLR	NaPTAN	Track/TIPLOC
London Heathrow Airport			LHR (IATA)		
London Gatwick Airport			LGW (IATA)		
London City Airport		        LCY (IATA), DLR		
London Stansted Airport	SSD		STN (IATA)		
London Luton Airport	LTN		LTN (IATA)		
London Southend Airport	SEN		SEN (IATA)		
London Paddington	            PAD	HUBPAD	Paddington (Bakerloo, Circle, District, H&C)		PADTON
London Waterloo	                WAT	HUBWAT	Waterloo (Bakerloo, Jubilee, Northern, Waterloo & City)		WATRLMN
London Victoria	                VIC	HUBVIC	Victoria (Circle, District, Victoria)		VCTRIA
London Euston	                EUS	HUBEUS	Euston (Northern, Victoria)		EUSTON
London Kings Cross	            KGX	HUBKGX	Kings Cross St Pancras (Circle, H&C, Metropolitan, Northern, Piccadilly, Victoria)		KGX
London Liverpool Street	        LST	HUBLST	Liverpool Street (Central, Circle, H&C, Metropolitan)		LIVST
London St Pancras International	STP	HUBSTP	Kings Cross St Pancras complex		STPXMS
London Charing Cross	        CHX	HUBCHX	Charing Cross (Bakerloo, Northern)		CHRX
London Bridge	                LBG	HUBLBG	London Bridge (Jubilee, Northern)		LNDNBDC
London Blackfriars	            BFR	HUBBFR	Blackfriars (Circle, District)		BLFRS
London Cannon Street	        CST	HUBCST	Cannon Street (Circle, District)		CSTRET
London Fenchurch Street	        FST	HUBFST	Tower Hill nearby (Circle, District)		FENCHRS
Moorgate	                    MOG	HUBMOG	Moorgate (Circle, H&C, Metropolitan, Northern)		MOGTE
Oxford Circus		            940GZZLUOXC	Bakerloo, Central, Victoria	9100OXFORDCIR	
Bank/Monument		            940GZZLUBNK	Central, Northern, Waterloo & City, DLR, Circle, District	9100BANKMON	
Canary Wharf		            940GZZDLCAW	Jubilee, DLR, Elizabeth Line	9100CANWHARF	
Stratford	                    SRA	HUBSRA	Central, Jubilee, DLR, Overground, Elizabeth Line	9100STRATFD	STFD
*/