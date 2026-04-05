// src/components/SocialIcons.jsx
import React from "react";
import styled from "styled-components";

const IconWrapper = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const IconLink = styled.a`
  color: white;
  font-size: 1.4rem;
  transition: transform 0.3s ease, color 0.3s ease;

  &:hover {
    transform: scale(1.2);
  }

  &.facebook:hover {
    color: #1877f2;
  }

  &.whatsapp:hover {
    color: #25d366;
  }

  &.instagram:hover {
    color: #e1306c;
  }
`;

export default function SocialIcons() {
  return (
    <IconWrapper>
      <IconLink
        href="https://www.facebook.com/belenkine.santacruz"
        target="_blank"
        className="facebook"
        rel="noopener noreferrer"
      >
        <i className="bi bi-facebook"></i>
      </IconLink>
      <IconLink
        href="https://wa.me/3541615175"
        target="_blank"
        className="whatsapp"
        rel="noopener noreferrer"
      >
        <i className="bi bi-whatsapp"></i>
      </IconLink>
      <IconLink
        href="https://www.instagram.com/belensantacruzkine"
        target="_blank"
        className="instagram"
        rel="noopener noreferrer"
      >
        <i className="bi bi-instagram"></i>
      </IconLink>
    </IconWrapper>
  );
}
