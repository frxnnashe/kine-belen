import React from "react";
import { motion } from "framer-motion";
import "../assets/css/about.css";

export default function AboutMe() {
  return (
    <section className="about-section" id="AboutMe">
      <div className="container">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src="/portadabelen.webp" alt="Kinesiologa Belen" />
        </motion.div>

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="subtitle">Sobre mí</p>
          <h2>Una kinesióloga dedicada a tu bienestar</h2>
          <p>
            Soy Belén Santa Cruz, kinesióloga egresada de la Universidad
            Nacional de Córdoba, con más de 20 años de experiencia y formación
            continua en kinesiología respiratoria. Me especialicé en
            instituciones como el Hospital Privado de Córdoba y el Hospital
            Italiano de Buenos Aires. Mi trayectoria abarca tanto el ámbito
            público como privado, desde terapia intensiva hasta atención
            domiciliaria, siempre con el compromiso de mejorar la calidad de
            vida de cada paciente. Me motiva estar al servicio de la salud,
            acompañando procesos de rehabilitación desde una mirada humana y
            profesional. Soy miembro de AAMR y Sakicare, y me defino como una
            profesional en constante búsqueda de crecimiento para brindar una
            atención actualizada y empática.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/3541615175"
            target="_blank"
            rel="noopener noreferrer"
            className="button type1 mt-4 text-decoration-none d-inline-block"
          >
            <span className="btn-txt">Reservar turno</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
