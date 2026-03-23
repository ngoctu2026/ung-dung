#define MyAppName "TheThucVanBan"
#define MyAppVersion "1.0.0"
#define MyAppPublisher "TheThucVanBan"
#define MyAppExeName "TheThucVanBan.Desktop.exe"
#define AddinManifestName "TheThucVanBanAddIn.vsto"

[Setup]
AppId={{8A0A8668-B37B-4524-A99B-7EA9AFAACBC8}}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
OutputDir=.
OutputBaseFilename=TheThucVanBanInstaller
Compression=lzma
SolidCompression=yes
ArchitecturesInstallIn64BitMode=x64
WizardStyle=modern
PrivilegesRequired=lowest

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Files]
; 1) Ứng dụng desktop chạy độc lập
Source: "..\artifacts\desktop\*"; DestDir: "{app}\DesktopApp"; Flags: ignoreversion recursesubdirs createallsubdirs

; 2) Gói Word Add-in đã publish (bao gồm dllmanifest/vsto)
Source: "..\artifacts\word-addin\*"; DestDir: "{app}\WordAddIn"; Flags: ignoreversion recursesubdirs createallsubdirs

; 3) Script đăng ký add-in vào Word
Source: "scripts\RegisterWordAddin.ps1"; DestDir: "{app}\InstallerScripts"; Flags: ignoreversion
Source: "scripts\UnregisterWordAddin.ps1"; DestDir: "{app}\InstallerScripts"; Flags: ignoreversion

[Icons]
Name: "{autoprograms}\{#MyAppName}"; Filename: "{app}\DesktopApp\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\DesktopApp\{#MyAppExeName}"

[Run]
Filename: "powershell.exe"; \
  Parameters: "-ExecutionPolicy Bypass -File \"{app}\InstallerScripts\RegisterWordAddin.ps1\" -ManifestPath \"{app}\WordAddIn\{#AddinManifestName}\""; \
  Flags: runhidden waituntilterminated

Filename: "{app}\DesktopApp\{#MyAppExeName}"; Description: "Mở ứng dụng {#MyAppName}"; Flags: postinstall nowait skipifsilent

[UninstallRun]
Filename: "powershell.exe"; \
  Parameters: "-ExecutionPolicy Bypass -File \"{app}\InstallerScripts\UnregisterWordAddin.ps1\""; \
  Flags: runhidden waituntilterminated

[Code]
function InitializeSetup(): Boolean;
begin
  Result := True;
  if not DirExists(ExpandConstant('{src}\\..\\artifacts\\desktop')) then begin
    MsgBox('Thiếu thư mục artifacts\\desktop. Hãy build ứng dụng desktop trước khi đóng gói.', mbError, MB_OK);
    Result := False;
    exit;
  end;

  if not DirExists(ExpandConstant('{src}\\..\\artifacts\\word-addin')) then begin
    MsgBox('Thiếu thư mục artifacts\\word-addin. Hãy publish Word add-in trước khi đóng gói.', mbError, MB_OK);
    Result := False;
    exit;
  end;
end;
