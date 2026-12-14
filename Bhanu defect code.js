function WebApplet_Load ()
{
    //Added by Bhanu for LOY-5444
    var sGets = this.BusComp().GetSearchExpr();
    var viewMode = this.BusComp().GetViewMode();
    try 
	{
        if (sGets == "") 
		{
            TheApplication().SetProfileAttr("UserQuery", "N");
        }
        if (viewMode == 5 && TheApplication().GetProfileAttr("UserQuery") != "Y")
		{
			with(this.BusComp()) 
			{
			   ClearToQuery();
			   SetSearchSpec("SR Number", "DUMMY");
			   ExecuteQuery();
			}
        }    
	    else 
		{
           return (ContinueOperation);
        }
    } 
    catch (e) 
    {
          TheApplication().RaiseErrorText(e.errText);
    }
}

