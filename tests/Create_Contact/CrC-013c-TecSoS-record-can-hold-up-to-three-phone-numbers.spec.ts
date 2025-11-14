// import {  } from '@playwright/test';
// import { test, expect } from '../../Fixtures/testfixture';
import testdata from '../../testdata/data.json'; // Import JSON directly
import { appendToLogFile } from '../testlogs'; // Import logging function
import { PageObjects } from '../../pageobjects/PageObjects';
import {test, expect} from '../../Fixtures/loginfixture'
import {TecSOSdata} from '../../testdata/TecSOSdata'


test('CRC-013C' , async({TecSOSSupervisorpage,FCOpage}) =>
{
    appendToLogFile(`\n=======================${__filename}==========================`)
    const { page: page, mapPage: mappage } = TecSOSSupervisorpage
    const {page: page2, mapPage: mappage2} = FCOpage

    const TecSOSSupervisorPO = new PageObjects(page)
    const FCOPO = new PageObjects(page)
    const {TecSOSpage,CommonUtilspage,DialogOpenpage} =TecSOSSupervisorPO

    const TecSOSData = new TecSOSdata(page)
    const TecSOSDevice = await TecSOSData.getTecSOSDevice()
    //Step1: As a TecSoS Administrator, add a TecSoS device with a valid number in the format e.g. +441793617777 (Phone Number 1)
    if(await TecSOSpage.addTecSOSRecord(TecSOSDevice))
    {
        appendToLogFile(`Pass: TecSOSDevice created successfully  with telephone number ${TecSOSDevice.TelephoneNumber}`)
    }
    else{
        appendToLogFile(`Fail: TecSOSDevice NOT created successfully`)
        throw new Error(`Fail: new TecSOS Record not created successfully`)
    }

    console.log(await TecSOSDevice.TelephoneNumber)

    //Step2:Search for the new record, select it and press the Update Record button.
    await TecSOSpage.searchTecSOS(TecSOSDevice.TelephoneNumber)
    await page.locator(`//*[@title="${TecSOSDevice.TelephoneNumber}"]/parent::*/preceding-sibling::*//*[@type="checkbox"]`).click()
    await TecSOSpage.Buttonlocator('Updates a TecSOS record').click()

    //step3: In the Telephone Number 2 field, add a second different valid phone number and submit
    const TelephoneNumber2 = await CommonUtilspage.generateRandomPhoneNumber()
    await expect(await DialogOpenpage.DialogOpen('Update TecSOS Device',null)).toBe(true)
    appendToLogFile(`Pass: Update TecSOS Device dialog displayed`)
    await TecSOSpage.EnterTextLocator('Telephone Number 2:').fill(TelephoneNumber2)
    await CommonUtilspage.submitButtoninDialog.click()
    await page.locator(`//*[text()='Yes']`).click()
    await page.waitForTimeout(5000)
    if(!await DialogOpenpage.DialogOpen('Update TecSOS Device',null))
    {
        appendToLogFile(`Pass: Update TecSOS Device dialog closed afte submitting`)
    }
    else{
        appendToLogFile(`Fail: Update TecSOS Device dialog NOT closed afte submitting`)
    }

    //STEP4: Search for the new record again, select it and press the Update Record button.
    await TecSOSpage.searchTecSOS(TecSOSDevice.TelephoneNumber)
    await page.locator(`//*[@title="${TecSOSDevice.TelephoneNumber}"]/parent::*/preceding-sibling::*//*[@type="checkbox"]`).click()
    await TecSOSpage.Buttonlocator('Updates a TecSOS record').click()
    await expect(await DialogOpenpage.DialogOpen('Update TecSOS Device',null)).toBe(true)
    await page.pause()
    if((await TecSOSpage.EnterTextLocator('Telephone Number:').inputValue()==TecSOSDevice.TelephoneNumber)
        &&  (await TecSOSpage.EnterTextLocator('Telephone Number 2:').inputValue()== TelephoneNumber2) )
    {
        appendToLogFile(`Pass: The Update TecSoS Device form appears showing the two phone numbers`)
    }
    else{
        appendToLogFile(`Fail: The Update TecSoS Device NOT showing the two phone numbers`)
    }

    //Step5: In the Telephone Number 3 field, add a third different valid phone number and submit
    const TelephoneNumber3 = await CommonUtilspage.generateRandomPhoneNumber()
    await TecSOSpage.EnterTextLocator('Telephone Number 3:').fill(TelephoneNumber3)
    await CommonUtilspage.submitButtoninDialog.click()
    await page.locator(`//*[text()='Yes']`).click()
    await page.waitForTimeout(5000)

    //Step6: Search for the new record again, select it and press the Update Record button.
    await TecSOSpage.searchTecSOS(TecSOSDevice.TelephoneNumber)
    await page.locator(`//*[@title="${TecSOSDevice.TelephoneNumber}"]/parent::*/preceding-sibling::*//*[@type="checkbox"]`).click()
    await TecSOSpage.Buttonlocator('Updates a TecSOS record').click()
    await expect(await DialogOpenpage.DialogOpen('Update TecSOS Device',null)).toBe(true)
    if((await TecSOSpage.EnterTextLocator('Telephone Number:').inputValue()==TecSOSDevice.TelephoneNumber)
        &&  (await TecSOSpage.EnterTextLocator('Telephone Number 2:').inputValue()== TelephoneNumber2)
        &&(await TecSOSpage.EnterTextLocator('Telephone Number 3:').inputValue()==TelephoneNumber3) )
    {
        appendToLogFile(`Pass: The Update TecSoS Device form appears showing the three phone numbers`)
    }
    else{
        appendToLogFile(`Fail: The Update TecSoS Device NOT showing the three phone numbers`)
    }


    //Step8: Generate/Simulate a call from Phone Number 1
    let [Post_code,Incidenttype,IncidentSubtype]=await FCOPO.CommonUtilspage.GetRandomPostCodeTypeSubtype()
    const Contact_ID = await FCOPO.Contactformpage.createcontact(Post_code,Incidenttype,IncidentSubtype)
    await TecSOSpage.TecSOSTestDialog(Contact_ID,TecSOSDevice.TelephoneNumber)

    let call_source = await FCOPO.Contactformpage.getContactFormCallerInfo('Source')
    if(call_source)
    {
        if(call_source== 'TecSoS')
        {
            appendToLogFile(`Pass: Contact information correctly updated `)
        }
        else{
            appendToLogFile(`Fail: Contact information NOT correctly updated`)
        }
    }
    await page.pause()


}

)

