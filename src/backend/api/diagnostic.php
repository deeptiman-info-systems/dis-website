<?php

/**
 * =========================================================
 * DIAGNOSTIC SCRIPT
 * =========================================================
 * This script helps identify issues with the backend setup
 */

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$diagnostics = [];

// =========================================================
// 1. CHECK DATABASE CONNECTION
// =========================================================

$diagnostics['database'] = [];

$conn = mysqli_connect(
    'localhost',
    'pushpendra',
    'Dishyd@2022',
    'DIS-Website'
);

if ($conn) {
    $diagnostics['database']['status'] = 'Connected';
    $diagnostics['database']['host'] = 'localhost';
    $diagnostics['database']['user'] = 'pushpendra';
    $diagnostics['database']['database'] = 'DIS-Website';
} else {
    $diagnostics['database']['status'] = 'Failed';
    $diagnostics['database']['error'] = mysqli_connect_error();
}

// =========================================================
// 2. CHECK CONSULTATIONS TABLE
// =========================================================

$diagnostics['tables'] = [];

if ($conn) {
    $result = mysqli_query($conn, "SHOW TABLES LIKE 'consultations'");
    
    if ($result && mysqli_num_rows($result) > 0) {
        $diagnostics['tables']['consultations'] = 'EXISTS';
        
        // Get table structure
        $structure_result = mysqli_query($conn, "DESCRIBE consultations");
        $columns = [];
        while ($row = mysqli_fetch_assoc($structure_result)) {
            $columns[] = $row['Field'];
        }
        $diagnostics['tables']['consultations_columns'] = $columns;
    } else {
        $diagnostics['tables']['consultations'] = 'NOT FOUND';
    }
    
    // Check contacts table
    $result = mysqli_query($conn, "SHOW TABLES LIKE 'contacts'");
    if ($result && mysqli_num_rows($result) > 0) {
        $diagnostics['tables']['contacts'] = 'EXISTS';
    } else {
        $diagnostics['tables']['contacts'] = 'NOT FOUND';
    }
    
    // Check career_applications table
    $result = mysqli_query($conn, "SHOW TABLES LIKE 'career_applications'");
    if ($result && mysqli_num_rows($result) > 0) {
        $diagnostics['tables']['career_applications'] = 'EXISTS';
    } else {
        $diagnostics['tables']['career_applications'] = 'NOT FOUND';
    }
}

// =========================================================
// 3. CHECK FILE PERMISSIONS
// =========================================================

$diagnostics['files'] = [];

$upload_dir = __DIR__ . '/uploads/resumes/';
if (is_dir($upload_dir)) {
    $diagnostics['files']['uploads_exists'] = true;
    $diagnostics['files']['uploads_writable'] = is_writable($upload_dir);
} else {
    $diagnostics['files']['uploads_exists'] = false;
}

// =========================================================
// 4. CHECK MAIL CONFIGURATION
// =========================================================

$diagnostics['mail'] = [];

$mail_config = require '../config/mail-config.php';
$diagnostics['mail']['host'] = $mail_config['host'];
$diagnostics['mail']['port'] = $mail_config['port'];
$diagnostics['mail']['from_email'] = $mail_config['from_email'];
$diagnostics['mail']['smtp_secure'] = $mail_config['smtp_secure'];

// =========================================================
// 5. CHECK PHP EXTENSIONS
// =========================================================

$diagnostics['extensions'] = [];
$diagnostics['extensions']['mysqli'] = extension_loaded('mysqli') ? 'Loaded' : 'Not Loaded';
$diagnostics['extensions']['spl_autoload'] = function_exists('spl_autoload') ? 'Available' : 'Not Available';

// =========================================================
// 6. CHECK PHP VERSION
// =========================================================

$diagnostics['php_version'] = phpversion();

// =========================================================
// RETURN RESPONSE
// =========================================================

echo json_encode($diagnostics, JSON_PRETTY_PRINT);

if ($conn) {
    mysqli_close($conn);
}

?>
