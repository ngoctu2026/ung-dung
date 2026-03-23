using System.Drawing;
using System.Windows.Forms;

namespace TheThucVanBan.Desktop;

public sealed class MainForm : Form
{
    public MainForm()
    {
        Text = "Thể thức văn bản";
        Width = 720;
        Height = 420;
        StartPosition = FormStartPosition.CenterScreen;

        Label description = new()
        {
            Dock = DockStyle.Fill,
            Font = new Font("Segoe UI", 12),
            TextAlign = ContentAlignment.MiddleCenter,
            Text = "Ứng dụng độc lập đã được cài đặt cùng Word Add-in.\n" +
                   "Bạn có thể cấu hình dữ liệu mẫu tại đây và sử dụng nhanh trong Word."
        };

        Controls.Add(description);
    }
}
