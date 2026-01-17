<?php
// Database configuration
$servername = "127.0.0.1:3307"; // Database host and port
$username = "root"; // Database username
$password = ""; // Database password (leave blank if none)
$dbname = "grocery_db"; // Database name

// Create connection
$conn = mysqli_connect($servername, $username, $password, $dbname);

// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
} else {
    // Uncomment the line below for debugging (optional)
    echo "Connected successfully!";
}
?>
