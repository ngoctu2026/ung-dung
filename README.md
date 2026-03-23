# TheThucVanBan - Word Add-in + Ứng dụng độc lập + Bộ cài

Repo này hoàn thiện 3 phần chạy cùng nhau:

1. **Word Add-in**: tạo menu `Thể thức văn bản` trong Microsoft Word.
2. **Desktop App**: ứng dụng chạy độc lập để cấu hình/nghiệp vụ bổ sung.
3. **Installer**: cài đặt 1 lần, tự copy app + đăng ký add-in vào Word.

---

## 1) Word Add-in (Menu trong Word)

### Menu đã bổ sung

- Tab mới: **Thể thức văn bản**
- Group: **Mẫu nhanh**
- Nút chức năng:
  - **Công văn**
  - **Thông báo**
  - **Biên bản**

### File chính

- `WordAddIn/Ribbon/MenuRibbon.xml`: khai báo Ribbon UI.
- `WordAddIn/Ribbon/MenuRibbon.cs`: callback `onAction` cho menu.
- `WordAddIn/Services/WordMenuService.cs`: logic chèn mẫu văn bản.
- `WordAddIn/ThisAddIn.cs`, `WordAddIn/Globals.cs`: đăng ký/extensibility.

---

## 2) Ứng dụng chạy độc lập

Project: `DesktopApp/TheThucVanBan.Desktop.csproj`

- App WinForms chạy độc lập (`TheThucVanBan.Desktop.exe`).
- Được đóng gói cùng installer và tạo shortcut Start Menu/Desktop.

---

## 3) Đưa add-in vào trình cài đặt (auto cài vào Word)

Thư mục `Installer/` chứa đầy đủ kịch bản:

- `Installer/TheThucVanBan.iss`
  - Copy Desktop App vào `{app}\DesktopApp`.
  - Copy gói publish Add-in vào `{app}\WordAddIn`.
  - Chạy script PowerShell để **đăng ký Add-in vào Word** qua Registry (`HKCU\Software\Microsoft\Office\Word\Addins\TheThucVanBanAddIn`).
- `Installer/scripts/RegisterWordAddin.ps1`
  - Set `FriendlyName`, `Description`, `LoadBehavior=3`, `Manifest=...|vstolocal`.
- `Installer/scripts/UnregisterWordAddin.ps1`
  - Gỡ đăng ký add-in khi uninstall.
- `Installer/build-installer.ps1`
  - Build desktop app.
  - Kiểm tra gói publish add-in có file `.vsto`.
  - Gọi Inno Setup Compiler (`ISCC.exe`) tạo file cài đặt.

### Quy trình đóng gói trên máy Windows

1. Publish Word add-in ra thư mục `artifacts/word-addin` (phải có `TheThucVanBanAddIn.vsto`).
2. Chạy:
   ```powershell
   cd Installer
   .\build-installer.ps1
   ```
3. Nhận file `TheThucVanBanInstaller.exe` trong thư mục `Installer`.
4. Cài đặt xong:
   - Desktop app tự có shortcut.
   - Add-in tự được đăng ký trong Word (load tự động).

---

## Ghi chú môi trường

Container hiện tại là Linux, không có Visual Studio/Office/Inno Setup nên không thể build/chạy thật tại chỗ.
Mã nguồn và script đã được chuẩn bị để chạy đầy đủ trên máy Windows.
