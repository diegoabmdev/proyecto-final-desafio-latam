import { useState, useEffect, useMemo } from "react";
import { getFavorites, addFavorite, removeFavorite } from "@/services/api";

const useFavorites = (token) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toggling, setToggling] = useState(() => new Set());

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getFavorites(token)
      .then(setFavorites)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const favMap = useMemo(() => {
    const m = new Map();
    favorites.forEach((f) => {
      if (f.post?.id !== null && f.post?.id !== undefined)
        m.set(f.post.id, f.id);
    });
    return m;
  }, [favorites]);

  const isFavorite = (postId) => favMap.has(postId);
  const getFavId = (postId) => favMap.get(postId);
  const isToggling = (postId) => toggling.has(postId);

  const toggle = async (post) => {
    if (!token || toggling.has(post.id)) return;
    setToggling((prev) => new Set(prev).add(post.id));
    try {
      if (isFavorite(post.id)) {
        await removeFavorite(getFavId(post.id), token);
        setFavorites((prev) => prev.filter((f) => f.post?.id !== post.id));
      } else {
        const newFav = await addFavorite(post.id, token);
        setFavorites((prev) => [...prev, { id: newFav.id, post }]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setToggling((prev) => {
        const n = new Set(prev);
        n.delete(post.id);
        return n;
      });
    }
  };

  return {
    favorites,
    loading,
    isFavorite,
    getFavId,
    isToggling,
    toggle,
    error,
  };
};

export default useFavorites;
