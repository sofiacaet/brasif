import React from "react";
import logoImg from "../../images/BRASIF.png";

export default function Logo({ width = 670 }) {
  return (
    <img
      src={logoImg}
      alt="Logo Banco Brasif"
      style={{
        width: `${width}px`,
        height: "auto", // mantém proporção da imagem
        objectFit: "contain",
      }}
    />
  );
}
