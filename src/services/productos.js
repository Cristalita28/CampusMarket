const URL = 'https://dummyjson.com/products?limit=12';

export async function obtenerProductos(signal) {
    const respuesta = await fetch(URL, { signal });

    if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los productos.');
    }

    const datos = await respuesta.json();
    return datos.products;
}