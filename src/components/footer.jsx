import React from "react";
import "../assets/css/footer.css";
import SocialIcons from "./SocialIcons"; // Importamos el nuevo componente

export default function Footer() {
  return (
    <footer className="footer-section text-white py-5 px-3">
      <div className="container">
        <div className="row gy-4 justify-content-between">
          {/* Logo y dirección */}
          <div className="col-md-4">
            <h5 className="fw-bold text-accent">
              Lic. Belen Santa Cruz<span className="text-white-50">+</span>
            </h5>
            <p className="small mb-1">Villa Carlos Paz, Córdoba, Argentina</p>
            <p className="small">"Latay" Intendente Garcia 123</p>

            {/* Íconos sociales con styled-components */}
            <SocialIcons />
          </div>

          {/* Información */}
          <div className="col-md-2">
            <h6 className="fw-semibold mb-3 text-accent">Información</h6>
            <ul className="list-unstyled small">
              <li><a href="#Ubicacion" className="footer-link">Ubicación</a></li>
              <li><a href="#Servicios" className="footer-link">Especialidades</a></li>
              <li><a href="#AboutMe" className="footer-link">Sobre mí</a></li>
            </ul>
          </div>

          {/* Turnos */}
          <div className="col-md-2">
            <h6 className="fw-semibold mb-3 text-accent">Turnos</h6>
            <ul className="list-unstyled small">
              <li>
                <a
                  href="https://wa.me/3541615175"
                  target="_blank"
                  className="footer-link"
                  rel="noopener noreferrer"
                >
                  Solicitar turno
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-md-3">
            <h6 className="fw-semibold mb-3 text-accent">Contacto</h6>
            <p className="small mb-1">kinebelensantacruz@gmail.com</p>
            <p className="small">Teléfono: 3541615175</p>
          </div>
        </div>

        <hr className="text-white mt-5" />

        <div className="text-center small text-light">
          © Belen Santa Cruz todos los derechos reservados 2025 - Diseñado por{" "}
          <a
            href="https://instagram.com/frannrocchia"
            className="text-accent text-decoration-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            @frannrocchia
          </a>
        </div>
      </div>
    </footer>
  );
}
