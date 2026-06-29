import { useState, useEffect, useCallback } from "react";
import { getPosts } from "@/services/api";
import useDebounce from "./useDebounce";

const ITEMS_PER_PAGE = 10;

// fetch + paginación centraliza server-side usada en gallery y MyPosts.
const usePosts = ({
  search = "",
  category = "",
  order = "",
  userId = null,
} = {}) => {
  const debouncedSearch = useDebounce(search, 300);

  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  // Resetear a página 1 cuando cambian los filtros
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, order, userId]);

  const loadPosts = useCallback(() => {
    setLoading(true);
    setError("");
    getPosts(
      debouncedSearch,
      category,
      order,
      page,
      ITEMS_PER_PAGE,
      userId ?? "",
    )
      .then(({ posts: p, total: t, totalPages: tp }) => {
        setPosts(p);
        setTotal(t);
        setTotalPages(tp);
      })
      .catch((e) => setError(e.message || "Error al cargar publicaciones"))
      .finally(() => setLoading(false));
  }, [debouncedSearch, category, order, page, userId]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  return {
    posts,
    total,
    loading,
    error,
    page,
    setPage,
    totalPages,
    refetch: loadPosts,
  };
};

export default usePosts;
