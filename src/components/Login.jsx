import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./luthier.css";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword(
        {
          email: email,
          password: password,
        },
      );

      if (authError) throw authError;
      onLoginSuccess(data.session);
    } catch (err) {
      setError(err.message || "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0 min-vh-100 d-flex align-items-center justify-content-center ld-login">
      <div className="p-4 p-md-5 text-center ld-panel ld-login-card">
        {/* Identidad de la Marca / Logo superior */}
        <div className="mb-4">
          <p className="small mb-2 ld-muted">Portal de administración</p>
          <h2
            className="fw-bold text-uppercase m-0 tracking-tight"
            style={{ fontSize: "2rem" }}
          >
            Luthier<span style={{ color: "#7a4f0e" }}>Desk</span>
          </h2>
          <p className="small mt-2 m-0 ld-muted">
            Ingresa tus credenciales internas de acceso
          </p>
        </div>

        {/* Banner de alerta de error estilizado */}
        {error && (
          <div className="alert alert-danger py-2 small mb-4 text-start" role="alert">
            <span className="me-2">✕</span> {error}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleLogin} className="text-start">
          {/* Input Email */}
          <div className="mb-3">
            <label
              className="form-label small fw-semibold"
            >
              <span>Correo Electrónico</span>
            </label>
            <div className="position-relative">
              <input
                type="email"
                className="form-control"
                placeholder="admin@luthierdesk.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Input Password */}
          <div className="mb-4 mt-3">
            <label
              className="form-label small fw-semibold"
            >
              <span>Contraseña</span>
            </label>
            <div className="position-relative">
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Botón de envío Premium */}
          <button
            type="submit"
            className="btn w-100 ld-primary mt-2"
            disabled={loading}
          >
            {loading ? (
              <div
                className="spinner-border spinner-border-sm"
                role="status"
              ></div>
            ) : (
              "Iniciar sesión"
            )}
          </button>
        </form>

        {/* Credenciales de Demo */}
        <div className="mt-4 p-3 text-start ld-demo">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="small fw-semibold">
              Acceso demo
            </span>
            <button
              type="button"
              className="btn btn-sm ld-edit"
              onClick={() => {
                setEmail("admin@luthierdesk.com");
                setPassword("LuthierDemo2026");
              }}
            >
              Autocompletar
            </button>
          </div>
          <div
            className="small"
          >
            <div>
              <strong>Email:</strong> admin@luthierdesk.com
            </div>
            <div>
              <strong>Clave:</strong> LuthierDemo2026
            </div>
          </div>
        </div>

        {/* Pie de página sutil integrado */}
        <div
          className="mt-4 pt-3 border-top small ld-muted"
        >
          <span>
            &copy; {new Date().getFullYear()} LuthierDesk. Acceso restringido y
            cifrado.
          </span>
        </div>
      </div>
    </div>
  );
}
