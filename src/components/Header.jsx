import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import '../styles/Header.css';

// Top site banner that shows the app title link and the main navigation bar
export default function Header({ title }) {
  return (
    <header className="header">
      <div className="header-inner">
        
        {/* Clicking the site title takes the user back to the Home page */}
        <Link to="/" className="logo">
          {title}
        </Link>

        {/* Displays the header version of the navigation links on the right side */}
        <div className="header-right">
          <Navbar variant="header" ariaLabel="Header Navigation" />
        </div>
      </div>
    </header>
  );
}
