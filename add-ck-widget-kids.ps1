# Kids Corner repo: adds the SevaSphere test bar script to every page.
# Run it ONE time from the Kids Corner repo folder:
#   powershell -ExecutionPolicy Bypass -File .\add-ck-widget-kids.ps1
# Safe to run again: pages that already have the script are skipped.
$tag  = '<script src="https://csc-vle-tools-desk.github.io/SevaSphere/assets/js/ck-widget.js?v=421" defer></script>'
$skip = @('test-checklist.html', 'upload-check.html')
$utf8 = New-Object System.Text.UTF8Encoding($false)
$added = 0; $had = 0; $nobody = 0
Get-ChildItem -Path . -Filter *.html -File -Recurse | Where-Object { $_.FullName -notmatch '\\(\.git|node_modules)\\' -and $_.Name -notlike 'google*' -and $skip -notcontains $_.Name } | ForEach-Object {
    $t = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)
    if ($t.Contains('ck-widget.js')) { $had++; return }
    $i = $t.LastIndexOf('</body>', [System.StringComparison]::OrdinalIgnoreCase)
    if ($i -lt 0) { $nobody++; return }
    $t = $t.Insert($i, $tag + "`n")
    [System.IO.File]::WriteAllText($_.FullName, $t, $utf8)
    $added++
}
Write-Host "Done. Added to $added pages. Already had it: $had. No body tag (skipped): $nobody."
