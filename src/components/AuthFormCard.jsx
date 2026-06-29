import { Link } from "react-router-dom";
import s from "./AuthFormCard.module.css";

// Layout compartido entre Register y Login: panel izquierdo (marketing) y panel derecho (formulario).
const AuthFormCard = ({
  heading,
  tagline,
  bullets,
  title,
  subtitle,
  children,
}) => (
  <div
    className="d-flex flex-column min-vh-100"
    style={{ background: "#f0ede8" }}
  >
    <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5 px-3">
      <div className="auth-card">
        {/* Panel izquierdo — marketing (oculto en mobile) */}
        <div className="auth-panel-left">
          <Link to="/" className={s.logoLink}>
            <div className={s.logoIcon}>
              <i
                className="bi bi-bag-fill"
                style={{ fontSize: "1.1rem", color: "white" }}
              />
            </div>
            <span
              style={{ fontWeight: 700, fontSize: "1.1rem", color: "white" }}
            >
              Mercato
            </span>
          </Link>

          <div className={s.leftContent}>
            <h2 className={s.heading}>{heading}</h2>
            <p className={s.tagline}>{tagline}</p>
            <ul className={s.bulletsList}>
              {bullets.map((item) => (
                <li key={item} className={s.bullet}>
                  <span className={s.bulletCheck}>
                    <i
                      className="bi bi-check"
                      style={{ fontSize: "0.8rem", color: "white" }}
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Panel derecho — formulario */}
        <div className="auth-panel-right">
          {/* Logo visible solo en mobile */}
          <Link to="/" className="auth-mobile-logo">
            <div className={s.mobileLogoIcon}>
              <i
                className="bi bi-bag-fill"
                style={{ fontSize: "1rem", color: "white" }}
              />
            </div>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#111827" }}
            >
              Mercato
            </span>
          </Link>

          <h3 className={s.title}>{title}</h3>
          <p className={s.subtitle}>{subtitle}</p>
          {children}
        </div>
      </div>
    </main>
  </div>
);

export default AuthFormCard;
