import { useEffect, useState } from 'react';
import Bienvenida from './components/Bienvenida';
import Buscador from './components/Buscador';
import Catalogo from './components/Catalogo';
import Carrito from './components/Carrito';
import { obtenerProductos } from './services/productos';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarProductos() {
      try {
        setCargando(true);
        setError(false);

        const datos = await obtenerProductos(controlador.signal);
        setProductos(datos);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(true);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarProductos();

    return () => controlador.abort();
  }, [intento]);

  function agregar(producto) {
    setCarrito((actual) => {
      const existe = actual.some((item) => item.id === producto.id);

      if (existe) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...actual, { ...producto, cantidad: 1 }];
    });
  }

  function incrementar(id) {
    setCarrito((actual) =>
      actual.map((item) =>
        item.id === id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  }

  function decrementar(id) {
    setCarrito((actual) =>
      actual
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  function eliminar(id) {
    setCarrito((actual) =>
      actual.filter((item) => item.id !== id)
    );
  }

  function vaciar() {
    setCarrito([]);
  }

  const productosVisibles = productos.filter((producto) =>
    producto.title.toLowerCase().includes(busqueda.toLowerCase())
  );

  const cantidadTotal = carrito.reduce(
    (acumulado, producto) => acumulado + producto.cantidad,
    0
  );

  const total = carrito.reduce(
    (acumulado, producto) =>
      acumulado + producto.price * producto.cantidad,
    0
  );

  return (
    <>
      <Bienvenida />

      <main className="contenedor">
        <section>
          <h2>Buscar productos</h2>
          <Buscador
            busqueda={busqueda}
            setBusqueda={setBusqueda}
          />
        </section>

        {cargando ? (
          <p>Cargando productos...</p>
        ) : error ? (
          <section>
            <p>Ocurrió un error al cargar los productos.</p>
            <button onClick={() => setIntento(intento + 1)}>
              Intentar nuevamente
            </button>
          </section>
        ) : (
          <Catalogo
            productos={productosVisibles}
            onAgregar={agregar}
          />
        )}

        <Carrito
          carrito={carrito}
          incrementar={incrementar}
          decrementar={decrementar}
          eliminar={eliminar}
          vaciar={vaciar}
          total={total}
          cantidadTotal={cantidadTotal}
        />
      </main>
    </>
  );
}

export default App;


/*
http://localhost:5173/


solo puede tener un padre dentro, asi que si no queremos un main podemos
tener <> </> para que cumpla con la condici'on de SOLO TENER UN PADRE


Los componentes siempre empiezan con mayusculas: function Bienvenida() {
componente: <Bienvenida />  NO ES UNA ETIQUETA HTML
llaves para expresiones: {producto.price}
cierre de etiquetas: <img />
debe existir un unico elemento raiz o fragmento. (texto del inicio)
*/
