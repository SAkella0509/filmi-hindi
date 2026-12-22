# Filmi Hindi video helper.
# YouTube refuses to play inside a page opened straight from a folder, so this hands out ONE small page
# (player.html) at http://localhost:47311. It listens on this computer only, reads no other file,
# and closes itself about 20 minutes after the course is closed.
$ErrorActionPreference = 'Stop'
$host.UI.RawUI.WindowTitle = 'Filmi Hindi video helper'
$page = [IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'player.html'))
$srv = New-Object Net.HttpListener
$srv.Prefixes.Add('http://localhost:47311/')
try { $srv.Start() } catch { exit }   # already running
Write-Host 'Filmi Hindi: this small window lets YouTube videos play inside the course.'
Write-Host 'You can ignore it. It closes itself when you are done.'
$idle = 0   # counts quiet 5-second steps, so a sleeping laptop doesn't close it
$next = $srv.BeginGetContext($null, $null)
while ($idle -lt 240) {
  if (-not $next.AsyncWaitHandle.WaitOne(5000)) { $idle++; continue }
  $c = $srv.EndGetContext($next)
  $next = $srv.BeginGetContext($null, $null)
  $idle = 0
  try {
    $r = $c.Response
    $r.Headers.Add('Cache-Control', 'no-cache')
    $path = $c.Request.Url.AbsolutePath
    if ($path -eq '/player.html') {
      $r.ContentType = 'text/html; charset=utf-8'
      $r.Headers.Add('Referrer-Policy', 'strict-origin-when-cross-origin')
      $r.OutputStream.Write($page, 0, $page.Length)
    } elseif ($path -eq '/ping.gif') {
      $r.ContentType = 'image/gif'
      $gif = [Convert]::FromBase64String('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7')
      $r.OutputStream.Write($gif, 0, $gif.Length)
    } else { $r.StatusCode = 404 }
    $r.Close()
  } catch { }
}
$srv.Stop()
