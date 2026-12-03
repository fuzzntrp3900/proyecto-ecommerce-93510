import { AiOutlineShoppingCart } from 'react-icons/ai';
import './CartWidget.css'
import { Link } from 'react-router-dom';

export default function CartWidget() {
  return (
    <> {/* Icono de carrito con enlace a la pagina de compras */}
      <Link to="/cart" className=" cart-widget position-relative d-inline-block">
        <AiOutlineShoppingCart/>
        <span className="badge text-bg-danger rounded-pill fs-7">3</span>
      </Link>
    </>
  );
}
