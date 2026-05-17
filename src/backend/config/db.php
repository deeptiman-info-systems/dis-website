<?php

// Include constants file using absolute directory path
require_once(__DIR__ . "/../common/constants.php");

// ==============================================
// CREATE DATABASE CONNECTION
// ==============================================

$conn = mysqli_connect(
    DB_HOST,
    DB_USER,
    DB_PASS,
    DB_NAME
);

// ==============================================
// CHECK DATABASE CONNECTION
// ==============================================

// If connection failed
if (!$conn) {

    // Stop execution and show error message
    die(
        "Connection Failed : " . mysqli_connect_error()
    );
}

// Connection successful
// Now $conn can be used anywhere in this file

?>