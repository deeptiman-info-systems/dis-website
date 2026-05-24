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
 * IMPORT FILES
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
 * GET REQUEST DATA
 * =========================================================
 */

$data = json_decode(
    file_get_contents("php://input"),
    true
);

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

foreach ($requiredFields as $field) {

    if (empty($data[$field])) {

        writeLog("VALIDATION FAILED: {$field} missing");

        echo json_encode([
            "success" => false,
            "message" => ucfirst($field) . " is required"
        ]);

        exit();
    }
}

/**
 * =========================================================
 * INSERT INTO DATABASE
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

/**
 * =========================================================
 * CHECK PREPARE ERROR
 * =========================================================
 */

if (!$stmt) {

    writeLog("PREPARE FAILED: " . $conn->error);

    echo json_encode([
        "success" => false,
        "message" => "Database prepare failed"
    ]);

    exit();
}

/**
 * =========================================================
 * BIND PARAMETERS
 * =========================================================
 */

$stmt->bind_param(
    "ssssss",
    $data['fullName'],
    $data['email'],
    $data['companyName'],
    $data['requirement'],
    $data['bookingDate'],
    $data['bookingSlot']
);

/**
 * =========================================================
 * EXECUTE QUERY
 * =========================================================
 */

if ($stmt->execute()) {

    writeLog("DATABASE INSERT SUCCESS");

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
        <h2>New Consultation Request</h2>

        <hr>

        <p>
            <strong>Name:</strong>
            {$data['fullName']}
        </p>

        <p>
            <strong>Email:</strong>
            {$data['email']}
        </p>

        <p>
            <strong>Company:</strong>
            {$data['companyName']}
        </p>

        <p>
            <strong>Requirement:</strong><br>
            {$data['requirement']}
        </p>

        <p>
            <strong>Date:</strong>
            {$data['bookingDate']}
        </p>

        <p>
            <strong>Slot:</strong>
            {$data['bookingSlot']}
        </p>
    ";

    /**
     * =========================================================
     * CUSTOMER EMAIL BODY
     * =========================================================
     */

    $customerBody = "
        <h2>Hello {$data['fullName']},</h2>

        <p>
            Thank you for booking a consultation with us.
        </p>

        <p>
            Our team will contact you shortly.
        </p>

        <hr>

        <h3>Booking Details</h3>

        <p>
            <strong>Date:</strong>
            {$data['bookingDate']}
        </p>

        <p>
            <strong>Time:</strong>
            {$data['bookingSlot']}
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

    writeLog("SENDING ADMIN MAIL");

    $adminMailResponse = $mailService->sendMail([

        'to_email' => 'contact@deeptimaan.com',

        'to_name' => 'Admin',

        'reply_to_email' => $data['email'],

        'reply_to_name' => $data['fullName'],

        'subject' => 'New Consultation Booking',

        'body' => $adminBody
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

    writeLog("SENDING CUSTOMER MAIL");

    $customerMailResponse = $mailService->sendMail([

        'to_email' => $data['email'],

        'to_name' => $data['fullName'],

        'subject' => 'Consultation Request Received',

        'body' => $customerBody
    ]);

    writeLog(
        "CUSTOMER MAIL RESPONSE: " .
        json_encode($customerMailResponse)
    );

    /**
     * =========================================================
     * FINAL RESPONSE
     * =========================================================
     */

    echo json_encode([
        "success" => true,
        "message" => "Consultation booked successfully",
        "adminMail" => $adminMailResponse,
        "customerMail" => $customerMailResponse
    ]);

} else {

    writeLog("DATABASE INSERT FAILED");

    writeLog("MYSQL ERROR: " . $stmt->error);

    echo json_encode([
        "success" => false,
        "message" => "Database insert failed"
    ]);
}

/**
 * =========================================================
 * CLOSE CONNECTIONS
 * =========================================================
 */

$stmt->close();

$conn->close();

?>