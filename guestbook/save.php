<?php
if ($_SERVER['REQUEST_METHOD'] === "POST" && isset($_FILES['image'])) {
    
    $uploadDir = 'uploads/';
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $fileName = basename($_FILES['image']['name']);
    $filePath = $uploadDir . $fileName;

    if (move_uploaded_file($_FILES['image']['tmp_name'], $filePath)) {
        echo "Image saved successfully!";
    } else {
        echo "Failed to save image.";
    }
} else {
    echo "Invalid request.";
}
?>
