import React, { useState } from 'react';
import IssueItem from './IssueItem';
import Button from './Button';
import '../styles/IssueBoard.css';

// Shows the list of reported road problems and lets users filter them by status
export default function IssueList({ items }) {

 // Keeps track of which filter tab is currently selected ('All', 'Open', or 'Resolved')
  const [filter, setFilter] = useState('All');

  // Picks only the reports that match the selected filter
  const visibleItems = items.filter((item) => {
    if (filter === 'Open') return !item.resolved;
    if (filter === 'Resolved') return item.resolved;
    return true;
  });

  return (
    <section className="panel">
      <div className="list-top">
        {/* Heading with the total count of reports currently shown */}
        <div>
          <h2>Neighborhood Reports ({visibleItems.length})</h2>
          <p className="panel-note">
            Browse reported road problems and check status.
          </p>
        </div>
        
        {/* Filter buttons that update the selected status when clicked */}
        <div className="filter-bar">
          {['All', 'Open', 'Resolved'].map((tab) => (
            <Button
              key={tab}
              type="button"
              variant={filter === tab ? 'primary' : 'secondary'}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Show a message if no reports match, otherwise display each report card */}
      {visibleItems.length === 0 ? (
        <p>No reports found for this filter.</p>
      ) : (
        <ul className="report-list">
          {visibleItems.map((item) => (
            <IssueItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </section>
  );
}
