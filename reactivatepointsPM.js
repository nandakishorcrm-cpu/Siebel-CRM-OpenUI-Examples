//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PM&object=DesktopForm&name=reactivatepoints&userprops=&comments=No&logging=No
if (typeof(SiebelAppFacade.reactivatepointsPM) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.reactivatepointsPM");
    define("siebel/custom/reactivatepointsPM", ["siebel/pmodel"],
        function() {
            SiebelAppFacade.reactivatepointsPM = (function() {

                function reactivatepointsPM(pm) {
                    SiebelAppFacade.reactivatepointsPM.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(reactivatepointsPM, SiebelAppFacade.PresentationModel);

                reactivatepointsPM.prototype.Init = function() {
                    SiebelAppFacade.reactivatepointsPM.superclass.Init.apply(this, arguments);
                    this.AddMethod("InvokeMethod", PreInvokeMethod, {
                        sequence: true,
                        scope: this
                    });
                }

                function PreInvokeMethod(methodName, psInputArgs, lp, returnStructure) {


                    if (methodName === "ReactivatePoints") {
                        var controls = this.Get("GetControls");
                        var MemberNumberctrl = controls["MemberNumber"];
                        var MemberNumberval = this.ExecuteMethod("GetFieldValue", MemberNumberctrl);
			var MemberIdctrl = controls["Member Id"];
                        var MemberIdval = this.ExecuteMethod("GetFieldValue", MemberIdctrl);
                        var sBusService = SiebelApp.S_App.GetService("SWA Member Companion");
                        if (sBusService) {
                            var Inputs = SiebelApp.S_App.NewPropertySet();
                            var Outputs = SiebelApp.S_App.NewPropertySet();
                            Inputs.SetProperty("Member Number", MemberNumberval);
                            Outputs = sBusService.InvokeMethod("GetExpiredPoints", Inputs);
                            var ExpiredPointsval = Outputs.GetChildByType('ResultSet').GetProperty("ExpiredPoints");
                            //alert(ExpiredPointsval);
                            var FormattedExpiredPointsval = Outputs.GetChildByType('ResultSet').GetProperty("FormattedExpiredPoints");

                            if (ExpiredPointsval > 0) {
                                if (confirm("You are reactivating " + ExpiredPointsval + " points. Do you wish to continue?")) {
                                    Inputs.SetProperty("Member ID", MemberIdval);
                                    Inputs.SetProperty("Expired Points", ExpiredPointsval);
                                    Outputs = sBusService.InvokeMethod("ReactivatePoints", Inputs);
                                    returnStructure["ContinueOperation"] = true;
                                } else {
                                    returnStructure["CancelOperation"] = true;
                                    SiebelApp.S_App.uiStatus.Free();

                                }



                            } //expired
                            else {

                                alert("There are no points to reactivate.");
                                returnStructure["CancelOperation"] = true;
                                SiebelApp.S_App.uiStatus.Free();

                            }

                        } //BusService
                    } //mainmethod
                } //function

                return reactivatepointsPM;
            }());
            return "SiebelAppFacade.reactivatepointsPM";
        })
}