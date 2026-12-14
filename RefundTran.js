if (typeof (SiebelAppFacade.RefundTran) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.RefundTran");
    define("siebel/custom/RefundTran", ["siebel/listpmodel"], function() {
        SiebelAppFacade.RefundTran = (function() {
            function RefundTran(pm) {
                SiebelAppFacade.RefundTran.superclass.constructor.apply(this, arguments);
            }
            SiebelJS.Extend(RefundTran, SiebelAppFacade.ListPresentationModel);
            RefundTran.prototype.Init = function() {
                SiebelAppFacade.RefundTran.superclass.Init.apply(this, arguments);
                this.AddMethod("FieldChange", OnFieldChange, {
                    sequence: true,
                    scope: this
                });
                this.AddMethod("ShowSelection", SelectionChange, {
                    sequence: true,
                    scope: this
                });
                this.AddMethod("RefreshList", function() {});
                this.AddMethod("InvokeMethod", PreInvokeMethod, {
                    sequence: true,
                    scope: this
                });
            }
            var hasConfirmed = false;
            var hasConfirmedDate = false;
            var WriteRecord = false;

            function SelectionChange() {
                hasConfirmed = false;
                // This variable to control mutilple pop of confirm box
                hasConfirmedDate = false;
                //This variable used for ticket issue date
                WriteRecord = false;
            }

            function OnFieldChange(control, value, returnStructure) {
                try {
                    var sName = this.Get("GetName");
                    var sActive = this.Get("GetActiveControl");
                    var bc = this.Get("GetBusComp");
                    var id = bc.GetFieldValue("Id");
                    var sPNR = bc.GetFieldValue("External Reservation Number");
                    var sTicket = bc.GetFieldValue("Ticket Number");
                    var sDat = bc.GetFieldValue("SWALY Issue Date");
                    if (id) {
                        var recordSet = this.Get("GetRawRecordSet");
                        var currentSelection = this.Get("GetSelection");
                        var rsPNR = (recordSet[currentSelection]["External Reservation Number"]);
                        // rsPNR  --> Record Set PNR
                        var rsTicket = (recordSet[currentSelection]["Ticket Number"]);
                        // rsTicket  --> Record Set Ticket    
                        var rsDat = (recordSet[currentSelection]["SWALY Issue Date"]);
                        // This block to update both Ticket Number and PNR
                        if ((sTicket != rsTicket) && (sPNR != rsPNR) && !hasConfirmed) {
                            if (confirm("Are you sure you want to update this record?") == true) {
                                hasConfirmed = true;
                            } else {
                                if (sActive.GetName() == "External Reservation Number") {
                                    bc.SetFieldValue("External Reservation Number", rsPNR);
                                } else if (sActive.GetName() == "Ticket Number") {
                                    bc.SetFieldValue("Ticket Number", rsTicket);
                                }
                            }
                            if (!WriteRecord) {
                                setTimeout(function() {
                                    SiebelApp.S_App.GetActiveView().GetActiveApplet().InvokeMethod("WriteRecord");
                                }, 0);
                                this.ExecuteMethod("RefreshList");
                            }
                        }
                        // This block to update only Ticket Number
                        if ((sTicket != rsTicket) && (sPNR == rsPNR) && sPNR && rsPNR && !hasConfirmed) {
                            if (confirm("Are you sure you want to update this record?") == true) {
                                hasConfirmed = true;
                            } else {
                                bc.SetFieldValue("Ticket Number", rsTicket);
                            }
                            if (!WriteRecord) {
                                setTimeout(function() {
                                    SiebelApp.S_App.GetActiveView().GetActiveApplet().InvokeMethod("WriteRecord");
                                }, 0);
                                this.ExecuteMethod("RefreshList");
                            }
                        }
                        // This block to update only PNR
                        if ((sTicket == rsTicket) && (sPNR != rsPNR) && sTicket && rsTicket && !hasConfirmed) {
                            if (confirm("Are you sure you want to update this record?") == true) {
                                hasConfirmed = true;
                            } else {
                                bc.SetFieldValue("External Reservation Number", rsPNR);
                            }
                            if (!WriteRecord) {
                                setTimeout(function() {
                                    SiebelApp.S_App.GetActiveView().GetActiveApplet().InvokeMethod("WriteRecord");
                                }, 0);
                                this.ExecuteMethod("RefreshList");
                            }
                        }
                        // This block to update Ticket issue date
                        if (sActive && sActive.GetName() == "SWALY Issue Date" && sDat != rsDat && hasConfirmedDate) {
                            hasConfirmedDate = false;
                        }
                        if (sActive && sActive.GetName() == "SWALY Issue Date" && sDat != rsDat && !hasConfirmedDate) {
                            if (confirm("Are you sure you want to update the Ticket Issue Date!    \n\n" + "Do you wish to continue?") == true) {
                                hasConfirmedDate = true;
                                this.ExecuteMethod("RefreshList");
                            } else {
                                bc.SetFieldValue("SWALY Issue Date", rsDat);
                            }
                        }
                    }
                } catch (e) {
                    alert("Error in BusComp_PreSetFieldValue event of " + sName + "\n" + e.toString() + " " + e.message + "\n" + "Error Code: " + (e.number & 0xFFFF));
                    returnStructure["CancelOperation"] = true;
                    SiebelApp.S_App.uiStatus.Free();
                    throw (e);
                } finally {
                    sTktNumb = null;
                    sPNR = null;
                    sTxnBC = null;
                }
            }

            function PreInvokeMethod(methodName, psInputArgs, lp, returnStructure, value) {
                if (methodName === 'WriteRecord') {
                    WriteRecord = true;
                }
            }
            return RefundTran;
        }());
        return "SiebelAppFacade.RefundTran";
    })
}
