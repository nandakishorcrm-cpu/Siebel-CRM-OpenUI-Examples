//Sanjana 05/31/2019: Added for LOY - 3443
if (typeof(SiebelAppFacade.RecentSRPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.RecentSRPR");
 define("siebel/custom/RecentSRPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.RecentSRPR = (function () {

    function RecentSRPR(pm) {
     SiebelAppFacade.RecentSRPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(RecentSRPR, SiebelAppFacade.JQGridRenderer);

    RecentSRPR.prototype.Init = function () {
     SiebelAppFacade.RecentSRPR.superclass.Init.apply(this, arguments);
    }

    RecentSRPR.prototype.ShowUI = function () {
     SiebelAppFacade.RecentSRPR.superclass.ShowUI.apply(this, arguments);
    }

    RecentSRPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.RecentSRPR.superclass.BindData.apply(this, arguments);
	 				//var headerhtml = "<div><h2 class=\"h2custom\">Recent Contacts</h2></div>";
			       $(".siebui-screen-hp-title").addClass("tabcontent");
                  $(".siebui-screen-hp-title").wrapInner("<h2 tabindex = '0' class='h2custom'></h2>");
    }

    RecentSRPR.prototype.EndLife = function () {
     SiebelAppFacade.RecentSRPR.superclass.EndLife.apply(this, arguments);
    }

    return RecentSRPR;
   }()
  );
  return "SiebelAppFacade.RecentSRPR";
 })
}

