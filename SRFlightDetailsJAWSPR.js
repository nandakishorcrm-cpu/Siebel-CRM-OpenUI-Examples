//05/29/2019 Arjunan Added for JIRA LOY- 3445
if (typeof(SiebelAppFacade.SRFlightDetailsJAWSPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.SRFlightDetailsJAWSPR");
 define("siebel/custom/SRFlightDetailsJAWSPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.SRFlightDetailsJAWSPR = (function () {

    function SRFlightDetailsJAWSPR(pm) {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(SRFlightDetailsJAWSPR, SiebelAppFacade.JQGridRenderer);

    SRFlightDetailsJAWSPR.prototype.Init = function () {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.Init.apply(this, arguments);
    }

    SRFlightDetailsJAWSPR.prototype.ShowUI = function () {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.ShowUI.apply(this, arguments);
    }

    SRFlightDetailsJAWSPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.BindData.apply(this, arguments);
    }

    SRFlightDetailsJAWSPR.prototype.BindEvents = function () {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.BindEvents.apply(this, arguments);
	 
	 $("div").filter(function() { return ($(this).text() === 'Flight Details') }).html("<h2 class='siebui-applet-title' tabindex = '0'style='margin-top: 0px;margin-bottom: 0px;margin-right: 0px;'>Flight Details</h2>");
    }

    SRFlightDetailsJAWSPR.prototype.EndLife = function () {
     SiebelAppFacade.SRFlightDetailsJAWSPR.superclass.EndLife.apply(this, arguments);
    }

    return SRFlightDetailsJAWSPR;
   }()
  );
  return "SiebelAppFacade.SRFlightDetailsJAWSPR";
 })
}
