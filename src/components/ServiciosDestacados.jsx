import React from "react";
import { motion } from "framer-motion";

const specialties = [
  {
    title: "Rehabilitación Cardio Pulmonar",
    desc: "Ejercicios Aerobicos y de Fuerza para mejorar tu capacidad Cardio-Respiratoria.",
    icon: "/muscu.webp",
  },
  {
    title: "KTR",
    desc: "Kinesio Terapia Respiratoria para patologias agudas, estacionales de bebes, niños y adultos.",
    icon: "/Estetoscopio.webp",
  },
  {
    title: "Rehabilitacion Pre y Post Quirurgica",
    desc: "En cirugias Cardiacas, Abdominales y Toracicas, Optimizar la funcion pulmonar, prevenir complicaciones y acelerar la recuperacion.",
    icon: "/respiracion-profunda.webp",
  },
  {
    title: "Manejo Neurorespiratorio en Pacientes Neuromusculares",
    desc: "Preservar y mejorar la funcion pulmonar, cuidar la caja toracica y prevenir deformidades de la columna vertebral.",
    icon: "/discapacitado.webp",
  },
  {
    title: "Ventilacion No Invasiva (VNI) y OxigenoTerapia",
    desc: "Manejo, evaluacion del paciente, entrenamiento en el uso y   adaptacion, educacion al paciente y su familia.",
    icon: "/respiracion-dificultosa_1.webp",
  },
  {
    title: "Yoga y Meditacion",
    desc: "Uso del Yoga y la Meditacion como instrumento en la rehabilitacion integral del paciente.",
    icon: "/loto_1.webp",
  },
];

export default function SpecialtiesSection() {
  return (
    <section className="py-5 specialties-section" id="Servicios">
      <div className="container">
        <motion.h2
          className="text-center mb-5 fw-bold"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Especialidades
        </motion.h2>
        <div className="row g-4">
          {specialties.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-4 d-flex">
              <motion.div
                initial={{ y: 50, opacity: 0, scale: 0.95 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.1)",
                  borderRadius: "1rem",
                }}
                className="card p-4 text-center shadow-sm rounded-4 w-100 border-0"
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="mb-3 mx-auto d-block"
                  style={{
                    width: "100%",
                    maxWidth: "200px",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
                <h5 className="fw-semibold">{item.title}</h5>
                <p className="text-muted small">{item.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
