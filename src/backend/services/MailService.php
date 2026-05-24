<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

require_once '../../PHPMailer/src/Exception.php';
require_once '../../PHPMailer/src/PHPMailer.php';
require_once '../../PHPMailer/src/SMTP.php';

class MailService
{
    private $config;

    private $logFile;

    public function __construct()
    {
        $this->config = require '../config/mail-config.php';

        $this->logFile = __DIR__ . '/mail-debug.log';

        $this->log("=================================================");

        $this->log("MAIL SERVICE INITIALIZED");

        $this->log("TIME: " . date('Y-m-d H:i:s'));
    }

    /**
     * =========================================================
     * LOGGER
     * =========================================================
     */
    private function log($message)
    {
        file_put_contents(
            $this->logFile,
            "[" . date('Y-m-d H:i:s') . "] " . $message . PHP_EOL,
            FILE_APPEND
        );
    }

    /**
     * =========================================================
     * CREATE MAILER
     * =========================================================
     */
    private function getMailer()
    {
        try {

            $this->log("CREATING PHPMAILER INSTANCE");

            $mail = new PHPMailer(true);

            $mail->isSMTP();

            $this->log("SMTP ENABLED");

            $mail->Host = $this->config['host'];

            $mail->SMTPAuth = true;

            $mail->Username = $this->config['username'];

            $mail->Password = $this->config['password'];

            $mail->SMTPSecure = $this->config['encryption'];

            $mail->Port = $this->config['port'];

            $mail->Timeout = 30;

            $mail->SMTPKeepAlive = false;

            /**
             * =========================================================
             * ENABLE SMTP DEBUG
             * =========================================================
             */

            $mail->SMTPDebug = SMTP::DEBUG_SERVER;

            $mail->Debugoutput = function ($str, $level) {

                $this->log("SMTP DEBUG [$level]: $str");
            };

            $this->log("SMTP HOST: " . $this->config['host']);

            $this->log("SMTP PORT: " . $this->config['port']);

            $this->log("SMTP USERNAME: " . $this->config['username']);

            $this->log("SMTP ENCRYPTION: " . $this->config['encryption']);

            /**
             * =========================================================
             * FROM EMAIL
             * =========================================================
             */

            $mail->setFrom(
                $this->config['from_email'],
                $this->config['from_name']
            );

            $this->log("FROM EMAIL SET");

            $mail->isHTML(true);

            return $mail;

        } catch (Exception $e) {

            $this->log("GETMAILER ERROR: " . $e->getMessage());

            throw $e;
        }
    }

    /**
     * =========================================================
     * SEND ADMIN EMAIL
     * =========================================================
     */
    public function sendAdminMail($data)
    {
        try {

            $this->log("STARTING ADMIN MAIL");

            $mail = $this->getMailer();

            $mail->addAddress('contact@deeptimaan.com');

            $this->log("ADMIN RECIPIENT ADDED");

            $mail->addReplyTo(
                $data['email'],
                $data['fullName']
            );

            $this->log("REPLY TO ADDED");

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

            $this->log("ADMIN EMAIL BODY CREATED");

            $result = $mail->send();

            $this->log("ADMIN EMAIL SENT SUCCESSFULLY");

            return $result;

        } catch (Exception $e) {

            $this->log("ADMIN MAIL FAILED");

            $this->log("ERROR MESSAGE: " . $e->getMessage());

            $this->log("PHPMAILER ERROR: " . $mail->ErrorInfo);

            return false;
        }
    }

    /**
     * =========================================================
     * SEND CUSTOMER EMAIL
     * =========================================================
     */
    public function sendCustomerMail($data)
    {
        try {

            $this->log("STARTING CUSTOMER MAIL");

            $mail = $this->getMailer();

            $mail->addAddress($data['email']);

            $this->log("CUSTOMER RECIPIENT ADDED");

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
                    Deeptimaan Info Systems
                </p>
            ";

            $this->log("CUSTOMER EMAIL BODY CREATED");

            $result = $mail->send();

            $this->log("CUSTOMER EMAIL SENT SUCCESSFULLY");

            return $result;

        } catch (Exception $e) {

            $this->log("CUSTOMER MAIL FAILED");

            $this->log("ERROR MESSAGE: " . $e->getMessage());

            $this->log("PHPMAILER ERROR: " . $mail->ErrorInfo);

            return false;
        }
    }
}
?>