//Sanjana 16/10/18: Added below code for LOY-3761
if (typeof(SiebelAppFacade.ResetPswdDialogPM) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.ResetPswdDialogPM");
 define("siebel/custom/ResetPswdDialogPM", ["siebel/listpmodel"],
  function () {
   SiebelAppFacade.ResetPswdDialogPM = (function () {

    function ResetPswdDialogPM(pm) {
     SiebelAppFacade.ResetPswdDialogPM.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(ResetPswdDialogPM, SiebelAppFacade.ListPresentationModel);

    ResetPswdDialogPM.prototype.Init = function () {
     SiebelAppFacade.ResetPswdDialogPM.superclass.Init.apply(this, arguments);
	 this.AddMethod( "InvokeMethod", PreInvokeMethod, { sequence : true, scope : this } );
    }

				function PreInvokeMethod( methodName, psInputArgs, lp, returnStructure){
				if( methodName === "ResetPassword" )
				{
				    if (confirm("Are you sure you want to create a Reset Password Service Request?") == true)
				      {
				         returnStructure["ContinueOperation"] = true;
				      }
				    else
					   {
						 SiebelApp.S_App.uiStatus.Free();
						 returnStructure["CancelOperation"] = true;
					   }
				}
				}
    return ResetPswdDialogPM;
   }()
  );
  return "SiebelAppFacade.ResetPswdDialogPM";
 })
}
