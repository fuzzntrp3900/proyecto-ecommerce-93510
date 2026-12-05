import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import './Cart.css';
import { Link } from 'react-router-dom';
function Cart() {
    const {cart, removeItem, clear} = useContext(CartContext);
    /* validamos si el carrito se encuentra vacio */
    if( cart.length === 0 ){
    return (
      <div>
        <h2>No hay productos en el carrito 😢</h2>
        <Link to='/'>Volver al inicio</Link>
      </div>
    )
  }
    return (
      <div className="Cart container mt-4">
        <h1>Carrito de Compras</h1>
        <table className="table table-striped" border="1">
          <thead>
            <tr>
              <th># ID</th>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Cantidad</th>
              <th>Precio Unitario</th>
              <th>Precio Total</th>
              <th>Opciones</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((product, index) => (
              <tr key={product.id}>
                <td>{index + 1}</td>
                {/* imagen del producto */}
                <td>
                  <img
                    src={product.img}
                    alt={product.name}
                  />
                </td>

                {/* nombre producto */}
                <td>{product.name}</td>

                {/* cantidad */}
                <td>{product.quantity}</td>

                {/* precio unitario */}
                <td>${product.price.toLocaleString("es-CO")}</td>

                {/* precio total */}
                <td>
                  ${(product.price * product.quantity).toLocaleString("es-CO")}
                </td>

                {/* opción de eliminar fila */}
                <td>
                 <span className="btn btn-danger" onClick={() => removeItem(product.id)}>
                    Eliminar
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: "15px" }}>
        <button className="btn btn-danger" onClick={clear}>
          Vaciar todo el carrito
        </button>
      </div>
      </div>
    );
}

export default Cart;