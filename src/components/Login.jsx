import { useState } from "react";
import { supabase } from "../lib/supabase";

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
    <div className="container-fluid p-0 min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden login-bg-container">
      {/* Capa de oscurecimiento general sobre la imagen de fondo */}
      <div
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.72)" }}
      ></div>

      {/* CONTENEDOR PRINCIPAL: Tarjeta de Cristal Centrada */}
      <div
        className="position-relative p-4 p-md-5 text-center glass-portal-card animate__animated animate__fadeIn z-2"
        style={{
          maxWidth: "440px",
          width: "92%",
          backgroundColor: "rgba(18, 18, 22, 0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: "16px",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Identidad de la Marca / Logo superior */}
        <div className="mb-4">
          <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
            <div
              style={{
                width: "6px",
                height: "6px",
                backgroundColor: "#e99401",
                borderRadius: "50%",
              }}
            ></div>
            <span
              className="text-uppercase tracking-widest fw-bold"
              style={{
                fontSize: "0.7rem",
                color: "#d4d4d8",
                letterSpacing: "0.12em",
              }}
            >
              Portal de Administración
            </span>
          </div>
          <h2
            className="fw-bold text-uppercase m-0 tracking-tight"
            style={{ color: "#ffffff", fontSize: "2.4rem" }}
          >
            Luthier<span style={{ color: "#e99401" }}>Desk</span>
          </h2>
          <p className="small mt-2 m-0" style={{ color: "#a1a1aa" }}>
            Ingresa tus credenciales internas de acceso
          </p>
        </div>

        {/* Banner de alerta de error estilizado */}
        {error && (
          <div
            className="alert py-2 small mb-4 rounded-3 d-flex align-items-center border-0 text-start animate__animated animate__shakeX"
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              color: "#fca5a5",
              borderLeft: "3px solid #ef4444",
            }}
          >
            <span className="me-2">✕</span> {error}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleLogin} className="text-start">
          {/* Input Email */}
          <div className="mb-3">
            <label
              className="form-label d-flex justify-content-between text-uppercase fw-bold"
              style={{
                fontSize: "0.7rem",
                color: "#e4e4e7",
                letterSpacing: "0.08em",
              }}
            >
              <span>Correo Electrónico</span>
            </label>
            <div className="position-relative">
              <input
                type="email"
                className="form-control luthier-input-premium"
                placeholder="admin@luthierdesk.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  backgroundColor: "rgba(39, 39, 42, 0.85)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  padding: "0.7rem 0.9rem",
                  borderRadius: "8px",
                }}
              />
            </div>
          </div>

          {/* Input Password */}
          <div className="mb-4 mt-3">
            <label
              className="form-label d-flex justify-content-between text-uppercase fw-bold"
              style={{
                fontSize: "0.7rem",
                color: "#e4e4e7",
                letterSpacing: "0.08em",
              }}
            >
              <span>Contraseña</span>
            </label>
            <div className="position-relative">
              <input
                type="password"
                className="form-control luthier-input-premium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  backgroundColor: "rgba(39, 39, 42, 0.85)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  padding: "0.7rem 0.9rem",
                  borderRadius: "8px",
                }}
              />
            </div>
          </div>

          {/* Botón de envío Premium */}
          <button
            type="submit"
            className="btn w-100 fw-bold text-uppercase rounded-3 btn-premium-center-submit mt-2"
            disabled={loading}
            style={{
              backgroundColor: "#e99401",
              color: "#111111",
              padding: "0.75rem",
              letterSpacing: "0.08em",
              border: "none",
            }}
          >
            {loading ? (
              <div
                className="spinner-border spinner-border-sm text-dark"
                role="status"
              ></div>
            ) : (
              "Iniciar Sesión"
            )}
          </button>
        </form>

        {/* Credenciales de Demo */}
        <div
          className="mt-4 p-3 rounded-3 text-start"
          style={{
            backgroundColor: "rgba(233, 148, 1, 0.08)",
            border: "1px solid rgba(233, 148, 1, 0.25)",
          }}
        >
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span
              className="text-uppercase fw-bold"
              style={{
                fontSize: "0.65rem",
                color: "#e99401",
                letterSpacing: "0.08em",
              }}
            >
              Acceso Demo
            </span>
            <button
              type="button"
              className="btn btn-sm py-0 px-2 fw-bold"
              style={{
                fontSize: "0.65rem",
                backgroundColor: "rgba(233, 148, 1, 0.2)",
                color: "#fbbf24",
                border: "1px solid rgba(233, 148, 1, 0.4)",
              }}
              onClick={() => {
                setEmail("admin@luthierdesk.com");
                setPassword("LuthierDemo2026!");
              }}
            >
              Autocompletar
            </button>
          </div>
          <div
            style={{ fontSize: "0.75rem", color: "#e4e4e7", lineHeight: "1.5" }}
          >
            <div>
              <strong>Email:</strong> admin@luthierdesk.com
            </div>
            <div>
              <strong>Clave:</strong> LuthierDemo2026!
            </div>
          </div>
        </div>

        {/* Pie de página sutil integrado */}
        <div
          className="mt-4 pt-3 border-top border-secondary border-opacity-25"
          style={{ color: "#a1a1aa", fontSize: "0.7rem" }}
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
