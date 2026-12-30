# Use the same encoder for all five descents.
node tools/encode-floors.mjs 4
if ($LASTEXITCODE) { throw 'Video encoding failed' }
