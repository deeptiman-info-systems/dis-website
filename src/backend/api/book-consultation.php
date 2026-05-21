<?php

// ======================================================
// ENABLE ERRORS
// ======================================================

error_reporting(E_ALL);
ini_set('display_errors', 1);

// ======================================================
// JSON RESPONSE
// ======================================================

header("Content-Type: application/json");

// ======================================================
// CORS
// ======================================================

header("Access-Control-Allow-Origin: *");

header("Access-Control-Allow-Methods: POST, OPTIONS");

header("Access-Control-Allow-Headers: Content-Type");

// =====================================================
// INCLUDE DATABASE CONNECTION FILE
// =====================================================
include "../config/db.php";

// ======================================================
// HANDLE PREFLIGHT
// ======================================================

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ======================================================
// GET JSON DATA
// ======================================================

$data = json_decode(
    file_get_contents("php://input"),
    true
);

// ======================================================
// VALIDATE
// ======================================================

if (
    empty($data['fullName']) ||
    empty($data['email']) ||
    empty($data['companyName']) ||
    empty($data['requirement']) ||
    empty($data['bookingDate']) ||
    empty($data['bookingSlot'])
) {

    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);

    exit();

}

// ======================================================
// SANITIZE
// ======================================================

$fullName = $conn->real_escape_string($data['fullName']);

$email = $conn->real_escape_string($data['email']);

$companyName = $conn->real_escape_string($data['companyName']);

$requirement = $conn->real_escape_string($data['requirement']);

$bookingDate = $conn->real_escape_string($data['bookingDate']);

$bookingSlot = $conn->real_escape_string($data['bookingSlot']);

// ======================================================
// INSERT QUERY
// ======================================================

$sql = "INSERT INTO consultations (

    full_name,
    email,
    company_name,
    requirement,
    booking_date,
    booking_slot

) VALUES (

    '$fullName',
    '$email',
    '$companyName',
    '$requirement',
    '$bookingDate',
    '$bookingSlot'

)";

// ======================================================
// EXECUTE
// ======================================================

if ($conn->query($sql) === TRUE) {

    echo json_encode([
        "success" => true,
        "message" => "Consultation booked successfully"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Failed to save booking"
    ]);

}

$conn->close();

?>