<?php
/**
 * Contact form handler for Hostinger shared hosting.
 * Sends the portfolio's contact form to your inbox through your Hostinger
 * mailbox over SMTP (more reliable than PHP mail(), which Gmail often rejects).
 *
 * SETUP: put your mailbox details in contact-config.php (next to this file).
 * See contact-config.example.php in the project for the template.
 *
 * CHECK: open https://your-site/contact.php?check in a browser. It tests the
 * settings and the SMTP login without sending anything.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($status, $payload) {
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

// ---------------------------------------------------------------- settings

$config = [
    'to_email'   => 'Amir2mohammed12@gmail.com',
    'smtp_host'  => 'smtp.hostinger.com',
    'smtp_port'  => 465,
    'smtp_user'  => '',   // your Hostinger mailbox, e.g. contact@yourdomain.com
    'smtp_pass'  => '',   // that mailbox's password
    'from_name'  => 'Portfolio contact form',
];
$configFile = __DIR__ . '/contact-config.php';
if (is_file($configFile)) {
    $loaded = include $configFile;
    if (is_array($loaded)) {
        $config = array_merge($config, $loaded);
    }
}
$configured = $config['smtp_user'] !== '' && $config['smtp_pass'] !== '' && $config['to_email'] !== '';

// ---------------------------------------------------------------- tiny SMTP client

function smtp_read($fp) {
    $data = '';
    while (($line = fgets($fp, 515)) !== false) {
        $data .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') {
            break;
        }
    }
    return $data;
}

function smtp_cmd($fp, $cmd, $expect) {
    if ($cmd !== null) {
        fwrite($fp, $cmd . "\r\n");
    }
    $reply = smtp_read($fp);
    if ((int)substr($reply, 0, 3) !== $expect) {
        throw new Exception(trim($reply) === '' ? 'No reply from mail server' : trim(strtok($reply, "\r\n")));
    }
    return $reply;
}

/** Connects and logs in; returns the open socket. */
function smtp_login($config) {
    $port = (int)$config['smtp_port'];
    $secure = $port === 465 ? 'ssl://' : 'tcp://';
    $fp = @stream_socket_client($secure . $config['smtp_host'] . ':' . $port, $errno, $errstr, 15);
    if (!$fp) {
        throw new Exception("Could not connect to {$config['smtp_host']}:$port ($errstr)");
    }
    stream_set_timeout($fp, 20);
    $host = $_SERVER['SERVER_NAME'] ?? 'localhost';
    smtp_cmd($fp, null, 220);
    smtp_cmd($fp, "EHLO $host", 250);
    if ($port === 587) {
        smtp_cmd($fp, 'STARTTLS', 220);
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            throw new Exception('Could not start TLS');
        }
        smtp_cmd($fp, "EHLO $host", 250);
    }
    smtp_cmd($fp, 'AUTH LOGIN', 334);
    smtp_cmd($fp, base64_encode($config['smtp_user']), 334);
    try {
        smtp_cmd($fp, base64_encode($config['smtp_pass']), 235);
    } catch (Exception $e) {
        throw new Exception('Mailbox login failed: check smtp_user and smtp_pass (' . $e->getMessage() . ')');
    }
    return $fp;
}

function encode_header($text) {
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

function smtp_send($config, $subject, $body, $replyEmail, $replyName) {
    $fp = smtp_login($config);
    $from = $config['smtp_user'];
    $to = $config['to_email'];
    $domain = substr(strrchr($from, '@'), 1) ?: 'localhost';

    smtp_cmd($fp, "MAIL FROM:<$from>", 250);
    smtp_cmd($fp, "RCPT TO:<$to>", 250);
    smtp_cmd($fp, 'DATA', 354);

    $headers = [
        'Date: ' . date('r'),
        'From: ' . encode_header($config['from_name']) . " <$from>",
        "To: <$to>",
        'Reply-To: ' . encode_header($replyName) . " <$replyEmail>",
        'Subject: ' . encode_header($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . "@$domain>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    $message = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n"));
    fwrite($fp, $message . "\r\n.\r\n");
    smtp_cmd($fp, null, 250);
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
}

// ---------------------------------------------------------------- diagnostics

if (isset($_GET['check'])) {
    $result = [
        'php' => PHP_VERSION,
        'config_file_found' => is_file($configFile),
        'configured' => $configured,
        'smtp_server' => $config['smtp_host'] . ':' . $config['smtp_port'],
        'mailbox' => $config['smtp_user'] !== '' ? $config['smtp_user'] : '(not set)',
        'deliver_to' => $config['to_email'],
    ];
    if ($configured) {
        try {
            $fp = smtp_login($config);
            @fwrite($fp, "QUIT\r\n");
            fclose($fp);
            $result['smtp_login'] = 'OK: the form can send email';
        } catch (Exception $e) {
            $result['smtp_login'] = 'FAILED: ' . $e->getMessage();
        }
    } else {
        $result['smtp_login'] = 'skipped: add smtp_user and smtp_pass to contact-config.php';
    }
    respond(200, $result);
}

// ---------------------------------------------------------------- handle the form

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Method not allowed.']);
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    $data = $_POST;
}

function field($data, $key) {
    return trim((string)($data[$key] ?? ''));
}

// Strip line breaks so nobody can inject extra mail headers.
function one_line($s) {
    return trim(preg_replace('/[\r\n]+/', ' ', $s));
}

$name    = one_line(field($data, 'name'));
$email   = one_line(field($data, 'email'));
$company = one_line(field($data, 'company'));
$message = field($data, 'message');

// Hidden "website" field: real people leave it empty, spam bots fill it in.
if (field($data, 'website') !== '') {
    respond(200, ['ok' => true]);
}

if ($name === '' || mb_strlen($name) > 100) {
    respond(400, ['error' => 'Please enter your name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 200) {
    respond(400, ['error' => 'Please enter a valid email address.']);
}
if (mb_strlen($company) > 150) {
    respond(400, ['error' => 'Company name is too long.']);
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    respond(400, ['error' => 'Please write a message between 10 and 5,000 characters.']);
}

// Simple rate limit: 5 messages per visitor per 10 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/portfolio_contact_' . md5($ip) . '.json';
$now = time();
$recent = [];
if (is_file($rateFile)) {
    $recent = json_decode((string)@file_get_contents($rateFile), true) ?: [];
    $recent = array_values(array_filter($recent, function ($t) use ($now) { return $now - $t < 600; }));
}
if (count($recent) >= 5) {
    respond(429, ['error' => 'Too many messages. Please try again in a few minutes.']);
}

if (!$configured) {
    respond(503, ['error' => 'not_configured']);
}

$subject = 'Portfolio message from ' . $name . ($company !== '' ? " ($company)" : '');
$body = "Name: $name\nEmail: $email\nCompany: " . ($company !== '' ? $company : '-') . "\n\n$message\n";

try {
    smtp_send($config, $subject, $body, $email, $name);
} catch (Exception $e) {
    error_log('Portfolio contact form: ' . $e->getMessage());
    respond(502, ['error' => 'send_failed']);
}

$recent[] = $now;
@file_put_contents($rateFile, json_encode($recent));
respond(200, ['ok' => true]);
