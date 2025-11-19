import { productos } from "../data/info.js";
export async function getProductosPorCategoria(categoria) {
    const promesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            let listaProductos = [];
            productos.forEach((p) => {
                if (p.categoria == categoria)
                    listaProductos.push(p);
            });
            resolve(listaProductos);
        }, 1000);
    });
    return promesa;
}
