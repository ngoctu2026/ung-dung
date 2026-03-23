using System;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using Microsoft.Office.Core;
using TheThucVanBanAddIn.Services;

namespace TheThucVanBanAddIn.Ribbon;

[ComVisible(true)]
public class MenuRibbon : IRibbonExtensibility
{
    private IRibbonUI? _ribbon;
    private readonly WordMenuService _wordMenuService;

    public MenuRibbon()
    {
        _wordMenuService = new WordMenuService();
    }

    public string GetCustomUI(string ribbonId)
    {
        return ReadEmbeddedResource("TheThucVanBanAddIn.Ribbon.MenuRibbon.xml");
    }

    public void OnRibbonLoad(IRibbonUI ribbonUi)
    {
        _ribbon = ribbonUi;
    }

    public void OnInsertMauCongVan(IRibbonControl control)
    {
        _wordMenuService.InsertMauCongVan(Globals.ThisAddIn.Application);
    }

    public void OnInsertMauThongBao(IRibbonControl control)
    {
        _wordMenuService.InsertMauThongBao(Globals.ThisAddIn.Application);
    }

    public void OnInsertMauBienBan(IRibbonControl control)
    {
        _wordMenuService.InsertMauBienBan(Globals.ThisAddIn.Application);
    }

    private static string ReadEmbeddedResource(string resourcePath)
    {
        Assembly assembly = Assembly.GetExecutingAssembly();
        using Stream? stream = assembly.GetManifestResourceStream(resourcePath);
        if (stream is null)
        {
            throw new InvalidOperationException($"Không tìm thấy resource: {resourcePath}");
        }

        using StreamReader reader = new(stream);
        return reader.ReadToEnd();
    }
}
