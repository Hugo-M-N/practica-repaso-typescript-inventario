import { getProducto } from "./services/getProductoService.js";
const idProducto = document.getElementById("idProducto");
const btnId = document.getElementById("btn-id");
const CategoriaProducto = document.getElementById("CategoriaProducto");
const btnCat = document.getElementById("btn-cat");
const salida = document.getElementById("salida");
let id;
let categoria;
function findProductoId(id) {
    getProducto(id).then((producto) => {
        salida.textContent = `id: ${producto.id} nombre: ${producto.nombre} categoría: ${producto.categoria} stock: ${producto.stock}`;
    }).catch((err) => { salida.textContent = err; });
}
btnId?.addEventListener("click", () => {
    id = Number(idProducto.value);
    try {
        findProductoId(id);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Error inesperado";
        salida.textContent = message;
    }
});
