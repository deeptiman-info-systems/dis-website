<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$data = json_decode(file_get_contents("php://input"));

$full_name    = $data->full_name;
$email        = $data->email;
$mobile       = $data->mobile;
$whatsapp     = $data->whatsapp;
$country      = $data->country;
$company_name = $data->company_name;
$service      = $data->service;
$message      = $data->message;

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

if($conn->query($sql) === TRUE){

    echo json_encode([
        "status" => true,
        "message" => "Contact Saved Successfully"
    ]);

}else{

    echo json_encode([
        "status" => false,
        "message" => "Failed to Save Contact"
    ]);

}

$conn->close();

?>