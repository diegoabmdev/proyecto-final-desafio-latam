import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { CreatePostProvider } from "@/context/CreatePostContext";
import CreatePostModal from "@/components/CreatePostModal";
import PrivateRoute from "@/components/PrivateRoute";

import Home from "@/pages/Home";
import Register from "@/pages/Register";
import Login from "@/pages/Login";
import Gallery from "@/pages/Gallery";
import PostDetail from "@/pages/PostDetail";
import MyProfile from "@/pages/MyProfile";
import MyPosts from "@/pages/MyPosts";
import MyFavorites from "@/pages/MyFavorites";
import NotFound from "@/pages/NotFound";

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <CreatePostProvider>
        <CreatePostModal />
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* Rutas privadas */}
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/posts/:id" element={<PostDetail />} />

          {/* Perfil con layout anidado */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <MyProfile />
              </PrivateRoute>
            }
          >
            <Route index element={<MyPosts />} />
            <Route path="posts" element={<MyPosts />} />
            <Route path="favorites" element={<MyFavorites />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CreatePostProvider>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
