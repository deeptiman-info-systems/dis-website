<?php

/**
 * =========================================================
 * TEST API ENDPOINT
 * =========================================================
 * Simple test to verify backend is working
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Max-Age: 3600");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// =========================================================
// BASIC TEST
// =========================================================

echo json_encode([
    'status' => 'success',
    'message' => 'Backend API is working correctly',
    'timestamp' => date('Y-m-d H:i:s'),
    'php_version' => phpversion(),
    'server_name' => $_SERVER['SERVER_NAME'],
    'request_method' => $_SERVER['REQUEST_METHOD']
]);

?>
