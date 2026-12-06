<?php
// Permitir que tu app externa se conecte a este archivo
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

// Recibir los datos enviados desde JavaScript
$datos = json_decode(file_get_contents("php://input"), true);

if (isset($datos['resultado'])) {
    $suma = $datos['resultado'];
    
    // Ejemplo sencillo: guardar el dato en un archivo de texto en tu hosting
    file_put_contents("sumas_guardadas.txt", "Resultado: " . $suma . "\n", FILE_APPEND);
    
    echo json_encode(["estado" => "ok", "mensaje" => "Guardado en el hosting"]);
} else {
    echo json_encode(["estado" => "error", "mensaje" => "No llegaron datos"]);
}
?>
