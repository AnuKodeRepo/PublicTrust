import { useState } from 'react';
import ReportPage from './pages/ReportPage';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css'

function App() {


  return (
    <>
     <Header title="PublicTrust" />
      <h1>Hello, LaunchCode</h1>
     <ReportPage />
      <Footer />   
    </>
  )
}

export default App