function currentUser() {
    global $pdo;

    if (!isset($_SESSION["user_id"])) {
        return null;
    }

    $stmt = $pdo->prepare(
        "SELECT id, username, password_hash
         FROM users WHERE id = ?"
    );

    $stmt->execute([$_SESSION["user_id"]]);

    return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
}
$user = currentUser();

if ($user !== null) {
    echo "Привет, " . htmlspecialchars($user["username"]);
} else {
    echo "Вы не авторизованы";
}