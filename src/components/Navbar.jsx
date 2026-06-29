import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCreatePost } from "@/context/CreatePostContext";
import Avatar from "@/components/ui/Avatar";
import NavDrawer from "@/components/NavDrawer";
import useSearchNavigate from "@/hooks/useSearchNavigate";
import s from "./Navbar.module.css";

// UserDropdown

const UserDropdown = ({ user, logout }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div style={{ position: "relative" }} ref={ref}>
      <button
        className={s.avatarTrigger}
        onClick={() => setOpen((o) => !o)}
        aria-label="Menú de usuario"
        aria-expanded={open}
      >
        <Avatar user={user} size="md" />
      </button>

      {open && (
        <div className={s.userMenu}>
          <div className={s.menuHeader}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "rgba(255,255,255,0.38)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 3,
              }}
            >
              Cuenta
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#fff",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.email ?? "Usuario"}
            </div>
          </div>

          <Link
            to="/profile"
            className={s.menuItem}
            onClick={() => setOpen(false)}
          >
            <i
              className="bi bi-person"
              style={{
                fontSize: 14,
                width: 16,
                textAlign: "center",
                flexShrink: 0,
              }}
            />
            Mi perfil
          </Link>
          <Link
            to="/profile/posts"
            className={s.menuItem}
            onClick={() => setOpen(false)}
          >
            <i
              className="bi bi-grid"
              style={{
                fontSize: 13,
                width: 16,
                textAlign: "center",
                flexShrink: 0,
              }}
            />
            Mis publicaciones
          </Link>
          <Link
            to="/profile/favorites"
            className={s.menuItem}
            onClick={() => setOpen(false)}
          >
            <i
              className="bi bi-heart"
              style={{
                fontSize: 13,
                width: 16,
                textAlign: "center",
                flexShrink: 0,
              }}
            />
            Mis favoritos
          </Link>

          <div className={s.menuDivider} />

          <button onClick={logout} className={`${s.menuItem} ${s.danger}`}>
            <i
              className="bi bi-box-arrow-right"
              style={{
                fontSize: 14,
                width: 16,
                textAlign: "center",
                flexShrink: 0,
              }}
            />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
};

// Navbar

const Navbar = () => {
  const { token, user, logout } = useAuth();
  const { open: openCreatePost } = useCreatePost();
  const location = useLocation();
  const handleSearchKeyDown = useSearchNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 992) setDrawerOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `${s.navLink}${isActive ? ` ${s.active}` : ""}`;

  return (
    <>
      <header
        style={{
          background: scrolled ? "rgba(10, 29, 80, 0.92)" : "#0C2461",
          backdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid rgba(255,255,255,0.03)",
          boxShadow: scrolled ? "0 4px 28px rgba(0,0,0,0.28)" : "none",
          position: "sticky",
          top: 0,
          zIndex: 900,
          transition:
            "background 0.3s, box-shadow 0.35s, border-color 0.3s, backdrop-filter 0.3s",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            height: 62,
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <Link to="/" className={s.logoLink}>
            <img src="/logo.png" alt="Mercato" style={{ height: 36 }} />
          </Link>

          {/* Desktop nav links */}
          <nav
            className="d-none d-lg-flex"
            style={{
              alignItems: "center",
              gap: "1.75rem",
              marginLeft: "0.25rem",
            }}
          >
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Productos
            </NavLink>
          </nav>

          <div style={{ flex: 1 }} />

          {/* Desktop right side */}
          <div
            className="d-none d-lg-flex"
            style={{ alignItems: "center", gap: "0.65rem" }}
          >
            {token ? (
              <>
                <div className={s.searchWrap}>
                  <i
                    className="bi bi-search"
                    style={{
                      color: "rgba(255,255,255,0.35)",
                      fontSize: 12,
                      flexShrink: 0,
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Buscar productos…"
                    style={{
                      background: "none",
                      border: "none",
                      outline: "none",
                      color: "#fff",
                      fontSize: 13,
                      width: "100%",
                    }}
                    onKeyDown={handleSearchKeyDown}
                  />
                </div>

                <button
                  className={s.publishBtn}
                  onClick={() => openCreatePost()}
                >
                  <i className="bi bi-plus-lg" style={{ fontSize: 13 }} />
                  Publicar
                </button>

                <UserDropdown user={user} logout={logout} />
              </>
            ) : (
              <>
                <Link to="/login" className={s.loginBtn}>
                  Iniciar sesión
                </Link>
                <Link to="/register" className={s.registerBtn}>
                  Regístrate
                </Link>
              </>
            )}
          </div>

          {/* Mobile: avatar + hamburger */}
          <div
            className="d-flex d-lg-none"
            style={{ alignItems: "center", gap: "0.75rem" }}
          >
            {token && (
              <Link to="/profile" style={{ lineHeight: 0, flexShrink: 0 }}>
                <Avatar user={user} size="sm" />
              </Link>
            )}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menú"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px 2px",
                lineHeight: 1,
                color: "white",
              }}
            >
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                <rect width="22" height="2.5" rx="1.25" fill="white" />
                <rect
                  y="6.75"
                  width="16"
                  height="2.5"
                  rx="1.25"
                  fill="white"
                  fillOpacity="0.6"
                />
                <rect
                  y="13.5"
                  width="10"
                  height="2.5"
                  rx="1.25"
                  fill="white"
                  fillOpacity="0.35"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <NavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        token={token}
        onCreatePost={openCreatePost}
        onLogout={logout}
      />
    </>
  );
};

export default Navbar;
