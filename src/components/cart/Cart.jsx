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
   const totalPrice = () => {
    return cart.reduce((total, product) => total + product.price * product.quantity, 0);
  };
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
          <tfoot>
          <tr>
            <td colSpan="5" className='cart-total-label'>
              Total a pagar:
            </td>
            <td colSpan="2" className='cart-total-value'>
              ${totalPrice().toLocaleString("es-CO")}
            </td>
          </tr>
        </tfoot>
        </table>
       {/* Botones de acción en Bootstrap 5 */}
            <div className="d-flex justify-content-between mt-3">
                <button className="btn btn-danger" onClick={clear}>
                    Vaciar carrito
                </button>
                <Link className="btn btn-success" to="/checkout">
                    Terminar compra
                </Link>
            </div>
      </div>
    );
}

export default Cart;