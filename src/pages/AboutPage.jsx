import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

// Explains the purpose of PublicTrust and how residents can use the app
export default function AboutPage() {
  return (
    <div className="card">

    {/* Main heading and short overview of what the portal does */}
      <h2>About PublicTrust</h2>
      <p>
        PublicTrust connects citizens and local public offices so neighborhood road
        problems get noticed, tracked, and resolved faster.
      </p>

      {/* Numbered steps showing how reporting and tracking work */}
      <ol className="steps">
        <li>
          <strong>Reporting:</strong> Report road hazards with your name, email, photo, and location.
        </li>
        <li>
          <strong>Tracking:</strong> Browse submitted reports and filter by Open, Resolved, or All.
        </li>
      </ol>

      {/* Link button that takes the user straight to the Report & Track page */}
      <Link to="/report">
        <Button variant="primary">Go to Report Board</Button>
      </Link>
    </div>
  );
}
