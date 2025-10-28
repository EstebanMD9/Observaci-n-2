const firebaseConfig = {
    apiKey: "AIzaSyAuGl3n_0qj2J5mwHjaZ0Iwizvmyrka3cY",
    authDomain: "cinecit-abde7.firebaseapp.com",
    projectId: "cinecit-abde7",
    storageBucket: "cinecit-abde7.firebasestorage.app",
    messagingSenderId: "984773221051",
    appId: "1:984773221051:web:d55f886c4c0212a018679e",
    measurementId: "G-BST5CRV5D6"
  };

firebase.initializeApp(firebaseConfig);
 const database = firebase.database();

function crearUsuario(){
    const titulo = document.getElementById("title").value; 
    const genero = document.getElementById("genre").value;
    const año = document.getElementById("year").value;
    //const horario = document.getElementById("schedule").value;

const nuevo = database.ref("peliculas/"+titulo);


 

nuevo.set({
    titulo: titulo,
    genero: genero,
    año: año
    //horario: horario
    });
    alert("Se ha registrado correctamente");
}


function mostrarUsuarios() {
  const ref = database.ref("peliculas");
 
  ref.once("value")
  .then((snapshot) => {
    const data = snapshot.val();
    const tabla = document.getElementById("tabla");
    tabla.innerHTML = "";
 
    for (let key in data) {
      const peliculas = data[key];
      tabla.innerHTML += `
        <td><b>${peliculas.titulo}</b></td>
        <td>${peliculas.genero}</td>
        <td>${peliculas.año}</td>
        <td>
            <button class="btn btn-sm btn-warning" onclick="modificarUsuario('${peliculas.titulo}', '${peliculas.genero}', '${peliculas.año}')">
              <i class="bi bi-pencil-square"></i>
            </button>
            <button class="btn btn-sm btn-danger" onclick="eliminarUsuario('${peliculas.titulo}')">
              <i class="bi bi-trash"></i>
            </button>
          </td>
      `;
    }
  })
  .catch((error) => {
    console.error("Error al mostrar:", error);
  });
}

  window.onload = function() {
   
     mostrarUsuarios();
  }

function eliminarUsuario(titulo) {
  if (confirm(`¿Seguro que deseas eliminar a ${titulo}?`)) {
    const ref = database.ref("peliculas/" + titulo);
 
    ref.remove()
      .then(() => {
        alert("Usuario eliminado correctamente");
        mostrarUsuarios(); // 🔄 actualiza la tabla automáticamente
      })
      .catch((error) => {
        console.error("Error al eliminar:", error);
      });
  }
}

function modificarUsuario(titulo, genero, año) {
 
 const tituloNuevo = prompt('Escriba el nombre de la clase', titulo);
 const generoNuevo = prompt('Escriba el horario', genero);
 const añoNuevo = prompt('Escriba la disponibilidad', año);
 
  const ref = database.ref("peliculas/" + titulo);
 
  ref.update({
    titulo: tituloNuevo,
    genero: generoNuevo,
    año: añoNuevo
  })
  .then(() => {
    alert("Pelicula modificada correctamente");
    mostrarUsuarios();  
  })
  .catch((error) => {
    console.error("Error al modificar:", error);
  });
}