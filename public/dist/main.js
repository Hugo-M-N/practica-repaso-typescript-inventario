import { getProducto } from "./services/getProductoService.js";
import { getProductosPorCategoria } from "./services/getProductosPorCategoriaService.js";
const idProducto = document.getElementById("idProducto");
const btnId = document.getElementById("btn-id");
const CategoriaProducto = document.getElementById("CategoriaProducto");
const btnCat = document.getElementById("btn-cat");
const salida = document.getElementById("salida");
let id;
let categoria;
function findProductoId(id) {
    salida.textContent = "";
    getProducto(id).then((producto) => {
        salida.textContent = `id: ${producto.id} nombre: ${producto.nombre} categoría: ${producto.categoria} stock: ${producto.stock}`;
    }).catch((err) => { salida.textContent = err; });
}
function findProductosCategoria(categoria) {
    salida.textContent = "";
    getProductosPorCategoria(categoria).then((productos) => {
        productos.forEach((p) => {
            let producto = document.createElement("p");
            producto.textContent = `id: ${p.id} nombre: ${p.nombre} categoría: ${p.categoria} stock: ${p.stock}`;
            salida.appendChild(producto);
        });
    });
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
btnCat.addEventListener("click", () => {
    categoria = CategoriaProducto.value;
    findProductosCategoria(categoria);
});
