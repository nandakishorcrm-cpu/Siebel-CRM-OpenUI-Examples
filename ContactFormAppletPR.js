if (typeof(SiebelAppFacade.ContactFormAppletPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.ContactFormAppletPR");
    define("siebel/custom/ContactFormAppletPR", ["siebel/phyrenderer"], function() {
        SiebelAppFacade.ContactFormAppletPR = (function() {
            function ContactFormAppletPR(pm) {
                SiebelAppFacade.ContactFormAppletPR.superclass.constructor.apply(this, arguments);
            }
            SiebelJS.Extend(ContactFormAppletPR, SiebelAppFacade.PhysicalRenderer);
            ContactFormAppletPR.prototype.Init = function() {
                SiebelAppFacade.ContactFormAppletPR.superclass.Init.apply(this, arguments);
            }
            ContactFormAppletPR.prototype.ShowUI = function() {
                SiebelAppFacade.ContactFormAppletPR.superclass.ShowUI.apply(this, arguments);
            }
            ContactFormAppletPR.prototype.BindData = function(bRefresh) {
                SiebelAppFacade.ContactFormAppletPR.superclass.BindData.apply(this, arguments);
            }
            ContactFormAppletPR.prototype.BindEvents = function() {
                SiebelAppFacade.ContactFormAppletPR.superclass.BindEvents.apply(this, arguments);
				// Changing Applet title to Heading
				var pm = this.GetPM(); //get pm
        var controls = pm.Get("GetControls");
        
				//var controls = this.Get("GetControls");
                var applettitleControl = controls["Full Name Title"];
                var applettitleName = applettitleControl.GetInputName();
                var applettitleId = '"' + applettitleName + '_Label' + '"';
				var appletval = pm.ExecuteMethod("GetFieldValue", applettitleControl);
                $('[id = ' + applettitleId + ']').replaceWith("<h2 id =" + applettitleId + " class='title' style='margin-top: 0px;margin-bottom: 0px;font-size: 23px !important;font-weight: 300 !important; margin-right: 15px !important;'>" + appletval + "</h2>");
            }
            ContactFormAppletPR.prototype.EndLife = function() {
                // EndLife is where we perform any required cleanup.
                // Add code here that should happen before default processing
                SiebelAppFacade.ContactFormAppletPR.superclass.EndLife.apply(this, arguments);
                // Add code here that should happen after default processing
            }
            return ContactFormAppletPR;
        }());
        return "SiebelAppFacade.ContactFormAppletPR";
    })
}