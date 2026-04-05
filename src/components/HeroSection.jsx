import React from "react";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/css/hero.css";

export default function HeroSection() {
  return (
    <section className="hero-section py-5 px-3">
      <div className="container">
        <div className="row align-items-center">
          {/* Texto con animación de entrada desde la izquierda */}
          <motion.div
            className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h6
              className="text-success fw-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Lic. María Belén Santa Cruz
            </motion.h6>

            <motion.h1
              className="fw-bold display-5 text-dark"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              Comprometida con tu Salud y Calidad de Vida 
            </motion.h1>

            <motion.p
              className="text-muted mt-3 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
            >
              Kinesiologa dedicada a los cuidados respiratorios integrales con un enfoque cercano, empatico y al servicio de tu salud.
            </motion.p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="custom-button text-decoration-none d-inline-block"
              href="https://wa.me/3541615175"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-chat-left-text-fill me-2 "></i>
              Solicitar turno
            </motion.a>
          </motion.div>

          {/* Imagen con animación desde la derecha */}
          <motion.div
            className="col-lg-6 text-center"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <img
              src="/portraial.webp"
              alt="Dra. María Belén"
              className="img-fluid hero-image"
            />
          </motion.div>
        </div>

        <div className="row text-center mt-5 gy-4">
          {[
            {
              title: "Flexibilidad horaria",
              desc: "Atención con disponibilidad adaptada, según la necesidad del paciente.",
            },
            {
              title: "22 años de experiencia",
              desc: "Tratamientos basados en evidencia y trayectoria profesional.",
            },
            {
              title: "Atención de calidad",
              desc: "Trato humano y cercano, con un enfoque al servicio de tu salud.",
            },
          ].map((info, index) => (
            <motion.div
              key={index}
              className="col-md-4"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
            >
              <div className="info-box p-3 rounded shadow-sm">
                <motion.h6
                  className="text-primary fw-semibold"
                  animate={{
                    scale: [1, 1.05, 1],
                    color: ["#0d6efd", "#198754", "#0d6efd"],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                > 
                  {info.title}
                </motion.h6>
                <p className="small text-muted">{info.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
