import { MOCK_POSTS, MOCK_USER } from "./data";

// jwt-decode solo base64-decodifica el payload — la firma no se verifica en el frontend
const _payload = btoa(
  JSON.stringify({
    id: MOCK_USER.id,
    email: MOCK_USER.email,
    picture: MOCK_USER.picture,
    iat: 1751000000,
    exp: 9999999999,
  }),
)
  .replace(/=/g, "")
  .replace(/\+/g, "-")
  .replace(/\//g, "_");

const MOCK_TOKEN = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${_payload}.mocksignature`;

// Estado en memoria — persiste durante la sesión
let _posts = [...MOCK_POSTS];
let _favorites = [];
let _nextPostId = MOCK_POSTS.length + 1;
let _nextFavId = 100;

const delay = () => new Promise((r) => setTimeout(r, 350));

export const mockRegister = async () => {
  await delay();
  return { id: MOCK_USER.id, email: MOCK_USER.email };
};

export const mockLogin = async () => {
  await delay();
  return { token: MOCK_TOKEN, user: MOCK_USER };
};

export const mockGetPosts = async (
  search = "",
  category = "",
  order = "",
  page = 1,
  limit = 10,
  userId = "",
) => {
  await delay();
  let results = [..._posts];

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }
  if (category) results = results.filter((p) => p.category === category);
  if (userId) results = results.filter((p) => p.user.id === Number(userId));
  if (order === "asc") results.sort((a, b) => a.price - b.price);
  if (order === "desc") results.sort((a, b) => b.price - a.price);

  const total = results.length;
  const start = (page - 1) * limit;
  return {
    posts: results.slice(start, start + limit),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
};

export const mockGetPostById = async (id) => {
  await delay();
  const post = _posts.find((p) => p.id === Number(id));
  if (!post) throw new Error("Publicación no encontrada");
  return post;
};

export const mockCreatePost = async (postData) => {
  await delay();
  const newPost = {
    ...postData,
    id: _nextPostId++,
    images: postData.images || [],
    created_at: new Date().toISOString(),
    user: MOCK_USER,
  };
  _posts.unshift(newPost);
  return newPost;
};

export const mockUpdatePost = async (id, postData) => {
  await delay();
  const idx = _posts.findIndex((p) => p.id === Number(id));
  if (idx === -1) throw new Error("Publicación no encontrada");
  _posts[idx] = { ..._posts[idx], ...postData };
  return _posts[idx];
};

export const mockDeletePost = async (id) => {
  await delay();
  _posts = _posts.filter((p) => p.id !== Number(id));
  return null;
};

export const mockGetFavorites = async () => {
  await delay();
  return _favorites;
};

export const mockAddFavorite = async (post_id) => {
  await delay();
  const post = _posts.find((p) => p.id === Number(post_id));
  if (!post) throw new Error("Publicación no encontrada");
  const fav = { id: _nextFavId++, post };
  _favorites.push(fav);
  return fav;
};

export const mockRemoveFavorite = async (id) => {
  await delay();
  _favorites = _favorites.filter((f) => f.id !== Number(id));
  return null;
};
