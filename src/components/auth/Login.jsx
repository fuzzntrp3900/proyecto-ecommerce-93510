import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link, Navigate, useLocation } from "react-router-dom";
import { FiEye, FiEyeOff, FiLock, FiLogIn, FiMail } from "react-icons/fi";
import { getAuthError } from "../../service/authErrors";
import './Login.css';
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login, user, loading } = useContext(AuthContext);

    const location = useLocation();

    const from = location.state?.from === "/checkout"
        ? "/checkout"
        : "/";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Completá todos los campos.");
            return;
        }

        setSubmitting(true);

        try {
            await login(email.trim(), password);
        } catch (err) {
            setError(getAuthError(err.code));
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        <div className="w-100 d-flex flex-column align-items-center justify-content-center my-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-2">Cargando productos...</p>
        </div>;
    }

    if (user) {
        return <Navigate to={from} replace />;
    }

    return (
        <section className="auth-page d-flex align-items-center justify-content-center py-5 px-3">
            <div className="card auth-card border-0 rounded-4 shadow-lg p-4 p-md-5 w-100">
                <div className="text-center mb-4">
                    <div className="auth-icon bg-dark text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fs-4">
                        <FiLogIn />
                    </div>

                    <h2 className="fw-bold mb-1">Iniciar sesión</h2>

                    <p className="text-body-secondary mb-0">
                        Ingresá a tu cuenta para continuar.
                    </p>
                </div>

                {from === "/checkout" && (
                    <div className="alert alert-info py-2" role="alert">
                        Iniciá sesión para finalizar tu compra.
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger py-2" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                        <label htmlFor="loginEmail" className="form-label fw-medium small">
                            Correo electrónico
                        </label>
                        <div className="input-group">
                            <span className="input-group-text bg-white text-secondary">
                                <FiMail />
                            </span>
                            <input
                                id="loginEmail"
                                type="email"
                                className="form-control"
                                placeholder="tu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="loginPassword" className="form-label fw-medium small">
                            Contraseña
                        </label>
                        <div className="input-group">
                            <span className="input-group-text bg-white text-secondary">
                                <FiLock />
                            </span>
                            <input
                                id="loginPassword"
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-light auth-toggle-password text-secondary border"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-dark w-100 py-2 fw-semibold"
                        disabled={submitting}
                    >
                        {submitting && (
                            <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                            />
                        )}
                        {submitting ? "Ingresando..." : "Ingresar"}
                    </button>
                </form>

                <p className="text-center text-body-secondary mt-4 mb-0">
                    ¿No tenés una cuenta?{" "}
                    <Link to="/register" state={{ from }} className="text-dark fw-semibold">
                        Registrate
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default Login;