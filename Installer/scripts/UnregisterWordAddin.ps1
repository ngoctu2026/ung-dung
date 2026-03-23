param(
    [string]$ProgId = "TheThucVanBanAddIn"
)

$addinKey = "HKCU:\Software\Microsoft\Office\Word\Addins\$ProgId"
if (Test-Path $addinKey) {
    Remove-Item -Path $addinKey -Recurse -Force
    Write-Host "Đã gỡ đăng ký Word Add-in: $ProgId"
}
