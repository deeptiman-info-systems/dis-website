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

            $mail = new PHPMailer(true);

            $mail->isSMTP();

            $mail->Host       = $this->config['host'];

            $mail->SMTPAuth   = true;

            $mail->Username   = $this->config['username'];

            $mail->Password   = $this->config['password'];

            $mail->SMTPSecure = $this->config['encryption'];

            $mail->Port       = $this->config['port'];

            $mail->Timeout = 30;

            $mail->SMTPKeepAlive = false;

            /**
             * =========================================================
             * SMTP DEBUG
             * =========================================================
             */

            $mail->SMTPDebug = SMTP::DEBUG_SERVER;

            $mail->Debugoutput = function ($str, $level) {

                $this->log("SMTP DEBUG [$level]: $str");
            };

            /**
             * =========================================================
             * FROM
             * =========================================================
             */

            $mail->setFrom(
                $this->config['from_email'],
                $this->config['from_name']
            );

            $mail->isHTML(true);

            return $mail;

        } catch (Exception $e) {

            $this->log("GETMAILER ERROR: " . $e->getMessage());

            throw $e;
        }
    }

    /**
     * =========================================================
     * REUSABLE SEND MAIL FUNCTION
     * =========================================================
     */
    public function sendMail($mailData)
    {
        try {

            $this->log("STARTING SEND MAIL");

            $mail = $this->getMailer();

            /**
             * =========================================================
             * TO EMAIL
             * =========================================================
             */

            $mail->addAddress(
                $mailData['to_email'],
                $mailData['to_name'] ?? ''
            );

            $this->log("RECIPIENT ADDED");

            /**
             * =========================================================
             * REPLY TO
             * =========================================================
             */

            if (!empty($mailData['reply_to_email'])) {

                $mail->addReplyTo(
                    $mailData['reply_to_email'],
                    $mailData['reply_to_name'] ?? ''
                );

                $this->log("REPLY TO ADDED");
            }

            /**
             * =========================================================
             * SUBJECT
             * =========================================================
             */

            $mail->Subject = $mailData['subject'];

            /**
             * =========================================================
             * BODY
             * =========================================================
             */

            $mail->Body = $mailData['body'];

            /**
             * =========================================================
             * ALT BODY
             * =========================================================
             */

            $mail->AltBody = strip_tags($mailData['body']);

            /**
             * =========================================================
             * ATTACHMENTS (OPTIONAL)
             * =========================================================
             */

            if (!empty($mailData['attachments'])) {

                foreach ($mailData['attachments'] as $attachment) {

                    $mail->addAttachment($attachment);
                }
            }

            /**
             * =========================================================
             * SEND MAIL
             * =========================================================
             */

            $result = $mail->send();

            $this->log("MAIL SENT SUCCESSFULLY");

            return [
                'success' => true,
                'message' => 'Mail sent successfully'
            ];

        } catch (Exception $e) {

            $this->log("MAIL FAILED");

            $this->log("ERROR MESSAGE: " . $e->getMessage());

            $this->log("PHPMAILER ERROR: " . $mail->ErrorInfo);

            return [
                'success' => false,
                'message' => $mail->ErrorInfo
            ];
        }
    }
}
?>