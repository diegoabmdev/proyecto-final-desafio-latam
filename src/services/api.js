import { apiGet, apiPost, apiPut, apiDelete } from "./client";

// ── MOCK — eliminar este bloque + src/mocks/ cuando el backend esté disponible ──
import {
  mockLogin,
  mockRegister,
  mockGetPosts,
  mockGetPostById,
  mockCreatePost,
  mockUpdatePost,
  mockDeletePost,
  mockGetFavorites,
  mockAddFavorite,
  mockRemoveFavorite,
} from "../mocks/api";
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
// ────────────────────────────────────────────────────────────────────────────────

// USERS
export const register = (email, password, picture) =>
  USE_MOCK
    ? mockRegister(email, password, picture)
    : apiPost("/users", { email, password, picture });

export const login = (email, password) =>
  USE_MOCK
    ? mockLogin(email, password)
    : apiPost("/login", { email, password });

// POSTS
export const getPosts = (
  search = "",
  category = "",
  order = "",
  page = 1,
  limit = 10,
  userId = "",
) => {
  if (USE_MOCK)
    return mockGetPosts(search, category, order, page, limit, userId);
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (order) params.set("order", order);
  if (userId) params.set("user_id", userId);
  params.set("page", page);
  params.set("limit", limit);
  return apiGet(`/posts?${params.toString()}`);
};

export const getPostById = (id) =>
  USE_MOCK ? mockGetPostById(id) : apiGet(`/posts/${id}`);

export const createPost = (postData, token) =>
  USE_MOCK ? mockCreatePost(postData) : apiPost("/posts", postData, { token });

export const updatePost = (id, postData, token) =>
  USE_MOCK
    ? mockUpdatePost(id, postData)
    : apiPut(`/posts/${id}`, postData, { token });

export const deletePost = (id, token) =>
  USE_MOCK ? mockDeletePost(id) : apiDelete(`/posts/${id}`, { token });

// FAVORITES
export const getFavorites = (token) =>
  USE_MOCK ? mockGetFavorites() : apiGet("/favorites", { token });

export const addFavorite = (post_id, token) =>
  USE_MOCK
    ? mockAddFavorite(post_id)
    : apiPost("/favorites", { post_id }, { token });

export const removeFavorite = (id, token) =>
  USE_MOCK ? mockRemoveFavorite(id) : apiDelete(`/favorites/${id}`, { token });
