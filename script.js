const formulario = document.querySelector("form");
const nombre = document.getElementById("nombre");
const precio = document.getElementById("precio");
const lista = document.getElementById("lista");
const productos = [];

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const crearProducto = {
    id: Date.now(),
    nombre: nombre.value,
    precio: parseFloat(precio.value),
  };
  productos.push(crearProducto);
  mostrarLista();
  formulario.reset();
});

function borrarProducto (){
    const productosFiltrados = productos.map(()=>{
        
    })
}

function mostrarLista() {
  lista.innerHTML = "";
  productos.map((producto) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>Nombre del producto: </strong>${producto.nombre} <strong> Precio:</strong> $${producto.precio.toFixed(2)}
      <button onclick="eliminar(${producto.id})" style="margin-left: 10px; background-color: rgb(147, 41, 41);">Eliminar</button><button onclick="editar(${producto.id})" style="margin-left: 10px; background-color: rgb(41, 42, 39);">Editar</button>
         `;

    lista.appendChild(li);
  });
}
