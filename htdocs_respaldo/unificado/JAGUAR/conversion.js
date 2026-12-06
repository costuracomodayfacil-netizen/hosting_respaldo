//..............................................................
//....................DECLARO VARIABLES.........................
//..............................................................
// 1. Solo los encabezados al inicio (5 columnas: del 0 al 4)
var conversion = new Array(5);
conversion[0] = "Fecha";
conversion[1] = "Hora";
conversion[2] = "Trabajo";
conversion[3] = "Precio (Bs.)";
conversion[4] = "Tiempo";

// 2. La lista general empieza solo con 1 fila (los encabezados)
var valores = new Array(1);
valores[0] = conversion;

// Variable para recordar qué fila se está editando (-1 significa modo agregar)
var filaEditando = -1;

//..............................................................
// 3. ............................dibuja la tabla...............
//..............................................................
function dibujarTabla() {
    //imprimo titulo conversiones
    var htmlTabla = "<h1>CONVERSIONES</h1>";
    htmlTabla += "<table border=1 cellpadding=1 cellspacing=1>";
    
    for (var i = 0; i < valores.length; i++) {
        // Destaca la fila si se está editando en ese momento
        var clase = (i === filaEditando) ? " class='seleccionada'" : "";
        htmlTabla += "<tr" + clase + ">";

        // Dibuja las 5 columnas de datos
        for (var j = 0; j < valores[i].length; j++) {
            htmlTabla += "<td>" + valores[i][j] + "</td>";
        }
        
        // Agrega la 6ta columna para los botones de Editar y Eliminar
        if (i === 0) {
            htmlTabla += "<td><b>Acciones</b></td>";
        } else {
            htmlTabla += "<td>";
            htmlTabla += "<button onclick='prepararEdicion(" + i + ")' title='Editar'><img src='iconos/editar.png' class='icono'></button> ";
            htmlTabla += "<button onclick='eliminarFila(" + i + ")' title='Eliminar'><img src='iconos/borrar.png' class='icono'></button>";
            htmlTabla += "</td>";
        }
        
        htmlTabla += "</tr>";
    }
    
    htmlTabla += "</table>";
    document.getElementById("zonaTabla").innerHTML = htmlTabla;
}

	//..............................................................
	//.............................PHP..............................
	//..............................................................
	// 4. Sube los datos de la fila elegida a las cajas y cambia el botón arriba
function prepararEdicion(indice) {
    filaEditando = indice;
    
    document.getElementById("cajaFecha").value = valores[indice][0];
    document.getElementById("cajaHora").value = valores[indice][1];
    document.getElementById("cajaTrabajo").value = valores[indice][2];
    document.getElementById("cajaPrecio").value = valores[indice][3];
    document.getElementById("cajaTiempo").value = valores[indice][4];
    
    // Cambia el botón principal a modo "Guardar cambios" y muestra "Cancelar"
    document.getElementById("btnPrincipal").innerHTML = "<img src='iconos/editar.png' class='icono'> Guardar cambios";
    document.getElementById("btnCancelar").style.display = "inline-block";
    
    dibujarTabla();
}

// 5. Cancela la edición y vuelve todo a modo "Agregar"
function cancelarEdicion() {
    filaEditando = -1;
    
    document.getElementById("cajaFecha").value = "";
    document.getElementById("cajaHora").value = "";
    document.getElementById("cajaTrabajo").value = "";
    document.getElementById("cajaPrecio").value = "";
    document.getElementById("cajaTiempo").value = "";
    
    document.getElementById("btnPrincipal").innerHTML = "<img src='iconos/carrito_compra.png' class='icono'> Agregar a la tabla";
    document.getElementById("btnCancelar").style.display = "none";
    
    dibujarTabla();
}

// 6. Decide si agrega una fila nueva o guarda cambios en la fila editada
function procesarFormulario() {
    var datosFila = [
        document.getElementById("cajaFecha").value,
        document.getElementById("cajaHora").value,
        document.getElementById("cajaTrabajo").value,
        document.getElementById("cajaPrecio").value,
        document.getElementById("cajaTiempo").value
    ];

    if (filaEditando === -1) {
        // Modo Agregar: crea fila nueva
        valores.push(datosFila);
    } else {
        // Modo Editar: actualiza la fila elegida
        valores[filaEditando] = datosFila;
    }

    guardarEnServidor();
    cancelarEdicion(); // Limpia las cajas y devuelve el botón a "Agregar"
}

// 7. Elimina directamente la fila donde presionaste el ícono de basura
function eliminarFila(indice) {
    if (confirm("¿Seguro que deseas eliminar este registro?")) {
        // Si estabas editando esa misma fila, cancela la edición primero
        if (filaEditando === indice) {
            cancelarEdicion();
        }
        valores.splice(indice, 1);
        guardarEnServidor();
        dibujarTabla();
    }
}

// 8. Envía los datos actualizados a phj.php
function guardarEnServidor() {
    fetch("phj.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valores)
    });
}

// 9. Carga los datos guardados al abrir la página
function cargarDatos() {
    fetch("phj.php")
        .then(function(respuesta) { return respuesta.json(); })
        .then(function(datosGuardados) {
            if (datosGuardados != null) {
                valores = datosGuardados;
            }
            dibujarTabla();
        });
}

cargarDatos();