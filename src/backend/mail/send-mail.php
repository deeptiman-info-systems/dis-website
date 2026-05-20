<?php

// ==============================================
// RESPONSE TYPE
// ==============================================

header("Content-Type: application/json");

// ==============================================
// CORS HEADERS
// ==============================================

header("Access-Control-Allow-Origin: *");

header("Access-Control-Allow-Methods: POST");

header("Access-Control-Allow-Headers: Content-Type");

// ==============================================
// IMPORT PHPMailer CLASSES
// ==============================================

use PHPMailer\PHPMailer\PHPMailer;

use PHPMailer\PHPMailer\Exception;

// ==============================================
// INCLUDE PHPMailer FILES
// ==============================================

require 'PHPMailer/src/Exception.php';

require 'PHPMailer/src/PHPMailer.php';

require 'PHPMailer/src/SMTP.php';

// ==============================================
// READ ANGULAR REQUEST DATA
// ==============================================

$data = json_decode(
    file_get_contents("php://input")
);

// ==============================================
// GET FORM VALUES
// ==============================================

$name = $data->name;

$email = $data->email;

$message = $data->message;

// ==============================================
// CREATE MAIL OBJECT
// ==============================================

$mail = new PHPMailer(true);

try {

    // ==========================================
    // SMTP CONFIGURATION
    // ==========================================

    // Enable SMTP
    $mail->isSMTP();

    // SMTP server
    $mail->Host = 'smtp.office365.com';

    // SMTP authentication
    $mail->SMTPAuth = true;

    // Your email
    $mail->Username = 'yourmail@yourdomain.com';

    // Your email password
    $mail->Password = 'YOUR_PASSWORD';

    // TLS encryption
    $mail->SMTPSecure = 'tls';

    // SMTP port
    $mail->Port = 587;

    // ==========================================
    // EMAIL SETTINGS
    // ==========================================

    // Sender email
    $mail->setFrom(
        'yourmail@yourdomain.com',
        'DIS Website'
    );

    // Receiver email
    $mail->addAddress(
        'yourmail@yourdomain.com'
    );

    // ==========================================
    // EMAIL CONTENT
    // ==========================================

    // HTML email
    $mail->isHTML(true);

    // Subject
    $mail->Subject =
        'New Contact Form Message';

    // Email body
    $mail->Body = "

        <h2>New Contact Message</h2>

        <p>
            <b>Name:</b> $name
        </p>

        <p>
            <b>Email:</b> $email
        </p>

        <p>
            <b>Message:</b><br>
            $message
        </p>

    ";

    // ==========================================
    // SEND EMAIL
    // ==========================================

    $mail->send();

    // Success response
    echo json_encode([

        "status" => "success",

        "message" => "Mail Sent Successfully"

    ]);

} catch (Exception $e) {

    // Error response
    echo json_encode([

        "status" => "error",

        "message" => $mail->ErrorInfo

    ]);
}

?>