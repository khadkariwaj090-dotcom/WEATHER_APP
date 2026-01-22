<?php
require "conn.php";

$city = isset($_GET['city']) ? trim($_GET['city']) : '';

if ($city === '') {
    http_response_code(400);
    echo json_encode(["error" => "City required"]);
    exit;
}

$stmt = mysqli_prepare($conn, "SELECT weather_data, last_updated FROM weather_searches WHERE city=?");
mysqli_stmt_bind_param($stmt, "s", $city);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

if ($row = mysqli_fetch_assoc($result)) {
    $last = strtotime($row['last_updated']);
    if ((time() - $last) < 7200) { 
        echo $row['weather_data'];
        exit;
    }
}


$apiKey = "e1856cd084480fd6a563484f1a87da25";
$url = "https://api.openweathermap.org/data/2.5/weather?q=".urlencode($city)."&appid=$apiKey&units=metric";

$response = @file_get_contents($url); 
if (!$response) {
    http_response_code(500);
    echo json_encode(["error" => "API failed"]);
    exit;
}

$stmt = mysqli_prepare($conn, "REPLACE INTO weather_searches (city, weather_data, last_updated) VALUES (?, ?, NOW())");
mysqli_stmt_bind_param($stmt, "ss", $city, $response);
mysqli_stmt_execute($stmt);

echo $response;
?>
