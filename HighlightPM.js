/* LOY 2600 Highlight Tier Control 
   Version 1.0: 12/22/2017 Shantan Polepally*/
//LOY-3845: 11/14/2108 Bhanu: Highlight Birthday Date and Companion Pass
if (typeof (SiebelAppFacade.HighlightPM) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.HighlightPM");
    // Module with its dependencies
    define("siebel/custom/HighlightPM", ["siebel/pmodel"], function () {
        SiebelAppFacade.HighlightPM = (function () {
            function HighlightPM(proxy) {
                SiebelAppFacade.HighlightPM.superclass.constructor.call(this, proxy);
            }

            SiebelJS.Extend(HighlightPM, SiebelAppFacade.PresentationModel);

            HighlightPM.prototype.Init = function () {
                SiebelAppFacade.HighlightPM.superclass.Init.call(this);
                this.AddProperty("HighlightTierRelatedField", "");
				this.AddProperty("HighlightBirthdayField", "");
				this.AddProperty("HighlightCompanionField", "");
                this.AddMethod("ShowSelection", SelectionChange, { sequence: false, scope: this });
                this.AddMethod("FieldChange", OnFieldChange, { sequence: false, scope: this });
				this.AddMethod( "InvokeMethod", PreInvokeMethod, { sequence : true, scope : this } );
            };

           function SelectionChange() {
                var controls = this.Get("GetControls");
                var tiercontrol = controls["Tier"];
				var birthcontrol = controls["Date of Birth"];
				var companioncontrol = controls["Companion Pass"];
				var tiervalue = this.ExecuteMethod("GetFieldValue", tiercontrol);
				var birthvalue = this.ExecuteMethod("GetFieldValue", birthcontrol);
				var companionvalue = this.ExecuteMethod("GetFieldValue", companioncontrol);
                this.SetProperty("HighlightTierRelatedField", (tiervalue ? true : false));
				this.SetProperty("HighlightBirthdayField", (birthvalue ? true : false));
				this.SetProperty("HighlightCompanionField", (companionvalue ? true : false));
            }

            function OnFieldChange(tiercontrol, tiervalue) {
                if (tiercontrol.GetName() === "Tier") {
                    this.SetProperty("HighlightTierRelatedField", (tiervalue ? true : false));
                }
            }
             
			   function OnFieldChange(birthcontrol, birthvalue) {
                if (birthcontrol.GetName() === "Date of Birth") {
                    this.SetProperty("HighlightBirthdayField", (birthvalue ? true : false));
                }
            }
			
			  function OnFieldChange(companioncontrol, companionvalue) {
                if (companioncontrol.GetName() === "Companion Pass") {
                    this.SetProperty("HighlightCompanionField", (companionvalue ? true : false));
                }
            }
		//Sanjana 11/14/2018 : Added below code for LOY-3855
			function PreInvokeMethod(methodName, psInputArgs, lp, returnStructure)
			{
				try
				{
					if(methodName === 'ReactivatePoints')
					{
										
						   var BC = this.Get("GetBusComp");
						   var sMemberId = BC.GetFieldValue("Id");
						   var sMemberNum = BC.GetFieldValue("Member Number");
						   var service = SiebelApp.S_App.GetService("SWA Member Companion");
						   var inputs  = SiebelApp.S_App.NewPropertySet();
						   var outputs = SiebelApp.S_App.NewPropertySet();
						   inputs.SetProperty("Member Number",sMemberNum );
						   outputs =service.InvokeMethod("GetExpiredPoints",inputs);  
						   var iExpiredPoints =  outputs.GetChildByType('ResultSet').GetProperty("ExpiredPoints");
						   var sExpPoints	  =  outputs.GetChildByType('ResultSet').GetProperty("FormattedExpiredPoints"); //To show ExpPoints in Number Format.
						   //var sExpPoints = iExpiredPoints.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") ;            
						   if (iExpiredPoints > 0)
						   { 
							  if(confirm("You are reactivating " + sExpPoints +  " points. Do you wish to continue?") == true)
								 {
								 inputs.SetProperty("Member ID",sMemberId );
								 inputs.SetProperty("Expired Points",iExpiredPoints );
								 outputs =service.InvokeMethod("ReactivatePoints",inputs); 	
								 returnStructure["CancelOperation"] = true;
								 }	 
							   else
								 {
								 returnStructure["CancelOperation"] = true;
								 }
							}
							else
							{
								alert("There are no points to reactivate.");
								returnStructure["CancelOperation"] = true;							}
					 }
					 returnStructure["ContinueOperation"] = true;
				}

				catch (e)
				{
				alert("Error: " + e.toString());
				}
				finally
				{
				 var inputs  = null ;
				 var outputs = null ;
				 var service = null ; 
				}
			}
            return HighlightPM;
        }());
        return "SiebelAppFacade.HighlightPM";
    });
}
