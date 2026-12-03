import { AiOutlineShoppingCart } from 'react-icons/ai';
import './CartWidget.css'
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { useContext } from 'react';

export default function CartWidget() {
  const {totalQuantity} = useContext(CartContext);
  return (
    <> {/* Icono de carrito con enlace a la pagina de compras */}
      <Link to="/cart" className=" cart-widget position-relative d-inline-block">
        <AiOutlineShoppingCart/>
        <span className="badge text-bg-danger rounded-pill fs-7">{totalQuantity()}</span>
      </Link>
    </>
  );
}
