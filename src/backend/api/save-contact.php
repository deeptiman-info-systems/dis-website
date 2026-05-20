<?php

// =====================================================
// SET RESPONSE TYPE AS JSON
// =====================================================
header("Content-Type: application/json");

// =====================================================
// ALLOW API ACCESS FROM ANY DOMAIN (CORS)
// =====================================================
header("Access-Control-Allow-Origin: *");

// =====================================================
// ALLOW ONLY POST REQUESTS
// =====================================================
header("Access-Control-Allow-Methods: POST");

// =====================================================
// ALLOW CONTENT-TYPE HEADER
// =====================================================
header("Access-Control-Allow-Headers: Content-Type");


// =====================================================
// INCLUDE DATABASE CONNECTION FILE
// =====================================================
include "../config/db.php";


// =====================================================
// READ JSON DATA FROM FRONTEND
// =====================================================
$data = json_decode(file_get_contents("php://input"));


// =====================================================
// GET VALUES SAFELY
// =====================================================
$full_name    = trim($data->full_name ?? '');
$email        = trim($data->email ?? '');
$mobile       = trim($data->mobile ?? '');
$whatsapp     = trim($data->whatsapp ?? '');
$country      = trim($data->country ?? '');
$company_name = trim($data->company_name ?? '');
$message      = trim($data->message ?? '');


// =====================================================
// HANDLE MULTISELECT SERVICES
// FRONTEND SENDS ARRAY
// =====================================================
$services = $data->services ?? [];


// =====================================================
// VALIDATION ARRAY
// =====================================================
$errors = [];


// =====================================================
// FULL NAME VALIDATION
// =====================================================
if (empty($full_name)) {

    $errors["full_name"] = "Full name is required";

} elseif (strlen($full_name) < 3) {

    $errors["full_name"] = "Full name must be at least 3 characters";
}


// =====================================================
// EMAIL VALIDATION
// =====================================================
if (empty($email)) {

    $errors["email"] = "Email is required";

} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    $errors["email"] = "Invalid email format";
}


// =====================================================
// MOBILE VALIDATION
// =====================================================
if (empty($mobile)) {

    $errors["mobile"] = "Mobile number is required";

} elseif (!preg_match('/^[0-9]{10,15}$/', $mobile)) {

    $errors["mobile"] = "Invalid mobile number";
}


// =====================================================
// WHATSAPP VALIDATION
// =====================================================
if (!empty($whatsapp)) {

    if (!preg_match('/^[0-9]{10,15}$/', $whatsapp)) {

        $errors["whatsapp"] = "Invalid WhatsApp number";
    }
}


// =====================================================
// COUNTRY VALIDATION
// =====================================================
if (empty($country)) {

    $errors["country"] = "Country is required";
}


// =====================================================
// COMPANY NAME VALIDATION
// =====================================================
if (empty($company_name)) {

    $errors["company_name"] = "Company name is required";
}


// =====================================================
// SERVICES VALIDATION
// =====================================================
if (empty($services) || !is_array($services)) {

    $errors["services"] = "Please select at least one service";
}


// =====================================================
// MESSAGE VALIDATION
// =====================================================
if (empty($message)) {

    $errors["message"] = "Message is required";

} elseif (strlen($message) > 500) {

    $errors["message"] = "Message cannot exceed 500 characters";
}


// =====================================================
// RETURN VALIDATION ERRORS
// =====================================================
if (!empty($errors)) {

    echo json_encode([
        "status" => false,
        "errors" => $errors
    ]);

    exit;
}


// =====================================================
// CONVERT SERVICES ARRAY TO STRING
// =====================================================
$services_string = implode(", ", $services);


// =====================================================
// PREPARED SQL QUERY (SECURE)
// =====================================================
$stmt = $conn->prepare("
    INSERT INTO contacts
    (
        full_name,
        email,
        mobile,
        whatsapp,
        country,
        company_name,
        services,
        message
    )
    VALUES
    (
        ?, ?, ?, ?, ?, ?, ?, ?
    )
");


// =====================================================
// CHECK PREPARE ERROR
// =====================================================
if (!$stmt) {

    echo json_encode([
        "status" => false,
        "message" => "Database prepare failed",
        "error" => $conn->error
    ]);

    exit;
}


// =====================================================
// BIND PARAMETERS
// =====================================================
$stmt->bind_param(
    "ssssssss",
    $full_name,
    $email,
    $mobile,
    $whatsapp,
    $country,
    $company_name,
    $services_string,
    $message
);


// =====================================================
// EXECUTE QUERY
// =====================================================
if ($stmt->execute()) {

    // SUCCESS RESPONSE
    echo json_encode([
        "status" => true,
        "message" => "Contact Saved Successfully"
    ]);

} else {

    // FAILURE RESPONSE
    echo json_encode([
        "status" => false,
        "message" => "Failed to Save Contact",
        "error" => $stmt->error
    ]);
}


// =====================================================
// CLOSE CONNECTION
// =====================================================
$stmt->close();
$conn->close();

?>