<?php

/**
 * =========================================================
 * ERROR REPORTING
 * =========================================================
 */

error_reporting(E_ALL);
ini_set('display_errors', 0);

/**
 * =========================================================
 * CORS HEADERS
 * =========================================================
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Max-Age: 3600");

/**
 * =========================================================
 * HANDLE PREFLIGHT REQUESTS
 * =========================================================
 */

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

/**
 * =========================================================
 * JSON RESPONSE
 * =========================================================
 */

header("Content-Type: application/json");

/**
 * =========================================================
 * LOG FILE
 * =========================================================
 */

$logFile = __DIR__ . '/mail-debug.log';

/**
 * =========================================================
 * LOGGER
 * =========================================================
 */

function writeLog($message)
{
    global $logFile;

    $logMessage = "[" . date('Y-m-d H:i:s') . "] " . $message . PHP_EOL;
    
    @file_put_contents(
        $logFile,
        $logMessage,
        FILE_APPEND
    );
}

/**
 * =========================================================
 * START LOGGING
 * =========================================================
 */

writeLog("=== NEW REQUEST ===");
writeLog("Method: " . $_SERVER['REQUEST_METHOD']);
writeLog("Remote IP: " . $_SERVER['REMOTE_ADDR']);

/**
 * =========================================================
 * GET REQUEST DATA
 * =========================================================
 */

$input = file_get_contents("php://input");

writeLog("Raw Input Length: " . strlen($input));

if (empty($input)) {
    writeLog("ERROR: Empty input received");
    echo json_encode([
        "success" => false,
        "message" => "No data received"
    ]);
    exit();
}

$data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    writeLog("ERROR: JSON decode failed - " . json_last_error_msg());
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON format: " . json_last_error_msg()
    ]);
    exit();
}

writeLog("Decoded Data: " . json_encode($data));

/**
 * =========================================================
 * VALIDATION
 * =========================================================
 */

$requiredFields = [
    'fullName',
    'email',
    'companyName',
    'requirement',
    'bookingDate',
    'bookingSlot'
];

$errors = [];

foreach ($requiredFields as $field) {
    if (empty($data[$field])) {
        $errors[$field] = ucfirst($field) . " is required";
        writeLog("Validation Error: {$field} is empty");
    }
}

if (!empty($errors)) {
    writeLog("Validation Failed: " . json_encode($errors));
    echo json_encode([
        "success" => false,
        "message" => "Validation failed",
        "errors" => $errors
    ]);
    exit();
}

writeLog("Validation Passed");

/**
 * =========================================================
 * DATABASE CONNECTION
 * =========================================================
 */

writeLog("Attempting database connection...");

$dbHost = 'localhost';
$dbUser = 'pushpendra';
$dbPass = 'Dishyd@2022';
$dbName = 'DIS-Website';

$conn = @mysqli_connect($dbHost, $dbUser, $dbPass, $dbName);

if (!$conn) {
    $error = mysqli_connect_error();
    writeLog("ERROR: Database connection failed - " . $error);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed: " . $error
    ]);
    exit();
}

writeLog("Database connected successfully");

/**
 * =========================================================
 * CHECK IF TABLE EXISTS
 * =========================================================
 */

$tableCheckResult = mysqli_query($conn, "SHOW TABLES LIKE 'consultations'");

if (!$tableCheckResult || mysqli_num_rows($tableCheckResult) === 0) {
    writeLog("ERROR: consultations table does not exist");
    echo json_encode([
        "success" => false,
        "message" => "Database table 'consultations' does not exist. Please run database setup."
    ]);
    mysqli_close($conn);
    exit();
}

writeLog("Consultations table exists");

/**
 * =========================================================
 * PREPARE STATEMENT
 * =========================================================
 */

$stmt = $conn->prepare("
    INSERT INTO consultations (
        full_name,
        email,
        company_name,
        requirement,
        booking_date,
        booking_slot
    )
    VALUES (?, ?, ?, ?, ?, ?)
");

if (!$stmt) {
    $error = $conn->error;
    writeLog("ERROR: Statement prepare failed - " . $error);
    echo json_encode([
        "success" => false,
        "message" => "Database prepare failed: " . $error
    ]);
    mysqli_close($conn);
    exit();
}

writeLog("Statement prepared successfully");

/**
 * =========================================================
 * BIND PARAMETERS
 * =========================================================
 */

$fullName = $data['fullName'];
$email = $data['email'];
$companyName = $data['companyName'];
$requirement = $data['requirement'];
$bookingDate = $data['bookingDate'];
$bookingSlot = $data['bookingSlot'];

if (!$stmt->bind_param("ssssss", $fullName, $email, $companyName, $requirement, $bookingDate, $bookingSlot)) {
    $error = $stmt->error;
    writeLog("ERROR: bind_param failed - " . $error);
    echo json_encode([
        "success" => false,
        "message" => "Parameter binding failed: " . $error
    ]);
    $stmt->close();
    mysqli_close($conn);
    exit();
}

writeLog("Parameters bound successfully");

/**
 * =========================================================
 * EXECUTE QUERY
 * =========================================================
 */

if (!$stmt->execute()) {
    $error = $stmt->error;
    writeLog("ERROR: Execute failed - " . $error);
    echo json_encode([
        "success" => false,
        "message" => "Failed to insert consultation: " . $error
    ]);
    $stmt->close();
    mysqli_close($conn);
    exit();
}

writeLog("Query executed successfully");
writeLog("Insert ID: " . $stmt->insert_id);

/**
 * =========================================================
 * SUCCESS - Try to send emails
 * =========================================================
 */

$stmt->close();

try {
    require_once "../services/MailService.php";
    
    $mailService = new MailService();

    $adminBody = "
        <h2>New Consultation Request</h2>
        <hr>
        <p><strong>Name:</strong> {$fullName}</p>
        <p><strong>Email:</strong> {$email}</p>
        <p><strong>Company:</strong> {$companyName}</p>
        <p><strong>Requirement:</strong><br>" . nl2br(htmlspecialchars($requirement)) . "</p>
        <p><strong>Date:</strong> {$bookingDate}</p>
        <p><strong>Slot:</strong> {$bookingSlot}</p>
    ";

    $customerBody = "
        <h2>Hello {$fullName},</h2>
        <p>Thank you for booking a consultation with us.</p>
        <p>Our team will contact you shortly.</p>
        <hr>
        <h3>Booking Details</h3>
        <p><strong>Date:</strong> {$bookingDate}</p>
        <p><strong>Time:</strong> {$bookingSlot}</p>
        <p>Regards,<br>Deeptimaan Info Systems</p>
    ";

    writeLog("Attempting to send admin email");
    
    $adminMailResponse = $mailService->sendMail([
        'to_email' => 'contact@deeptimaan.com',
        'to_name' => 'Admin',
        'reply_to_email' => $email,
        'reply_to_name' => $fullName,
        'subject' => 'New Consultation Booking',
        'body' => $adminBody
    ]);

    writeLog("Admin mail sent: " . ($adminMailResponse ? 'true' : 'false'));

    writeLog("Attempting to send customer email");
    
    $customerMailResponse = $mailService->sendMail([
        'to_email' => $email,
        'to_name' => $fullName,
        'subject' => 'Consultation Request Received',
        'body' => $customerBody
    ]);

    writeLog("Customer mail sent: " . ($customerMailResponse ? 'true' : 'false'));

} catch (Exception $e) {
    writeLog("WARNING: Mail service error - " . $e->getMessage());
    // Don't fail the submission if email fails
}

writeLog("SUCCESS: Consultation booked");

echo json_encode([
    "success" => true,
    "message" => "Consultation booked successfully. Our team will contact you shortly."
]);

mysqli_close($conn);
writeLog("=== REQUEST COMPLETED ===");

?>
