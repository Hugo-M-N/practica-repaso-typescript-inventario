import { productos } from "../data/info.js";
export async function getProducto(id) {
    const promesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            const producto = productos.find(e => e.id === id);
            if (producto)
                resolve(producto);
            else
                reject(`El producto con el id ${id} no existe`);
        }, 800);
    });
    return promesa;
}
