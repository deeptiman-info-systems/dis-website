<?php

/**
 * =========================================================
 * ERROR REPORTING
 * =========================================================
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

/**
 * =========================================================
 * JSON RESPONSE
 * =========================================================
 */

header("Content-Type: application/json");

/**
 * =========================================================
 * CORS CONFIGURATION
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
 * DATABASE CONNECTION
 * =========================================================
 */

include "../config/db.php";

require_once "../services/MailService.php";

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

    file_put_contents(
        $logFile,
        "[" . date('Y-m-d H:i:s') . "] " . $message . PHP_EOL,
        FILE_APPEND
    );
}

/**
 * =========================================================
 * ALLOW ONLY POST METHOD
 * =========================================================
 */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {

    echo json_encode([
        "status" => false,
        "message" => "Only POST method allowed"
    ]);

    exit;
}

/**
 * =========================================================
 * GET FORM VALUES
 * =========================================================
 */

$full_name = trim($_POST['full_name'] ?? '');

$email = trim($_POST['email'] ?? '');

$position = trim($_POST['position'] ?? '');

$experience = trim($_POST['experience'] ?? '');

$cover_letter = trim($_POST['cover_letter'] ?? '');

/**
 * =========================================================
 * VALIDATION
 * =========================================================
 */

$errors = [];

/**
 * =========================================================
 * FULL NAME VALIDATION
 * =========================================================
 */

if (empty($full_name)) {

    $errors['full_name'] =
        "Full name is required";

} elseif (strlen($full_name) < 3) {

    $errors['full_name'] =
        "Full name must be minimum 3 characters";
}

/**
 * =========================================================
 * EMAIL VALIDATION
 * =========================================================
 */

if (empty($email)) {

    $errors['email'] =
        "Email is required";

} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    $errors['email'] =
        "Invalid email address";
}

/**
 * =========================================================
 * POSITION VALIDATION
 * =========================================================
 */

if (empty($position)) {

    $errors['position'] =
        "Position is required";
}

/**
 * =========================================================
 * EXPERIENCE VALIDATION
 * =========================================================
 */

if (empty($experience)) {

    $errors['experience'] =
        "Experience is required";
}

/**
 * =========================================================
 * COVER LETTER VALIDATION
 * =========================================================
 */

if (empty($cover_letter)) {

    $errors['cover_letter'] =
        "Cover letter is required";

} elseif (strlen($cover_letter) < 20) {

    $errors['cover_letter'] =
        "Cover letter must be minimum 20 characters";
}

/**
 * =========================================================
 * FILE VALIDATION
 * =========================================================
 */

if (!isset($_FILES['resume'])) {

    $errors['resume'] =
        "Resume file is required";
}

/**
 * =========================================================
 * RETURN VALIDATION ERRORS
 * =========================================================
 */

if (!empty($errors)) {

    writeLog("VALIDATION FAILED");

    echo json_encode([
        "status" => false,
        "errors" => $errors
    ]);

    exit;
}

/**
 * =========================================================
 * FILE VARIABLES
 * =========================================================
 */

$file = $_FILES['resume'];

$file_name = $file['name'];

$file_tmp_name = $file['tmp_name'];

$file_size = $file['size'];

$file_error = $file['error'];

/**
 * =========================================================
 * FILE ERROR CHECK
 * =========================================================
 */

if ($file_error !== 0) {

    writeLog("FILE UPLOAD ERROR");

    echo json_encode([
        "status" => false,
        "message" => "File upload failed"
    ]);

    exit;
}

/**
 * =========================================================
 * FILE EXTENSION
 * =========================================================
 */

$file_extension = strtolower(
    pathinfo(
        $file_name,
        PATHINFO_EXTENSION
    )
);

/**
 * =========================================================
 * ALLOWED FILE TYPES
 * =========================================================
 */

$allowed_extensions = [
    'pdf',
    'doc',
    'docx'
];

/**
 * =========================================================
 * FILE TYPE VALIDATION
 * =========================================================
 */

if (!in_array($file_extension, $allowed_extensions)) {

    echo json_encode([
        "status" => false,
        "message" => "Only PDF, DOC and DOCX files are allowed"
    ]);

    exit;
}

/**
 * =========================================================
 * FILE SIZE VALIDATION
 * =========================================================
 */

if ($file_size > 5 * 1024 * 1024) {

    echo json_encode([
        "status" => false,
        "message" => "File size must be less than 5MB"
    ]);

    exit;
}

/**
 * =========================================================
 * CREATE UPLOAD DIRECTORY
 * =========================================================
 */

$upload_directory = "uploads/resumes/";

if (!is_dir($upload_directory)) {

    mkdir(
        $upload_directory,
        0777,
        true
    );
}

/**
 * =========================================================
 * CLEAN FILE NAME
 * =========================================================
 */

$clean_name = preg_replace(
    "/[^a-zA-Z0-9]/",
    "_",
    strtolower($full_name)
);

$clean_name = preg_replace(
    '/_+/',
    '_',
    $clean_name
);

$clean_name = trim(
    $clean_name,
    '_'
);

/**
 * =========================================================
 * GENERATE FINAL FILE NAME
 * =========================================================
 */

$current_timestamp = date("Ymd_His");

$new_file_name =
    $clean_name .
    "_" .
    $current_timestamp .
    "." .
    $file_extension;

/**
 * =========================================================
 * FINAL FILE PATH
 * =========================================================
 */

$destination =
    $upload_directory .
    $new_file_name;

/**
 * =========================================================
 * MOVE FILE
 * =========================================================
 */

$upload_success = move_uploaded_file(
    $file_tmp_name,
    $destination
);

/**
 * =========================================================
 * FILE MOVE CHECK
 * =========================================================
 */

if (!$upload_success) {

    writeLog("FAILED TO MOVE FILE");

    echo json_encode([
        "status" => false,
        "message" => "Failed to upload resume"
    ]);

    exit;
}

/**
 * =========================================================
 * INSERT QUERY
 * =========================================================
 */

$sql = "

INSERT INTO career_applications (

    full_name,
    email,
    position,
    experience,
    resume,
    cover_letter

)

VALUES (?, ?, ?, ?, ?, ?)

";

/**
 * =========================================================
 * PREPARE STATEMENT
 * =========================================================
 */

$stmt = mysqli_prepare(
    $conn,
    $sql
);

/**
 * =========================================================
 * PREPARE VALIDATION
 * =========================================================
 */

if (!$stmt) {

    writeLog("DATABASE PREPARE FAILED");

    echo json_encode([
        "status" => false,
        "message" => "Database prepare failed"
    ]);

    exit;
}

/**
 * =========================================================
 * BIND PARAMETERS
 * =========================================================
 */

mysqli_stmt_bind_param(
    $stmt,
    "ssssss",
    $full_name,
    $email,
    $position,
    $experience,
    $new_file_name,
    $cover_letter
);

/**
 * =========================================================
 * EXECUTE QUERY
 * =========================================================
 */

$execute = mysqli_stmt_execute($stmt);

/**
 * =========================================================
 * DATABASE INSERT CHECK
 * =========================================================
 */

if ($execute) {

    writeLog("CAREER APPLICATION INSERTED");

    /**
     * =========================================================
     * INITIALIZE MAIL SERVICE
     * =========================================================
     */

    $mailService = new MailService();

    /**
     * =========================================================
     * ADMIN EMAIL BODY
     * =========================================================
     */

    $adminBody = "
        <h2>New Career Application</h2>

        <hr>

        <p>
            <strong>Full Name:</strong>
            {$full_name}
        </p>

        <p>
            <strong>Email:</strong>
            {$email}
        </p>

        <p>
            <strong>Position:</strong>
            {$position}
        </p>

        <p>
            <strong>Experience:</strong>
            {$experience}
        </p>

        <p>
            <strong>Cover Letter:</strong><br>
            {$cover_letter}
        </p>

        <p>
            <strong>Resume:</strong>
            {$new_file_name}
        </p>
    ";

    /**
     * =========================================================
     * CUSTOMER EMAIL BODY
     * =========================================================
     */

    $customerBody = "
        <h2>Hello {$full_name},</h2>

        <p>
            Thank you for applying at
            Deeptimaan Info Systems.
        </p>

        <p>
            We have received your application for
            the position of <strong>{$position}</strong>.
        </p>

        <p>
            Our HR team will review your profile
            and contact you shortly if shortlisted.
        </p>

        <br>

        <p>
            Regards,<br>
            Deeptimaan Info Systems
        </p>
    ";

    /**
     * =========================================================
     * SEND ADMIN EMAIL
     * =========================================================
     */

    writeLog("SENDING ADMIN EMAIL");

    $adminMailResponse = $mailService->sendMail([

        'to_email' => 'contact@deeptimaan.com',

        'to_name' => 'Admin',

        'reply_to_email' => $email,

        'reply_to_name' => $full_name,

        'subject' => 'New Career Application',

        'body' => $adminBody,

        'attachments' => [
            $destination
        ]
    ]);

    writeLog(
        "ADMIN MAIL RESPONSE: " .
        json_encode($adminMailResponse)
    );

    /**
     * =========================================================
     * SEND CUSTOMER EMAIL
     * =========================================================
     */

    writeLog("SENDING CUSTOMER EMAIL");

    $customerMailResponse = $mailService->sendMail([

        'to_email' => $email,

        'to_name' => $full_name,

        'subject' => 'Application Received Successfully',

        'body' => $customerBody
    ]);

    writeLog(
        "CUSTOMER MAIL RESPONSE: " .
        json_encode($customerMailResponse)
    );

    /**
     * =========================================================
     * SUCCESS RESPONSE
     * =========================================================
     */

    echo json_encode([
        "status" => true,
        "message" => "Application submitted successfully",
        "file_name" => $new_file_name,
        "adminMail" => $adminMailResponse,
        "customerMail" => $customerMailResponse
    ]);

} else {

    writeLog("DATABASE INSERT FAILED");

    writeLog(mysqli_stmt_error($stmt));

    echo json_encode([
        "status" => false,
        "message" => "Database insert failed"
    ]);
}

/**
 * =========================================================
 * CLOSE CONNECTIONS
 * =========================================================
 */

mysqli_stmt_close($stmt);

mysqli_close($conn);

?>