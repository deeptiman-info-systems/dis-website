<?php

/**
 * =====================================================
 * ERROR REPORTING
 * =====================================================
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

/**
 * =====================================================
 * RESPONSE TYPE
 * =====================================================
 */

header("Content-Type: application/json");

/**
 * =====================================================
 * CORS CONFIGURATION
 * =====================================================
 */

header("Access-Control-Allow-Origin: *");

header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

header("Access-Control-Allow-Headers: Content-Type, Authorization");

header("Access-Control-Max-Age: 3600");

/**
 * =====================================================
 * HANDLE PREFLIGHT REQUESTS
 * =====================================================
 */

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

/**
 * =====================================================
 * INCLUDE FILES
 * =====================================================
 */

include "../config/db.php";

require_once "../services/MailService.php";

/**
 * =====================================================
 * LOG FILE
 * =====================================================
 */

$logFile = __DIR__ . '/mail-debug.log';

/**
 * =====================================================
 * LOGGER FUNCTION
 * =====================================================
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
 * =====================================================
 * READ JSON DATA
 * =====================================================
 */

$data = json_decode(
    file_get_contents("php://input"),
    true
);

/**
 * =====================================================
 * GET VALUES SAFELY
 * =====================================================
 */

$full_name    = trim($data['full_name'] ?? '');

$email        = trim($data['email'] ?? '');

$mobile       = trim($data['mobile'] ?? '');

$whatsapp     = trim($data['whatsapp'] ?? '');

$country      = trim($data['country'] ?? '');

$company_name = trim($data['company_name'] ?? '');

$message      = trim($data['message'] ?? '');

/**
 * =====================================================
 * SERVICES ARRAY
 * =====================================================
 */

$services = $data['services'] ?? [];

/**
 * =====================================================
 * VALIDATION ARRAY
 * =====================================================
 */

$errors = [];

/**
 * =====================================================
 * FULL NAME VALIDATION
 * =====================================================
 */

if (empty($full_name)) {

    $errors["full_name"] = "Full name is required";

} elseif (strlen($full_name) < 3) {

    $errors["full_name"] =
        "Full name must be at least 3 characters";
}

/**
 * =====================================================
 * EMAIL VALIDATION
 * =====================================================
 */

if (empty($email)) {

    $errors["email"] = "Email is required";

} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    $errors["email"] = "Invalid email format";
}

/**
 * =====================================================
 * MOBILE VALIDATION
 * =====================================================
 */

if (empty($mobile)) {

    $errors["mobile"] = "Mobile number is required";

} elseif (!preg_match('/^[0-9]{10,15}$/', $mobile)) {

    $errors["mobile"] = "Invalid mobile number";
}

/**
 * =====================================================
 * WHATSAPP VALIDATION
 * =====================================================
 */

if (!empty($whatsapp)) {

    if (!preg_match('/^[0-9]{10,15}$/', $whatsapp)) {

        $errors["whatsapp"] =
            "Invalid WhatsApp number";
    }
}

/**
 * =====================================================
 * COUNTRY VALIDATION
 * =====================================================
 */

if (empty($country)) {

    $errors["country"] = "Country is required";
}

/**
 * =====================================================
 * COMPANY NAME VALIDATION
 * =====================================================
 */

if (empty($company_name)) {

    $errors["company_name"] =
        "Company name is required";
}

/**
 * =====================================================
 * SERVICES VALIDATION
 * =====================================================
 */

if (empty($services) || !is_array($services)) {

    $errors["services"] =
        "Please select at least one service";
}

/**
 * =====================================================
 * MESSAGE VALIDATION
 * =====================================================
 */

if (empty($message)) {

    $errors["message"] = "Message is required";

} elseif (strlen($message) > 500) {

    $errors["message"] =
        "Message cannot exceed 500 characters";
}

/**
 * =====================================================
 * RETURN VALIDATION ERRORS
 * =====================================================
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
 * =====================================================
 * CONVERT SERVICES ARRAY TO STRING
 * =====================================================
 */

$services_string = implode(", ", $services);

/**
 * =====================================================
 * PREPARE INSERT QUERY
 * =====================================================
 */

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

/**
 * =====================================================
 * CHECK PREPARE ERROR
 * =====================================================
 */

if (!$stmt) {

    writeLog("DATABASE PREPARE FAILED");

    writeLog($conn->error);

    echo json_encode([
        "status" => false,
        "message" => "Database prepare failed"
    ]);

    exit;
}

/**
 * =====================================================
 * BIND PARAMETERS
 * =====================================================
 */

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

/**
 * =====================================================
 * EXECUTE QUERY
 * =====================================================
 */

if ($stmt->execute()) {

    writeLog("CONTACT INSERTED SUCCESSFULLY");

    /**
     * =====================================================
     * INITIALIZE MAIL SERVICE
     * =====================================================
     */

    $mailService = new MailService();

    /**
     * =====================================================
     * ADMIN EMAIL BODY
     * =====================================================
     */

    $adminBody = "
        <h2>New Contact Inquiry</h2>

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
            <strong>Mobile:</strong>
            {$mobile}
        </p>

        <p>
            <strong>WhatsApp:</strong>
            {$whatsapp}
        </p>

        <p>
            <strong>Country:</strong>
            {$country}
        </p>

        <p>
            <strong>Company Name:</strong>
            {$company_name}
        </p>

        <p>
            <strong>Services:</strong>
            {$services_string}
        </p>

        <p>
            <strong>Message:</strong><br>
            {$message}
        </p>
    ";

    /**
     * =====================================================
     * CUSTOMER EMAIL BODY
     * =====================================================
     */

    $customerBody = "
        <h2>Hello {$full_name},</h2>

        <p>
            Thank you for contacting us.
        </p>

        <p>
            Our team has received your inquiry and
            will connect with you shortly.
        </p>

        <hr>

        <h3>Your Submitted Details</h3>

        <p>
            <strong>Company:</strong>
            {$company_name}
        </p>

        <p>
            <strong>Services:</strong>
            {$services_string}
        </p>

        <br>

        <p>
            Regards,<br>
            Deeptimaan Info Systems
        </p>
    ";

    /**
     * =====================================================
     * SEND ADMIN EMAIL
     * =====================================================
     */

    writeLog("SENDING ADMIN EMAIL");

    $adminMailResponse = $mailService->sendMail([

        'to_email' => 'contact@deeptimaan.com',

        'to_name' => 'Admin',

        'reply_to_email' => $email,

        'reply_to_name' => $full_name,

        'subject' => 'New Contact Inquiry',

        'body' => $adminBody
    ]);

    writeLog(
        "ADMIN MAIL RESPONSE: " .
        json_encode($adminMailResponse)
    );

    /**
     * =====================================================
     * SEND CUSTOMER EMAIL
     * =====================================================
     */

    writeLog("SENDING CUSTOMER EMAIL");

    $customerMailResponse = $mailService->sendMail([

        'to_email' => $email,

        'to_name' => $full_name,

        'subject' => 'We Received Your Inquiry',

        'body' => $customerBody
    ]);

    writeLog(
        "CUSTOMER MAIL RESPONSE: " .
        json_encode($customerMailResponse)
    );

    /**
     * =====================================================
     * SUCCESS RESPONSE
     * =====================================================
     */

    echo json_encode([
        "status" => true,
        "message" => "Contact saved successfully",
        "adminMail" => $adminMailResponse,
        "customerMail" => $customerMailResponse
    ]);

} else {

    writeLog("DATABASE INSERT FAILED");

    writeLog($stmt->error);

    echo json_encode([
        "status" => false,
        "message" => "Failed to save contact",
        "error" => $stmt->error
    ]);
}

/**
 * =====================================================
 * CLOSE CONNECTIONS
 * =====================================================
 */

$stmt->close();

$conn->close();

?>