import { Link, Navigate, useLocation } from 'react-router-dom';
import './Login.css';
import { FiEye, FiEyeOff, FiLock, FiMail, FiUserPlus } from 'react-icons/fi';
import { getAuthError } from '../../service/authErrors';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, loading, user } = useContext(AuthContext);

    const location = useLocation();
    const from = location.state?.from === '/checkout' ? '/checkout' : '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password || !confirmPassword) {
            setError("Completá todos los campos.");
            return;
        }

        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        setIsSubmitting(true);
        try {
            await register(email.trim(), password);
        } catch (error) {
            setError(getAuthError(error.code));
        } finally {
            setIsSubmitting(false);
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
        <section className="auth-page">
            <div className="card auth-card p-4 p-md-5">
                <div className="text-center mb-4">
                    <div className="auth-icon">
                        <FiUserPlus />
                    </div>
                    <h2 className="fw-bold mb-1">Crear cuenta</h2>
                    <p className="text-body-secondary mb-0">
                        Registrate para realizar tus compras.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                        <label htmlFor="registerEmail" className="form-label">
                            Correo electrónico
                        </label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <FiMail />
                            </span>
                            <input
                                id="registerEmail"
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

                    <div className="mb-3">
                        <label htmlFor="registerPassword" className="form-label">
                            Contraseña
                        </label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <FiLock />
                            </span>
                            <input
                                id="registerPassword"
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-light auth-toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Ocultar contraseñas" : "Mostrar contraseñas"}
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                        <div className="form-text">
                            Mínimo 6 caracteres.
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="confirmPassword" className="form-label">
                            Confirmar contraseña
                        </label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <FiLock />
                            </span>
                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-dark w-100 auth-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting && (
                            <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                            />
                        )}
                        {isSubmitting ? "Registrando..." : "Registrarme"}
                    </button>
                </form>

                <p className="auth-footer text-center text-body-secondary mt-4 mb-0">
                    ¿Ya tenés una cuenta?{" "}
                    <Link to="/login" state={{ from }}>
                        Iniciar sesión
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default Register;