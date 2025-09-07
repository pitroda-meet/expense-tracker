<?php
include 'config.php';
session_start();

header("Access-Control-Allow-Origin: http://localhost:5173"); // Your React frontend origin
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['action'])) {
    $action = $data['action'];

    switch ($action) {
        case "signup":
            if (isset($data['username'], $data['password'])) {
                $username = $data['username'];
                $password = password_hash($data['password'], PASSWORD_DEFAULT);

                $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
                $stmt->bind_param("ss", $username, $password);

                if ($stmt->execute()) {
                    echo json_encode(["success" => true, "message" => "User registered"]);
                } else {
                    echo json_encode(["success" => false, "error" => "Username already exists"]);
                }
            } else {
                echo json_encode(["success" => false, "error" => "Missing username or password"]);
            }
            break;

        case "login":
            if (isset($data['username'], $data['password'])) {
                $username = $data['username'];
                $password = $data['password'];

                $stmt = $conn->prepare("SELECT * FROM users WHERE username=?");
                $stmt->bind_param("s", $username);
                $stmt->execute();
                $result = $stmt->get_result();

                if ($result->num_rows > 0) {
                    $user = $result->fetch_assoc();
                    if (password_verify($password, $user['password'])) {
                        $_SESSION['user_id'] = $user['id'];
                        echo json_encode(["success" => true, "message" => "Logged in"]);
                    } else {
                        echo json_encode(["success" => false, "error" => "Invalid credentials"]);
                    }
                } else {
                    echo json_encode(["success" => false, "error" => "User not found"]);
                }
            } else {
                echo json_encode(["success" => false, "error" => "Missing username or password"]);
            }
            break;

        case "logout":
            session_destroy();
            echo json_encode(["success" => true, "message" => "Logged out"]);
            break;

        default:
            echo json_encode(["success" => false, "error" => "Invalid action"]);
            break;
    }
} else {
    echo json_encode(["success" => false, "error" => "Action is required"]);
}
?>
