import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Report from './pages/Report';
import Volunteer from './pages/Volunteer';
import Dashboard from './pages/Dashboard';
import { TRANSLATIONS } from './data/mockData';
import { CrisisProvider } from './context/CrisisContext';

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <CrisisProvider>
      <div className="bg-mesh drift-slow" />
      <div className="grid-texture" />
      <div className="noise" />
      <BrowserRouter>
        <Navbar lang={lang} setLang={setLang} t={t} />
        <Toast />
        <Routes>
          <Route path="/" element={<Home t={t} />} />
          <Route path="/report" element={<Report t={t} />} />
          <Route path="/volunteer" element={<Volunteer t={t} />} />
          <Route path="/dashboard" element={<Dashboard t={t} />} />
        </Routes>
      </BrowserRouter>
    </CrisisProvider>
  );
}