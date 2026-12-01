import './Navbar.css'
import tiendaLogo from '../../assets/logo_tienda.png'
import CartWidget from './CartWidget'
import { NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className='navbar navbar-expand-md'>
        <div className=" container-fluid justify-content-between px-4">
          {/* elemento de navegacion reactivo */}
          <NavLink className="navbar-brand" to="/">
            {/* ruta de logo tienda con vite */}
            <img 
              src={tiendaLogo}
              alt="logo" 
              width="auto" 
              height="70"
              className="navbar-logo"  
            />
          </NavLink>
          {/* listado de categorias */}
           <ul className="nav justify-content-center">
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/category/bolsos">
                Bolsos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/category/carteras">
                Carteras
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/category/viaje">
                Viaje
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" aria-disabled="true" to="/category/fundas">
                Fundas
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" aria-disabled="true" to="/category/accesorios">
                Accesorios
              </NavLink>
            </li>
          </ul>  
          <div className="d-flex align-items-center">
            {/* vinculamos el carrito */}
            <CartWidget/>
          </div> 
        </div>
    </nav>
  )
}
