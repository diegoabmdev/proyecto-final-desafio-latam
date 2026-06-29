import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/ui/PostCardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { useAuth } from "@/context/AuthContext";
import useFavorites from "@/hooks/useFavorites";

const MyFavorites = () => {
  const { token } = useAuth();
  const { favorites, loading, toggle, error } = useFavorites(token);

  return (
    <div>
      <h2 className="h5 fw-bold mb-4">Mis favoritos</h2>
      {error && <div className="alert alert-danger py-2 small">{error}</div>}
      {loading ? (
        <PostCardSkeleton
          count={6}
          cols="row-cols-1 row-cols-md-2 row-cols-lg-3"
        />
      ) : favorites.length === 0 ? (
        <EmptyState
          icon="bi-heart"
          title="Aún no tienes favoritos"
          description="Guarda productos que te interesen para encontrarlos después."
          actionLabel="Explorar productos"
          actionTo="/gallery"
        />
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {favorites.map((fav) => (
            <div className="col" key={fav.id}>
              <PostCard post={fav.post} isFavorite onFavoriteToggle={toggle} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyFavorites;
