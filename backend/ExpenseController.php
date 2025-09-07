<?php
include 'config.php';
session_start();

header("Access-Control-Allow-Origin: http://localhost:5173");  // Exact frontend origin
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(["success" => false, "error" => "Unauthorized"]);
    exit();
}

$userId = $_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case "GET":
        $stmt = $conn->prepare("SELECT * FROM expenses WHERE userId = ? ORDER BY date DESC");
        $stmt->bind_param("i", $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $expenses = [];
        while ($row = $result->fetch_assoc()) {
            $expenses[] = $row;
        }
        echo json_encode($expenses);
        break;

    case "POST":
        $data = json_decode(file_get_contents("php://input"), true);
        if (isset($data['title'], $data['amount'], $data['date'])) {
            $title = $data['title'];
            $amount = $data['amount'];
            $date = $data['date'];

            $stmt = $conn->prepare("INSERT INTO expenses (userId, title, amount, date) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("isds", $userId, $title, $amount, $date); 

            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "Expense added"]);
            } else {
                echo json_encode(["success" => false, "error" => $stmt->error]);
            }
        } else {
            echo json_encode(["success" => false, "error" => "Missing fields"]);
        }
        break;

    case "PUT":
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data["id"];
        $title = $data["title"];
        $amount = $data["amount"];
        $date = $data["date"];

        $stmt = $conn->prepare("UPDATE expenses SET title=?, amount=?, date=? WHERE id=? AND userId=?");
        $stmt->bind_param("sdssi", $title, $amount, $date, $id, $userId);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Expense updated"]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        break;

    case "DELETE":
        $id = $_GET["id"];
        $stmt = $conn->prepare("DELETE FROM expenses WHERE id=? AND userId=?");
        $stmt->bind_param("ii", $id, $userId);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Expense deleted"]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        break;
}
?>
