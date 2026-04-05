import React from "react";
import GradientText from '../components/GradientText'
const Ubicacion = () => {
  return (
    <div className="container my-5 " id="Ubicacion">
      <div
        className="card p-4 shadow-lg border-0"
        style={{ backgroundColor: "#fff5e5", borderRadius: "1rem" }}
      >
        <div className="text-center mb-4">
          <img
            src="/latay4.webp"
            alt="Logo Centro Latay"
            style={{ width: "120px" }}
            className="mb-3"
          />
          <h2 style={{ color: "#f07c00" }}>Dónde encontrarme</h2>
        </div>
        <GradientText
          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
          animationSpeed={3}
          showBorder={false}
          className="text-center"
        >
          Trabajo en el{" "}
          <strong>
            Centro Privado de Rehabilitación e Integración Escolar Latay
          </strong>
          , un espacio comprometido con la inclusión, el acompañamiento y el
          desarrollo integral de cada persona.
        </GradientText>


        <div className="ratio ratio-16x9 mt-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.3775042426687!2d-64.5019541257714!3d-31.43127269696871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x942d66497b02b265%3A0x7a94a244d1c779b!2sInt.%20J.%20Garc%C3%ADa%20123%2C%20X5152%20Villa%20Carlos%20Paz%2C%20C%C3%B3rdoba!5e0!3m2!1ses!2sar!4v1744591014470!5m2!1ses!2sar"
            width="600"
            height="450"
            style={{ border: "4px solid #f07c00", borderRadius: "12px" }}
            allowFullScreen=""
            loading="lazy"
            title="Ubicación Latay"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Ubicacion;
