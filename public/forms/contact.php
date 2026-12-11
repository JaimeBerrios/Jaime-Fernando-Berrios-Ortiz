<?php
  // Replace this placeholder with Jaime's real receiving email address before publishing.
  $receiving_email_address = 'jaime.berrios08@gmail.com';

  if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Metodo no permitido.';
    exit;
  }

  $name = trim($_POST['name'] ?? '');
  $email = trim($_POST['email'] ?? '');
  $subject = trim($_POST['subject'] ?? '');
  $message = trim($_POST['message'] ?? '');

  if ($name === '' || $email === '' || $subject === '' || $message === '') {
    http_response_code(400);
    echo 'Completa todos los campos requeridos.';
    exit;
  }

  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo 'Ingresa un correo valido.';
    exit;
  }

  $safe_name = str_replace(array("\r", "\n"), ' ', $name);
  $safe_subject = str_replace(array("\r", "\n"), ' ', $subject);

  $email_subject = 'Nuevo mensaje desde el portafolio: ' . $safe_subject;
  $email_body = "Nombre: {$safe_name}\n";
  $email_body .= "Correo: {$email}\n\n";
  $email_body .= "Mensaje:\n{$message}\n";

  $headers = "From: {$safe_name} <{$receiving_email_address}>\r\n";
  $headers .= "Reply-To: {$email}\r\n";
  $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

  if (mail($receiving_email_address, $email_subject, $email_body, $headers)) {
    echo 'OK';
  } else {
    http_response_code(500);
    echo 'No se pudo enviar el mensaje. Verifica la configuración de correo del servidor.';
  }
?>

