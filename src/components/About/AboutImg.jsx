import React from "react";

const AboutImg = ({ src, alt, className }) => {
  return (
    <div className={className}>
      <div className="noisy" />
      <img src={src} alt={alt} />
    </div>
  );
};

export default AboutImg;
