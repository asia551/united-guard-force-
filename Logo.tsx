import React from 'react';

interface LogoProps {
  width?: string;
  height?: string;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ width = 'auto', height = '40px', className }) => {
  const imageUrl = "https://lh3.googleusercontent.com/a-/ALV-UjXHTaapvKhgSJ268pojDMmwSJter6avdalBLCv5KGScjf2pcfjW=w90-h90-p-rp-mo-br100";

  return (
    <img
      src={imageUrl}
      alt="United Guard Force Logo"
      style={{ width, height }}
      className={`transition-transform duration-300 hover:scale-105 ${className}`}
      loading="lazy"
    />
  );
};

export default Logo;