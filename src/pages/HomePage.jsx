import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

// Landing page that welcomes users, shows live report counts, and highlights key features
export default function HomePage({ reports }) {

  // Calculate total, resolved, and open report numbers from the reports list
  const total = reports.length;
  const resolved = reports.filter((r) => r.resolved).length;
  const open = total - resolved;

  return (
    <div>
      {/* Top banner with main headline, action buttons, and live report statistics */}
      <section className="hero">
        <div>
          <h1>Report Road Issues Fast</h1>
          <p>
            PublicTrust helps citizens report potholes, broken streetlights, and flooded
            streets with a photo and location pin so local offices fix them faster.
          </p>

          {/* Navigation buttons to report a problem or read about the app */}
          <div className="btn-group">
            <Link to="/report">
              <Button variant="primary">Report a Problem</Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary">About PublicTrust</Button>
            </Link>
          </div>
        </div>

        {/* Summary boxes displaying the total, open, and resolved report counts */}
        <div className="stats-grid">
          <div className="stat-box">
            <strong>{total}</strong>
            <span>Total Reports</span>
          </div>
          <div className="stat-box">
            <strong>{open}</strong>
            <span>Open</span>
          </div>
          <div className="stat-box">
            <strong>{resolved}</strong>
            <span>Resolved</span>
          </div>
        </div>
      </section>

     {/* Three feature cards explaining how residents can use PublicTrust */}
      <div className="cards-grid">
        <div className="card">
          <h3>Easy Reporting</h3>
          <p>Submit problems with your name, email address, photo, and street location.</p>
        </div>
        <div className="card">
          <h3>Location & Photo Support</h3>
          <p>Attach a photo and enter a street address or intersection.</p>
        </div>
        <div className="card">
          <h3>Status Tracking</h3>
          <p>Filter reports by All, Open, or Resolved across the neighborhood.</p>
        </div>
      </div>
    </div>
  );
}
