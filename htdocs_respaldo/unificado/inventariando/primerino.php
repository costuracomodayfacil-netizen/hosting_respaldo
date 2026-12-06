<html>
	<head>
		<title></title>
		<meta charset="utf-8">
		<link rel="stylesheet" type="text/css" href="xd.css">
		
	</head>
	<body>
		<?php 
    // Usamos $_POST porque el método del formulario es "post"
    if (isset($_POST['nombre'])) {
        echo "El nombre ingresado es: " . htmlspecialchars($_POST['nombre']);
    } else {
        echo "No se ha ingresado ningún nombre.";
    }
    ?>
	</body>
</html>