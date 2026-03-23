param(
    [string]$Configuration = "Release",
    [string]$DesktopProject = "..\DesktopApp\TheThucVanBan.Desktop.csproj",
    [string]$WordAddinPublishFolder = "..\artifacts\word-addin",
    [string]$DesktopOutputFolder = "..\artifacts\desktop",
    [string]$InnoSetupCompiler = "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"
)

$ErrorActionPreference = "Stop"

Write-Host "[1/3] Build ứng dụng desktop độc lập"
dotnet publish $DesktopProject -c $Configuration -o $DesktopOutputFolder

if (-not (Test-Path $WordAddinPublishFolder)) {
    throw "Không tìm thấy thư mục $WordAddinPublishFolder. Hãy publish Word add-in (ra .vsto + manifest) trước."
}

Write-Host "[2/3] Kiểm tra gói Word Add-in"
$manifest = Join-Path $WordAddinPublishFolder "TheThucVanBanAddIn.vsto"
if (-not (Test-Path $manifest)) {
    throw "Thiếu file manifest: $manifest"
}

Write-Host "[3/3] Build installer Inno Setup"
& $InnoSetupCompiler "TheThucVanBan.iss"

Write-Host "Hoàn tất. File cài đặt nằm trong thư mục Installer."
