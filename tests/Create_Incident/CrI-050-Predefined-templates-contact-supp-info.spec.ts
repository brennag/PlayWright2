import { test, expect } from '@playwright/test';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import { SelectIncident}from '../../pageobjects/Incident/SelectIncidents'
import {Supplementalinfo} from '../../pageobjects/Incident/Supplementalinfo'

test('CRI-050', async({browser}) =>
    {
        appendToLogFile(`\n=======================${__filename}==========================`)
        const context = await browser.newContext()
        const page = await context.newPage()
        const pages = new PageObjects(page)
        const{loginpage,Contactformpage,Supplementalinfopage,CommonUtilspage}=pages;
        await loginpage.goTO()
        await loginpage.validLogin('FCO')
        const Mappage=await loginpage.waitForNewPageAndCheckTitle()

        //Step1: call taker user:Create a contact 
        let [Post_code,Incident_Type,Incident_Sub_Type]=await CommonUtilspage.GetRandomPostCodeTypeSubtype()
        const Incident_ID = await Contactformpage.createcontact(Post_code,Incident_Type,Incident_Sub_Type
        )
        let TabsList=['Person','Vehicle','Property','References']
        let ValuesList =[{'Title':'Mr','Surname':'Mega','PNC Reason Code':'01. Vehicle or Person Stopped'},
                         {'Colour':'Green','Request POLE Search':'Yes'},
                         {'Model':'JOnas Collections','Property Type':'Jewellery - including Watches'},
                         {'Reference Number':'Ref16231','Comments':'TESTING Reference'}]
        await Supplementalinfopage.SaveSupplementalinfo(TabsList,ValuesList)
        let isDetailsSavedcontactform= await Supplementalinfopage.validateSupplementalInfo(TabsList,ValuesList)
        if(isDetailsSavedcontactform){
            appendToLogFile(`Pass:Supplemental info saved correctly in Contact form`)
        }
        else{
            appendToLogFile(`Fail:Supplemental info NOT saved correctly in Contact form`)
        }
        await Contactformpage.sendtodespatch.click()
        const Supplementalinfopage1 = new Supplementalinfo(Mappage)
        const SelectIncidentpage = new SelectIncident(Mappage)
        
        await Mappage.bringToFront()
        await SelectIncidentpage.SelectIncident(Incident_ID)
        let isDetailsSavedIncidentpanel=await Supplementalinfopage1.validateSupplementalInfo(TabsList,ValuesList)
        if(isDetailsSavedIncidentpanel){
            appendToLogFile(`Pass:Supplemental info saved correctly in Incident Panel`)
        }
        else{
            appendToLogFile(`Fail:Supplemental info NOT saved correctly in Incident Panel`)
        }
    await context.close()

    }
)