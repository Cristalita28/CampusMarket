import ProductoCard from './ProductoCard';

function Catalogo({ productos, onAgregar }) {
    return (
        <section>
            <h2>Catálogo de productos</h2>

            {productos.length === 0 ? (
                <p>No se encontraron productos.</p>
            ) : (
                <div className="catalogo">
                    {productos.map((producto) => (
                        <ProductoCard
                            key={producto.id}
                            producto={producto}
                            onAgregar={onAgregar}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Catalogo;
