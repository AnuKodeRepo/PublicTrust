import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportPage from './pages/ReportPage';
import AboutPage from './pages/AboutPage';
import { initialReports } from './data/reports';

// Name used to save and load report data in the browser's localStorage
const STORAGE_KEY = 'publictrust_reports_v1';

// Loads saved reports from browser storage, or falls back to default sample reports
function loadInitialReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialReports;

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new Error('Saved report data was corrupted. Showing default reports instead.');
    }

    return parsed;
  } catch (err) {
    console.warn(err.message || 'Unable to load saved reports from browser storage.');
    return initialReports;
  }
}

// Saves the current list of reports to browser storage and returns an error message if it fails
function saveReportsToStorage(reports) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    return '';
  } catch (err) {
    if (err && err.name === 'QuotaExceededError') {
      return 'Storage limit reached. Remove a large photo or older report to save new changes.';
    }
    return 'Could not save reports to browser storage.';
  }
}

// Main app layout that manages the reports list, browser storage, and page navigation
export default function App() {

  // Stores all neighborhood reports and any browser storage warning message
  const [reports, setReports] = useState(loadInitialReports);
  const [storageError, setStorageError] = useState('');

  // Automatically saves reports to localStorage whenever the reports list changes
  useEffect(() => {
    const errorMessage = saveReportsToStorage(reports);
    setStorageError(errorMessage);
  }, [reports]);

  // Adds a newly submitted report to the very top of the reports list
  function addReport(newReport) {
    setReports((prev) => [newReport, ...prev]);
  }

  return (
    <div className="app app--citizen-bg">
      {/* Top header with app title and navigation links */}
      <Header title="PublicTrust" />

      <main className="container">
        {/* Shows a warning banner if browser storage is full or unavailable */}
        {storageError && (
          <p className="error" role="alert">
            {storageError}
          </p>
        )}

        {/* Switches between Home, Report & Track, and About pages based on the URL */}
        <Routes>
          <Route path="/" element={<HomePage reports={reports} />} />
          <Route
            path="/report"
            element={<ReportPage reports={reports} onAdd={addReport} />}
          />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      {/* Bottom footer with contact info and site links */}
      <Footer />
    </div>
  );
}