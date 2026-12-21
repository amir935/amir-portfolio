<?php
/**
 * Serves your newest CV.
 * Upload any PDF into this folder (public_html/cv/) with any file name.
 * The most recently uploaded PDF is the one visitors download.
 */

$downloadName = 'Amir-Mohammed-CV.pdf';

$files = array_values(array_filter(glob(__DIR__ . '/*') ?: [], function ($f) {
    return is_file($f) && strtolower(pathinfo($f, PATHINFO_EXTENSION)) === 'pdf';
}));
usort($files, function ($a, $b) { return filemtime($b) - filemtime($a); });
$cv = $files[0] ?? null;

header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

if (!$cv || !is_readable($cv)) {
    http_response_code(404);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
       . '<title>CV</title><body style="font-family:system-ui,sans-serif;background:#070b14;color:#eef2f8;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center">'
       . '<div><h1 style="font-weight:600">The CV is being updated.</h1>'
       . '<p style="color:#b3bccb">Please check back soon, or email <a style="color:#ff7a2f" href="mailto:Amir2mohammed12@gmail.com">Amir2mohammed12@gmail.com</a> for a copy.</p></div></body>';
    exit;
}

header('Content-Type: application/pdf');
header('Content-Disposition: inline; filename="' . $downloadName . '"');
header('Content-Length: ' . filesize($cv));
readfile($cv);
