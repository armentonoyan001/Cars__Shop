import React from 'react';
import logoPath from '../assets/cars-shop-vector-traced.svg';

const Logo = ({ width = 200, height = 60, className = "" }) => {
  return (
    <img 
      src={logoPath}
      alt="Cars__Shop Logo"
      width={width}
      height={height}
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
};

export default Logo;
