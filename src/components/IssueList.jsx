import React, { useState } from 'react';
import IssueItem from './IssueItem';
import Button from './Button';
import '../styles/IssueBoard.css';

export default function IssueList({ items }) {
  const [filter, setFilter] = useState('All');

  const visibleItems = items.filter((item) => {
    if (filter === 'Open') return !item.resolved;
    if (filter === 'Resolved') return item.resolved;
    return true;
  });

  return (
    <section className="panel">
      <div className="list-top">
        <div>
          <h2>Neighborhood Reports ({visibleItems.length})</h2>
          <p className="panel-note">
            Browse reported road problems and check status.
          </p>
        </div>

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
