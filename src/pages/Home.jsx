import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/ui/PostCardSkeleton";
import { getPosts } from "@/services/api";
import s from "./Home.module.css";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState("");

  useEffect(() => {
    getPosts()
      .then(({ posts }) => setFeatured(posts.slice(0, 10)))
      .catch(() =>
        setFeaturedError("No se pudieron cargar las publicaciones destacadas."),
      )
      .finally(() => setFeaturedLoading(false));
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className={s.wrapper}>
        {/* Hero */}
        <div className={`mkt-hero ${s.hero}`}>
          <div className={s.heroInner}>
            {/* Texto */}
            <div className={s.heroText}>
              <div
                className={`d-flex align-items-center gap-2 mb-3 ${s.heroBadge}`}
              >
                <span className={s.heroBadgeLine} />
                Marketplace local
              </div>
              <h1 className={`fw-bold mb-2 ${s.heroTitle}`}>
                Compra y vende cosas
                <br />
                únicas, cerca de ti.
              </h1>
              <p className={s.heroDesc}>
                Miles de productos de personas reales. Encuentra lo que buscas o
                dale una segunda vida a lo que ya no usas.
              </p>
              <Link
                to="/gallery"
                className={`btn btn-light fw-bold d-inline-flex align-items-center gap-2 ${s.heroBtn}`}
              >
                <i className="bi bi-grid" style={{ fontSize: 15 }} />
                Ver productos
              </Link>
              <div className="d-flex mt-4 flex-wrap">
                {[
                  ["12.4k", "publicaciones"],
                  ["5.8k", "vendedores"],
                  ["98%", "satisfacción"],
                ].map(([num, label], i) => (
                  <div key={label} className={i < 2 ? s.statDivider : ""}>
                    <div className={`fw-bold ${s.statNum}`}>{num}</div>
                    <div className={s.statLabel}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Imagen */}
            <div className={`d-none d-md-block ${s.heroImgWrap}`}>
              <div className={s.heroImgInner}>
                <img
                  src="https://images.unsplash.com/photo-1605513524006-063ed6ed31e7?q=80&w=1052&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Producto destacado"
                  className={s.heroImg}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured */}
        <div className="px-3 mt-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h2 className="mkt-section-title mb-0">Publicaciones destacadas</h2>
            <Link
              to="/gallery"
              className={`text-decoration-none fw-semibold ${s.seeAllLink}`}
            >
              Ver todas →
            </Link>
          </div>
          {featuredError ? (
            <p className="text-muted small">{featuredError}</p>
          ) : featuredLoading ? (
            <PostCardSkeleton count={10} />
          ) : featured.length > 0 ? (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-3">
              {featured.map((post) => (
                <div className="col" key={post.id}>
                  <PostCard post={post} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted small">
              No hay publicaciones disponibles aún.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
