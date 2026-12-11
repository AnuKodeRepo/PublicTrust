import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportPage from './pages/ReportPage';
import AboutPage from './pages/AboutPage';
import { initialReports } from './data/reports';

const STORAGE_KEY = 'publictrust_reports_v1';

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

export default function App() {
  const [reports, setReports] = useState(loadInitialReports);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    const errorMessage = saveReportsToStorage(reports);
    setStorageError(errorMessage);
  }, [reports]);

  function addReport(newReport) {
    setReports((prev) => [newReport, ...prev]);
  }

  return (
    <div className="app app--citizen-bg">
      <Header title="PublicTrust" />

      <main className="container">
        {storageError && (
          <p className="error" role="alert">
            {storageError}
          </p>
        )}

        <Routes>
          <Route path="/" element={<HomePage reports={reports} />} />
          <Route
            path="/report"
            element={<ReportPage reports={reports} onAdd={addReport} />}
          />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}