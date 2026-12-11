import React from 'react';
import '../styles/Button.css';

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  onClick,
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
