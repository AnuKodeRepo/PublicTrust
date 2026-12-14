import React from 'react';
import '../styles/IssueBoard.css';

// Displays a single road problem card using the details passed into this component
export default function IssueItem({ item }) {
  return (
    <li className="report-item">  
    
      {/* Only show the photo if the user uploaded one */}
      {item.photo && <img src={item.photo} alt={item.title} />}

      {/* Show the problem category and whether it is Open or Resolved */}
      <div>
        <span className="tag">{item.category}</span>
        <span className={item.resolved ? 'tag done' : 'tag open'}>
          {item.resolved ? 'Resolved' : 'Open'}
        </span>
      </div>
      
      {/* Show the problem title, location, and description */}
      <h3>{item.title}</h3>
      <p className="meta">Location: {item.location}</p>
      <p>{item.notes}</p>

      <div className="reporter-info">
        <strong>Reported by:</strong> {item.reporterName}
      </div>
    </li>
  );
}
