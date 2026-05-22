$userMail = new PHPMailer(true);

$userMail->isSMTP();
$userMail->Host = 'smtpout.secureserver.net';
$userMail->SMTPAuth = true;
$userMail->Username = 'info@deeptimaan.com';
$userMail->Password = 'Dishyd@2026';
$userMail->SMTPSecure = 'tls';
$userMail->Port = 587;

$userMail->setFrom('info@deeptimaan.com', 'Deeptimaan Info System');

$userMail->addAddress($email);

$userMail->isHTML(true);

$userMail->Subject = 'Thank You For Contacting Us';

$userMail->Body = "
<h2>Thank You $name</h2>

<p>We have received your inquiry.</p>

<p>Our team will contact you shortly.</p>

<br>

<p>Regards,<br>
Deeptimaan Info System</p>
";

$userMail->send();