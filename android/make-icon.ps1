Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$sizes = @{ 'mdpi' = 48; 'hdpi' = 72; 'xhdpi' = 96; 'xxhdpi' = 144; 'xxxhdpi' = 192 }

function New-Icon {
    param([int]$size, [string]$out)

    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

    # Arka plan: koyu kahve
    $g.Clear([System.Drawing.ColorTranslator]::FromHtml('#1b130d'))

    # Turuncu yuvarlak kare
    $pad = [int]($size * 0.05)
    $r = [int]($size * 0.22)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $w = $size - 2 * $pad
    $path.AddArc($pad, $pad, $r * 2, $r * 2, 180, 90)
    $path.AddArc($pad + $w - $r * 2, $pad, $r * 2, $r * 2, 270, 90)
    $path.AddArc($pad + $w - $r * 2, $pad + $w - $r * 2, $r * 2, $r * 2, 0, 90)
    $path.AddArc($pad, $pad + $w - $r * 2, $r * 2, $r * 2, 90, 90)
    $path.CloseFigure()
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#e07a3a'))
    $g.FillPath($brush, $path)

    # Açık renk iç kare (tahta hissi)
    $inner = [int]($size * 0.14)
    $ibrush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#f3e6d8'))
    $g.FillRectangle($ibrush, $inner, $inner, $size - 2 * $inner, $size - 2 * $inner)

    # Vezir simgesi (♛)
    $fontSize = [single]($size * 0.62)
    $font = New-Object System.Drawing.Font('Segoe UI Symbol', $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $rect = New-Object System.Drawing.RectangleF 0, ([single]($size * 0.02)), $size, $size
    $txtBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#1b130d'))
    $g.DrawString([char]0x265B, $font, $txtBrush, $rect, $sf)

    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose(); $brush.Dispose(); $ibrush.Dispose(); $txtBrush.Dispose(); $font.Dispose()
    Write-Output "yazildi: $out ($size)"
}

foreach ($d in $sizes.Keys) {
    $dir = Join-Path $root "res\mipmap-$d"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    New-Icon -size $sizes[$d] -out (Join-Path $dir 'ic_launcher.png')
}

# F-Droid / magaza simgesi (512x512)
$storeDir = Join-Path $root "..\fastlane\metadata\android\en-US\images"
New-Item -ItemType Directory -Force -Path $storeDir | Out-Null
New-Icon -size 512 -out (Join-Path $storeDir 'icon.png')
