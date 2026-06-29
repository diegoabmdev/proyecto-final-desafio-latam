import { useNavigate, NavLink, Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import { useAuth } from "@/context/AuthContext";
import s from "./MyProfile.module.css";

const MyProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItemClass = ({ isActive }) =>
    `mkt-profile-nav-item${isActive ? " active" : ""}`;

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <div className="container py-4 flex-grow-1">
        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-3">
            <div className="mkt-profile-sidebar">
              <div className="text-center mb-3">
                <div className="d-flex justify-content-center mb-2">
                  <Avatar user={user} size="lg" />
                </div>
                <div className={`fw-bold ${s.username}`}>
                  {user?.email?.split("@")[0] || "Usuario"}
                </div>
                <div className={s.email}>{user?.email}</div>
                <div
                  className={`d-inline-flex align-items-center gap-1 ${s.verified}`}
                >
                  <i className={`bi bi-patch-check-fill ${s.navIcon}`} />{" "}
                  Verificado
                </div>
              </div>

              <hr className={s.divider} />

              <nav className="d-flex flex-column gap-1">
                <NavLink to="/profile/posts" className={navItemClass}>
                  <i className={`bi bi-grid ${s.navIcon}`} /> Mis publicaciones
                </NavLink>
                <NavLink to="/profile/favorites" className={navItemClass}>
                  <i className={`bi bi-heart ${s.navIcon}`} /> Favoritos
                </NavLink>
              </nav>

              <hr className={s.divider} />

              <button
                className="mkt-profile-nav-item logout w-100"
                onClick={handleLogout}
              >
                <i className={`bi bi-box-arrow-left ${s.navIcon}`} /> Cerrar
                sesión
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            <Outlet />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyProfile;
