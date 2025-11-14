import { Page, Locator } from 'playwright'; 
import {CommonUtils} from '../CommonUtils'
class Messages{

    page: Page;
    newMessage: Locator
    MessageTO: Locator;
    predefinedMessageDropdown: Locator;
    Subject: Locator
    MessageBodylocator : Locator
    AddAttachemnt: Locator
    AddRecentIncident: Locator;
    setPriority : Locator;
    setReceiptRequested: Locator;
    searchIncident: Locator;
    Incidentfromthelist: Locator;
    cancelButton: Locator;
    sendButton: Locator
    commonutilspage: CommonUtils
    searchMessages: Locator;
    messagetext: Locator;
    TotalMessage: Locator

    constructor(page: Page)
    {
        this.page=page;
        this.newMessage = page.locator(`//*[@title="Compose Message"]`)
        this.MessageTO = page.locator(`//*[@class="contact-typing-container"]//textarea`)
        this.predefinedMessageDropdown = page.locator(`//*[text()='Choose Predefined Message:']/parent::*//*[contains(@class,'select__dropdown-indicator')]`)
        this.Subject = page.locator(`//*[text()='Subject:']/parent::*//textarea`)
        this.MessageBodylocator = page.locator(`//*[contains(@class,'create-conversation-body-container')]//textarea`)
        this.AddAttachemnt = page.locator(`//*[text()='Add Attachment']/parent::*`)
        this.AddRecentIncident = page.locator(`//*[text()='Attach a recent incident']/parent::*`)
        this.searchIncident = page.locator(`//*[@class="event-search-wrapper"]//input`)
        this.Incidentfromthelist = page.locator(`//*[contains(@class,'recent-event list-group-item')]`)
        this.setPriority= page.locator(`//*[text()='Set Priority']/parent::*`)
        this.setReceiptRequested= page.locator(`//*[text()='Set Receipt Requested']/parent::*`)
        this.cancelButton = page.locator(`//*[@title="Cancel"]`)
        this.sendButton =page.locator(`//*[text()="Send"]`)
        this.commonutilspage = new CommonUtils(page)
        this.searchMessages = page.locator(`//*[@class="messaging-search"]//input`)
        this.messagetext = page.locator(`//messaging-conversation-box`)
        this.TotalMessage= page.locator(`//messaging-conversation-item`)


    }

    async sendMessage(messageTO: string, predefinedMessage:string|null,subject: string,Message: string, attachedIncident:string|null, Priority:string|null, setReceiptRequested?:true)
    {
        await this.commonutilspage.SwitchingTabs('Messages').first().click()
        await this.newMessage.click()
        await this.MessageTO.click()
        await this.page.keyboard.type(messageTO, { delay: 100 });
        // await this.MessageTO.
        // await this.MessageTO.fill(messageTO)
        //await this.page.pause()
        await this.page.waitForTimeout(2000)
        await this.page.keyboard.press('Enter')
        if(predefinedMessage){
            await this.predefinedMessageDropdown.click()
            await this.page.waitForTimeout(1000)
            await this.page.locator(`//*[(text()='${predefinedMessage}')]`).first().click();
        }

        await this.Subject.fill(subject)
        await this.MessageBodylocator.fill(Message)
        if(attachedIncident){
            await this.AddRecentIncident.click()
            await this.searchIncident.fill(attachedIncident)
            await this.page.waitForTimeout(1000)
            if(await this.Incidentfromthelist.count()==1)
            {
                await this.Incidentfromthelist.click()
            }
            else{
                console.log(`Incident ${attachedIncident} is not available`)
            }
        }
        if(Priority)
        {
            await this.setPriority.click()
            await this.page.locator(`//*[@class="priority-editor-container"]//*[text()='4']`).click()
        }

        if(setReceiptRequested)
        {
            await this.setReceiptRequested.click()
        }
        //await this.page.pause()
        await this.sendButton.click()
    }

    async ValidateMessage(Subject: string,SenderName: string,ReceiverName: string,Message: string, Priority:string|null, Incident_ID: string|null): Promise<boolean>
    {
        let found=true
        await this.commonutilspage.SwitchingTabs('Messages').first().click()
        await this.searchMessages.fill(Subject)
        await this.page.waitForTimeout(3000)
        if(await this.messagetext.count()>=1){
            console.log(`Atleast one Message found with searched subject:${Subject}`)
            await this.messagetext.first().click()
            await this.page.waitForTimeout(2000)
            let subjectinReceivedMessage = await this.TotalMessage.locator(`//*[contains(@class,'message-subject')]`).textContent()
            console.log('subjectinReceivedMessage',subjectinReceivedMessage)
            if(subjectinReceivedMessage && subjectinReceivedMessage.includes(Subject))
            {
                console.log(`Subject in Sent Message and Recieved Message Matched`)
            }
            else{
                console.log(`Subject in Sent Message and Recieved Message NOT Matched`)
                found=false;
            }

            let messageFrominReceivedMessage = await this.TotalMessage.locator(`//*[contains(@class,'message-from')]`).textContent()
            console.log('messageFrominReceivedMessage',messageFrominReceivedMessage)
            if(messageFrominReceivedMessage && messageFrominReceivedMessage.includes(SenderName))
            {
                console.log(`FromUser name correctly displayed`)
            }
            else{
                console.log(`FromUser name NOT correctly displayed`)
                found=false;
            }

            let messageToinReceiverMessage = await this.TotalMessage.locator(`//*[contains(@class,'message-to ')]`).textContent()
            if(messageToinReceiverMessage && messageToinReceiverMessage.includes(ReceiverName))
            {
                console.log(`ToUser name correctly displayed`)
            }
            else{
                console.log(`ToUser name NOT correctly displayed`)
                found=false;
            }

            if(await this.page.locator(`//*[text()='Expand Entire Thread']`).isVisible())
            {
                await this.page.locator(`//*[text()='Expand Entire Thread']`).click()
            }

            let messageBodyinReceiverMessage = await this.TotalMessage.locator(`//*[contains(@class,'card-body')]`).textContent()
            if(messageBodyinReceiverMessage && messageBodyinReceiverMessage.includes(Message))
            {
                console.log(`Message correctly displayed`)
            }
            else{
                console.log(`Message NOT correctly displayed`)
                found=false;
            }
            if(Priority)
            {
                if(subjectinReceivedMessage && subjectinReceivedMessage.includes(Priority))
                {   
                    console.log(`Priority in Sent Message and Recieved Message Matched`)
                }
                else{
                    console.log(`Priority in Sent Message and Recieved Message NOT Matched`)
                    found=false;
                }
            }

            if(Incident_ID)
            {
                if(await this.page.locator(`//*[contains(@class,'message-events-display')]`).isVisible())
                {
                    let incidentIdinReceivedMessage = await this.page.locator(`//*[contains(@class,'message-events-display')]`).textContent()
                    if(incidentIdinReceivedMessage && incidentIdinReceivedMessage.includes(Incident_ID)){
                        console.log( `Incident '${Incident_ID}' attached correctly in the message `)
                    }
                    else{
                       console.log(`Incident '${Incident_ID}' NOT attached correctly in the message `) 
                    }
                }
                else{
                    console.log(`No Incident attached to the message`)
                }
            }
                

        }
        else{
            console.log(`Message Not found with searched subject:${Subject}`)
            found= false
        }
        
        return found
    }
}
export {Messages}