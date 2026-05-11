const formulario = document.getElementById("formularioProducto");
const nombreInput = document.getElementById("nombre");
const precioInput = document.getElementById("precio");
const lista = document.getElementById("lista");
const btnEnviar = document.getElementById("btnEnviar");

let productos = [];
let editando = false;
let idProductoAEditar = null;

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  if (editando) {
    productos = productos.map((prod) => {
      if (prod.id === idProductoAEditar) {
        return {
          ...prod,
          nombre: nombreInput.value,
          precio: parseFloat(precioInput.value),
        };
      }
      return prod;
    });

    editando = false;
    idProductoAEditar = null;
    btnEnviar.textContent = "Agregar Producto";
    btnEnviar.style.backgroundColor = "#0b2e6d";
  } else {
    const nuevoProducto = {
      id: Date.now(),
      nombre: nombreInput.value,
      precio: parseFloat(precioInput.value),
    };
    productos.push(nuevoProducto);
  }

  mostrarLista();
  formulario.reset();
});

function mostrarLista() {
  lista.innerHTML = "";
  productos.forEach((producto) => {
    const li = document.createElement("li");
    li.style.marginBottom = "10px";
    li.innerHTML = `
      <strong>${producto.nombre}</strong> - $${producto.precio}
      <button onclick="prepararEdicion(${producto.id})" style="background-color: #ffc107; color: black; min-width: 60px; padding: 5px; margin-left: 10px;">Editar</button>
      <button onclick="eliminar(${producto.id})" style="background-color: #dc3545; min-width: 60px; padding: 5px;">Borrar</button>
    `;
    lista.appendChild(li);
  });
}

window.eliminar = (id) => {
  productos = productos.filter((producto) => producto.id !== id);
  mostrarLista();
};

window.prepararEdicion = (id) => {
  const productoEncontrado = productos.find((p) => p.id === id);

  if (productoEncontrado) {
    nombreInput.value = productoEncontrado.nombre;
    precioInput.value = productoEncontrado.precio;
    editando = true;
    idProductoAEditar = id;
    btnEnviar.textContent = "Guardar Cambios";
    btnEnviar.style.backgroundColor = "#28a745";
    nombreInput.focus();
  }
};
