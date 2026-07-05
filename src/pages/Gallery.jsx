import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import Alert from "@/components/ui/Alert";
import PostCardSkeleton from "@/components/ui/PostCardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { useAuth } from "@/context/AuthContext";
import useFavorites from "@/hooks/useFavorites";
import usePosts from "@/hooks/usePosts";
import useDebounce from "@/hooks/useDebounce";

const CATEGORIES = [
  { value: "", label: "Todas", icon: "bi-grid-3x3-gap" },
  { value: "electronica", label: "Electrónica", icon: "bi-phone" },
  { value: "hogar", label: "Hogar", icon: "bi-house" },
  { value: "deportes", label: "Deportes", icon: "bi-bicycle" },
  { value: "ropa", label: "Ropa", icon: "bi-bag" },
];

const ORDER_OPTIONS = [
  { value: "", label: "Relevancia" },
  { value: "asc", label: "Menor a mayor" },
  { value: "desc", label: "Mayor a menor" },
];

// Filtros persistidos en URL para que recarga y bookmarks conserven el estado.
const Gallery = () => {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const order = searchParams.get("order") || "";

  const [searchInput, setSearchInput] = useState(search);
  const debouncedSearch = useDebounce(searchInput.trim(), 400);

  const setParam = useCallback(
    (key, value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) next.set(key, value);
          else next.delete(key);
          next.delete("page");
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // Sincroniza el input si la URL cambia desde afuera ej: navbar o home
  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  // Propaga el valor debounced al URL param para que usePosts lo recoja
  useEffect(() => {
    setParam("search", debouncedSearch);
  }, [debouncedSearch, setParam]);

  const { posts, total, loading, error, page, setPage, totalPages } = usePosts({
    search,
    category,
    order,
  });
  const {
    isFavorite,
    isToggling,
    toggle,
    error: favError,
  } = useFavorites(token);

  const activeFilterCount = [category, order].filter(Boolean).length;

  const clearAll = () => {
    setParam("category", "");
    setParam("order", "");
  };

  // Secciones de filtro compartidas entre sidebar desktop y drawer móvil
  const filterBody = (
    <>
      <div className="gal-filter-section">
        <p className="gal-filter-label">Categoría</p>
        {CATEGORIES.map(({ value, label, icon }) => (
          <button
            key={value}
            className={`gal-cat-item${category === value ? " active" : ""}`}
            onClick={() => {
              setParam("category", value);
              setDrawerOpen(false);
            }}
          >
            <i className={`bi ${icon}`} />
            <span>{label}</span>
            {category === value && (
              <i className="bi bi-check2 ms-auto" style={{ fontSize: 14 }} />
            )}
          </button>
        ))}
      </div>

      <div className="gal-filter-section">
        <p className="gal-filter-label">Ordenar</p>
        {ORDER_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            className={`gal-order-item${order === value ? " active" : ""}`}
            onClick={() => setParam("order", value)}
          >
            <span>{label}</span>
            <span className={`gal-radio${order === value ? " checked" : ""}`} />
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="container py-4 flex-grow-1">
        {/* Barra superior */}
        <div className="gal-topbar">
          <button
            className="gal-filter-toggle d-lg-none"
            onClick={() => setDrawerOpen(true)}
          >
            <i className="bi bi-sliders" />
            Filtros
            {activeFilterCount > 0 && (
              <span className="gal-badge">{activeFilterCount}</span>
            )}
          </button>

          <h1 className="gal-title">
            Explorar
            <span className="gal-count">
              {total} {total === 1 ? "resultado" : "resultados"}
            </span>
          </h1>

          <div className="gal-search-wrap">
            <i className="bi bi-search gal-search-icon" />
            <input
              type="text"
              className="gal-search-input"
              placeholder="Buscar productos…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            {searchInput && (
              <button
                className="gal-search-clear"
                onClick={() => setSearchInput("")}
                aria-label="Limpiar búsqueda"
              >
                <i className="bi bi-x" />
              </button>
            )}
          </div>
        </div>

        <Alert type="error" message={error} />
        <Alert type="warning" message={favError} />

        {/* Layout principal */}
        <div className="gal-layout">
          {/* Sidebar desktop */}
          <aside className="gal-sidebar d-none d-lg-flex">
            <div className="gal-sidebar-head">
              <span className="gal-sidebar-title">Filtros</span>
              {activeFilterCount > 0 && (
                <button className="gal-clear-btn" onClick={clearAll}>
                  Limpiar ({activeFilterCount})
                </button>
              )}
            </div>
            {filterBody}
          </aside>

          {/* Drawer móvil */}
          {drawerOpen && (
            <div className="gal-backdrop" onClick={() => setDrawerOpen(false)}>
              <div className="gal-drawer" onClick={(e) => e.stopPropagation()}>
                <div className="gal-drawer-head">
                  <span className="gal-sidebar-title">Filtros</span>
                  <div className="d-flex align-items-center gap-3">
                    {activeFilterCount > 0 && (
                      <button className="gal-clear-btn" onClick={clearAll}>
                        Limpiar ({activeFilterCount})
                      </button>
                    )}
                    <button
                      className="gal-drawer-close"
                      onClick={() => setDrawerOpen(false)}
                    >
                      <i className="bi bi-x-lg" />
                    </button>
                  </div>
                </div>
                {filterBody}
              </div>
            </div>
          )}

          {/* Área de productos */}
          <div className="gal-products">
            {loading ? (
              <PostCardSkeleton count={10} />
            ) : posts.length > 0 ? (
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-5 g-3">
                {posts.map((post) => (
                  <div className="col" key={post.id}>
                    <PostCard
                      post={post}
                      isFavorite={isFavorite(post.id)}
                      isToggling={isToggling(post.id)}
                      onFavoriteToggle={toggle}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={search ? "bi-search" : "bi-box-seam"}
                title={
                  search
                    ? `Sin resultados para "${search}"`
                    : "No hay publicaciones"
                }
                description={
                  search
                    ? "Intenta con otro nombre de producto."
                    : "Aún no hay publicaciones disponibles."
                }
              />
            )}

            {totalPages > 1 && (
              <nav className="mt-4 d-flex justify-content-center">
                <ul className="pagination gap-1">
                  <li className={`page-item${page === 1 ? " disabled" : ""}`}>
                    <button
                      className="page-link"
                      style={{ borderRadius: 8 }}
                      onClick={() => setPage((p) => p - 1)}
                    >
                      <i
                        className="bi bi-chevron-left"
                        style={{ fontSize: 12 }}
                      />
                    </button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <li
                        key={p}
                        className={`page-item${page === p ? " active" : ""}`}
                      >
                        <button
                          className="page-link"
                          style={{ borderRadius: 8, minWidth: 36 }}
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </button>
                      </li>
                    ),
                  )}
                  <li
                    className={`page-item${page === totalPages ? " disabled" : ""}`}
                  >
                    <button
                      className="page-link"
                      style={{ borderRadius: 8 }}
                      onClick={() => setPage((p) => p + 1)}
                    >
                      <i
                        className="bi bi-chevron-right"
                        style={{ fontSize: 12 }}
                      />
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
