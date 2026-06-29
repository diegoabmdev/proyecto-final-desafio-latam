import s from "./Footer.module.css";

const Footer = () => (
  <footer className={s.footer}>
    <div className="container py-5">
      <div className={`row g-4 pb-4 ${s.topRow}`}>
        <div className="col-lg-4">
          <div
            className={`d-flex align-items-center gap-2 fw-bold text-white mb-2 ${s.brandName}`}
          >
            <span
              className={`d-inline-flex align-items-center justify-content-center rounded ${s.logoIcon}`}
            >
              <i className="bi bi-bag2 text-white" style={{ fontSize: 13 }} />
            </span>
            Mercato
          </div>
          <p className={s.description}>
            El marketplace local para comprar y<br />
            vender de forma simple y segura.
          </p>
          <div className="d-flex gap-2 mt-3">
            {[
              ["bi-instagram", "Instagram"],
              ["bi-facebook", "Facebook"],
              ["bi-twitter-x", "X"],
            ].map(([icon, label]) => (
              <a
                key={icon}
                href="#"
                aria-label={label}
                className={`d-inline-flex align-items-center justify-content-center text-decoration-none ${s.socialBtn}`}
              >
                <i className={`bi ${icon}`} />
              </a>
            ))}
          </div>
        </div>

        <div className="col-6 col-lg-2 offset-lg-1">
          <h6 className={`text-white fw-bold mb-3 ${s.colTitle}`}>Explorar</h6>
          {["Categorías", "Destacados", "Novedades"].map((l) => (
            <a
              key={l}
              href="#"
              className={`d-block text-decoration-none mb-2 ${s.colLink}`}
            >
              {l}
            </a>
          ))}
        </div>

        <div className="col-6 col-lg-2">
          <h6 className={`text-white fw-bold mb-3 ${s.colTitle}`}>Soporte</h6>
          {["Centro de ayuda", "Cómo funciona", "Contacto"].map((l) => (
            <a
              key={l}
              href="#"
              className={`d-block text-decoration-none mb-2 ${s.colLink}`}
            >
              {l}
            </a>
          ))}
        </div>

        <div className="col-6 col-lg-2">
          <h6 className={`text-white fw-bold mb-3 ${s.colTitle}`}>Legal</h6>
          {["Términos", "Privacidad", "Cookies"].map((l) => (
            <a
              key={l}
              href="#"
              className={`d-block text-decoration-none mb-2 ${s.colLink}`}
            >
              {l}
            </a>
          ))}
        </div>
      </div>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-2">
        <span className={s.copyright}>
          © 2026 Mercato. Todos los derechos reservados.
        </span>
        <a
          href="https://diegoam-dev.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className={s.portfolioLink}
        >
          Hecho por Diego AM
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
