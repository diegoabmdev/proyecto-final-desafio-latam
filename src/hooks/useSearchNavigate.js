import { useNavigate } from "react-router-dom";

// Lógica de búsqueda por Enter reutilizable entre Navbar y NavDrawer.
// onNavigate se llama después de navegar, es útil para cerrar drawer.
const useSearchNavigate = (onNavigate) => {
  const navigate = useNavigate();
  return (e) => {
    if (e.key !== "Enter") return;
    const val = e.target.value.trim();
    if (!val) return;
    navigate(`/gallery?search=${encodeURIComponent(val)}`);
    onNavigate?.();
  };
};

export default useSearchNavigate;
