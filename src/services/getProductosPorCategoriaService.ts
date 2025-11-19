import { productos } from "../data/info.js";
import { Producto } from "../domain/entities/Producto.js";

export async function getProductosPorCategoria(categoria: string): Promise<Producto[]>{
    const promesa: Promise<Producto[]> = new Promise((resolve, reject) => {
        setTimeout(() => {
            let listaProductos: Producto[] = [];
            productos.forEach((p)=> {
                if(p.categoria== categoria) listaProductos.push(p);
            });

            resolve(listaProductos);

        }, 1000);
    });

    return promesa;
}