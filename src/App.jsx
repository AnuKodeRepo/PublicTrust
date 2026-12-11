import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportPage from './pages/ReportPage';
import AboutPage from './pages/AboutPage';
import { initialReports } from './data/reports';

export default function App() {
  const [reports, setReports] = useState(initialReports);

  function addReport(newReport) {
    setReports((prev) => [newReport, ...prev]);
  }

  return (
    <div className="app app--citizen-bg">
      <Header title="PublicTrust" />

      <main className="container">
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
