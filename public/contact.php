<?php
/**
 * Contact form handler for GoDaddy shared hosting (PHP is available on all cPanel plans).
 * The Next.js static site POSTs JSON here from components/ContactForm.jsx.
 *
 * Setup: set $TO (and optionally $FROM to an address on your own domain, which
 * improves deliverability). Submissions are also appended to a log file kept
 * outside public_html when possible.
 */
$TO   = 'info@arcavium.com';
$FROM = 'no-reply@arcavium.com';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['ok' => false, 'errors' => ['Method not allowed.']]);

$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw, true);
if (!is_array($in)) $in = $_POST;

// Honeypot: real visitors never fill this hidden field
if (!empty($in['website'])) respond(200, ['ok' => true]);

function clean($v, $max) {
  $v = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', ' ', (string)($v ?? ''));
  return mb_substr(trim($v), 0, $max);
}
function oneline($v) { return str_replace(["\r", "\n"], ' ', $v); }

$first   = oneline(clean($in['firstName'] ?? '', 80));
$surname = oneline(clean($in['surname'] ?? '', 80));
$email   = oneline(clean($in['email'] ?? '', 160));
$phone   = oneline(clean($in['phone'] ?? '', 40));
$message = clean($in['message'] ?? '', 4000);

$errors = [];
if ($first === '') $errors[] = 'First name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email address is required.';
if ($errors) respond(400, ['ok' => false, 'errors' => $errors]);

// Simple rate limit: 5 submissions per IP per 15 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/arcavium_rl_' . md5($ip);
$hits = array_filter(json_decode(@file_get_contents($rlFile) ?: '[]', true) ?: [], function ($t) { return $t > time() - 900; });
if (count($hits) >= 5) respond(429, ['ok' => false, 'errors' => ['Too many messages. Please try again later or email us directly.']]);
$hits[] = time();
@file_put_contents($rlFile, json_encode(array_values($hits)));

// Log (outside public_html if writable, otherwise next to this file - blocked by .htaccess)
$entry = json_encode(['firstName' => $first, 'surname' => $surname, 'email' => $email, 'phone' => $phone, 'message' => $message, 'receivedAt' => date('c')]) . "\n";
$logDir = is_writable(dirname(__DIR__)) ? dirname(__DIR__) : __DIR__;
@file_put_contents($logDir . '/contact-submissions.log', $entry, FILE_APPEND | LOCK_EX);

$subject = 'Website enquiry from ' . trim("$first $surname");
$body = "Name: $first $surname\nEmail: $email\nPhone: $phone\n\n$message\n";
$headers = "From: Arcavium Website <$FROM>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";

if (!@mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers)) {
  respond(500, ['ok' => false, 'errors' => ['Could not send your message. Please email us at ' . $TO . '.']]);
}
respond(200, ['ok' => true]);
