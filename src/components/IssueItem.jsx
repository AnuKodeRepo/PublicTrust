import React from 'react';
import '../styles/IssueBoard.css';

export default function IssueItem({ item }) {
  return (
    <li className="report-item">
      {item.photo && <img src={item.photo} alt={item.title} />}

      <div>
        <span className="tag">{item.category}</span>
        <span className={item.resolved ? 'tag done' : 'tag open'}>
          {item.resolved ? 'Resolved' : 'Open'}
        </span>
      </div>

      <h3>{item.title}</h3>
      <p className="meta">Location: {item.location}</p>
      <p>{item.notes}</p>

      <div className="reporter-info">
        <strong>Reported by:</strong> {item.reporterName}
      </div>
    </li>
  );
}
