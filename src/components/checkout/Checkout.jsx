import React, { useContext, useState } from 'react'
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../service/firebase';
import { Link } from 'react-router-dom';
import EmptyCart from './EmptyCart';

const Checkout = () => {
  // Soporta tanto 'total' como 'totalPrice' de tu CartContext
  const { cart,  deleteCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [buyer, setBuyer] = useState({
    name: "",
    lastname: "",
    phone: "",
    address: "",
    city: "",
  });

  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const totalPrice = () => {
      return cart.reduce((total, product) => total + product.price * product.quantity, 0);
    };

  const handleInputChange = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value,
    });
  };

  const finalizarCompra = async (e) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("Debés iniciar sesión para realizar una compra.");
      return;
    }

    if (!cart.length) {
      setError("El carrito está vacío.");
      return;
    }

    const { name, lastname, phone, address, city } = buyer;

    if (
      !name.trim() ||
      !lastname.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim()
    ) {
      setError("Completá todos los datos de entrega.");
      return;
    }

    const phoneRegex = /^[0-9+\s()-]{7,20}$/;
    if (!phoneRegex.test(phone) || phone.replace(/\D/g, "").length < 7) {
      setError("Ingresá un número de teléfono válido.");
      return;
    }

    setLoading(true);

    try {
      const order = {
        userId: user.uid,
        userEmail: user.email,
        comprador: {
          name: name.trim(),
          lastname: lastname.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          email: user.email,
        },
        compra: cart.map((product) => ({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: product.quantity,
        })),
        total: totalPrice(),
        fecha: serverTimestamp(),
      };

      const orderColl = collection(db, "orders");
      const response = await addDoc(orderColl, order);

      setOrderId(response.id);
      deleteCart();
    } catch (err) {
      console.error(err);
      setError("No se pudo generar la orden. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  // 1. Pantalla de confirmación tras generar la orden
  if (orderId) {
    return (
      <div className="container my-5" style={{ maxWidth: "640px" }}>
        <div className="card shadow border-0 text-center p-4 p-md-5 rounded-4">
          <h1 className="fw-bold mb-3">¡Muchas gracias por tu compra!</h1>

          <div className="alert alert-success" role="alert">
            Tu compra fue registrada correctamente.
          </div>

          <p className="text-body-secondary mb-1">
            El identificador de tu orden es:
          </p>

          <div className="bg-light border rounded p-2 mb-4 user-select-all">
            <strong className="fs-5">{orderId}</strong>
          </div>

          <Link to="/" className="btn btn-dark py-2 fw-semibold">
            Volver a Home
          </Link>
        </div>
      </div>
    );
  }

  // 2. Carrito vacío
  if (!cart.length) {
    return <EmptyCart />;
  }

  // 3. Formulario de Checkout
  return (
    <div className="container my-5" style={{ maxWidth: "640px" }}>
      <div className="card shadow border-0 p-4 p-md-5 rounded-4">
        <h2 className="fw-bold mb-1">Finalizar compra</h2>
        <p className="text-body-secondary mb-4">
          Completá los datos para recibir tu pedido.
        </p>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={finalizarCompra} noValidate>
          <div className="mb-3">
            <label htmlFor="buyerEmail" className="form-label fw-medium">
              Email de la cuenta
            </label>
            <input
              id="buyerEmail"
              type="email"
              className="form-control bg-light"
              value={user?.email || ""}
              readOnly
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="buyerName" className="form-label fw-medium">
                Nombre
              </label>
              <input
                id="buyerName"
                type="text"
                name="name"
                className="form-control"
                value={buyer.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="buyerLastname" className="form-label fw-medium">
                Apellido
              </label>
              <input
                id="buyerLastname"
                type="text"
                name="lastname"
                className="form-control"
                value={buyer.lastname}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="buyerPhone" className="form-label fw-medium">
              Teléfono
            </label>
            <input
              id="buyerPhone"
              type="tel"
              name="phone"
              className="form-control"
              value={buyer.phone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="buyerAddress" className="form-label fw-medium">
              Dirección
            </label>
            <input
              id="buyerAddress"
              type="text"
              name="address"
              className="form-control"
              value={buyer.address}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="buyerCity" className="form-label fw-medium">
              Ciudad
            </label>
            <input
              id="buyerCity"
              type="text"
              name="city"
              className="form-control"
              value={buyer.city}
              onChange={handleInputChange}
              required
            />
          </div>

          <hr className="my-4" />

          <h5 className="fw-bold mb-3">Resumen de compra</h5>

          {cart.map((product) => (
            <div
              key={product.id}
              className="d-flex justify-content-between mb-2"
            >
              <span>
                {product.name}{" "}
                <span className="text-body-secondary">
                  x {product.quantity}
                </span>
              </span>
              <span className="fw-medium">
                ${product.price * product.quantity}
              </span>
            </div>
          ))}

          <div className="d-flex justify-content-between align-items-center border-top pt-3 my-3">
            <h4 className="mb-0 fw-bold">Total</h4>
            <h4 className="mb-0 fw-bold">${totalPrice().toLocaleString("es-CO")}</h4>
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading && (
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
            )}
            {loading ? "Procesando compra..." : "Confirmar compra"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;