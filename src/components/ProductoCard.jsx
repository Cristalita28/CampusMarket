function ProductoCard({ producto, onAgregar }) {
    return (
        <article className="producto">
            <img src={producto.thumbnail} alt={producto.title} />

            <h3>{producto.title}</h3>
            <p>{producto.category}</p>
            <p>${producto.price}</p>

            <button onClick={() => onAgregar(producto)}>
                Agregar al carrito
            </button>
        </article>
    );
}

export default ProductoCard;
