import React, { useState } from 'react';
import Button from './Button';
import '../styles/IssueBoard.css'; 

export default function IssueForm({ onAdd }) {
  
 return (
    <form className="panel">
      <h2>Report a Problem</h2>
      <p className="panel-note">
        Provide your name and email address along with the problem details.
      </p>
      <div className="field">
        <label htmlFor="reporter-name">Your Name *</label>
        <input
          id="reporter-name"
          type="text"
          placeholder="e.g., Jordan Taylor"
        />
      </div>

      <div className="field">
        <label htmlFor="reporter-email">Your Email Address *</label>
        <input
          id="reporter-email"
          type="email"
          placeholder="jordan.taylor@example.com"
        />
      </div>

      <div className="field">
        <label htmlFor="issue-title">Problem Title *</label>
        <input
          id="issue-title"
          type="text"
          placeholder="e.g., Broken streetlight near Oak Street"
        />
      </div>

      <div className="field">
        <label htmlFor="issue-category">Category</label>
        <select
          id="issue-category"
        >
          <option value="Pothole">Pothole</option>
          <option value="Broken Streetlight">Broken Streetlight</option>
          <option value="Flooded Street">Flooded Street</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="issue-location">Location *</label>
        <input
          id="issue-location"
          type="text"
          placeholder="Enter street address, city, or intersection"
        />
      </div>

       <div className="field">
        <label htmlFor="issue-notes">Details</label>
        <textarea
          id="issue-notes"
          rows="3"
          placeholder="Describe the road problem..."
          
        />
      </div>

       <div className="field">
        <label htmlFor="issue-photo">Photo</label>
        <input id="issue-photo" type="file" accept="image/*" />
      </div>

     
    
        <button type="submit">Submit</button>

    </form>
  );
}