import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

// List of page links shown in both the header and footer navigation bars
const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/report', label: 'Report & Track', end: false },
  { to: '/about', label: 'About', end: false },
];

// Reusable navigation bar that adjusts its style for the header or footer
export default function Navbar({ variant = 'header', ariaLabel = 'Main Navigation' }) {

  // Uses a footer-specific style class when placed in the footer
  const navClass = variant === 'footer' ? 'navbar navbar--footer' : 'navbar';

  return (
    <nav className={navClass} aria-label={ariaLabel}>
      {/* Loops through each page link and highlights whichever page is currently open */}
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
