import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import Avatar from "@/components/ui/Avatar";
import { getPostById } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import useFavorites from "@/hooks/useFavorites";
import useAsync from "@/hooks/useAsync";
import { formatPrice } from "@/utils/format";
import { CAT_LABELS } from "@/constants/categories";
import s from "./PostDetail.module.css";

const relativeDate = (dateStr) => {
  if (!dateStr) return null;
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Hoy";
  if (days === 1) return "Hace 1 día";
  if (days < 30) return `Hace ${days} días`;
  const months = Math.floor(days / 30);
  return `Hace ${months} ${months === 1 ? "mes" : "meses"}`;
};

const PostDetail = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const [message, setMessage] = useState("");
  const [msgSent, setMsgSent] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post?.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const closeContact = () => {
    setShowContact(false);
    setMsgSent(false);
    setMessage("");
  };

  const { data: post, loading, error } = useAsync(() => getPostById(id), [id]);
  const { isFavorite, toggle } = useFavorites(token);

  if (loading)
    return (
      <div className="min-vh-100 d-flex flex-column">
        <Navbar />
        <div className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Spinner />
        </div>
      </div>
    );

  if (error || !post)
    return (
      <div className="min-vh-100 d-flex flex-column">
        <Navbar />
        <div className="container py-5">
          <Alert type="error" message={error || "Publicación no encontrada"} />
        </div>
      </div>
    );

  const catLabel = CAT_LABELS[post.category] || post.category || null;
  const sellerName = post.user?.email?.split("@")[0] || "Vendedor";
  const published = relativeDate(post.created_at);
  const thumbs = post.images || [];
  const favorited = isFavorite(post.id);

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="container py-4 flex-grow-1">
        {/* Breadcrumb */}
        <nav className="mb-4">
          <ol className="breadcrumb mb-0" style={{ fontSize: 13 }}>
            <li className="breadcrumb-item">
              <Link to="/gallery" className={s.breadcrumbLink}>
                Explorar
              </Link>
            </li>
            {catLabel && (
              <li className="breadcrumb-item">
                <Link
                  to={`/gallery?category=${post.category}`}
                  className={s.breadcrumbLink}
                >
                  {catLabel}
                </Link>
              </li>
            )}
            <li
              className={`breadcrumb-item active text-muted ${s.breadcrumbTruncate}`}
            >
              {post.title}
            </li>
          </ol>
        </nav>

        <div className="row g-4 g-lg-5">
          {/* Columna izquierda: imagen + miniaturas */}
          <div className="col-lg-6">
            <div
              className={`rounded-3 overflow-hidden d-flex align-items-center justify-content-center position-relative ${s.mainImgWrap}`}
            >
              {thumbs[activeImg] && !imgError ? (
                <img
                  src={thumbs[activeImg]}
                  alt={post.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="d-flex flex-column align-items-center gap-2">
                  <i className={`bi bi-image ${s.imgPlaceholderIcon}`} />
                  <span className={s.imgPlaceholderText}>
                    Imagen del producto
                  </span>
                </div>
              )}
            </div>

            {thumbs.length > 1 && (
              <div className="d-flex gap-2 mt-3">
                {thumbs.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`${s.thumb}${activeImg === i ? ` ${s.thumbActive}` : ""}`}
                  >
                    <img
                      src={img}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Columna derecha: información */}
          <div className="col-lg-6">
            {catLabel && <span className={s.catBadge}>{catLabel}</span>}

            <h1 className={s.postTitle}>{post.title}</h1>

            <div className="d-flex align-items-center gap-3 mb-4">
              <span className={s.price}>{formatPrice(post.price)}</span>
              <button
                onClick={() => toggle(post)}
                className={`${s.saveBtn} ${favorited ? s.saveBtnActive : s.saveBtnDefault}`}
              >
                <i
                  className={`bi ${favorited ? "bi-heart-fill" : "bi-heart"}`}
                  style={{ fontSize: 15 }}
                />
                {favorited ? "Guardado" : "Guardar"}
              </button>
            </div>

            {/* Tarjeta del vendedor */}
            {post.user && (
              <div
                className={`d-flex align-items-center justify-content-between p-3 mb-4 rounded-3 ${s.sellerCard}`}
              >
                <div className="d-flex align-items-center gap-3">
                  <Avatar user={post.user} size="md" />
                  <div>
                    <p className={`mb-0 fw-bold ${s.sellerName}`}>
                      {sellerName}
                    </p>
                    <p className={`mb-0 ${s.sellerEmail}`}>{post.user.email}</p>
                  </div>
                </div>
                <Link to="/gallery" className={s.sellerLink}>
                  Ver perfil
                </Link>
              </div>
            )}

            <h6 className={`fw-bold mb-2 ${s.descLabel}`}>Descripción</h6>
            <p className={s.description}>
              {post.description || "Sin descripción."}
            </p>

            {/* Stats */}
            {(post.condition || post.location || published) && (
              <div className={`d-flex gap-4 py-3 mb-4 ${s.statsRow}`}>
                {post.condition && (
                  <div>
                    <p className={`mb-0 text-muted ${s.statLabel}`}>Estado</p>
                    <p className={`mb-0 fw-semibold ${s.statValue}`}>
                      {post.condition}
                    </p>
                  </div>
                )}
                {post.location && (
                  <div>
                    <p className={`mb-0 text-muted ${s.statLabel}`}>
                      Ubicación
                    </p>
                    <p
                      className={`mb-0 fw-semibold d-flex align-items-center gap-1 ${s.statValue}`}
                    >
                      <i
                        className="bi bi-geo-alt text-success"
                        style={{ fontSize: 12 }}
                      />
                      {post.location}
                    </p>
                  </div>
                )}
                {published && (
                  <div>
                    <p className={`mb-0 text-muted ${s.statLabel}`}>
                      Publicado
                    </p>
                    <p className={`mb-0 fw-semibold ${s.statValue}`}>
                      {published}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Botones de acción */}
            <div className="d-flex gap-2">
              <button
                className={`btn btn-success fw-semibold flex-grow-1 d-flex align-items-center justify-content-center gap-2 ${s.actionBtn}`}
                onClick={() => setShowContact(true)}
              >
                <i className="bi bi-chat-dots" style={{ fontSize: 16 }} />
                Contactar vendedor
              </button>
              <button
                className={`btn btn-outline-secondary d-flex align-items-center justify-content-center ${s.shareBtn}`}
                aria-label={copied ? "Enlace copiado" : "Compartir publicación"}
                onClick={handleShare}
                title={copied ? "¡Enlace copiado!" : "Compartir"}
              >
                <i className={`bi ${copied ? "bi-check2" : "bi-share"}`} />
              </button>
            </div>

            {/* Modal de contacto */}
            {showContact && (
              <>
                <div onClick={closeContact} className={s.modalBackdrop} />
                <div className={s.modalOverlay}>
                  <div
                    className={s.modalPanel}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className={s.modalHeader}>
                      <div>
                        <h5 className={s.modalTitle}>Contactar vendedor</h5>
                        <p className={s.modalSubtitle}>{sellerName}</p>
                      </div>
                      <button
                        onClick={closeContact}
                        className={s.modalCloseBtn}
                      >
                        <i className="bi bi-x-lg" />
                      </button>
                    </div>
                    <div className={s.modalBody}>
                      {msgSent && (
                        <div className="alert alert-success py-2 small mb-3">
                          ¡Mensaje enviado! El vendedor te responderá pronto.
                        </div>
                      )}
                      <textarea
                        className="form-control mb-3"
                        rows={4}
                        placeholder={`Hola ${sellerName}, ¿sigue disponible el producto?`}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setMsgSent(false);
                        }}
                        autoFocus
                      />
                      <div className="d-flex gap-2">
                        <button
                          className={`btn btn-success fw-semibold flex-grow-1 d-flex align-items-center justify-content-center gap-2 ${s.modalSendBtn}`}
                          disabled={!message.trim()}
                          onClick={() => {
                            setMsgSent(true);
                            setMessage("");
                          }}
                        >
                          <i className="bi bi-send" />
                          Enviar mensaje
                        </button>
                        <button
                          className={`btn btn-outline-secondary ${s.modalCancelBtn}`}
                          onClick={closeContact}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostDetail;
