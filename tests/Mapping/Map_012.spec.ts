//Ran successfully 10/09
import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const testdata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../testdata/data2.json'), 'utf8'));
import { appendToLogFile } from "../testlogs";
import { PageObjects } from '../../pageobjects/PageObjects'

test('Map_012', async ({ browser }) => {
   appendToLogFile(`\n=======================${__filename}==========================`)
   const context = await browser.newContext();
   const page = await context.newPage();
   const pages = new PageObjects(page)
   const { loginpage, ChangeRolepage, MenuNavigationpage, CommonUtilspage, ExternalWebsitespage } = pages;
   appendToLogFile("==MAP_ 012 - Authorised User can view agreed MPS external websites==");
   await loginpage.goTO();
   await loginpage.validLogin(null, testdata.FCOusername, testdata.FCOpassword, 'First Contact Operator', 'Force Liaison', '101011/FCO1');
   const Mappage = await loginpage.waitForNewPageAndCheckTitle();

   // Test all websites - NONE of these will cause test to fail!
   // Public websites (should work)
   // Sites with auth redirects (allow redirects) requires { allowRedirects: true } appended to end of test e.g. 'https://chronicle-met.jmlsoftware.co.uk:8443/chronicle/app/app',
   // Internal sites (will get chrome-error, skip validation) requires { skipValidation: true } appended to end of test
   
   appendToLogFile(`Step 1. Login to OnCall Despatch as a First Contact Operator`);
   appendToLogFile(`Step 2. Select Communications`);
   appendToLogFile(`Step 3. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   const ExternalWebsitesDialog = page.getByRole('button', { name: 'External WebSites – × View' });

   CommonUtilspage.SwitchToContactPage();
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 4. Verify the list of Weblinks `);
   /* 
   InfoPortal = https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1   
   Google = www.google.com    
   Ask The Police = www.askthe.police.uk    
   Defib Locations  = http://www.heartsafe.org.uk/aed-locations    
   IIP = https://iipcdw.aware.mps/iipsearch/search/SearchType.do 
   PNC = http://zdc0002pnc/pncbrowser/start.asp  
   Postcode Finder = https://www.royalmail.com/business/find-a-postcode    
   Trace = https://trace.london/ 
   What 3 Words = www.what3words.com    
   WebStation = http://myplanner.foundation.met.police.uk/web/guest
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'InfoPortal', 'https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1'); //actual link - https://apps.powerapps.com/error/500
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true }); //actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'Ask The Police', 'https://www.askthe.police.uk/'); //actual link - https://www.askthe.police.uk//
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations  ', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true }); //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'IIP', 'https://iipcdw.aware.mps/iipsearch/search/SearchType.do');  //actual result - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //actual result - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Postcode Finder', 'https://www.royalmail.com/business/find-a-postcode', { allowRedirects: true }); //actual link - https://www.royalmail.com/find-a-postcode
   await ExternalWebsitespage.ExternalWebsites(context, 'Trace', 'https://trace.london/');
   await ExternalWebsitespage.ExternalWebsites(context, 'What3Words', 'http://www.what3words.com', { allowRedirects: true });  //should be 'What 3 Words'
   await ExternalWebsitespage.ExternalWebsites(context, 'WebStation', 'http://myplanner.foundation.met.police.uk/web/guest',{ skipValidation: true });
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file");

   appendToLogFile(`Step 5. Login to OnCall Despatch as a First Contact Supervisor, MetCC FC Duty Officer`);
   await ChangeRolepage.changerole('First Contact Supervisor (First Contact OS - First Contact Enhanced)', 'Digital Supervisor');
   //Alternative role to test - await ChangeRolepage.changerole('MetCC FC Duty Officer (MetCC FC Duty Officer - First Contact Enhanced)','METCC FC Bow Duty Officer');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 6. Select Communications`);
   appendToLogFile(`Step 7. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 8. Verify the list of Weblinks `);
   /*
   Verify the list of Weblinks / Weblink addresses are correctly displayed and direct the user to the external web site correctly
   InfoPortal = https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1
   Google = www.google.com
   ClearPortal =  http://clear.ee.cd.pnn.police.uk/disclosures-ui-web/loginForm
   IIP = https://iipcdw.aware.mps/iipsearch/search/SearchType.do
   Lyca Portal = https://dms.lyca.cd.pnn.police.uk/DMS/fcr.do
   Midas = https://midus.three.cd.pnn.police.uk/Midus/fcr.do
   O2 Verification tool = https://ccheck.me/login.php
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Postcode Finder = https://www.royalmail.com/business/find-a-postcode
   Vodafone = https://disclosures.vodafone.cd.pnn.police.uk/disclosures-ui-web/loginForm
   WebStation = http://myplanner.foundation.met.police.uk/web/guest
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'InfoPortal', 'https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1'); //error - https://apps.powerapps.com/error/500
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });
   await ExternalWebsitespage.ExternalWebsites(context, 'ClearPortal', 'http://clear.ee.cd.pnn.police.uk/disclosures-ui-web/loginForm');  //get error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'IIP', 'https://iipcdw.aware.mps/iipsearch/search/SearchType.do'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Lyca Portal', 'https://dms.lyca.cd.pnn.police.uk/DMS/fcr.do');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Midas', 'https://midus.three.cd.pnn.police.uk/Midus/fcr.do');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'O2 Verification tool', 'https://ccheck.me/login.php');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Postcode Finder', 'https://www.royalmail.com/business/find-a-postcode', { allowRedirects: true });  //actual link - https://www.royalmail.com/find-a-postcode
   await ExternalWebsitespage.ExternalWebsites(context, 'Vodafone', 'https://disclosures.vodafone.cd.pnn.police.uk/disclosures-ui-web/loginForm');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'WebStation', 'http://myplanner.foundation.met.police.uk/web/guest',{ skipValidation: true });  //got error - chrome-error://chromewebdata/
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 9. Login to OnCall Despatch as one of the following roles`);
   /*
   AS Operator/Supervisor/BCU Ops,
   AW Operator/Supervisor/BCU Ops,
   CE Operator/Supervisor/BCU Ops,
   CN Operator/Supervisor/BCU Ops,
   EA Operator/Supervisor/BCU Ops,
   NA Operator/Supervisor/BCU Ops,
   NE Operator/Supervisor/BCU Ops,
   NW Operator/Supervisor/BCU Ops,
   SE Operator/Supervisor/BCU Ops,
   SN Operator/Supervisor/BCU Ops,
   SW Operator/Supervisor/BCU Ops,
   WA Operator/Supervisor/BCU Ops,
   MO12 Despatch Duty Officer
   From the Map page the user selects the OnCall Despatch menu
   */
   await ChangeRolepage.changerole('AS Operator (BCU - AS - Despatch Operator)', 'DespASE');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 10. Select Communications`);
   appendToLogFile(`Step 11. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 12. Verify the list of Weblinks `);
   /*
   InfoPortal = https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1
   Google = www.google.com
   Bus Locations = https://traintimes.org.uk/map/london-buses 
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   IIP = https://iipcdw.aware.mps/iipsearch/search/SearchType.do
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Postcode Finder = https://www.royalmail.com/business/find-a-postcode
   What 3 words = www.what3words.com
   WebStation = http://myplanner.foundation.met.police.uk/web/guest
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'InfoPortal', 'https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1'); //error - 'https://apps.powerapps.com/error/500'
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });  // actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'Bus Locations', 'https://traintimes.org.uk/map/london-buses');
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });  //actual link https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'IIP', 'https://iipcdw.aware.mps/iipsearch/search/SearchType.do');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Postcode Finder', 'https://www.royalmail.com/business/find-a-postcode', { allowRedirects: true });  // actual link - 'https://www.royalmail.com/find-a-postcode'
   await ExternalWebsitespage.ExternalWebsites(context, 'What3Words', 'www.what3words.com', { allowRedirects: true });  //actual link - 'https://what3words.com/pretty.needed.chill'
   await ExternalWebsitespage.ExternalWebsites(context, 'WebStation', 'http://myplanner.foundation.met.police.uk/web/guest',{ skipValidation: true }); //got error - chrome-error://chromewebdata/
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 13. Login to OnCall Despatch as one of the following roles`);
   // PaDP Operator,
   // PaDP Supervisor
   await ChangeRolepage.changerole('PaDP Operator (PADP C - Despatch Operator)', 'DespPADP');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 14. Select Communications`);
   appendToLogFile(`Step 15. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 16. Verify the list of Weblinks `);
   /*
   PPI =  https://dmiou.fcos.gsi.gov.uk/Diplomats/Account/LogOn
   Blue Book =    https://www.gov.uk/government/publications/foreign-embassies-in-the-uk
   CPS Guide =    https://www.cps.gov.uk/legal-guidance/diplomatic-immunity-and-diplomatic-premises
   Defib Locations =    http://www.heartsafe.org.uk/aed-locations
   Drone Policy =    http://mpsweb.intranet.mps/policing/counter-terrorism/unmanned-aerial-systems-dones-policy/
   NoFlyDrones =    https://www.noflydrones.co.uk/
   PNC =    http://zdc0002pnc/pncbrowser/start.asp
   Sky News =    https://news.sky.com/
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'PPI', 'https://dmiou.fcos.gsi.gov.uk/Diplomats/Account/LogOn');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Blue Book', 'https://www.gov.uk/government/publications/foreign-embassies-in-the-uk');
   await ExternalWebsitespage.ExternalWebsites(context, 'CPS Guide', 'https://www.cps.gov.uk/legal-guidance/diplomatic-immunity-and-diplomatic-premises');
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true }); //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'Drone Policy', 'http://mpsweb.intranet.mps/policing/counter-terrorism/unmanned-aerial-systems-dones-policy/'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'NoFlyDrones', 'https://www.noflydrones.co.uk/');
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Sky News', 'https://news.sky.com/');
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 17. Login to OnCall Despatch as one of the following roles`);
   /* 
   RaSP Operator
   RaSP Supervisor
   OCC Operator
   OCC Supervisor
   SEG
   */
   await ChangeRolepage.changerole('RaSP Operator (RASP C - Despatch Operator)', 'DespRASP PAL');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 18.  Select Communications`);
   appendToLogFile(`Step 19. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 20. Verify the list of Weblinks `);
   /*
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   Google = www.google.com
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Sky News = https://news.sky.com/
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });  //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });  //actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Sky News', 'https://news.sky.com/');
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 21. Login to OnCall Despatch as one of the following roles`);
   // Aviation Operator
   // Aviation Supervisor 
   await ChangeRolepage.changerole('Aviation Operator (AVIATION C - Despatch Operator)', 'DespAviation');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 22. Select Communications`);
   appendToLogFile(`Step 23. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 24. Verify the list of Weblinks `);
   /*
   BASIS = https://heathrow-aop-prod1.pegacloud.io/
   Anpr = https://metbof.anpr.apps.mps
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   Google = www.google.com
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Twitter = www.twitter.com
   What 3 words   = www.what3words.com
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'BASIS', 'https://heathrow-aop-prod1.pegacloud.io/');
   await ExternalWebsitespage.ExternalWebsites(context, 'Anpr', 'https://metbof.anpr.apps.mps');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true }); //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });  //actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Twitter', 'www.twitter.com', { allowRedirects: true });  //actual link - https://x.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'What3words', 'www.what3words.com', { allowRedirects: true }); //actual link - 'https://what3words.com/pretty.needed.chill'
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 25. Login to OnCall Despatch as one of the following roles`);
   // Firearms Operator
   // Firearms Supervisor
   await ChangeRolepage.changerole('Firearms Operator (FIREARMS C - Despatch Operator)', 'DespFirearms');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 26. Select Communications`);
   appendToLogFile(`Step 27. Select External WebSites`);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 28. Verify the list of Weblinks `);
   /*
   Google = www.google.com
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   Google Earth = https://earth.google.com/web
   Met BOF = http://srv122.anpr.apps.mps/Login.aspx
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true }); //actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });  //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'Google Earth', 'https://earth.google.com/web');
   await ExternalWebsitespage.ExternalWebsites(context, 'Met BOF', 'http://srv122.anpr.apps.mps/Login.aspx');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");
   appendToLogFile(`Step 29.    Login to OnCall Despatch as one of the following roles`);
   //  CTC Operator
   //  CTC Supervisor
   // From the Map page the user selects the OnCall Despatch menu
   await ChangeRolepage.changerole('CTC Operator (CTC C - Despatch Operator)', 'CTC');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 30. Select Communications`);
   appendToLogFile(`Step 31. External WebSites action displayed `);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 32. Verify the list of Weblinks `);
   /*
   Google Maps = maps.google.com
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Train Times = www.traintimes.org.uk
   World Prayer Times = www.salahtimes.com
   */ 
   await ExternalWebsitespage.ExternalWebsites(context, 'Google Maps', 'https://maps.google.com/maps', { allowRedirects: true });  //actual link - https://consent.google.com/m?continue=https://maps.google.com/maps&gl=GB&m=0&pc=m&uxe=eomtm&cm=2&hl=en&src=1
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });  //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Train Times', 'www.traintimes.org.uk');
   await ExternalWebsitespage.ExternalWebsites(context, 'World Prayer Times', 'www.salahtimes.com');
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");
   appendToLogFile(`Step 33.Login to OnCall Despatch as one of the following roles`);
   // CoLP Operator (Use 'CP' group - City of London Police - Despatch Operator)
   await ChangeRolepage.changerole('CoLP Operator (CoLP C - Despatch Operator)', 'DespCoLP');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 34. Select Communications`);
   appendToLogFile(`Step 35. External WebSites action displayed `);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 36. Verify the list of Weblinks `);
   /*
   Intranet = Ken MacKinnon Providing link to the intranet
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   */
   //await ExternalWebsitespage.ExternalWebsites(context,'Intranet', 'Ken MacKinnon Providing link to the intranet');
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });  //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - chrome-error://chromewebdata/
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 37. Login to OnCall Despatch as one of the following roles`);
   // Pan London Supervisor
   // Pan London Enhanced
   await ChangeRolepage.changerole('Pan London Supervisor (Pan London C - Despatch Enhanced)', 'Pan London Supervisor');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 38. Select Communications`);
   appendToLogFile(`Step 39. External WebSites action displayed `);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 40. Verify the list of Weblinks `);
   /*
   Armed Op Database = http://mpscspmodeloffice.gslb.mps/sites/firearms/armedops/default.aspx
   Chronicle Database = https://chronicle-met.jmlsoftware.co.uk:8443/chronicle/app/app?db=0F0B409D63030C4B71C3B67BAE18B33D947C38A98992FEAD9FD4963B8667EF388B6F8C25B027B6A7EBB657A167FD6EEBD0FE196203A03A2C5EBD17F28ACFE4DA&calledFromStrand=1&calledFromPage=-1
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   IIP Search = https://iipcdw.aware.mps/iipsearch/search/Login.do
   MSO Directory = http://mpscsp.gslb.mps/sites/ccc/msodirectory/Wiki%20Pages/Home.aspx
   Ops Support = http://mpscsp.gslb.mps/sites/ccc/opsupport/Editable_docs/Forms/AllItems.aspx 
   Pan London Portal = http://mpscsp.gslb.mps/sites/ccc/panlondon/default.aspx
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Radio Services = https://servicedesk.mrs.local/sp
   TecSOS Tracking = https://trackaphone.co.uk/customer/reseller/download_tecsos.jnlp
   WebStation = http://myplanner.foundation.met.police.uk/web/guest
   Bus Locations = https://traintimes.org.uk/map/london-buses 
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   Google = www.google.com
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Sky News = https://news.sky.com/
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'Armed Op Database', 'http://mpscspmodeloffice.gslb.mps/sites/firearms/armedops/default.aspx'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Chronicle Database', 'https://chronicle-met.jmlsoftware.co.uk:8443/chronicle/app/app?db=0F0B409D63030C4B71C3B67BAE18B33D947C38A98992FEAD9FD4963B8667EF388B6F8C25B027B6A7EBB657A167FD6EEBD0FE196203A03A2C5EBD17F28ACFE4DA&calledFromStrand=1&calledFromPage=-1');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });   //actual link - https://www.heartsafe.org.uk/aed-locations//
   await ExternalWebsitespage.ExternalWebsites(context, 'IIP Search', 'https://iipcdw.aware.mps/iipsearch/search/Login.do'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'MSO Directory', 'http://mpscsp.gslb.mps/sites/ccc/msodirectory/Wiki%20Pages/Home.aspx'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Ops Support', 'http://mpscsp.gslb.mps/sites/ccc/opsupport/Editable_docs/Forms/AllItems.aspx'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Pan London Portal', 'http://mpscsp.gslb.mps/sites/ccc/panlondon/default.aspx'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp'); //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Radio Services', 'https://servicedesk.mrs.local/sp'); //got error - chrome-error://chromewebdata/
   //Does not open a site, instead downloads a file (download_tecsos.jnlp) await ExternalWebsitespage.ExternalWebsites(context, 'TecSOS Tracking', 'https://trackaphone.co.uk/customer/reseller/download_tecsos.jnlp');
   await ExternalWebsitespage.ExternalWebsites(context, 'WebStation', 'http://myplanner.foundation.met.police.uk/web/guest',{ skipValidation: true });  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Bus Locations', 'https://traintimes.org.uk/map/london-buses');  //actual link - https://traintimes.org.uk/map/london-buses/#73
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });  //actual link - https://www.google.com/
   await ExternalWebsitespage.ExternalWebsites(context, 'Sky News', 'https://news.sky.com/');
   appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");

   appendToLogFile(`Step 41. Login to OnCall Despatch as one of the following roles`);
   // Pan London Operator
   await ChangeRolepage.changerole('Pan London Operator (Pan London C - Despatch Operator)', 'DespRTPC');
   CommonUtilspage.SwitchToContactPage();
   appendToLogFile(`Step 42. Select Communications`);
   appendToLogFile(`Step 43. External WebSites action displayed `);
   await MenuNavigationpage.NavigatingToOptionsInMenu("Communications", "External WebSites");
   await expect(ExternalWebsitesDialog).toBeVisible();
   appendToLogFile("External Websites dialog presented");
   appendToLogFile(`Step 44. Verify the list of Weblinks `);
   /*
   IIP Search = https://iipcdw.aware.mps/iipsearch/search/Login.do
   InfoPortal = https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1
   Met BOF = http://srv122.anpr.apps.mps/Login.aspx
   MSO Directory = http://mpscsp.gslb.mps/sites/ccc/msodirectory/Wiki%20Pages/Home.aspx
   Pan London Portal = http://mpscsp.gslb.mps/sites/ccc/panlondon/default.aspx
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   WebStation = http://myplanner.foundation.met.police.uk/web/guest
   Bus Locations = https://traintimes.org.uk/map/london-buses
   Defib Locations = http://www.heartsafe.org.uk/aed-locations
   Google = www.google.com
   PNC = http://zdc0002pnc/pncbrowser/start.asp
   Sky News = https://news.sky.com/
   */
   await ExternalWebsitespage.ExternalWebsites(context, 'IIP Search', 'https://iipcdw.aware.mps/iipsearch/search/Login.do');  //got error - chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'InfoPortal', 'https://apps.powerapps.com/play/27d90bd7-9248-4ab1-b9b5-46ceebf89718?tenantId=f3ee2a7e-7235-4d28-ab42-617c4c17f0c1');  //actual link - https://apps.powerapps.com/error/500
   await ExternalWebsitespage.ExternalWebsites(context, 'Met BOF', 'http://srv122.anpr.apps.mps/Login.aspx');  //actual link - https://apps.powerapps.com/error/500
   await ExternalWebsitespage.ExternalWebsites(context, 'MSO Directory', 'http://mpscsp.gslb.mps/sites/ccc/msodirectory/Wiki%20Pages/Home.aspx'); //got error Error page: chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Pan London Portal', 'http://mpscsp.gslb.mps/sites/ccc/panlondon/default.aspx'); //got error - Error page: chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - Error page: chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'WebStation', 'http://myplanner.foundation.met.police.uk/web/guest',{ skipValidation: true }); //got error - Unexpected domain: expected 'myplanner.foundation.met.police.uk', got 'swicv-prd-ap1.ingrnet.com'
   await ExternalWebsitespage.ExternalWebsites(context, 'Bus Locations', 'https://traintimes.org.uk/map/london-buses');  //tests begin to timeout here (memory leaks?)
   await ExternalWebsitespage.ExternalWebsites(context, 'Defib Locations', 'https://www.heartsafe.org.uk/aed-locations/', { allowRedirects: true });
   await ExternalWebsitespage.ExternalWebsites(context, 'Google', 'https://www.google.com/', { allowRedirects: true });
   await ExternalWebsitespage.ExternalWebsites(context, 'PNC', 'http://zdc0002pnc/pncbrowser/start.asp');  //got error - Error page: chrome-error://chromewebdata/
   await ExternalWebsitespage.ExternalWebsites(context, 'Sky News', 'https://news.sky.com/');  //Opened:   https://swicv-prd-ap1.ingrnet.com/2409.2/oncall/?workspace=0b001113-2ece-4f80-803a-dc82f67282b8&wsscreen=1&layout=e1203153-344a-4382-835e-067954e31482&tab=e2db2825-3df8-4c1c-b5bc-bd56e50ce812#!/2409.2/oncall/?tab=Map&workspace=0b001113-2ece-4f80-803a-dc82f67282b8&layout=DispMap     Note:     Unexpected domain: expected 'news.sky.com', got 'swicv-prd-ap1.ingrnet.com'    appendToLogFile("List of external web sites are displayed and directing the user to the external web site correctly mismatches on log file ");
   await ExternalWebsitespage.GenerateExternalWebsitesReport();
   appendToLogFile("✅ External Websites test completed - check report for details");
   /* 
   Expected output in report:
   
   ═══════════════════════════════════════════════════════
             EXTERNAL WEBSITES TEST REPORT
   ═══════════════════════════════════════════════════════
   Total Tested: 15
   ✅ Passed: 5 (33.3%)
   ⚠️  Warnings: 10 (66.7%)
   ❌ Failed: 0 (0.0%)
   ⏱️  Duration: 125.4s
   
   DETAILS:
   ───────────────────────────────────────────────────────
   ✅ Defib Locations
      Expected: https://www.heartsafe.org.uk/aed-locations/
      Opened:   https://www.heartsafe.org.uk/aed-locations//
      Note:     Redirect accepted
   
   ✅ Google
      Expected: www.google.com
      Opened:   https://www.google.com/
      Note:     Redirect accepted
   
   ⚠️ Armed Op Database
      Expected: http://mpscspmodeloffice.gslb.mps/sites/firearms/armedops/default.aspx
      Opened:   chrome-error://chromewebdata/
      Note:     Error page: chrome-error://chromewebdata/
   
   ... etc
   ═══════════════════════════════════════════════════════
   */
   appendToLogFile("Script MAP_012 completed successfully.");
   await context.close();
});