function Carrito({
    carrito,
    incrementar,
    decrementar,
    eliminar,
    vaciar,
    total,
    cantidadTotal
}) {
    return (
        <section>
            <h2>Carrito de compras</h2>

            <p>Productos en el carrito: {cantidadTotal}</p>

            {carrito.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <>
                    {carrito.map((producto) => (
                        <div className="item-carrito" key={producto.id}>
                            <h3>{producto.title}</h3>
                            <p>Precio: ${producto.price}</p>
                            <p>Cantidad: {producto.cantidad}</p>
                            <p>Subtotal: ${(producto.price * producto.cantidad).toFixed(2)}</p>

                            <button onClick={() => decrementar(producto.id)}>
                                -
                            </button>

                            <button onClick={() => incrementar(producto.id)}>
                                +
                            </button>

                            <button onClick={() => eliminar(producto.id)}>
                                Eliminar
                            </button>
                        </div>
                    ))}

                    <h3>Total: ${total.toFixed(2)}</h3>

                    <button onClick={vaciar}>
                        Vaciar carrito
                    </button>
                </>
            )}
        </section>
    );
}

export default Carrito;
