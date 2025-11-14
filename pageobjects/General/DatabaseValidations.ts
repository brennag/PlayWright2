import { connectDB, disconnectDB, runQuery } from './Database';
import { Page, Locator, expect } from '@playwright/test';
class DatabaseValidations {
    page: Page;
    constructor(page: Page) {
        this.page = page
    }
    async IncidentvalidationDB(Incident_ID: string) {
        await connectDB()
        let query = `select case when 
        charindex(':', cel.Location) > 0 then left(cel.Location, charindex(':', cel.Location) - 1) 
        else cel.Location end as loc,
        ae.AgencyEventId, 
        ae.AgencyEventTypeCode + ' - ' + ae.AgencyEventTypeCodeDesc agencyeventtype,
        ae.AgencyEventSubtypeCode + ' - ' + ae.AgencyEventSubtypeCodeDesc AgencyEventSubtype, 
        ae.SubstatusCode
        from agencyevent ae,commonevent ce, commoneventlocation cel
        where ae.agencyeventid = '${Incident_ID}'and cel.CommonEventLocationId = ce.EventLocationId and ae.CommonEventId = ce.commoneventid`

        const result = await runQuery(query);
        await disconnectDB();

        const DB_location = result[0].loc;
        const DB_Incident_ID = result[0].AgencyEventId;
        const DB_Incident_type = result[0].agencyeventtype;
        const DB_IncidentSubtype = result[0].AgencyEventSubtype;

        return [DB_location, DB_Incident_ID, DB_Incident_type, DB_IncidentSubtype];
    }

    async GetUnitStatusDB(Unit_ID: string) {
        await connectDB()
        let query = `select Status,AssignedAgencyEventId from ActiveUnit where UnitId ='${Unit_ID}'`

        let result = await runQuery(query)
        await disconnectDB()
        let DB_statuscode = await result[0].Status;
        let DB_Incident_ID = await result[0].AssignedAgencyEventId;
        // console.log('DB STATUS CODE:',DB_statuscode)
        return [DB_statuscode, DB_Incident_ID]

    }

    async GetIncidentPriority(TypeCode: string, SubTypeCode: string) {
        await connectDB()
        let query = `select Priority from AgencyEventType where AgencyEventTypeCode='${TypeCode}' and AgencyEventSubtypeCode = '${SubTypeCode}'`

        let result = await runQuery(query)
        await disconnectDB()
        let DB_Priority = await result[0].Priority;

        // console.log('DB STATUS CODE:',DB_statuscode)
        return [DB_Priority]

    }

    async FindUnitByStatus(Status: number, DG: string, UnitType?: string, UnitId?: string) {
        // Status 0 = available
        try {
            // Connect to the database
            await connectDB();

            // Build the query dynamically based on optional parameters
            let query = `
            SELECT UnitId, DispatchGroup, Status, UnitType 
            FROM ActiveUnit 
            WHERE Status = ${Status} 
            AND DispatchGroup = '${DG}'`;

            if (UnitType) {
                query += ` AND UnitType = '${UnitType}'`;
            }

            if (UnitId) {
                query += ` AND UnitId = '${UnitId}'`;
            }

            // Run the query
            const result = await runQuery(query);

            // Disconnect from the database
            await disconnectDB();

            // Check if the result is empty
            if (!result || result.length === 0) {
                throw new Error(`No units found with Status = ${Status}, DispatchGroup = '${DG}', UnitType = '${UnitType}', UnitId = '${UnitId}'`);
            }

            // Extract the first row from the result
            const DB_UnitId = result[0].UnitId;
            const DB_UnitType = result[0].UnitType;

            // Log the results for debugging
            console.log(`Query Result: UnitId = ${DB_UnitId}, UnitType = ${DB_UnitType}`);

            // Return the results as an object
            return { UnitId: DB_UnitId, UnitType: DB_UnitType };
        } catch (error) {
            console.error('Error in FindUnitByStatus:', error);
            throw error; // Re-throw the error to handle it upstream
        } finally {
            // Ensure the database connection is closed even if an error occurs
            await disconnectDB();
        }
    }


    async getTypeSubtypeDB() {
        await connectDB()
        let query = `select AgencyEventTypeCode,AgencyEventTypeCodeDesc,AgencyEventSubtypeCode,AgencyEventSubtypeCodeDesc from AgencyEventType`

        let result = await runQuery(query)
        await disconnectDB()
        let IncidentType = await result.map(row => `${row.AgencyEventTypeCode} - ${row.AgencyEventTypeCodeDesc}`);
        let IncidenSubtype = await result.map(row => `${row.AgencyEventSubtypeCode} - ${row.AgencyEventSubtypeCodeDesc}`)
        return [IncidentType, IncidenSubtype]
    }
    async getIncidentDetails(IncidentID: string) {
        await connectDB()
        let query = `select 
        ae.Priority,
        ae.AgencyEventTypeCode,
        ae.AgencyEventTypeCodeDesc,
        ae.AgencyEventSubtypeCode,
        ae.AgencyEventSubtypeCodeDesc,
        cel.Location,
        ae.DispatchGroup from commoneventlocation cel,agencyevent ae,commonevent ce  
		where ae.agencyeventid = '${IncidentID}' 
		and cel.CommonEventLocationId = ce.EventLocationId 
		and ae.CommonEventId = ce.commoneventid`

        let result = await runQuery(query)
        await disconnectDB()
        let DB_Priority = await result[0].Priority;
        let DB_AgencyEventTypeCode = await result[0].AgencyEventTypeCode;
        let DB_AgencyEventTypeCodeDesc = await result[0].AgencyEventTypeCodeDesc;
        let DB_AgencyEventSubTypeCode = await result[0].AgencyEventSubtypeCode;
        let DB_AgencyEventSubTypeCodeDesc = await result[0].AgencyEventSubtypeCodeDesc;
        let DB_location = await result[0].Location
        let DB_DGroup = await result[0].DispatchGroup
        return [DB_Priority, DB_AgencyEventTypeCode, DB_AgencyEventTypeCodeDesc, DB_AgencyEventSubTypeCode,
            DB_AgencyEventSubTypeCodeDesc, DB_location, DB_DGroup]
    }
    async DBValidationForIncidentCounts(DGroup: string) {
        await connectDB()

        //let query = `select AgencyEventTypeCode,AgencyEventTypeCodeDesc,AgencyEventSubtypeCode,AgencyEventSubtypeCodeDesc from AgencyEventType`

        let query =`select count(*) as count from AgencyEvent where DispatchGroup ='${DGroup}'`

        let result = await runQuery(query)
        await disconnectDB()
        let DB_TotalCount = await result[0].count;
        return [DB_TotalCount]
    }


    async DBGetUnitAndIncidentData() {
        // Establish connection to the database
        await connectDB();

        try {
            // Define the SQL query
            const query = `
            SELECT TOP 1
    AU.[UnitId],
    US.UnitStatusDesc AS Status,
    AU.[StatusChangeTime],
    AU.[AssignedAgencyEventId],
    AU.[Beat],
    AU.[DispatchGroup],
    AU.[UnitType],
    AU.[Location],
    AE.[AgencyEventId],
    AE.[AgencyEventTypeCode],
    AE.[AgencyEventSubtypeCode],
    CAST(DATEDIFF(SECOND, AU.[StatusChangeTime], GETUTCDATE()) / 3600 AS VARCHAR(10))
        + ':' + RIGHT('0' + CAST((DATEDIFF(SECOND, AU.[StatusChangeTime], GETUTCDATE()) % 3600) / 60 AS VARCHAR(2)), 2)
        + ':' + RIGHT('0' + CAST(DATEDIFF(SECOND, AU.[StatusChangeTime], GETUTCDATE()) % 60 AS VARCHAR(2)), 2)
        AS TimeInStatus
FROM
    [sqldb-lmetprddispatch].[dbo].[ActiveUnit] AS AU
LEFT JOIN
    [sqldb-lmetprddispatch].[dbo].[AgencyEvent] AS AE
    ON AU.[AssignedAgencyEventId] = AE.[AgencyEventId]
INNER JOIN
    (
        SELECT
            Column0Value AS UnitStatusDesc,
            Column1Value AS UnitStatus
        FROM
            ParameterTableRow  
        WHERE
            TableName = 'UnitStatus'
            AND ConfigurationName = 'default'
    ) AS US
    ON AU.[Status] = US.UnitStatus`;

            // Execute the query
            const result = await runQuery(query);

            // Extract the first row of the result
            const DB_UnitId = result[0]?.UnitId || null;
            const DB_Status = result[0]?.Status || null;
            const DB_StatusChangeTime = result[0]?.StatusChangeTime || null;
            const DB_AssignedAgencyEventId = result[0]?.AssignedAgencyEventId || null;
            const DB_Beat = result[0]?.Beat || null;
            const DB_DispatchGroup = result[0]?.DispatchGroup || null;
            const DB_UnitType = result[0]?.UnitType || null;
            const DB_Location = result[0]?.Location || null;
            const DB_AgencyEventId = result[0]?.AgencyEventId || null;
            const DB_AgencyEventTypeCode = result[0]?.AgencyEventTypeCode || null;
            const DB_AgencyEventSubtypeCode = result[0]?.AgencyEventSubtypeCode || null;

            // Return the extracted data as an array
            return [
                DB_UnitId,
                DB_Status,
                DB_StatusChangeTime,
                DB_AssignedAgencyEventId,
                DB_Beat,
                DB_DispatchGroup,
                DB_UnitType,
                DB_Location,
                DB_AgencyEventId,
                DB_AgencyEventTypeCode,
                DB_AgencyEventSubtypeCode
            ];
        } catch (error) {
            console.error("Error querying the database:", error);
            throw error; // Re-throw the error for further handling if needed
        } finally {
            // Ensure the database connection is closed
            await disconnectDB();
        }
    }

    async FetchUnitDetailsDB(unitId: string) {
    await connectDB();

    //try {
      // --- Query 1: Main Unit Details ---
      const unitQuery = `
        SELECT
            -- General
            Location, UnitType, ExtendedUnitAttributes, Mileage, UnitGroupName,
            IsSharedCrew, LinkType, LinkedUnitId, LinkStatus, ChangeComment,
            -- Deployment
            AgencyId, DispatchGroup, VehicleId,
            -- Information
            ShiftStart, ShiftDuration,
            -- Response
            HasFailedToRespond,
            -- Contacts
            SpecialContact,
            -- Status
            DefaultAvailableStatus
        FROM [sqldb-lmetprddispatch].[dbo].[ActiveUnit] AS AU
        WHERE UnitId = '${unitId}'
      `;

      // --- Query 2: Equipment (1-to-many) ---
      const equipmentQuery = `
        SELECT 
            UnitId,
            EquipmentName,
            CustomData,
            EquipmentCount,
            VehicleId
        FROM [sqldb-lmetprddispatch].[dbo].[ActiveUnitEquipment]
        WHERE UnitId = '${unitId}'
      `;

      // --- Query 3: Devices (1-to-many) ---
      const deviceQuery = `
        SELECT 
            DeviceId, 
            DeviceTypeCode, 
            DeviceSubtypeCode
        FROM [sqldb-lmetprddispatch].[dbo].[ActiveUnitDevice]
        WHERE UnitId = '${unitId}'
      `;

      // Run all three queries in parallel
      const [unitResult, equipmentResult, deviceResult] = await Promise.all([
        runQuery(unitQuery),
        runQuery(equipmentQuery),
        runQuery(deviceQuery),
      ]);

      if (!unitResult || unitResult.length === 0) {
        throw new Error(`No ActiveUnit record found for UnitId = ${unitId}`);
      }
    //}
}
    async GetUnitsWithPersonnel()
    {
        await connectDB()
        let query =`SELECT TOP 1 
                    AUE.EmployeeID EmployeeID, 
                    AUE.UnitID UnitID, 
                    DE.Firstname FirstName, 
                    DE.LastName LastName
                 
                    FROM ActiveUnitEmployee AUE, DefinedEmployee DE
                    WHERE AUE.EmployeeId = DE.EmployeeId
                    ORDER BY NEWID()`

        let result = await runQuery(query)
        await disconnectDB()
        let DB_EmpID = await result[0].EmployeeID;
        let DB_UnitID = await result[0].UnitID;
        let DB_FirstName = await result[0].FirstName;
        let DB_LastName = await result[0].LastName
        // console.log('DB STATUS CODE:',DB_statuscode)
        return { DB_EmpID, DB_UnitID,DB_FirstName, DB_LastName }
        
    }


    //Function to get the count of number of events created with a particular type & subtype
    async getNumberofIncidentswithTypeSubtype(agencyEventTypeCode: string,agencyEventSubtypeCode: string)
    {
        await connectDB()
        let query =`SELECT COUNT(*) as count FROM AgencyEvent where AgencyEventTypeCode='${agencyEventTypeCode}' and AgencyEventSubtypeCode='${agencyEventSubtypeCode}'`
        let result = await runQuery(query)
        await disconnectDB()
        let numberofIncidents = await result[0].count;
        return numberofIncidents;
    }


    async getIncidentswithTypeSubtype(IncidentTypeCode: string,IncidentSubtypeCode: string)
    {
        await connectDB()
        let query =`select AgencyEventId from AgencyEvent where AgencyEventTypeCode='${IncidentTypeCode}' and AgencyEventSubtypeCode='${IncidentSubtypeCode}'`
        let result = await runQuery(query)
        await disconnectDB()
        // Collect all `AgencyEventId` values from the result
        let Incidents: string[] = result.map(row => row.AgencyEventId);
        return Incidents;
    }


    //ToDo - modify below query and results for unit details.
    /**
    *      @deprecated Use `FetchUnitDetails()` instead.
    */
    async GetUnitDetailsDB(unitID: string) {

        // Establish connection to the database
        await connectDB();

        try {
            // TODO - Define the SQL query
            const query = ``;

            // Execute the query
            const result = await runQuery(query);

            // Extract the results

            
            //==General==
            const DB_location = result[0]?.DB_location || null;                    
            const DB_unitType = result[0]?.DB_unitType || null; 
            const DB_unitAttributesCount = result[0]?.DB_unitAttributesCount || null; 
            const DB_milage = result[0]?.DB_milage || null; 
            const DB_unitGroupName = result[0]?.DB_unitGroupName || null; 
            const DB_unitMarkedForLogoff = result[0]?.DB_unitMarkedForLogoff || null; 
            const DB_sharedCrew = result[0]?.DB_sharedCrew || null; 
            const DB_linkType = result[0]?.DB_linkType || null; 
            const DB_linkedUnitID = result[0]?.DB_linkedUnitID || null; 
            const DB_linkStatus = result[0]?.DB_linkStatus || null; 

            //==Deployment==
            const DB_agency = result[0]?.DB_agency || null; 
            const DB_despatchGroup = result[0]?.DB_despatchGroup || null; 
            const DB_sector = result[0]?.DB_sector || null; 
            const DB_zone = result[0]?.DB_zone || null; 
            const DB_resourceGroup = result[0]?.DB_resourceGroup || null; 
            const DB_permanentDeploymentLocation = result[0]?.DB_permanentDeploymentLocation || null; 

            //==Vehicle==
            const DB_vehicleID = result[0]?.DB_vehicleID || null; 
            const DB_pagerID = result[0]?.DB_pagerID || null; 
            const DB_MDTID = result[0]?.DB_MDTID || null; 
            const DB_delayValue = result[0]?.DB_delayValue || null; 
            const DB_radioAlias = result[0]?.DB_radioAlias || null; 

            //TABLE ARRAY//
            const DB_equipmentName = result[0]?.DB_equipmentName || null; 
            const DB_equipmentType = result[0]?.DB_equipmentType || null; 
            const DB_quantity = result[0]?.DB_quantity || null; 

            //==Personnel==

            //TABLE ARRAY//
            const DB_employeeName = result[0]?.DB_employeeName || null; 
            const DB_employeeID = result[0]?.DB_employeeID || null; 
            const DB_airwaveRadio = result[0]?.DB_airwaveRadio || null; 
            const DB_primaryPersonnel = result[0]?.DB_primary || null; 

            //==Devices==
            //TABLE ARRAY//
            const DB_owner = result[0]?.DB_owner || null; 
            const DB_device = result[0]?.DB_device || null; 
            const DB_type = result[0]?.DB_type || null; 
            const DB_subtype = result[0]?.DB_subtype || null; 
            const DB_upValue = result[0]?.DB_upValue || null; 
            const DB_trackable = result[0]?.DB_trackable || null; 
            const DB_primaryDevice = result[0]?.DB_primary || null; 

            //==Availability==
            const DB_availableStatus = result[0]?.DB_availableStatus || null; 
            const DB_defaultAvailability = result[0]?.DB_defaultAvailability || null; 
            const DB_availableOnIncident = result[0]?.DB_availableOnIncident || null; 
            const DB_despatchByVoiceCheckbox = result[0]?.DB_despatchByVoiceCheckbox || null; 
            const DB_despatchWarningActive = result[0]?.DB_despatchWarningActive || null; 
            const DB_availableForRecommend = result[0]?.DB_availableForRecommend || null; 
            const DB_availabilityComment = result[0]?.DB_availabilityComment || null; 
            const DB_availabilityMessage = result[0]?.DB_availabilityMessage || null; 

            //==Contacts==
            const DB_specialContact = result[0]?.DB_specialContact || null; 

            //==Response==
            const DB_unitFailedToRespond = result[0]?.DB_unitFailedToRespond || null; 

            //==Information==
            const DB_startOfShift = result[0]?.DB_startOfShift || null; 
            const DB_shiftLength = result[0]?.DB_shiftLength || null; 

            
           

            // Return the extracted data as an array
            return [
            DB_location,
            DB_unitType,
            DB_unitAttributesCount,
            DB_milage,
            DB_unitGroupName,
            DB_unitMarkedForLogoff,
            DB_sharedCrew,
            DB_linkType,
            DB_linkedUnitID,
            DB_linkStatus,
            DB_agency,
            DB_despatchGroup,
            DB_sector,
            DB_zone,
            DB_resourceGroup,
            DB_permanentDeploymentLocation,
            DB_vehicleID,
            DB_pagerID,
            DB_MDTID,
            DB_delayValue,
            DB_radioAlias,
            DB_equipmentName,
            DB_equipmentType,
            DB_quantity,
            DB_employeeName,
            DB_employeeID,
            DB_airwaveRadio,
            DB_primaryPersonnel,
            DB_owner,
            DB_device,
            DB_type,
            DB_subtype,
            DB_upValue,
            DB_trackable,
            DB_primaryDevice,
            DB_availableStatus,
            DB_defaultAvailability,
            DB_availableOnIncident,
            DB_despatchByVoiceCheckbox,
            DB_despatchWarningActive,
            DB_availableForRecommend,
            DB_availabilityComment,
            DB_availabilityMessage,
            DB_specialContact,
            DB_unitFailedToRespond,
            DB_startOfShift,
            DB_shiftLength
            ];
        } catch (error) {
            console.error("Error querying the database:", error);
            throw error; // Re-throw the error for further handling if needed
        } finally {
            // Ensure the database connection is closed
            await disconnectDB();
        }

    }

}

export { DatabaseValidations }