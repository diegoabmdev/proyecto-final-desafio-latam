import { Link } from "react-router-dom";

const EmptyState = ({
  icon = "bi-inbox",
  title,
  description,
  action,
  actionLabel,
  actionTo,
}) => (
  <div className="text-center py-5">
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        background: "var(--mkt-green-light)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 1rem",
      }}
    >
      <i
        className={`bi ${icon}`}
        style={{ fontSize: "1.4rem", color: "var(--mkt-green)" }}
      />
    </div>
    {title && (
      <p className="fw-bold mb-1" style={{ color: "#111", fontSize: 15 }}>
        {title}
      </p>
    )}
    {description && (
      <p
        className="small text-muted"
        style={{ maxWidth: 280, margin: "0 auto 1.25rem" }}
      >
        {description}
      </p>
    )}
    {actionLabel && actionTo && (
      <Link
        to={actionTo}
        className="btn btn-success btn-sm fw-semibold"
        style={{ borderRadius: 20, padding: "6px 20px", fontSize: 13 }}
      >
        {actionLabel}
      </Link>
    )}
    {action && <div style={{ marginTop: "0.75rem" }}>{action}</div>}
  </div>
);

export default EmptyState;
