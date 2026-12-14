import React, { useState } from 'react';
import Button from './Button';
import '../styles/IssueBoard.css';

// Maximum allowed upload size for hazard photos (1.5 MB)
const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Validates image type/size and converts the selected file into a Base64 data URL
function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      reject(new Error('Please choose a valid image file (JPG, PNG, or WebP).'));
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      reject(new Error('Selected photo exceeds 1.5 MB. Please choose a smaller image.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () =>
      reject(new Error('Failed to read the photo file. Please try another image.'));
    reader.readAsDataURL(file);
  });
}

// Single-use form component for submitting neighborhood road hazard reports
export default function IssueForm({ onAdd }) {
  // Controlled input and validation states managed with React useState hooks
  const [reporterName, setReporterName] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Pothole');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [photo, setPhoto] = useState('');
  const [error, setError] = useState('');

  // Updates photo preview state when the user selects an image file
  async function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const dataUrl = await readImageAsDataUrl(file);
      setPhoto(dataUrl);
      setError('');
    } catch (err) {
      setPhoto('');
      e.target.value = '';
      setError(err.message);
    }
  }

  // Validates form fields, sends the new report to parent state via onAdd, and resets inputs
  function handleSubmit(e) {
    e.preventDefault();

    try {
      // Check required contact fields
      if (!reporterName.trim() || !reporterEmail.trim()) {
        throw new Error('Please enter both your name and email address.');
      }

      // Check basic email format
      if (!/\S+@\S+\.\S+/.test(reporterEmail.trim())) {
        throw new Error('Please enter a valid email address.');
      }
      // Check required issue title and manual location
      if (!title.trim() || !location.trim()) {
        throw new Error('Please enter a problem title and location.');
      }
      // Pass validated report object up to parent state
      onAdd({
        id: Date.now(),
        title: title.trim(),
        category,
        location: location.trim(),
        notes: notes.trim() || 'Submitted for inspection.',
        photo,
        reporterName: reporterName.trim(),
        reporterEmail: reporterEmail.trim(),
        resolved: false,
      });

      // Reset all form fields after successful submission
      setReporterName('');
      setReporterEmail('');
      setTitle('');
      setLocation('');
      setNotes('');
      setPhoto('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Report a Problem</h2>
      <p className="panel-note">
        Provide your name and email address along with the problem details.
      </p>
      
      {/* Reporter contact fields */}
      <div className="field">
        <label htmlFor="reporter-name">Your Name *</label>
        <input
          id="reporter-name"
          type="text"
          placeholder="e.g., Jordan Taylor"
          value={reporterName}
          onChange={(e) => setReporterName(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="reporter-email">Your Email Address *</label>
        <input
          id="reporter-email"
          type="email"
          placeholder="jordan.taylor@example.com"
          value={reporterEmail}
          onChange={(e) => setReporterEmail(e.target.value)}
        />
      </div>
     {/* Hazard title, category, and manual location inputs */}
      <div className="field">
        <label htmlFor="issue-title">Problem Title *</label>
        <input
          id="issue-title"
          type="text"
          placeholder="e.g., Broken streetlight near Oak Street"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="issue-category">Category</label>
        <select
          id="issue-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Pothole">Pothole</option>
          <option value="Broken Streetlight">Broken Streetlight</option>
          <option value="Flooded Street">Flooded Street</option>
          <option value="Other Road Issue">Other Road Issue</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="issue-location">Location *</label>
        <input
          id="issue-location"
          type="text"
          placeholder="Enter street address, city, or intersection"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      {/* Optional photo upload and conditional image preview */}
      <div className="field">
        <label htmlFor="issue-photo">Photo</label>
        <input id="issue-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhoto} />
      </div>

      {photo && <img src={photo} alt="Preview" className="preview-img" />}

      <div className="field">
        <label htmlFor="issue-notes">Details</label>
        <textarea
          id="issue-notes"
          rows="3"
          placeholder="Describe the road problem..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>
      {/* Conditional validation error message */}
      {error && <p className="error">{error}</p>}

      <Button type="submit" variant="primary">
        Submit Report
      </Button>
    </form>
  );
}