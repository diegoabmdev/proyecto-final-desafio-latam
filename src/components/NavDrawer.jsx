import { NavLink, Link, useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import useSearchNavigate from "@/hooks/useSearchNavigate";
import s from "./NavDrawer.module.css";

const NavDrawer = ({ open, onClose, token, onCreatePost, onLogout }) => {
  const navigate = useNavigate();
  const handleSearchKeyDown = useSearchNavigate(onClose);

  const links = token
    ? [
        { to: "/gallery", icon: "bi-compass", label: "Explorar" },
        { to: "/profile", icon: "bi-person", label: "Mi perfil" },
        { to: "/profile/posts", icon: "bi-grid", label: "Mis publicaciones" },
        { to: "/profile/favorites", icon: "bi-heart", label: "Mis favoritos" },
      ]
    : [
        { to: "/", icon: "bi-house", label: "Inicio" },
        { to: "/gallery", icon: "bi-grid", label: "Productos" },
        {
          to: "/login",
          icon: "bi-box-arrow-in-right",
          label: "Iniciar sesión",
        },
        { to: "/register", icon: "bi-person-plus", label: "Registrarse" },
      ];

  return (
    <>
      <div
        onClick={onClose}
        className={s.backdrop}
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
      />

      <div
        className={s.panel}
        style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
      >
        <div className={s.gradient} />

        {/* Header */}
        <div className={s.header}>
          <Link
            to={token ? "/gallery" : "/"}
            onClick={onClose}
            className={s.logoLink}
          >
            <span className={s.logoIcon}>
              <i
                className="bi bi-bag2"
                style={{ color: "#fff", fontSize: 13 }}
              />
            </span>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>
              Mercato
            </span>
          </Link>
          <button onClick={onClose} className={s.closeBtn}>
            <i className="bi bi-x-lg" style={{ fontSize: "0.9rem" }} />
          </button>
        </div>

        {/* Search (solo logueado) */}
        {token && (
          <div className={s.searchWrap}>
            <div className={s.searchInner}>
              <i
                className="bi bi-search"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 12,
                  flexShrink: 0,
                }}
              />
              <input
                type="text"
                placeholder="Buscar productos…"
                className={s.searchInput}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
          </div>
        )}

        {/* Links */}
        <div className={s.navLinks}>
          {links.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `${s.drawerLink}${isActive ? ` ${s.drawerLinkActive}` : ""}`
              }
            >
              <span className={s.linkIcon}>
                <i className={`bi ${icon}`} />
              </span>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Footer */}
        <div className={s.footer}>
          {token ? (
            <>
              <Button
                variant="primary"
                size="md"
                icon="bi-plus-lg"
                fullWidth
                onClick={() => {
                  onCreatePost();
                  onClose();
                }}
                style={{
                  marginBottom: "0.6rem",
                  borderRadius: 10,
                  fontSize: 14,
                  height: 44,
                }}
              >
                Nueva publicación
              </Button>
              <Button
                variant="ghost"
                size="md"
                icon="bi-box-arrow-right"
                fullWidth
                onClick={() => {
                  onLogout();
                  onClose();
                  navigate("/");
                }}
                style={{ borderRadius: 10, fontSize: 13, height: 40 }}
              >
                Cerrar sesión
              </Button>
            </>
          ) : (
            <div className={s.authBtns}>
              <Link to="/login" onClick={onClose} className={s.loginBtn}>
                Iniciar sesión
              </Link>
              <Link to="/register" onClick={onClose} className={s.registerBtn}>
                Regístrate
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NavDrawer;
