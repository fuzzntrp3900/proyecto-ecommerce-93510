import "./Navbar.css";
import tiendaLogo from "../../assets/logo_tienda.png";
import CartWidget from "./CartWidget";
import { NavLink } from "react-router-dom";
import { FiLogIn, FiLogOut, FiUser, FiUserPlus } from "react-icons/fi";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
export default function Navbar() {
  const { user, logout, loading } = useContext(AuthContext);

  const [error, setError] = useState("");
  const [closing, setClosing] = useState(false);
  /* funcion para cerrar la sesion */
  const handleLogout = async () => {
    setError("");
    setClosing(true);

    try {
      await logout();
    } catch {
      setError("No se pudo cerrar sesión.");
    } finally {
      setClosing(false);
    }
  };
  return (
    <><nav className="navbar navbar-expand-md">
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
            <NavLink
              className="nav-link active"
              aria-current="page"
              to="/category/bolsos"
            >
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
            <NavLink
              className="nav-link"
              aria-disabled="true"
              to="/category/fundas"
            >
              Fundas
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              className="nav-link"
              aria-disabled="true"
              to="/category/accesorios"
            >
              Accesorios
            </NavLink>
          </li>
        </ul>
        {/* Sección de usuario (Login/Logout) + Carrito */}
        <div className="d-flex align-items-center gap-3">
          {!loading &&
            (user ? (
              <div className="dropdown">
                <button
                  className="btn user-dropdown-btn dropdown-toggle d-inline-flex align-items-center gap-2 border-0"
                  type="button"
                  id="user-dropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <span className="user-avatar d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-semibold text-uppercase">
                    {user.email?.charAt(0)}
                  </span>
                  <span className="user-email d-inline-block text-truncate align-middle">
                    {user.email}
                  </span>
                </button>

                <ul
                  className="dropdown-menu dropdown-menu-end shadow-sm"
                  aria-labelledby="user-dropdown"
                >
                  <li className="px-3 py-1 small text-body-secondary">
                    Sesión iniciada como
                    <br />
                    <strong className="text-body">{user.email}</strong>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={closing}
                      className="dropdown-item d-flex align-items-center gap-2 text-danger"
                    >
                      <FiLogOut />
                      {closing ? "Cerrando..." : "Cerrar sesión"}
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="dropdown">
                <button
                  className="btn user-dropdown-btn border-0 p-2"
                  type="button"
                  id="guest-dropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Cuenta de usuario"
                >
                  <FiUser style={{ color: "white", fontSize: "1.6rem" }} />
                </button>

                <ul
                  className="dropdown-menu dropdown-menu-dark dropdown-menu-end shadow"
                  aria-labelledby="guest-dropdown"
                >
                  <li>
                    <NavLink
                      to="/login"
                      className="dropdown-item d-flex align-items-center gap-2"
                    >
                      <FiLogIn />
                      Iniciar sesión
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/register"
                      className="dropdown-item d-flex align-items-center gap-2"
                    >
                      <FiUserPlus />
                      Registrarse
                    </NavLink>
                  </li>
                </ul>
              </div>
            ))}
          {/* vinculamos el carrito */}
          <CartWidget />
        </div>
      </div>
    </nav>
    {error && (
        <div className="alert alert-danger m-3 py-2" role="alert">
          {error}
        </div>
      )}</>
  );
}
