<?php
// Validamos que los datos se reciban exclusivamente mediante el método POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Almacenamos el dato de forma segura y eliminamos espacios vacíos
    $nombre_recibido = isset($_POST['fname']) ? trim($_POST['fname']) : '';
    
    // Si el campo está vacío
    if ($nombre_recibido == "") {
        echo "<div style='font-family: Arial, sans-serif; padding: 20px; background-color: #f8d7da; color: #721c24; border-radius: 8px; max-width: 500px; margin: 40px auto; border: 1px solid #f5c6cb;'>";
        echo "<h1>Error</h1>";
        echo "<p>El campo de nombre está vacío.</p>";
        echo "<br><a href='index.html' style='color: #721c24; font-weight: bold;'>← Volver a intentarlo</a>";
        echo "</div>";
    } else {
        // Mensaje de éxito limpio sin errores de comillas
        echo "<div style='font-family: Arial, sans-serif; padding: 30px; background-color: #e2f0d9; border-radius: 8px; max-width: 500px; margin: 40px auto; border: 1px solid #b5d99c;'>";
        echo "<h1 style='color: #385723; margin-top: 0;'>¡Conexión Exitosa con la Nube!</h1>";
        echo "<p style='color: #333; font-size: 16px;'>El servidor PHP recibió correctamente el nombre: <strong>" . htmlspecialchars($nombre_recibido) . "</strong></p>";
        echo "<br><a href='index.html' style='color: #007bff; text-decoration: none; font-weight: bold;'>← Volver al inicio</a>";
        echo "</div>";
    }
} else {
    // Si alguien intenta entrar de forma directa escribiendo la URL
    echo "Acceso denegado de forma directa.";
}
?>

