import { useState } from "react";
import { deletePost } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { useCreatePost } from "@/context/CreatePostContext";
import usePosts from "@/hooks/usePosts";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import { CAT_LABELS } from "@/constants/categories";
import { formatPrice } from "@/utils/format";
import s from "./MyPosts.module.css";

const MyPosts = () => {
  const { token, user } = useAuth();
  const { open: openModal } = useCreatePost();
  const { posts, total, loading, error, refetch } = usePosts(
    user?.id ? { userId: String(user.id) } : {},
  );
  const [deleteError, setDeleteError] = useState("");

  if (!user?.id) return <Spinner />;

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta publicación?")) return;
    setDeleteError("");
    try {
      await deletePost(id, token);
      refetch();
    } catch (err) {
      setDeleteError(err.message);
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className={`fw-bold mb-0 ${s.pageTitle}`}>Mis publicaciones</h2>
          <p className={`text-muted mb-0 ${s.pageSubtitle}`}>
            {total} producto{total !== 1 ? "s" : ""} activo
            {total !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          icon="bi-plus-lg"
          onClick={() => openModal()}
        >
          Nueva publicación
        </Button>
      </div>

      <Alert type="error" message={error} />
      <Alert type="error" message={deleteError} />

      {loading ? (
        <Spinner />
      ) : posts.length === 0 ? (
        <EmptyState
          icon="bi-box"
          title="Aún no tienes publicaciones"
          description="Crea tu primera publicación y empieza a vender."
          action={
            <button
              className={`btn btn-success btn-sm fw-semibold ${s.emptyBtn}`}
              onClick={() => openModal()}
            >
              <i className="bi bi-plus-lg me-1" />
              Nueva publicación
            </button>
          }
        />
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {posts.map((post) => {
            const catLabel = CAT_LABELS[post.category] || post.category || null;
            return (
              <div className="col" key={post.id}>
                <div className="mkt-card">
                  <div
                    className={`position-relative d-flex align-items-center justify-content-center ${s.cardImg}`}
                  >
                    {post.images?.[0] ? (
                      <img
                        src={post.images[0]}
                        alt={post.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ) : (
                      <i className={`bi bi-image ${s.placeholderIcon}`} />
                    )}
                    <span className="mkt-active-badge">
                      <i
                        className="bi bi-check-circle-fill"
                        style={{ fontSize: 10 }}
                      />{" "}
                      Activa
                    </span>
                    {catLabel && (
                      <span className="mkt-cat-badge">{catLabel}</span>
                    )}
                  </div>
                  <div className={s.cardBody}>
                    <p className={`mb-1 text-truncate ${s.cardTitle}`}>
                      {post.title}
                    </p>
                    <p className={`mb-2 ${s.cardPrice}`}>
                      {formatPrice(post.price)}
                    </p>
                    <div className="d-flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        icon="bi-pencil"
                        onClick={() => openModal(post, refetch)}
                        style={{ flex: 1 }}
                      >
                        Editar
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        icon="bi-trash"
                        aria-label="Eliminar publicación"
                        onClick={() => handleDelete(post.id)}
                        style={{ padding: "0 10px" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyPosts;
