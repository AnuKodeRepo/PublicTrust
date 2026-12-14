import React from 'react';
import '../styles/Button.css';

// Reusable button component that lets different pages pick a style and click action
export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  onClick,
  className = '',
}) {
  return (
    // Renders a standard button with its chosen type, click handler, and style class
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant} ${className}`.trim()}
    >
      {/* Displays whatever text or icon is placed inside <Button>...</Button> */}
      {children}
    </button>
  );
}
