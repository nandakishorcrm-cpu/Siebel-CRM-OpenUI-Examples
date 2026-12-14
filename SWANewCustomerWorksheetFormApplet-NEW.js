var sCPMemberId: String		= "";

function CreateCompDec()
{
	// TheApplication().RaiseErrorText("This method not yet implemented!");
	
	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method (event in this case) is
	//	to pull data from the applet and forward it to a
	//	business service method for processing
	//
	// AUTHORSHIP
	//	Name - David Capps (DTC)
	//	Date - 22-SEP-2010
	//
	// MODIFICATIONS
	//	Date		By Whom		Purpose
	//	-----------	-----------	-----------------------------
	//	22-SEP-2010	DTC			Initial development
	//
	/////////////////////////////////////////////////////////
	
	try
	{

		// Allocate Constants
		var METHOD_NAME	= "CreateCompDec";
		
		// Allocate Variables
		var bReturn			= ContinueOperation;
		var sErrText		= "";
		var sErrCode		= "";
		
		var sId: String		= "";

		// allocate / initialize local variable(s)
		var oBS								= null;
		var inpPS							= null;
		var outPS							= null;
		
		var sCompPassMemberId: String		= "";
		var sCompDecMemberId: String		= "";
		var sCompStatus: String				= "";
		
		// FIRST, save the current record
		this.BusComp().WriteRecord;
		
		// initialize the property sets		
		inpPS = TheApplication().NewPropertySet();
		outPS = TheApplication().NewPropertySet();
	
		// read data from applet buscomp and load into string variables
		with ( this.BusComp() )
		{
			sCompDecMemberId				= GetFieldValue("Member Id");
			sCompPassMemberId				= GetFieldValue("CP Member Id");
			sCompStatus						= GetFieldValue("Member Status");
		}

		// 12/26/2013 Arpan: Added this check to prevent a Member from assigning themselves as their companion for JIRA RR-1763
		if (this.BusComp().GetFieldValue("Member Id") != this.BusComp().GetFieldValue("CP Member Id"))
		{
			// 12/26/2013 Arpan: Added this check to prevent a Member from assigning Closed OR Merged accounts as their companion for JIRA RR-1760
			if (sCompStatus == "Closed - SWA Generated" || sCompStatus == "Closed - Member Generated" || sCompStatus == "Merged" || sCompStatus == "Merged - SWA Generated"  )
			{
				TheApplication().RaiseErrorText("Customer/Member in Closed or Merged status cannot be declared as Companion");
			}
			else
			{
				// copy string variable data to input property set
				with ( inpPS )
				{
					SetProperty ( "CompDecMemberId", sCompDecMemberId );
					SetProperty ( "CompPassMemberId", sCompPassMemberId );
				}
		
				// initialize enrollment business service
				oBS 		= TheApplication().GetService("SWA New Customer Worksheet");
				
				// execute method to create contact record
				oBS.InvokeMethod("CreateCompDec", inpPS, outPS);
				/*
				// ensure we received a non-null new contact id, if so, then...
				if ( outPS.GetProperty ( "CompDecId" ) != "" )
				{
					// update existing record and refresh it
					with ( this.BusComp() )
					{
						SetFieldValue ( "Comp Dec Id" , outPS.GetProperty ( "CompDecId" ) );
						WriteRecord();
						
						sId	= GetFieldValue ( "Id" );
						ClearToQuery();
						SetSearchExpr ( "[Id] = '" + sId + "'" );
						ExecuteQuery (ForwardOnly);
						FirstRecord();
						
					}		
				}
				*/
			}
		}	
		else
		{
			TheApplication().RaiseErrorText("Members cannot declare themselves as Companion. Please pick the correct record and retry");
		}
	}

	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
			
	} // end catch
	
	finally
	{
		// release object(s)
		inpPS 				= null;
		outPS 				= null;
		oBS 				= null;
		
	} // end finally

	// return	
	return ( bReturn );	
	
}

function CreateContact()
{
	try
	{
		// Allocate Constants
		var METHOD_NAME	= "CreateContact";
		var BS_NAME_DATA_CLEANSING = "Data Cleansing";
		
		// Allocate Variables
		var bReturn		= ContinueOperation;
		var sErrText	= "";
		var sErrCode	= "";

		// allocate / initialize local variable(s)
		var oBS								= null;
		var inpPS							= null;
		var outPS							= null;
		var oBS_DC							= null;
		var inpPS_DC						= null;
		var inpPSChild_DC					= null;
		var outPS_DC						= null;
		var outPSChild_DC					= null;
		
		var sFirstName: String				= "";
		var sLastName: String				= "";
		var sMiddleName: String				= "";
		var sRedressNumber: String			= "";
		var sTravelerNumber: String			= "";
		var sEmailAddress: String			= "";
		var sEmailAddressUseType: String	= "";
		var sPhoneNumber: String			= "";
		var sPhoneNumberUseType: String		= "";
		var sStreetAddress: String			= "";
		var sCompanyName: String			= "";
		var sAddressType: String			= "";
		var sCity: String					= "";
		var sState: String					= "";
		var sProvince: String				= "";
		var sPostalCode: String				= "";
		var sCountry: String				= "";
		var sAccountType: String			= "";
		var sBirthDate: String				= "";
		var sAddressName: String			= "";
		var sGender: String					= "";
		var sMemberCustomerNumber: String	= "";
		var sCalcDoNotStandardize: String	= "";
		
		var sAddrDesigCode: String			= "";
		var sAddrAptNum: String				= "";

		var sStreetAddress_C: String		= "";
		var sCity_C: String					= "";
		var sState_C: String				= "";
		var sProvince_C: String             = "";
		var sPostalCode_C: String			= "";
		var sAddrDesigCode_C: String		= "";
		var sAddrAptNum_C: String			= "";
		
		var sId: String						= "";
				
		// FIRST, save the current record
		this.BusComp().WriteRecord;
		
		// initialize flag
		TheApplication().SetProfileAttr("CompanionFound", "N");
				
		// initialize the property sets		
		inpPS = TheApplication().NewPropertySet();
		outPS = TheApplication().NewPropertySet();	
	
		// read data from applet buscomp and load into string variables
		with ( this.BusComp() )
		{
			sFirstName						= GetFieldValue("First Name");
			sMiddleName						= GetFieldValue("Middle Name");
			sLastName						= GetFieldValue("Last Name");
			sRedressNumber					= GetFieldValue("Redress Number");
			sTravelerNumber					= GetFieldValue("Traveler Number");
			sEmailAddress					= GetFieldValue("Email Address");
			sEmailAddressUseType			= GetFieldValue("Email Address Use Type");
			sPhoneNumber					= GetFieldValue("Phone Number");
			sPhoneNumberUseType				= GetFieldValue("Phone Number Use Type");
			sStreetAddress					= GetFieldValue("Street Address");
			sCompanyName					= GetFieldValue("Company Name");
			sAddressType					= GetFieldValue("Address Type");
			sCity							= GetFieldValue("City");
			sState							= GetFieldValue("State");
			sProvince						= GetFieldValue("Province");
			sPostalCode						= GetFieldValue("Postal Code");
			sCountry						= GetFieldValue("Country");
			sAccountType					= GetFieldValue("Account Type");
			sBirthDate						= GetFieldValue("Birth Date");
			sAddressName					= GetFieldValue("SWA Calc Address Name");
			sGender							= GetFieldValue("M/F");
			sMemberCustomerNumber			= GetFieldValue("Member Customer Number");
			sCalcDoNotStandardize			= GetFieldValue("Calc Do Not Standardize");
			
			sAddrDesigCode					= GetFieldValue("Address Designator Code");
			sAddrAptNum						= GetFieldValue("Apartment Number");			
		}
		
		// 05/23/13 Shantan: Extracting country code for cleansing purpose
		var sCountryCode:String				= "";
		var oBC_Pick 						= null;
		oBC_Pick 							= this.BusComp().GetPicklistBusComp("Country");
	
		with (oBC_Pick)
		{
			SetViewMode(AllView);
			ActivateField("Description");
			ClearToQuery();
			SetSearchSpec("Value", sCountry);
         	ExecuteQuery(ForwardOnly);
      		if(oBC_Pick.FirstRecord())
      		{	
      			sCountryCode				= GetFieldValue("Description");
      			
      		}
      	}      
		// copy string variable data to input property set
		with ( inpPS )
		{
			//SetProperty (
			SetProperty ( "FirstName", sFirstName );
			SetProperty ( "MiddleName", sMiddleName );
			SetProperty ( "LastName", sLastName );
			SetProperty ( "RedressNumber", sRedressNumber );
			SetProperty ( "TravelerNumber", sTravelerNumber );
			SetProperty ( "EmailAddress", sEmailAddress );
			SetProperty ( "EmailAddressUseType", sEmailAddressUseType );
			SetProperty ( "PhoneNumber", sPhoneNumber );
			SetProperty ( "PhoneNumberUseType", sPhoneNumberUseType );
			SetProperty ( "StreetAddress", sStreetAddress );
			SetProperty ( "CompanyName", sCompanyName );
			SetProperty ( "AddressType", sAddressType );
			SetProperty ( "City", sCity );
			SetProperty ( "State", sState );
			SetProperty ( "Province", sProvince );
			SetProperty ( "PostalCode", sPostalCode );
			SetProperty ( "Country", sCountryCode );	// Sravan 02/12/2014: JIRA# 1756
			SetProperty ( "AccountType", sAccountType );
			SetProperty ( "BirthDate", sBirthDate );
			SetProperty ( "AddressName", sAddressName );
			SetProperty ( "Gender", sGender );
			SetProperty ( "MemberCustomerNumber", sMemberCustomerNumber );
			SetProperty ( "DoNotStandardize", sCalcDoNotStandardize );			
			SetProperty ( "AddressDesignatorCode", sAddrDesigCode );
			SetProperty ( "ApartmentNumber", sAddrAptNum );	
		}

		// ---------------------------------------------
		// CLEANSE ADDRESS FIRST
		// ---------------------------------------------

		if ( sCalcDoNotStandardize != "Y" )
		{
			if ( sMemberCustomerNumber == "" )
			{	
		
				// initialize property sets
				inpPS_DC 		= TheApplication().NewPropertySet();
				inpPSChild_DC 	= TheApplication().NewPropertySet();
				outPS_DC 		= TheApplication().NewPropertySet();
			
				// build appropriate property set heirarchy
				with (inpPSChild_DC)
				{
					SetType ("Input Field Values");
					SetProperty ("Street Address", sStreetAddress);
					SetProperty ("Street Address 2", "");
					SetProperty ("City", sCity);
					SetProperty ("State", sState);
					//05/17/2013 Shantan addded province field for cleansing
					SetProperty ("Province", sProvince);
					SetProperty ("Postal Code", sPostalCode);
					SetProperty ("SWALY Country Code", sCountryCode);
					SetProperty ("SWA Address Designator Code", sAddrDesigCode);
					SetProperty ("SWA Apartment Number", sAddrAptNum);	
				}
		
				with (inpPS_DC)
				{	
					SetProperty("BusComp Name", "CUT Address");
					AddChild(inpPSChild_DC);
				}
				
				// initialize data cleansing business service
				oBS_DC 			= TheApplication().GetService( BS_NAME_DATA_CLEANSING );
				
				// execute appropriate method to cleanse address
				oBS_DC.InvokeMethod("Parse", inpPS_DC, outPS_DC);
		
				// ensure the output is acceptable, if so, then...
				if (outPS_DC.GetChildCount() > 0)
				{
					// read data from output property set into local string variables
					outPSChild_DC = outPS_DC.GetChild(0);
					with (outPSChild_DC)
					{
						sStreetAddress_C = GetProperty("Street Address");
						sCity_C = GetProperty("City");
						sState_C = GetProperty("State");
						//05/17/2013 Shantan addded province field to get cleansed data
						sProvince_C = GetProperty("Province");
						sPostalCode_C = GetProperty("Postal Code");
						sAddrDesigCode_C = GetProperty("SWA Address Designator Code");
						sAddrAptNum_C = GetProperty("SWA Apartment Number");
					}
			
					// copy local string variables to other local string variables,
					// in effect, overwriting the original values
					sStreetAddress					= sStreetAddress_C;
					sCity							= sCity_C;
					sState							= sState_C;
					//05/17/2013 Shantan addded province field to store cleansed data in local string variable
					sProvince						= sProvince_C;
					sPostalCode						= sPostalCode_C;
					sAddrDesigCode					= sAddrDesigCode_C;
					sAddrAptNum						= sAddrAptNum_C;
			
					// update the current record with the new values
					with ( this.BusComp() )
					{	
						SetFieldValue("Street Address", sStreetAddress);
						SetFieldValue("City", sCity);
						////05/17/2013 Shantan addded province field to set cleansed data
						if(sCountry =="USA")
						{
						SetFieldValue("State", sState);
						}
						else
						{
						SetFieldValue("Province", sProvince);
						}
						SetFieldValue("Postal Code", sPostalCode);
						SetFieldValue("Address Designator Code", sAddrDesigCode);
						SetFieldValue("Apartment Number", sAddrAptNum);
						WriteRecord();
						sAddressName = GetFieldValue("SWA Calc Address Name");
					}
					
					// refresh input property set with cleansed values from the updated & saved record
					with ( inpPS )
					{
						
						//SetProperty (
						SetProperty ( "StreetAddress", sStreetAddress );
						SetProperty ( "City", sCity );
						SetProperty ( "State", sState );
						SetProperty ( "Province", sProvince );						
						SetProperty ( "PostalCode", sPostalCode );
						SetProperty ( "AddressDesignatorCode", sAddrDesigCode );
						SetProperty ( "ApartmentNumber", sAddrAptNum );	
						SetProperty ( "AddressName", sAddressName );
					}
					
				}
			}
		}
				
		// initialize enrollment business service		
		oBS 		= TheApplication().GetService("SWA New Customer Worksheet");		
		// execute method to create contact record
		oBS.InvokeMethod("CreateContact", inpPS, outPS);	
		
		// ensure we received a non-null new contact id, if so, then...
		if ( outPS.GetProperty ( "ContactId" ) != "" )
		{
			// update flag
			TheApplication().SetProfileAttr("CompanionFound", "Y");
		
			// update existing record and refresh it
			with ( this.BusComp() )
			{
				SetFieldValue ( "Initial Contact Id" , outPS.GetProperty ( "ContactId" ) );
				
				if ( sMemberCustomerNumber != "" )
				{
					SetFieldValue ( "Final Contact Id" , outPS.GetProperty ( "ContactId" ) );
				}
				
				WriteRecord();
				
				sId	= GetFieldValue ( "Id" );
				ClearToQuery();
				SetSearchExpr ( "[Id] = '" + sId + "'" );
				ExecuteQuery (ForwardOnly);
				FirstRecord();

				if ( sMemberCustomerNumber != "" )
				{
					InvokeMethod ("FindMember");
				}

			}
			
		}
		else
		{			
			// set flag to keep browser script WriteRecord from firing
			bReturn = CancelOperation;
		}
		
	}

	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
			
	} // end catch
	
	finally
	{
		// release object(s)
		oBS_DC				= null;
		inpPS_DC			= null;
		inpPSChild_DC		= null;
		outPS_DC			= null;
		outPSChild_DC		= null;
		inpPS 				= null;
		outPS 				= null;
		oBS 				= null;
		oBC_Pick			= null;
		
	} // end finally

	// return	
	return ( bReturn );
		
}

function CreateCorporate()
{

	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method (event in this case) is
	//	to create a corporate account with in Siebel.
	// AUTHORSHIP
	//	Name - Vinay Poola 
	//  Date - 05/03/2018
	//  JIRA - LOY- 2424
	/////////////////////////////////////////////////////////
	
	try
	{

		// Allocate Constants
		var METHOD_NAME	= "CreateCustomerMember";
		
		// Allocate Variables
		var bReturn			= ContinueOperation;
		var sErrText		= "";
		var sErrCode		= "";
		
		var sId: String		= "";

		// allocate / initialize local variable(s)
		var oBS								= null;
		var inpPS							= null;
		var outPS							= null;
		
		var sInitialContactId: String		= "";
		var sFinalContactId: String			= "";
		var sAccountType: String			= "";
		var sBirthDate: String				= "";
		
		var sNewMemberId: String			= "";
		var sNewMemberNumber: String		= "";
		var sNewMemberName: String			= "";
		var sNewMemberAcctType: String		= "";
		
		// FIRST, save the current record
		this.BusComp().WriteRecord;
		
		// initialize the property sets		
		inpPS = TheApplication().NewPropertySet();
		outPS = TheApplication().NewPropertySet();
	
		// read data from applet buscomp and load into string variables
		with ( this.BusComp() )
		{
			sInitialContactId				= GetFieldValue("Initial Contact Id");
			sFinalContactId					= GetFieldValue("Final Contact Id");
			sAccountType					= GetFieldValue("Account Type");
			sBirthDate						= GetFieldValue("Birth Date");
		}
	
		// copy string variable data to input property set
		with ( inpPS )
		{
			if ( sFinalContactId != "" )
			{
				SetProperty ( "ContactId", sFinalContactId );
			}
			else
			{
				SetProperty ( "ContactId", sInitialContactId );
			}
			//SetProperty ( "AccountType", sAccountType );
			SetProperty ( "AccountType", "M" );//DEFAULTED TO M
			SetProperty ( "BirthDate", sBirthDate );
		}
	
		// initialize enrollment business service
		oBS 		= TheApplication().GetService("SWA New Customer Worksheet");
		
		// execute method to create contact record
		oBS.InvokeMethod("CreateMember", inpPS, outPS);
		
		sNewMemberId 		= outPS.GetProperty ( "MemberId" );
		sNewMemberNumber 	= outPS.GetProperty ( "MemberNumber" );
		sNewMemberName 		= outPS.GetProperty ( "MemberName" );
		sNewMemberAcctType 	= outPS.GetProperty ( "MemberAcctType" );
		
		// ensure we received a non-null new contact id, if so, then...
		if ( sNewMemberId != "" )
		{
		    //Added the below code to convert the member type from Individual to Corporate
		    var mBO = TheApplication().GetBusObject("Contact");
		    var mBC = mBO.GetBusComp("SWALOYUKCustomer");
            with (mBC)
			     {
			        SetViewMode(AllView);
  			        ActivateField("Member Number");
					ActivateField("Member Type");
			        ClearToQuery();
			        SetSearchSpec("Member Number", sNewMemberNumber);
			        ExecuteQuery(ForwardOnly);
			        if (FirstRecord())
			        {
			         SetFieldValue("Member Type", "Corporate");
			         WriteRecord();
			        }
			      }//end with (mBC)

			// update existing record and refresh it
			with ( this.BusComp() )
			{
				SetFieldValue ( "Member Id", sNewMemberId );
				
				//SetFieldValue ( "Member Id", sNewMemberId );
				//SetFieldValue ( "Member Id", sNewMemberId );
				//SetFieldValue ( "Member Id", sNewMemberId );
				
				WriteRecord();
				
				sId = GetFieldValue ("Id");
				ClearToQuery();
				SetSearchExpr("[Id] = '" + sId + "'");
				ExecuteQuery(ForwardOnly);
				FirstRecord();
			}
		}	
		

			
	}

	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
		
	} // end catch
	
	finally
	{
		// release object(s)
		inpPS 				= null;
		outPS 				= null;
		oBS 				= null;
		mBC  = null;
		mBO = null;
		
	} // end finally

	// return	
	return ( bReturn );
}

function CreateCustomerMember(buttonAccountType)
{

	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method (event in this case) is
	//	to pull data from the applet and forward it to a
	//	business service method for processing
	//
	// AUTHORSHIP
	//	Name - David Capps (DTC)
	//	Date - 16-AUG-2010
	//
	// MODIFICATIONS
	//	Date		By Whom		Purpose
	//	-----------	-----------	-----------------------------
	//	16-AUG-2010	DTC			Initial development
	//
	/////////////////////////////////////////////////////////
	
	try
	{

		// Allocate Constants
		var METHOD_NAME	= "CreateCustomerMember";
		
		// Allocate Variables
		var bReturn			= ContinueOperation;
		var sErrText		= "";
		var sErrCode		= "";
		
		var sId: String		= "";

		// allocate / initialize local variable(s)
		var oBS								= null;
		var inpPS							= null;
		var outPS							= null;
		
		var sInitialContactId: String		= "";
		var sFinalContactId: String			= "";
		var sAccountType: String			= "";
		var sBirthDate: String				= "";
		
		var sNewMemberId: String			= "";
		var sNewMemberNumber: String		= "";
		var sNewMemberName: String			= "";
		var sNewMemberAcctType: String		= "";
		
		// FIRST, save the current record
		this.BusComp().WriteRecord;
		
		// initialize the property sets		
		inpPS = TheApplication().NewPropertySet();
		outPS = TheApplication().NewPropertySet();
	
		// read data from applet buscomp and load into string variables
		with ( this.BusComp() )
		{
			sInitialContactId				= GetFieldValue("Initial Contact Id");
			sFinalContactId					= GetFieldValue("Final Contact Id");
			sAccountType					= GetFieldValue("Account Type");
			sBirthDate						= GetFieldValue("Birth Date");
		}
	
		// copy string variable data to input property set
		with ( inpPS )
		{
			if ( sFinalContactId != "" )
			{
				SetProperty ( "ContactId", sFinalContactId );
			}
			else
			{
				SetProperty ( "ContactId", sInitialContactId );
			}
			//SetProperty ( "AccountType", sAccountType );
			SetProperty ( "AccountType", buttonAccountType );
			SetProperty ( "BirthDate", sBirthDate );
		}
	
		// initialize enrollment business service
		oBS 		= TheApplication().GetService("SWA New Customer Worksheet");
		
		// execute method to create contact record
		oBS.InvokeMethod("CreateMember", inpPS, outPS);
		
		sNewMemberId 		= outPS.GetProperty ( "MemberId" );
		sNewMemberNumber 	= outPS.GetProperty ( "MemberNumber" );
		sNewMemberName 		= outPS.GetProperty ( "MemberName" );
		sNewMemberAcctType 	= outPS.GetProperty ( "MemberAcctType" );
		
		// ensure we received a non-null new contact id, if so, then...
		if ( sNewMemberId != "" )
		{
			// update existing record and refresh it
			with ( this.BusComp() )
			{
				SetFieldValue ( "Member Id", sNewMemberId );
				
				//SetFieldValue ( "Member Id", sNewMemberId );
				//SetFieldValue ( "Member Id", sNewMemberId );
				//SetFieldValue ( "Member Id", sNewMemberId );
				
				WriteRecord();
				
				sId = GetFieldValue ("Id");
				ClearToQuery();
				SetSearchExpr("[Id] = '" + sId + "'");
				ExecuteQuery(ForwardOnly);
				FirstRecord();
			}
		}		
	}

	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
		
	} // end catch
	
	finally
	{
		// release object(s)
		inpPS 				= null;
		outPS 				= null;
		oBS 				= null;
		
	} // end finally

	// return	
	return ( bReturn );
	
}

function ResetForNew()
{

	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method is to clear the current
	//	record of any data that references new/existing
	//	Contact and/or Member data
	//
	// AUTHORSHIP
	//	Name - David Capps (DTC)
	//	Date - 17-AUG-2010
	//
	// MODIFICATIONS
	//	Date		By Whom		Purpose
	//	-----------	-----------	-----------------------------
	//	17-AUG-2010	DTC			Initial development
	//
	/////////////////////////////////////////////////////////
		
	try
	{

		// Allocate Constants
		var METHOD_NAME			= "ResetForNew";
		var VM_ALL_VIEW			= 3;
	
		// Allocate Variables
		var bReturn				= ContinueOperation;
		var sErrText			= "";
		var sErrCode			= "";
		var sId					= "";
		var bcContact			= null;
		var sSrchExpr			= "";
		var bRecFound_Contact	= false;
		

		// FIRST, save the current record
		this.BusComp().WriteRecord;
		
		// update the current record with the new values
		with ( this.BusComp() )
		{	
			SetFieldValue("Initial Contact Id", "");
			SetFieldValue("Final Contact Id", "");
			SetFieldValue("Member Id", "");
			WriteRecord();

			sId	= GetFieldValue ( "Id" );
			ClearToQuery();
			SetSearchExpr ( "[Id] = '" + sId + "'" );
			ExecuteQuery (ForwardBackward);
			FirstRecord();			
		}
		
		// get access to Contact BC above
		bcContact = this.BusComp().BusObject().GetBusComp("Contact");
		
		// clear the current records from the query
		with ( bcContact )
		{		
			// ActivateField(s)
			ActivateField ("Id");
			
			// Set View Mode
			SetViewMode ( VM_ALL_VIEW );

			// Clear to query
			ClearToQuery();
		
			// build search expression
			sSrchExpr = "[Id] = '" + "ZZZ" + "'";
				
			// Set Search Expression
			SetSearchExpr ( sSrchExpr );
			
			// Execute Query
			ExecuteQuery ( ForwardBackward );
			
			// Move to first record
			bRecFound_Contact = FirstRecord();	
		}
		
	}

	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
		
	} // end catch
	
	finally
	{
		// destroy object(s)
		bcContact = null;

	} // end finally

	// return	
	return ( bReturn );

}

function WebApplet_InvokeMethod (MethodName)
{

	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method (event in this case) is
	//	to perform actions after other methods have been
	//  executed
	//
	// AUTHORSHIP
	//	Name - David Capps (DTC)
	//	Date - 22-SEP-2010
	//
	// MODIFICATIONS
	//	Date		By Whom		Purpose
	//	-----------	-----------	-----------------------------
	//	22-SEP-2010	DTC			Initial development
	//
	/////////////////////////////////////////////////////////
	
	// Allocate Constants
	var METHOD_NAME	= "WebApplet_InvokeMethod";
	var VM_ALL_VIEW	= 3;
	
	// Allocate Variables
	var bReturn		= CancelOperation;
	var sErrText	= "";
	var sErrCode	= "";
	
	var oBC_Pick	= null;
	
	try
	{
	
		// allocate / initialize local variable(s)
		var bReturnVal	= ContinueOperation;
		
		// switch based on name of method being invoked...
		switch ( MethodName )
		{
			case "NewRecord":
				
				// retrieve profile attribute (if necessary)
				if ( sCPMemberId == "" )
					sCPMemberId = TheApplication().GetProfileAttr ("CPMemberId");
				
				// initialize new record field value (if necessary)
				if ( sCPMemberId != "" )
				{
			   		oBC_Pick = this.BusComp().GetPicklistBusComp("CP Member Id");
				
					with ( oBC_Pick )
					{
						ActivateField("Id");
						ActivateField("Name");
						ActivateField("Member Number");
						SetViewMode(VM_ALL_VIEW);
						ClearToQuery();
						SetSearchSpec("Id", sCPMemberId);
						ExecuteQuery(ForwardOnly);
						if (FirstRecord())
							Pick();
			   		}
			   		
			   		// clear profile attribute
			   		TheApplication().SetProfileAttr ("CPMemberId", "");
			   	}				
				
				break;
				
			case "DeleteRecord":

				// forces BC to refresh after a record is deleted
				//this.InvokeMethod("RefreshBusComp");
				this.BusComp().ClearToQuery();
				this.BusComp().ExecuteQuery(ForwardBackward);

				break;
				
			default: 
				// do nothing
		}

	}
	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		/*TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );*/
		
		// throw error
		throw ( e );
		
	} // end catch
	
	finally
	{
		oBC_Pick = null;
		
	} // end finally

	// return	
	return ( bReturnVal );
	
}

function WebApplet_PreInvokeMethod (MethodName)
{

	/////////////////////////////////////////////////////////
	//
	// OVERVIEW
	//	The purpose of this method (event in this case) is
	//	to delegate responsibility to one or more custom
	//	method implementations
	//
	// AUTHORSHIP
	//	Name - David Capps (DTC)
	//	Date - 10-AUG-2010
	//
	// MODIFICATIONS
	//	Date		By Whom		Purpose
	//	-----------	-----------	-----------------------------
	//	10-AUG-2010	DTC			Initial development
	//	20-APR-2012 VVUBBARA	Defect Fix as per JIRA # RR 1084. 
	/////////////////////////////////////////////////////////
	
	// Allocate Constants
	var METHOD_NAME	= "WebApplet_PreInvokeMethod";
	
	// Allocate Variables
	var bReturn		= CancelOperation;
	var sErrText	= "";
	var sErrCode	= "";
	
	try
	{
	
		// allocate / initialize local variable(s)
		var bReturnVal	= ContinueOperation;
		
		// switch based on name of method being invoked...
		switch ( MethodName )
		{

			case "CreateContact":
			
				CreateContact();
				bReturnVal = CancelOperation;
				break;
				
			case "CreateMember":
				
				CreateCustomerMember("M");
				bReturnVal = CancelOperation;
				break;

			case "CreateCustomer":
				
				CreateCustomerMember("C");
				bReturnVal = CancelOperation;
				break;

			case "CreateCompDec":
				
				CreateCompDec();
				bReturnVal = CancelOperation;
				break;

			case "ResetForNew":
				
				ResetForNew();
				bReturnVal = CancelOperation;
				break;

			case "CreateCorporate":
				
				CreateCorporate();
				bReturnVal = CancelOperation;
				break;

			default: 
				// do nothing
		}

	}
	catch ( e )
	{

		// retrieve exception information
		sErrText = e.errText;
		sErrCode = e.errCode;
	
		// raise error	
		TheApplication().RaiseErrorText ( "An exception occurred in the '" 
						+ METHOD_NAME + "' method of the '" 
						+ this.Name() + "' object. " + "ERROR: " 
						+ sErrText + " (" + sErrCode + ") " 
						+ "STACK: " + e.toString() );
		
		// throw error
		throw ( e );
		
	} // end catch
	
	finally
	{
		// do nothing
		
	} // end finally

	// return	
	return ( bReturnVal );

}
