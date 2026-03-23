param(
    [Parameter(Mandatory = $true)]
    [string]$ManifestPath,

    [string]$ProgId = "TheThucVanBanAddIn",
    [string]$FriendlyName = "Thể thức văn bản",
    [string]$Description = "Word Add-in hỗ trợ tạo mẫu thể thức văn bản"
)

$addinKey = "HKCU:\Software\Microsoft\Office\Word\Addins\$ProgId"
if (-not (Test-Path $addinKey)) {
    New-Item -Path $addinKey -Force | Out-Null
}

Set-ItemProperty -Path $addinKey -Name "FriendlyName" -Type String -Value $FriendlyName
Set-ItemProperty -Path $addinKey -Name "Description" -Type String -Value $Description
Set-ItemProperty -Path $addinKey -Name "LoadBehavior" -Type DWord -Value 3
Set-ItemProperty -Path $addinKey -Name "Manifest" -Type String -Value ($ManifestPath + "|vstolocal")

Write-Host "Đã đăng ký Word Add-in thành công: $ProgId"
