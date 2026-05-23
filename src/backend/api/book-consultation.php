<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json");

include "../config/db.php";

require_once "../services/MailService.php";

$logFile = __DIR__ . '/mail-debug.log';

function writeLog($message)
{
    global $logFile;

    file_put_contents(
        $logFile,
        date('Y-m-d H:i:s') . " - " . $message . PHP_EOL,
        FILE_APPEND
    );
}

$data = json_decode(
    file_get_contents("php://input"),
    true
);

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

$stmt->bind_param(
    "ssssss",
    $data['fullName'],
    $data['email'],
    $data['companyName'],
    $data['requirement'],
    $data['bookingDate'],
    $data['bookingSlot']
);

if ($stmt->execute()) {

    writeLog("DATABASE INSERT SUCCESS");

    try {

        $mailService = new MailService();

        writeLog("SENDING ADMIN MAIL");

        $mailService->sendAdminMail($data);

        writeLog("ADMIN MAIL SENT");

        writeLog("SENDING CUSTOMER MAIL");

        $mailService->sendCustomerMail($data);

        writeLog("CUSTOMER MAIL SENT");

        echo json_encode([
            "success" => true,
            "message" => "Consultation booked successfully"
        ]);

    } catch (Exception $e) {

        writeLog("MAIL ERROR: " . $e->getMessage());

        echo json_encode([
            "success" => false,
            "message" => "Mail sending failed"
        ]);
    }

} else {

    writeLog("DATABASE ERROR: " . $conn->error);

    echo json_encode([
        "success" => false,
        "message" => "Database insert failed"
    ]);
}

$stmt->close();

$conn->close();