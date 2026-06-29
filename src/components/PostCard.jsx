import { useState } from "react";
import { Link } from "react-router-dom";
import { CAT_LABELS } from "@/constants/categories";
import { formatPrice } from "@/utils/format";
import s from "./PostCard.module.css";

const PostCard = ({
  post,
  onFavoriteToggle,
  isFavorite,
  isToggling = false,
}) => {
  const { id, title, price, images, location, category, description } = post;
  const image = images?.[0];
  const catLabel = CAT_LABELS[category] || category || null;
  const [imgError, setImgError] = useState(false);

  return (
    <div className="mkt-card h-100">
      <Link
        to={`/posts/${id}`}
        className={`text-decoration-none position-relative d-flex align-items-center justify-content-center ${s.imgWrap}`}
      >
        {image && !imgError ? (
          <img
            src={image}
            alt={title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <i className={`bi bi-image ${s.imgPlaceholder}`} />
        )}
        <div className="mkt-card-overlay">
          <span className="mkt-card-overlay-label">Ver más</span>
        </div>
        {catLabel && <span className="mkt-cat-badge">{catLabel}</span>}
        <button
          className={`mkt-heart-btn${isFavorite ? " liked" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onFavoriteToggle?.(post);
          }}
          disabled={isToggling}
          aria-label={
            isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
          }
        >
          <i className="bi bi-heart-fill" style={{ fontSize: 13 }} />
        </button>
      </Link>

      <Link
        to={`/posts/${id}`}
        className={`text-decoration-none ${s.cardBody}`}
      >
        <p className={`mb-1 text-truncate ${s.cardTitle}`}>{title}</p>
        <p className={`mb-1 ${s.cardPrice}`}>{formatPrice(price)}</p>
        {description && (
          <p className={`mb-1 text-truncate ${s.cardDesc}`} title={description}>
            {description}
          </p>
        )}
        {location && (
          <p
            className={`mb-0 d-flex align-items-center gap-1 ${s.cardLocation}`}
          >
            <i className="bi bi-geo-alt" style={{ fontSize: 11 }} />
            {location}
          </p>
        )}
      </Link>
    </div>
  );
};

export default PostCard;
