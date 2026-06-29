import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthFormCard from "@/components/AuthFormCard";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import { register } from "@/services/api";
import s from "@/styles/form.module.css";

const BULLETS = [
  "Acceso a miles de publicaciones",
  "Guarda tus favoritos",
  "Publica gratis",
];

const Register = () => {
  const [form, setForm] = useState({ email: "", password: "", picture: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleBlur = (e) =>
    setTouched((t) => ({ ...t, [e.target.name]: true }));

  const fieldErrors = {
    email: !form.email || !form.email.includes("@") ? "Correo inválido" : "",
    password:
      form.password.length > 0 && form.password.length < 6
        ? "Mínimo 6 caracteres"
        : "",
  };
  const showErr = (name) => touched[name] && fieldErrors[name];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.email, form.password, form.picture);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <AuthFormCard
        heading="Únete a la comunidad."
        tagline="Crea tu cuenta y empieza a comprar y vender en minutos."
        bullets={BULLETS}
        title="Crear cuenta"
        subtitle={
          <>
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className={s.authLink}>
              Inicia sesión
            </Link>
          </>
        }
      >
        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className={s.fieldGroup}>
            <label className={s.fieldLabel}>Correo electrónico</label>
            <div className={s.fieldWrap}>
              <span className={s.fieldIcon}>
                <i className="bi bi-envelope" style={{ fontSize: "0.85rem" }} />
              </span>
              <input
                type="email"
                name="email"
                placeholder="nombre@correo.com"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={`${s.fieldInput}${showErr("email") ? ` ${s.fieldInputError}` : ""}`}
              />
              {showErr("email") && (
                <p className={s.fieldErrorMsg}>{fieldErrors.email}</p>
              )}
            </div>
          </div>

          {/* Contraseña */}
          <div className={s.fieldGroup}>
            <label className={s.fieldLabel}>Contraseña</label>
            <div className={s.fieldWrap}>
              <span className={s.fieldIcon}>
                <i className="bi bi-lock" style={{ fontSize: "0.85rem" }} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={`${s.fieldInput} ${s.fieldInputPadRight}${showErr("password") ? ` ${s.fieldInputError}` : ""}`}
              />
              {showErr("password") && (
                <p className={s.fieldErrorMsg}>{fieldErrors.password}</p>
              )}
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                className={s.eyeToggle}
              >
                <i
                  className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                  style={{ fontSize: "0.9rem" }}
                />
              </button>
            </div>
          </div>

          {/* Avatar URL */}
          <div className={s.fieldGroupLast}>
            <label className={s.fieldLabel}>
              Avatar URL <span className={s.optionalLabel}>(opcional)</span>
            </label>
            <div className={s.fieldWrap}>
              <span className={s.fieldIcon}>
                <i
                  className="bi bi-person-circle"
                  style={{ fontSize: "0.85rem" }}
                />
              </span>
              <input
                type="url"
                name="picture"
                placeholder="https://..."
                value={form.picture}
                onChange={handleChange}
                className={s.fieldInput}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={loading}
            fullWidth
            style={{ height: 44, borderRadius: 9, fontSize: "0.95rem" }}
          >
            Crear cuenta
          </Button>
        </form>
      </AuthFormCard>
      <Footer />
    </>
  );
};

export default Register;
