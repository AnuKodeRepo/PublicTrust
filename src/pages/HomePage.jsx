import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function HomePage({ reports }) {
  const total = reports.length;
  const resolved = reports.filter((r) => r.resolved).length;
  const open = total - resolved;

  return (
    <div>
      <section className="hero">
        <div>
          <h1>Report Road Issues Fast</h1>
          <p>
            PublicTrust helps citizens report potholes, broken streetlights, and flooded
            streets with a photo and location pin so local offices fix them faster.
          </p>
          <div className="btn-group">
            <Link to="/report">
              <Button variant="primary">Report a Problem</Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary">About PublicTrust</Button>
            </Link>
          </div>
        </div>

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

      <div className="cards-grid">
        <div className="card">
          <h3>Easy Reporting</h3>
          <p>Submit problems with your name, email address, photo, and location pin.</p>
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
