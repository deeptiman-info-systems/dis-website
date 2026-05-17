<?php

// Set response type as JSON
header("Content-Type: application/json");

// Allow API access from any domain (CORS)
header("Access-Control-Allow-Origin: *");

// Allow only POST requests
header("Access-Control-Allow-Methods: POST");

// Allow Content-Type header in requests
header("Access-Control-Allow-Headers: Content-Type");


// Include database connection file
include "../config/db.php";


// Read JSON data sent from Angular/frontend
$data = json_decode(file_get_contents("php://input"));


// Get values from request body
$full_name    = $data->full_name;
$email        = $data->email;
$mobile       = $data->mobile;
$whatsapp     = $data->whatsapp;
$country      = $data->country;
$company_name = $data->company_name;
$service      = $data->service;
$message      = $data->message;


// SQL query to insert contact details into contacts table
$sql = "INSERT INTO contacts
(
    full_name,
    email,
    mobile,
    whatsapp,
    country,
    company_name,
    service,
    message
)
VALUES
(
    '$full_name',
    '$email',
    '$mobile',
    '$whatsapp',
    '$country',
    '$company_name',
    '$service',
    '$message'
)";


// Execute query and check result
if($conn->query($sql) === TRUE){

    // Success response
    echo json_encode([
        "status" => true,
        "message" => "Contact Saved Successfully"
    ]);

}else{

    // Failure response
    echo json_encode([
        "status" => false,
        "message" => "Failed to Save Contact"
    ]);

}


// Close database connection
$conn->close();

?>