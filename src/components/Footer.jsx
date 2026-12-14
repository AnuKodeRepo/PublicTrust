import React from 'react';
import Navbar from './Navbar';
import '../styles/Footer.css';

// Bottom site footer with app info, contact details, navigation links, and copyright
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        
        {/* Left column: site name and short mission statement */}
        <div className="footer-brand">
          <span className="footer-title">PublicTrust Civic Infrastructure Portal</span>
          <p className="footer-desc">
            Connecting residents directly with local public works departments for safer streets.
          </p>
        </div>

        {/* Middle column: helpline phone number, support email, and office address */}
        <div className="footer-contact">
          <span>
            <strong>311 Civic Helpline:</strong>{' '}
            <a style={{ cursor: 'pointer' }}>+1 (800) 555-0199</a> (Toll-Free US)
          </span>
          <span>
            <strong>Email:</strong>{' '}
            <a style={{ cursor: 'pointer' }}>support@publictrust.org</a>
          </span>
          <span>
            <strong>Office:</strong> 400 Civic Center Plaza, Suite 210, Washington, DC 20001
          </span>
        </div>

        {/* Right column: footer navigation links and copyright notice */}
        <div className="footer-right">
          <Navbar variant="footer" ariaLabel="Footer Navigation" />
          <span className="footer-copy">
            &copy; 2026 PublicTrust Inc. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
