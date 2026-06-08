# [AO-CHANGE] 2025-06-07 - Copia assets desde NUEVAPAGINAWEB/01-03 a public/
# Uso: .\scripts\copy-assets.ps1
# No mueve archivos originales; solo copia.

$ErrorActionPreference = "Stop"
$Assets = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$Public = Join-Path $PSScriptRoot "..\public"

function Ensure-Dir($path) {
    if (-not (Test-Path $path)) { New-Item -ItemType Directory -Path $path -Force | Out-Null }
}

function Copy-IfExists($src, $dst) {
    if (Test-Path $src) {
        Ensure-Dir (Split-Path $dst)
        Copy-Item $src $dst -Force
        Write-Host "OK: $dst"
    } else {
        Write-Warning "FALTA: $src"
    }
}

function Copy-Dir-IfExists($srcDir, $dstDir) {
    if (Test-Path $srcDir) {
        Ensure-Dir $dstDir
        Copy-Item "$srcDir\*" $dstDir -Recurse -Force
        Write-Host "OK: $dstDir"
    } else {
        Write-Warning "FALTA: $srcDir"
    }
}

$pagina = Join-Path $Assets "01-pagina-web"
$logos = Join-Path $Assets "02-logos-marca"
$latas = Join-Path $Assets "03-productos-latas-etiquetas\latas-15l-y-4l"

# Logos
$logoSrc = @(
    (Join-Path $logos "logo.png"),
    (Join-Path $logos "logomejor calidad.png")
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($logoSrc) { Copy-IfExists $logoSrc (Join-Path $Public "images\logo\logo.png") }
Copy-IfExists (Join-Path $logos "Rakennesinfondo.png") (Join-Path $Public "images\logo\logo-sinfondo.png")
Copy-IfExists (Join-Path $logos "_originales-logos\LOGO RAKENE INICIAL.ico") (Join-Path $Public "favicon.ico")

# Hero
$heroSrc = @(
    (Join-Path $pagina "mockups-diseno-web\rakene portada 1 ejemplo.png"),
    (Join-Path $pagina "mockups-diseno-web\Frente local.png")
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($heroSrc) { Copy-IfExists $heroSrc (Join-Path $Public "images\hero\portada.jpg") }

# About
Copy-IfExists (Join-Path $pagina "mockups-diseno-web\Frente local.png") (Join-Path $Public "images\about\frente-local.png")

# Tarjetas producto
$tarjetas = Join-Path $pagina "imagenes-productos-tarjetas"
Copy-IfExists (Join-Path $tarjetas "Latex acrilico.png") (Join-Path $Public "images\productos\latex-acrilico.png")
Copy-IfExists (Join-Path $tarjetas "Pintura_Texturada_con_Swatches_1080x1920.jpg") (Join-Path $Public "images\productos\pintura-texturada.jpg")
Copy-IfExists (Join-Path $tarjetas "Revestimiento.png") (Join-Path $Public "images\productos\revestimiento-granito.png")
Copy-IfExists (Join-Path $tarjetas "RAKENNE MICROGRANITO 4 L.png") (Join-Path $Public "images\productos\fondo-mg.png")
Copy-IfExists (Join-Path $tarjetas "Complementos.png") (Join-Path $Public "images\productos\fijador-sellador.png")

# Galerias
$fotos = Join-Path $pagina "fotos-aplicaciones-productos\Fotos para pagina Web"
Copy-Dir-IfExists (Join-Path $fotos "Fotos Pintura Texturada  TX") (Join-Path $Public "images\galeria\texturada")
Copy-Dir-IfExists (Join-Path $fotos "Fotos Revestimiento Granito") (Join-Path $Public "images\galeria\granito")
Copy-Dir-IfExists (Join-Path $fotos "Fotos Pintura Microgranito") (Join-Path $Public "images\galeria\microgranito")
Copy-Dir-IfExists (Join-Path $fotos "Fotos Micropiso Partitint") (Join-Path $Public "images\galeria\micropiso")

# Latas (copia todo el directorio; renombrar manualmente por slug si hace falta)
Copy-Dir-IfExists $latas (Join-Path $Public "images\latas")

Write-Host ""
Write-Host "Copia finalizada. Revisa advertencias FALTA arriba."
Write-Host "Siguiente paso: node scripts/copy-wix-to-public.mjs (sobrescribe logo, hero, productos y about con imagenes Wix)"
