import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/report', label: 'Report & Track', end: false },
  { to: '/about', label: 'About', end: false },
];

export default function Navbar({ variant = 'header', ariaLabel = 'Main Navigation' }) {
  const navClass = (variant === 'footer' ? 'navbar navbar--footer' : 'navbar');

  return (
    <nav className={navClass} aria-label={ariaLabel}>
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
