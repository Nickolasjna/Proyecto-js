
const jugadores = [];

//agregar jugadores
function agregarJugador(lista) {
  const nombre = prompt("Ingresa el nombre del jugador:");
  const clasificacion = prompt("Clasificación (siendo 1 malo y 10 muy bueno):");
  const deporte = prompt("Deporte del jugador:");
  
  if (nombre.trim() === "" || clasificacion.trim() === "" || deporte.trim() === "") {
    alert("Todos los campos son obligatorios.");
    return;
  }

  const jugador = {
    nombre: nombre,
    clasificacion: clasificacion,
    deporte: deporte
  };

  lista.push(jugador);
  alert(`${nombre} fue agregado correctamente `);
}

// crear equipos
function crearEquipos(lista, cantidadPorEquipo) {
  const equipos = [];
  let equipoActual = [];

  for (let i = 0; i < lista.length; i++) {
    equipoActual.push(lista[i]);

    if (equipoActual.length === cantidadPorEquipo || i === lista.length - 1) {
      equipos.push(equipoActual);
      equipoActual = [];
    }
  }

  return equipos;
}

alert("Bienvenido al Creador de Equipos");

let opcion;
do {
  opcion = prompt(
    "Elige una opción:\n1- Agregar jugador\n2- Ver jugadores\n3- Armar equipos\n4- Salir"
  );

  switch (opcion) {
    case "1":
      agregarJugador(jugadores);
      break;

    case "2":
      if (jugadores.length > 0) {
        mostrarJugadores(jugadores);
      } else {
        alert("No hay jugadores cargados.");
      }
      break;

    case "3":
      if (jugadores.length === 0) {
        alert("No hay jugadores para armar equipos.");
        break;
      }
  }

} while (opcion !== "4");