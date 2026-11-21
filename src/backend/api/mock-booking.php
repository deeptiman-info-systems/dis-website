<?php

/**
 * =========================================================
 * MOCK BOOKING API (For Testing Without Database)
 * =========================================================
 * This endpoint simulates a successful booking without
 * requiring a database connection. Use this to verify
 * the form and CORS are working correctly.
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

// Get the input
$input = file_get_contents("php://input");
$data = json_decode($input, true);

// Validate
if (empty($data['fullName']) || empty($data['email'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Missing required fields"
    ]);
    exit();
}

// Simulate success
http_response_code(200);
echo json_encode([
    "success" => true,
    "message" => "Consultation booked successfully!",
    "data" => [
        "name" => $data['fullName'],
        "email" => $data['email'],
        "company" => $data['companyName'] ?? 'N/A',
        "date" => $data['bookingDate'] ?? 'N/A',
        "time" => $data['bookingSlot'] ?? 'N/A',
        "timestamp" => date('Y-m-d H:i:s')
    ]
]);

?>
