$root = "C:\Users\I5\Downloads\OneDrive_2026-07-03\Videojuego Tesis"
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:9090/")
$listener.Start()
Write-Host "Server running at http://localhost:9090/"

while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = $ctx.Request.Url.LocalPath
    if ($path -eq "/") { $path = "/index.html" }
    $decoded = [Uri]::UnescapeDataString($path)
    $filePath = Join-Path $root ($decoded.Substring(1).Replace("/", "\"))
    
    if (Test-Path $filePath -PathType Leaf) {
        $bytes = [IO.File]::ReadAllBytes($filePath)
        $ext = [IO.Path]::GetExtension($filePath).ToLower()
        $ct = switch ($ext) {
            ".html" { "text/html;charset=utf-8" }
            ".js"   { "text/javascript;charset=utf-8" }
            ".css"  { "text/css;charset=utf-8" }
            ".png"  { "image/png" }
            ".jpg"  { "image/jpeg" }
            ".mp3"  { "audio/mpeg" }
            default { "application/octet-stream" }
        }
        $ctx.Response.ContentType = $ct
        $ctx.Response.Headers.Add("Access-Control-Allow-Origin", "*")
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        Write-Host "404: $filePath"
        $ctx.Response.StatusCode = 404
    }
    $ctx.Response.Close()
}
