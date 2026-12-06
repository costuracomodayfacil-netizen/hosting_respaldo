		<?php
			// Indicamos que responderemos en formato JSON
			header("Content-Type: application/json");

			$archivo = "datos.json";

			// 1. Si JavaScript nos envía datos nuevos para guardar (método POST)
			if ($_SERVER["REQUEST_METHOD"] === "POST") {
				$datosRecibidos = file_get_contents("php://input");
				
				// Escribimos los datos en el servidor (dentro de tus 5 GB)
				file_put_contents($archivo, $datosRecibidos);
				echo json_encode(["estado" => "ok"]);
				exit;
			}

			// 2. Si JavaScript pide leer los datos al abrir la página (método GET)
			if (file_exists($archivo)) {
				echo file_get_contents($archivo);
			} else {
				// Si aún no existe el archivo, enviamos "null"
				echo "null";
			}
		?>