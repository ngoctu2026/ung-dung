using System;
using Microsoft.Office.Core;
using TheThucVanBanAddIn.Ribbon;

namespace TheThucVanBanAddIn;

public partial class ThisAddIn
{
    public Microsoft.Office.Interop.Word.Application Application { get; private set; } = null!;

    private void ThisAddIn_Startup(object sender, EventArgs e)
    {
        Globals.ThisAddIn = this;
    }

    private void ThisAddIn_Shutdown(object sender, EventArgs e)
    {
    }

    protected virtual IRibbonExtensibility CreateRibbonExtensibilityObject()
    {
        return new MenuRibbon();
    }
}
