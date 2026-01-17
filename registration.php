<?php
include("connection.php");
error_reporting(0);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $fn = mysqli_real_escape_string($conn, $_POST['firstname'] ?? '');
    $ln = mysqli_real_escape_string($conn, $_POST['lastname'] ?? '');
    $em = mysqli_real_escape_string($conn, $_POST['email'] ?? '');
    $pwd = mysqli_real_escape_string($conn, $_POST['password'] ?? '');
    $conpwd = $_POST['conpassword'] ?? '';

    if ($pwd === $conpwd) {
        $hashed_password = password_hash($pwd, PASSWORD_BCRYPT); // Secure password hashing

        $query = "INSERT INTO REGISTRATION (firstname, lastname, email, password) 
                  VALUES ('$fn', '$ln', '$em', '$hashed_password')";

        if (mysqli_query($conn, $query)) {
            echo "<script>alert('Registration Successful!'); window.location.href='index.html';</script>";
        } else {
            echo "<script>alert('Registration Failed!');</script>";
        }
    } else {
        echo "<script>alert('Passwords do not match. Please try again.');</script>";
    }
}


// After successful registration (in register.php):
if ($stmt->execute()) {
    // Set a session flag for "new registration"
    $_SESSION['new_registration'] = true;
    
    // Auto-login the user
    $_SESSION['user_id'] = $stmt->insert_id;
    $_SESSION['logged_in'] = true;
    
    header("Location: index.html");
    exit();
}
?>
