import React from 'react';
import IssueForm from '../components/IssueForm';
import IssueList from '../components/IssueList';
import '../styles/IssueBoard.css';

// Main board page where users can submit a new road problem and view all reported issues
export default function ReportPage({ reports, onAdd }) {
  return (
    <div>
      {/* Top banner explaining how to submit and browse neighborhood reports */}
      <div className="role-banner">
        <span>
          <strong>Report & Track Board:</strong> Submit new road problems with your name, email, and location.
        </span>
        <span>
          Browse neighborhood reports and filter by status.
        </span>
      </div>

     {/* Side-by-side layout showing the report submission form and the filterable report list */}
      <div className="board">
        <IssueForm onAdd={onAdd} />
        <IssueList items={reports} />
      </div>
    </div>
  );
}
