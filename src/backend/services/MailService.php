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
             * SMTP DEBUG
             * =========================================================
             */

            $mail->SMTPDebug = SMTP::DEBUG_OFF;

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
     * ASYNC SEND MAIL
     * =========================================================
     */
    public function sendMail($mailData)
    {
        try {

            /**
             * =========================================================
             * RETURN RESPONSE IMMEDIATELY
             * =========================================================
             */

            if (function_exists('fastcgi_finish_request')) {

                ignore_user_abort(true);

                ob_start();

                echo json_encode([
                    'success' => true,
                    'message' => 'Mail request accepted'
                ]);

                header('Content-Type: application/json');

                header('Connection: close');

                header('Content-Length: ' . ob_get_length());

                ob_end_flush();

                flush();

                fastcgi_finish_request();
            }

            $this->log("STARTING ASYNC MAIL SEND");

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
             * ATTACHMENTS
             * =========================================================
             */

            if (!empty($mailData['attachments'])) {

                foreach ($mailData['attachments'] as $attachment) {

                    if (file_exists($attachment)) {

                        $mail->addAttachment($attachment);
                    }
                }
            }

            /**
             * =========================================================
             * SEND MAIL
             * =========================================================
             */

            $mail->send();

            $this->log("MAIL SENT SUCCESSFULLY");

            return true;

        } catch (Exception $e) {

            $this->log("MAIL FAILED");

            $this->log("ERROR MESSAGE: " . $e->getMessage());

            if (isset($mail)) {

                $this->log("PHPMAILER ERROR: " . $mail->ErrorInfo);
            }

            return false;
        }
    }
}

?>