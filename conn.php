<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "weather_app";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Database connection failed");
}
?>
