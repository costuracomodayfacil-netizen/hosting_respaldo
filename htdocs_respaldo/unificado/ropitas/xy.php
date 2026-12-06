
		<?php
		// Recibimos los datos que envió el formulario a través de JS
		$diseno = $_POST['diseno_id'] ?? '';
		$color = $_POST['color_elegido'] ?? '';

		// Aquí harías tu lógica (ej. buscar la ruta de la imagen en tu base de datos)
		$respuestaServidor = [
			"estado" => "exito",
			"mensaje" => "Datos procesados correctamente",
			"prenda_procesada" => "Diseño " . $diseno . " con color " . $color
		];

		// Devolvemos el resultado limpio para que JS lo reciba
		header('Content-Type: application/json');
		echo json_encode($respuestaServidor);
		?>
