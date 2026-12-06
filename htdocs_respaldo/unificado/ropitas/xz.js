// Escuchamos cuando el usuario envía el formulario
	document.getElementById('formularioDiseno').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la página se recargue por completo

    // Capturamos los datos del formulario de forma limpia
    let datos = new FormData(this);

    // Llamamos al archivo PHP de manera asíncrona
    fetch('xy.php', {
        method: 'POST',
        body: datos
    })
    .then(respuesta => respuesta.json()) // Esperamos la respuesta del PHP en formato JSON
    .then(datosRecibidos => {
        console.log('Respuesta del servidor PHP:', datosRecibidos);
        // Aquí puedes usar JS para cambiar las imágenes del catálogo según lo que responda PHP
    })
    .catch(error => console.error('Error al conectar con PHP:', error));
});