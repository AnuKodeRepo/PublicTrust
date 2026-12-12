import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import '../styles/Header.css';

export default function Header({ title }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          {title}
        </Link>

        <div className="header-right">
          <Navbar variant="header" ariaLabel="Header Navigation" />
        </div>
      </div>
    </header>
  );
}
