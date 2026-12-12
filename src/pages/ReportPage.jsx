import React from 'react';
import IssueForm from '../components/IssueForm';
import IssueList from '../components/IssueList';
import '../styles/IssueBoard.css';

export default function ReportPage({ reports, onAdd }) {
  return (
    <div>
      <div className="role-banner">
        <span>
          <strong>Report & Track Board:</strong> Submit new road problems with your name, email, and location.
        </span>
        <span>
          Browse neighborhood reports and filter by status.
        </span>
      </div>

      <div className="board">
        <IssueForm onAdd={onAdd} />
        <IssueList items={reports} />
      </div>
    </div>
  );
}
