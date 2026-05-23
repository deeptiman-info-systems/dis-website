<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once '../../PHPMailer/src/Exception.php';
require_once '../../PHPMailer/src/PHPMailer.php';
require_once '../../PHPMailer/src/SMTP.php';

class MailService
{
    private $config;

    public function __construct()
    {
        $this->config = require '../config/mail-config.php';
    }

    private function getMailer()
    {
        $mail = new PHPMailer(true);

        $mail->isSMTP();

        $mail->Host = $this->config['host'];

        $mail->SMTPAuth = true;

        $mail->Username = $this->config['username'];

        $mail->Password = $this->config['password'];

        $mail->SMTPSecure = $this->config['encryption'];

        $mail->Port = $this->config['port'];

        $mail->Timeout = 30;

        $mail->SMTPKeepAlive = false;

        $mail->SMTPDebug = 0;

        $mail->setFrom(
            $this->config['from_email'],
            $this->config['from_name']
        );

        $mail->isHTML(true);

        return $mail;
    }

    public function sendAdminMail($data)
    {
        $mail = $this->getMailer();

        $mail->addAddress('contact@deeptimaan.com');

        $mail->addReplyTo(
            $data['email'],
            $data['fullName']
        );

        $mail->Subject = 'New Consultation Booking';

        $mail->Body = "
            <h2>New Consultation Request</h2>

            <hr>

            <p><strong>Name:</strong> {$data['fullName']}</p>

            <p><strong>Email:</strong> {$data['email']}</p>

            <p><strong>Company:</strong> {$data['companyName']}</p>

            <p><strong>Requirement:</strong><br>{$data['requirement']}</p>

            <p><strong>Date:</strong> {$data['bookingDate']}</p>

            <p><strong>Slot:</strong> {$data['bookingSlot']}</p>
        ";

        return $mail->send();
    }

    public function sendCustomerMail($data)
    {
        $mail = $this->getMailer();

        $mail->addAddress($data['email']);

        $mail->Subject = 'Consultation Request Received';

        $mail->Body = "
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
                <strong>Date:</strong> {$data['bookingDate']}
            </p>

            <p>
                <strong>Time:</strong> {$data['bookingSlot']}
            </p>

            <br>

            <p>
                Regards,<br>
                Deeptimaan Info System
            </p>
        ";

        return $mail->send();
    }
}