//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=DesktopList&name=RecordBlank&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.RecordBlankPR) === "undefined") {
SiebelJS.Namespace("SiebelAppFacade.RecordBlankPR");
define("siebel/custom/RecordBlankPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.RecordBlankPR = (function () {
    function RecordBlankPR(pm) {
     SiebelAppFacade.RecordBlankPR.superclass.constructor.apply(this, arguments);
    }
    SiebelJS.Extend(RecordBlankPR, SiebelAppFacade.JQGridRenderer);
    RecordBlankPR.prototype.Init = function () {
    
     SiebelAppFacade.RecordBlankPR.superclass.Init.apply(this, arguments);
    
    }
    
    RecordBlankPR.prototype.BindEvents = function () {
    
     SiebelAppFacade.RecordBlankPR.superclass.BindEvents.apply(this, arguments);
            var sActive = SiebelApp.S_App.GetActiveView();
            var sBC = this.Get("GetBusComp");
            var applettitleControl = controls["SR Number"];
            var appletval = PM.ExecuteMethod("GetFieldValue", applettitleControl);
            if(sActive = "LOY All Member View")
			{
                       sBC.InvokeMethod("ClearToQuery");
                       sBC.SetSearchSpec("SR Number","is Null");
                       sBC.InvokeMethod("ExecuteQuery");
			}
    }
  
    return RecordBlankPR;
   }()
  );
  return "SiebelAppFacade.RecordBlankPR";
})
}