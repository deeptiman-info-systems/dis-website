<?php

// =========================================================
// ENABLE ERROR REPORTING
// =========================================================

error_reporting(E_ALL);
ini_set('display_errors', 1);

// =========================================================
// JSON RESPONSE
// =========================================================

header("Content-Type: application/json");

// =========================================================
// CORS CONFIGURATION
// =========================================================

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// =========================================================
// DATABASE CONNECTION
// =========================================================

include "../config/db.php";

// =========================================================
// ALLOW ONLY POST METHOD
// =========================================================

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {

    echo json_encode([
        "status" => false,
        "message" => "Only POST method allowed"
    ]);

    exit;
}

// =========================================================
// GET FORM VALUES
// =========================================================

$full_name = trim($_POST['full_name'] ?? '');
$email = trim($_POST['email'] ?? '');
$position = trim($_POST['position'] ?? '');
$experience = trim($_POST['experience'] ?? '');
$cover_letter = trim($_POST['cover_letter'] ?? '');

// =========================================================
// SERVER SIDE VALIDATION
// =========================================================

// FULL NAME VALIDATION

if (empty($full_name)) {

    echo json_encode([
        "status" => false,
        "message" => "Full name is required"
    ]);

    exit;
}

// MINIMUM NAME LENGTH

if (strlen($full_name) < 3) {

    echo json_encode([
        "status" => false,
        "message" => "Full name must be minimum 3 characters"
    ]);

    exit;
}

// EMAIL VALIDATION

if (empty($email)) {

    echo json_encode([
        "status" => false,
        "message" => "Email is required"
    ]);

    exit;
}

// EMAIL FORMAT VALIDATION

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    echo json_encode([
        "status" => false,
        "message" => "Invalid email address"
    ]);

    exit;
}

// POSITION VALIDATION

if (empty($position)) {

    echo json_encode([
        "status" => false,
        "message" => "Position is required"
    ]);

    exit;
}

// EXPERIENCE VALIDATION

if (empty($experience)) {

    echo json_encode([
        "status" => false,
        "message" => "Experience is required"
    ]);

    exit;
}

// COVER LETTER VALIDATION

if (empty($cover_letter)) {

    echo json_encode([
        "status" => false,
        "message" => "Cover letter is required"
    ]);

    exit;
}

// COVER LETTER MINIMUM LENGTH

if (strlen($cover_letter) < 20) {

    echo json_encode([
        "status" => false,
        "message" => "Cover letter must be minimum 20 characters"
    ]);

    exit;
}

// =========================================================
// FILE VALIDATION
// =========================================================

if (!isset($_FILES['resume'])) {

    echo json_encode([
        "status" => false,
        "message" => "Resume file is required"
    ]);

    exit;
}

// =========================================================
// FILE VARIABLES
// =========================================================

$file = $_FILES['resume'];

$file_name = $file['name'];
$file_tmp_name = $file['tmp_name'];
$file_size = $file['size'];
$file_error = $file['error'];

// =========================================================
// FILE ERROR CHECK
// =========================================================

if ($file_error !== 0) {

    echo json_encode([
        "status" => false,
        "message" => "File upload failed"
    ]);

    exit;
}

// =========================================================
// FILE EXTENSION
// =========================================================

$file_extension = strtolower(
    pathinfo(
        $file_name,
        PATHINFO_EXTENSION
    )
);

// =========================================================
// ALLOWED FILE TYPES
// =========================================================

$allowed_extensions = [
    'pdf',
    'doc',
    'docx'
];

// =========================================================
// FILE TYPE VALIDATION
// =========================================================

if (!in_array($file_extension, $allowed_extensions)) {

    echo json_encode([
        "status" => false,
        "message" => "Only PDF, DOC and DOCX files are allowed"
    ]);

    exit;
}

// =========================================================
// FILE SIZE VALIDATION
// =========================================================

if ($file_size > 5 * 1024 * 1024) {

    echo json_encode([
        "status" => false,
        "message" => "File size must be less than 5MB"
    ]);

    exit;
}

// =========================================================
// CREATE UPLOAD DIRECTORY
// =========================================================

$upload_directory = "uploads/resumes/";

// CHECK DIRECTORY EXISTS

if (!is_dir($upload_directory)) {

    mkdir(
        $upload_directory,
        0777,
        true
    );
}

// =========================================================
// GENERATE FILE NAME USING CANDIDATE NAME + TIMESTAMP
// =========================================================

// REMOVE SPECIAL CHARACTERS FROM NAME

$clean_name = preg_replace(
    "/[^a-zA-Z0-9]/",
    "_",
    strtolower($full_name)
);

// REMOVE MULTIPLE UNDERSCORES

$clean_name = preg_replace(
    '/_+/',
    '_',
    $clean_name
);

// REMOVE STARTING OR ENDING UNDERSCORES

$clean_name = trim($clean_name, '_');

// CURRENT TIMESTAMP

$current_timestamp = date("Ymd_His");

// FINAL FILE NAME

$new_file_name =
    $clean_name
    . "_"
    . $current_timestamp
    . "."
    . $file_extension;

// =========================================================
// FINAL FILE PATH
// =========================================================

$destination =
    $upload_directory
    . $new_file_name;

// =========================================================
// MOVE FILE
// =========================================================

$upload_success = move_uploaded_file(
    $file_tmp_name,
    $destination
);

// =========================================================
// FILE MOVE CHECK
// =========================================================

if (!$upload_success) {

    echo json_encode([
        "status" => false,
        "message" => "Failed to upload resume"
    ]);

    exit;
}

// =========================================================
// INSERT QUERY
// =========================================================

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

// =========================================================
// PREPARE STATEMENT
// =========================================================

$stmt = mysqli_prepare(
    $conn,
    $sql
);

// =========================================================
// PREPARE VALIDATION
// =========================================================

if (!$stmt) {

    echo json_encode([
        "status" => false,
        "message" => "Database prepare failed"
    ]);

    exit;
}

// =========================================================
// BIND PARAMETERS
// =========================================================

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

// =========================================================
// EXECUTE QUERY
// =========================================================

$execute = mysqli_stmt_execute($stmt);

// =========================================================
// SUCCESS RESPONSE
// =========================================================

if ($execute) {

    echo json_encode([
        "status" => true,
        "message" => "Application submitted successfully",
        "file_name" => $new_file_name
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Database insert failed"
    ]);
}

// =========================================================
// CLOSE CONNECTIONS
// =========================================================

mysqli_stmt_close($stmt);
mysqli_close($conn);

?>