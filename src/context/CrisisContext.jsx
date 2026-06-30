import { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_REPORTS } from '../data/mockData';

const CrisisContext = createContext(null);

export function CrisisProvider({ children }) {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('crisis-reports');
    return saved ? JSON.parse(saved) : MOCK_REPORTS;
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('crisis-reports', JSON.stringify(reports));
  }, [reports]);

  function addReport(report) {
    const newReport = { id: Date.now(), time: 'Just now', status: 'urgent', ...report };
    setReports(prev => [newReport, ...prev]);
    showToast(`New ${report.type} signal received`);
    return newReport;
  }

  function updateStatus(id, status, volunteerName) {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status, volunteer: volunteerName || r.volunteer } : r));
    showToast(`Marked as ${status}`);
  }

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  function resetData() {
    setReports(MOCK_REPORTS);
    localStorage.removeItem('crisis-reports');
  }

  return (
    <CrisisContext.Provider value={{ reports, addReport, updateStatus, toast, resetData }}>
      {children}
    </CrisisContext.Provider>
  );
}

export function useCrisis() {
  const ctx = useContext(CrisisContext);
  if (!ctx) throw new Error('useCrisis must be used inside CrisisProvider');
  return ctx;
}