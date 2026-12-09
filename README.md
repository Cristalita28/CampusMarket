# CampusMarket

## Descripción

CampusMarket es una aplicación web desarrollada con React que simula un pequeño mercado dentro de un campus universitario. Permite consultar productos, buscarlos y agregarlos a un carrito de compras.

Los productos se obtienen desde la API de DummyJSON.

## Tecnologías utilizadas

- React
- JavaScript
- CSS
- Vite
- API DummyJSON

## Instalación y ejecución

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir una terminal dentro del proyecto.
3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que aparece en la terminal.

## Funcionalidades

- **Catálogo:** muestra 12 productos obtenidos desde la API.
- **Buscador:** permite buscar productos por su nombre.
- **Agregar al carrito:** permite añadir productos al carrito de compras.
- **Control de cantidades:** permite aumentar o disminuir la cantidad de cada producto.
- **Eliminar productos:** permite quitar productos individualmente.
- **Vaciar carrito:** elimina todos los productos del carrito.
- **Total de compra:** calcula automáticamente el importe de los productos seleccionados.
- **Mensajes de estado:** muestra mensajes mientras se cargan los productos, cuando ocurre un error o cuando no hay resultados.

## API utilizada

Se utiliza la siguiente dirección para obtener los productos:

https://dummyjson.com/products?limit=12

El parámetro `limit=12` establece que se deben obtener únicamente 12 productos.

## Estructura del proyecto

```text
src/
├── components/
│   ├── Bienvenida.jsx
│   ├── Buscador.jsx
│   ├── Catalogo.jsx
│   ├── ProductoCard.jsx
│   └── Carrito.jsx
├── services/
│   └── productos.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx

index.html
```

## Descripción de los componentes

- **Bienvenida.jsx:** muestra el nombre y la bienvenida de CampusMarket.
- **Buscador.jsx:** contiene el campo para buscar productos.
- **Catalogo.jsx:** organiza y muestra los productos disponibles.
- **ProductoCard.jsx:** muestra la información de cada producto y permite agregarlo al carrito.
- **Carrito.jsx:** muestra los productos seleccionados, sus cantidades, subtotales y el total de compra.
- **productos.js:** contiene la función encargada de consultar la API.
- **App.jsx:** controla los estados y conecta los componentes de la aplicación.
- **App.css:** contiene los estilos de los componentes.
- **index.css:** contiene los estilos generales.
- **main.jsx:** inicia la aplicación React.
- **index.html:** contiene el documento HTML principal.

## Nota

CampusMarket es un proyecto académico de práctica. El carrito funciona dentro de la aplicación, pero no realiza pagos reales ni guarda la información después de cerrar o actualizar la página.