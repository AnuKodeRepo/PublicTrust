import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

// Finds the 'root' div in index.html and renders the entire React app inside it
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    {/* Enables page navigation and URL routing across the app */}
    <BrowserRouter basename="/PublicTrust">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
