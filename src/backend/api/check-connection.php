<?php

/**
 * =========================================================
 * SIMPLE CONNECTION CHECKER
 * =========================================================
 */

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

$output = [];

// =========================================================
// 1. CHECK PHP VERSION
// =========================================================

$output['php_version'] = phpversion();

// =========================================================
// 2. CHECK EXTENSIONS
// =========================================================

$output['extensions'] = [];
$output['extensions']['mysqli'] = extension_loaded('mysqli');
$output['extensions']['pdo'] = extension_loaded('pdo');

// =========================================================
// 3. TRY DIRECT CONNECTION
// =========================================================

$output['database'] = [];

$link = @mysqli_connect('localhost', 'pushpendra', 'Dishyd@2022', 'DIS-Website');

if ($link) {
    $output['database']['connected'] = true;
    $output['database']['info'] = mysqli_get_server_info($link);
    
    // Check if consultations table exists
    $result = mysqli_query($link, "SHOW TABLES LIKE 'consultations'");
    $output['database']['consultations_table_exists'] = mysqli_num_rows($result) > 0;
    
    // Try a test insert
    $testResult = mysqli_query($link, "
        INSERT INTO consultations (full_name, email, company_name, requirement, booking_date, booking_slot)
        VALUES ('Test User', 'test@test.com', 'Test Company', 'Test Requirement', 'Test Date', 'Test Slot')
    ");
    
    if ($testResult) {
        $output['database']['test_insert'] = 'SUCCESS';
        $output['database']['insert_id'] = mysqli_insert_id($link);
        
        // Clean up
        mysqli_query($link, "DELETE FROM consultations WHERE email = 'test@test.com'");
    } else {
        $output['database']['test_insert'] = 'FAILED';
        $output['database']['error'] = mysqli_error($link);
    }
    
    mysqli_close($link);
} else {
    $output['database']['connected'] = false;
    $output['database']['error'] = mysqli_connect_error();
}

// =========================================================
// 4. CHECK FILES
// =========================================================

$output['files'] = [];
$output['files']['db_config_exists'] = file_exists('../config/db.php');
$output['files']['mail_service_exists'] = file_exists('../services/MailService.php');
$output['files']['mail_config_exists'] = file_exists('../config/mail-config.php');

// =========================================================
// 5. RESPONSE
// =========================================================

echo json_encode($output, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

?>
