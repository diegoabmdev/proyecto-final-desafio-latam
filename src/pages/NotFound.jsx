import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => (
  <div className="d-flex flex-column min-vh-100">
    <Navbar />
    <main className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center px-3 py-5">
      <p
        style={{
          fontSize: "5rem",
          fontWeight: "800",
          color: "#e5e7eb",
          lineHeight: 1,
          margin: 0,
        }}
      >
        404
      </p>
      <h1
        className="fw-bold mt-2 mb-2"
        style={{ fontSize: "1.5rem", color: "#111827" }}
      >
        Página no encontrada
      </h1>
      <p className="text-muted mb-4" style={{ maxWidth: 360 }}>
        La dirección que ingresaste no existe o fue movida.
      </p>
      <Link to="/" className="btn btn-success fw-semibold px-4">
        Volver al inicio
      </Link>
    </main>
    <Footer />
  </div>
);

export default NotFound;
