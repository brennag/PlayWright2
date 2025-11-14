import { Page } from '@playwright/test';

import { AMSDialog } from './General/AMSDialog';
import { AddComments } from './CreateContact/Addcomments';
import { AcknowledgeUnit } from './Unit/AcknowledgeUnit';
import { AssignResultCodeNew } from './Incident/AssignResultCodeNew';
import { AssignResultCode } from './Incident/AssignResultCode';
import { AssociatedIncident } from './Incident/AssociatedIncident';
import { AddRemarks } from './Incident/AddRemarks';
import { Admin } from './General/Admin';
import { Attachments } from './CreateContact/Attachments';
import { ArriveUnit } from './Unit/ArriveUnit';

import { BCURoles } from './Dispatch/BCURoles';

import { callerinformation } from './CreateContact/CallerInformation';
import { ChangeRole } from './General/ChangeRole';
import { ChangeUnitLocation } from './Unit/ChangeUnitLocation';
import { ClearUnit } from './Unit/ClearUnit';
import { CloseContact } from './CreateContact/CloseContact';
import { CommonUtilsMap } from './CommonUtilsMap';
import { CommonUtils } from './CommonUtils';
import { ContactSearchComments } from './CreateContact/ContactSearchComments';
import { ContactformSOPSearch } from './CreateContact/ContactformSOPSearch';
import { ContactformTags } from './CreateContact/ContactformTags';
import { Contactform } from './CreateContact/Contactform';
import { CreateContactPage } from './CreateContact/CreateContactpage';
import { CreateCrossReference } from './Incident/CreateCrossReference';
import { CreateIncidentMap } from './Map/CreateIncidentMap';
import { CreateIncident } from './Incident/CreateIncident';
import { CloseIncident } from './Incident/CloseIncident';
import { changeUnitLocationNew } from './Resources.ts/ChangeUnitLocationNew';

import { DatabaseValidations } from './General/DatabaseValidations';
import { DuplicateAndCancel } from './Incident/DuplicateAndCancel';
import { DespatchUnit } from './Unit/DespatchUnit';
import { DialogOpen } from './General/DialogOpen';

import { ExternalWebsites } from './Communication/ExternalWebsites';
import { EnrouteUnit } from './Unit/EnrouteUnit';
import { EditUnitProperties } from './EditUnitProperties';

import { GeoFence } from './Map/Geofence';
import { GetUnitStatus } from './GetUnitStatus';
import { GetUnitFilterResults } from './Unit/GetUnitFilterResults';

import { HoldIncident } from './Incident/HoldIncident';

import { IncidentBoardSearch } from './Incident/IncidentBoardSearch';
import { IncidentChronology } from './Incident/IncidentChronology';
import { IncidentContextMenu } from './Incident/IncidentContextMenu';
import { IncidentPanel } from './Incident/IncidentPanel';
import { InvokeCommand } from './General/InvokeCommand';
import { IncidentAdvSearch } from './Incident/IncidentAdvSearch';
import { IncidentCardContextMenu } from './Incident/IncidentCardContextMenu';
import { IncidentPanelContextMenu } from './Incident/IncidentPanelContextMenu';
import { IncidentSearchwithDateTime } from './Incident/IncidentSearchwithDateTime';
import { Incidenttabfilters } from './Incident/Incidenttabfilters';
import { IncidentRestriction } from './Incident/IncidentRestriction';
import { IncidentFilters } from './Incident/IncidentFilters';
import { IncidentRouting } from './Incident/IncidentRouting';

import { LogoffUnit } from './LogoffUnit';
import { LogonUnit } from './Unit/LogonUnit';
import { login } from './General/login';
import { Logout } from './General/logout';

import { MapGraphics } from './Map/Graphics';
import { MapLayers } from './Map/Layers';
import { MissingPerson } from './General/MissingPerson';
import { MenuNavigation } from './General/MenuNavigation';
import { MapFunction } from './Map/MapFunction';

import { NotificationSearch } from './General/NotificationSearch';
import { NearByIncidents } from './CreateContact/ContactFormNearByIncidents';

import { RecentlistContactContextMenu } from './CreateContact/RecentlistContactContextMenu';
import { RecentlistContactSearch } from './CreateContact/RecentlistContactSearch';
import { RemoveNewline } from './General/RemoveNewline';
import { ReopenIncident } from './Incident/ReopenIncident';

import { SOPExecution } from './CreateContact/SOPExecution';
import { SOPPanelSOPSearch } from './General/SOPPanelSOPSearch';
import { SearchComments } from './CreateContact/SearchComments';
import { SelectIncident } from './Incident/SelectIncidents';
import { sendMessages } from './Communication/SendMessages';
import { ScheduledIncident } from './Incident/ScheduledIncident';
import { Supplementalinfo } from './Incident/Supplementalinfo';
import { SetUnitOutOfService } from './Unit/SetUnitOutOfService';

import { TransferIncident } from './Incident/TransferIncident';
import { Thrive } from './General/Thrive';
import { TecSOS } from './CreateContact/TecSOS';

import { UnitHistory } from './UnitHistory';
//import { UnitProperties } from './UnitProperties_old';
import { UnitFilters } from './Unit/UnitFilters';
import { UnitProperties } from './Unit/UnitProperties';


import { ValidateIncidentcard } from './Incident/ValidateIncidentcard';

import { WelfareChecks } from './Dispatch/WelfareChecks';
import {Who } from './General/Who';

export class PageObjects {
    page: Page;
    page1: Page | null;
    AMSDialogpage : AMSDialog;
    AcknowledgeUnitpage : AcknowledgeUnit;
    AddCommentspage : AddComments;
    AddRemarkspage : AddRemarks;
    AssignResultCodeNewpage : AssignResultCodeNew;
    AssignResultCodepage : AssignResultCode;
    AssociatedIncidentpage : AssociatedIncident;
    Adminpage : Admin;
    Attachmentspage : Attachments;
    ArriveUnitpage : ArriveUnit;

    BCURolespage : BCURoles;

    ChangeRolepage : ChangeRole;
    ChangeUnitLocationpage : ChangeUnitLocation;
    ClearUnitpage : ClearUnit;
    CloseContactpage : CloseContact;
    CloseIncidentpage : CloseIncident;
    CommonUtilspage : CommonUtils;
    ContactSearchCommentspage : ContactSearchComments;
    ContactformSOPSearchpage : ContactformSOPSearch;
    ContactformTagspage : ContactformTags;
    Contactformpage : Contactform;
    CreateContactPageobj : CreateContactPage;
    CreateCrossReferencepage : CreateCrossReference;
    CreateIncidentpage : CreateIncident;
    callerinformationpage : callerinformation;
    CommonUtilsMappage : CommonUtilsMap;
    CreateIncidentMappage : CreateIncidentMap;
    changeUnitLocationnewpage : changeUnitLocationNew ;

    DespatchUnitpage : DespatchUnit;
    DialogOpenpage : DialogOpen;
    DuplicateAndCancelpage : DuplicateAndCancel;
    DatabaseValidationspage : DatabaseValidations;
    
    ExternalWebsitespage : ExternalWebsites;
    EnrouteUnitPage : EnrouteUnit;
    EditUnitPropertiespage: EditUnitProperties;

    GetUnitFilterResultspage : GetUnitFilterResults;
    GetUnitStatuspage : GetUnitStatus;
    Geofencepage : GeoFence;

    HoldIncidentpage : HoldIncident;

    IncidentAdvSearchpage : IncidentAdvSearch;
    IncidentBoardSearchpage : IncidentBoardSearch;
    IncidentCardContextMenupage : IncidentCardContextMenu;
    IncidentChronologypage : IncidentChronology;
    IncidentContextMenupage : IncidentContextMenu;
    IncidentPanelContextMenupage : IncidentPanelContextMenu;
    IncidentPanelpage : IncidentPanel;
    InvokeCommandpage : InvokeCommand;
    IncidentSearchwithDateTimepage : IncidentSearchwithDateTime;
    Incidenttabfilterspage : Incidenttabfilters;
    IncidentRestrictionpage : IncidentRestriction;
    IncidentFilterspage: IncidentFilters;
    IncidentRoutingpage: IncidentRouting

    LogoffUnitpage : LogoffUnit;
    LogonUnitpage : LogonUnit;
    loginpage : login;
    logoutpage : Logout;

    MapFunctionpage : MapFunction;
    MissingPersonpage : MissingPerson;
    MenuNavigationpage : MenuNavigation;
    MapGraphicspage : MapGraphics;
    MapLayerspage : MapLayers;

    NearByIncidentspage : NearByIncidents;
    NotificationSearchpage : NotificationSearch;

    RecentlistContactSearchpage : RecentlistContactSearch;
    RecentlistContextMenupage : RecentlistContactContextMenu;
    RemoveNewlinepage : RemoveNewline;
    ReopenIncidentpage : ReopenIncident;

    SOPExecutionpage : SOPExecution;
    SOPPanelSOPSearchpage : SOPPanelSOPSearch;
    ScheduledIncidentpage : ScheduledIncident;
    SearchCommentspage : SearchComments;
    SelectIncidentpage : SelectIncident;
    sendMessagespage : sendMessages;
    Supplementalinfopage : Supplementalinfo;
    SetUnitOutOfServicepage : SetUnitOutOfService;

    Thrivepage : Thrive;
    TransferIncidentpage : TransferIncident;
    TecSOSpage : TecSOS;

    UnitFilterspage : UnitFilters;
    UnitHistorypage : UnitHistory;
    UnitPropertiespage : UnitProperties;

    ValidateIncidentcardpage : ValidateIncidentcard;

    WelfareCheckspage: WelfareChecks;
    Whopage: Who;

    constructor(page: Page) {
        this.page = page;
        this.page1 = null;

        this.AMSDialogpage = new AMSDialog(page);
        this.AcknowledgeUnitpage = new AcknowledgeUnit(page);
        this.AddCommentspage = new AddComments(page);
        this.AddRemarkspage = new AddRemarks(page);
        this.ArriveUnitpage = new ArriveUnit(page);
        this.AssignResultCodeNewpage = new AssignResultCodeNew(page);
        this.AssignResultCodepage = new AssignResultCode(page);
        this.AssociatedIncidentpage = new AssociatedIncident(page);
        this.Adminpage = new Admin(page);
        this.Attachmentspage = new Attachments(page);

        this.BCURolespage = new BCURoles(page);

        this.ChangeRolepage = new ChangeRole(page);
        this.ChangeUnitLocationpage = new ChangeUnitLocation(page);
        this.ClearUnitpage = new ClearUnit(page);
        this.CloseContactpage = new CloseContact(page);
        this.CloseIncidentpage = new CloseIncident(page);
        this.CommonUtilspage = new CommonUtils(page);
        this.ContactSearchCommentspage = new ContactSearchComments(page);
        this.ContactformSOPSearchpage = new ContactformSOPSearch(page);
        this.ContactformTagspage = new ContactformTags(page);
        this.Contactformpage = new Contactform(page);
        this.CreateContactPageobj = new CreateContactPage(page);
        this.CreateCrossReferencepage = new CreateCrossReference(page);
        this.CreateIncidentpage = new CreateIncident(page);
        this.callerinformationpage = new callerinformation(page);
        this.CommonUtilsMappage = new CommonUtilsMap(page);
        this.CreateIncidentMappage = new CreateIncidentMap(page);
        this.changeUnitLocationnewpage = new changeUnitLocationNew(page)

        this.DespatchUnitpage = new DespatchUnit(page);
        this.DialogOpenpage = new DialogOpen(page);
        this.DuplicateAndCancelpage = new DuplicateAndCancel(page);
        this.DatabaseValidationspage = new DatabaseValidations(page);

        this.ExternalWebsitespage = new ExternalWebsites(page);
        this.EnrouteUnitPage = new EnrouteUnit(page)
        this.EditUnitPropertiespage = new EditUnitProperties(page);

        this.GetUnitFilterResultspage = new GetUnitFilterResults(page);
        this.GetUnitStatuspage = new GetUnitStatus(page);
        this.Geofencepage = new GeoFence(page);

        this.HoldIncidentpage = new HoldIncident(page);

        this.IncidentAdvSearchpage = new IncidentAdvSearch(page);
        this.IncidentBoardSearchpage = new IncidentBoardSearch(page);
        this.IncidentCardContextMenupage = new IncidentCardContextMenu(page);
        this.IncidentChronologypage = new IncidentChronology(page);
        this.IncidentContextMenupage = new IncidentContextMenu(page);
        this.IncidentPanelContextMenupage = new IncidentPanelContextMenu(page);
        this.IncidentPanelpage = new IncidentPanel(page);
        this.InvokeCommandpage = new InvokeCommand(page);
        this.IncidentSearchwithDateTimepage = new IncidentSearchwithDateTime(page);
        this.Incidenttabfilterspage = new Incidenttabfilters(page);
        this.IncidentRestrictionpage = new IncidentRestriction(page);
        this.IncidentFilterspage = new IncidentFilters(page);
        this.IncidentRoutingpage = new IncidentRouting(page)

        this.LogoffUnitpage = new LogoffUnit(page);
        this.LogonUnitpage = new LogonUnit(page);
        this.loginpage = new login(page);
        this.logoutpage = new Logout(page);

        this.MapFunctionpage = new MapFunction(page);
        this.MissingPersonpage = new MissingPerson(page);
        this.MenuNavigationpage = new MenuNavigation(page);
        this.MapGraphicspage = new MapGraphics(page);
        this.MapLayerspage = new MapLayers(page);

        this.NearByIncidentspage = new NearByIncidents(page);
        this.NotificationSearchpage = new NotificationSearch(page);

        this.RecentlistContactSearchpage = new RecentlistContactSearch(page);
        this.RecentlistContextMenupage = new RecentlistContactContextMenu(page);
        this.RemoveNewlinepage = new RemoveNewline();
        this.ReopenIncidentpage = new ReopenIncident(page);

        this.SOPExecutionpage = new SOPExecution(page);
        this.SOPPanelSOPSearchpage = new SOPPanelSOPSearch(page);
        this.ScheduledIncidentpage = new ScheduledIncident(page);
        this.SearchCommentspage = new SearchComments(page);
        this.SelectIncidentpage = new SelectIncident(page);
        this.sendMessagespage = new sendMessages(page);
        this.Supplementalinfopage = new Supplementalinfo(page);
        this.SetUnitOutOfServicepage = new SetUnitOutOfService(page);

        this.Thrivepage = new Thrive(page);
        this.TransferIncidentpage = new TransferIncident(page);
        this.TecSOSpage = new TecSOS(page)

        this.UnitFilterspage = new UnitFilters(page);
        this.UnitHistorypage = new UnitHistory(page);
        this.UnitPropertiespage = new UnitProperties(page);

        this.ValidateIncidentcardpage = new ValidateIncidentcard(page);

        this.WelfareCheckspage = new WelfareChecks(page)
        this.Whopage = new Who(page);
    }
}

// export { PageObjects };
