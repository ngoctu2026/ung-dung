using System;
using Microsoft.Office.Interop.Word;

namespace TheThucVanBanAddIn.Services;

public class WordMenuService
{
    public void InsertMauCongVan(Application application)
    {
        InsertTemplate(application, "MẪU CÔNG VĂN\n\nKính gửi: ...\n\nNội dung công văn...");
    }

    public void InsertMauThongBao(Application application)
    {
        InsertTemplate(application, "THÔNG BÁO\n\nCăn cứ ...\n\nThông báo đến toàn thể...");
    }

    public void InsertMauBienBan(Application application)
    {
        InsertTemplate(application, "BIÊN BẢN\n\nThời gian: ...\nĐịa điểm: ...\nNội dung: ...");
    }

    private static void InsertTemplate(Application application, string text)
    {
        if (application.Documents.Count == 0)
        {
            application.Documents.Add();
        }

        Selection selection = application.Selection;
        selection.TypeText(text + Environment.NewLine + Environment.NewLine);
    }
}
