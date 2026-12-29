$ErrorActionPreference = 'Stop'
$ff = '.local/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe'
foreach ($layout in @('portrait', 'wide')) {
    $filter = if ($layout -eq 'wide') { 'crop=1536:864:0:218,scale=1280:720' } else { 'crop=540:1152' }
    $target = "public/transitions/$layout"
    & $ff -loglevel error -y -framerate 30 -i '.local/render/stairs%04d.jpg' -vf $filter -an -pix_fmt yuv420p -c:v libx264 -preset slow -crf 19 -movflags +faststart "$target.mp4"
    if ($LASTEXITCODE) { throw 'Video encoding failed' }
    $animation = if ($layout -eq 'wide') { 'crop=1536:864:0:218,scale=832:468' } else { 'crop=540:1152,scale=432:922' }
    & $ff -loglevel error -y -framerate 31 -i '.local/render/stairs%04d.jpg' -vf "$animation,fps=24" -c:v libwebp_anim -loop 1 -quality 65 -compression_level 3 "$target-motion.webp"
    if ($LASTEXITCODE) { throw 'WebP encoding failed' }
    foreach ($pair in @('0001-start','0022-steps','0090-end')) {
        $num, $name = $pair.Split('-')
        & $ff -loglevel error -y -i ".local/render/stairs$num.jpg" -vf $filter -quality 87 "$target-$name.webp"
        if ($LASTEXITCODE) { throw 'Poster encoding failed' }
    }
}
