import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../assets/css/navbar.css";

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg bg-light rounded shadow-sm px-4 py-3 custom-navbar">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* LOGO */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="/logo-1-horizontal.webp" alt="icon" width="220" height="80" />
        </a>

        {/* BOTÓN HAMBURGUESA */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENÚ CENTRADO */}
        <div className="collapse navbar-collapse flex-grow-1 justify-content-center" id="navbarNav">
          <ul className="navbar-nav mb-2 mb-lg-0 gap-4">
            <li className="nav-item">
              <a className="nav-link text-muted nav-anim" href="#">Inicio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-muted nav-anim" href="#AboutMe">Sobre mí</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-muted nav-anim" href="#Servicios">Especialidades</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-muted nav-anim" href="#Ubicacion">Dónde encontrarme</a>
            </li>

            {/* CONTACTAME SOLO EN MÓVILES */}
            {isMobile && (
              <li className="nav-item mt-2">
                <a
                  href="https://wa.me/3541615175"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-pill d-flex align-items-center gap-2 contact-btn w-100 justify-content-center"
                >
                  <i className="bi bi-chat-left-dots"></i> Contactame
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* CONTACTAME EN ESCRITORIO */}
        {!isMobile && (
          <a
            href="https://wa.me/3541615175"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary rounded-pill d-none d-lg-flex align-items-center gap-2 contact-btn"
          >
            <i className="bi bi-chat-left-dots"></i> Contactame
          </a>
        )}
      </div>
    </nav>
  );
}
