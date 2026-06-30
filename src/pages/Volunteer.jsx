import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { CRISIS_TYPES } from '../data/mockData';
import { useCrisis } from '../context/CrisisContext';
import NeedCard from '../components/NeedCard';

export default function Volunteer({ t }) {
  const navigate = useNavigate();
  const { reports, resetData } = useCrisis();
  const [filter, setFilter] = useState('all');

  const filtered = reports.filter(r =>
    filter === 'all' ? r.status !== 'resolved' : r.type === filter
  ).sort((a, b) => {
    const p = { urgent: 0, responding: 1, pending: 2, resolved: 3 };
    return (p[a.status] ?? 4) - (p[b.status] ?? 4);
  });

  return (
    <div className="min-h-screen px-4 pt-24 pb-10 relative">
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(59,158,255,0.1), transparent 60%), #06080C',
        }}
      />
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-crisis-mute hover:text-white transition-colors">
            <ArrowLeft size={18} /> Back
          </button>
          <button onClick={resetData} className="flex items-center gap-1 text-xs text-crisis-mute hover:text-slate-300 transition-colors">
            <RotateCcw size={12} /> Reset demo data
          </button>
        </div>

        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display text-2xl font-bold text-white">Needs Near You</h2>
          <span className="text-xs bg-crisis-red/15 text-crisis-red px-2 py-1 rounded-full font-mono font-medium animate-pulse">● LIVE</span>
        </div>
        <p className="text-slate-400 text-sm mb-6">Sorted by urgency. Click "I'll Respond" to claim a need.</p>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              filter === 'all' ? 'bg-white text-crisis-dark border-white' : 'border-crisis-border text-crisis-mute hover:border-crisis-borderLight'
            }`}
          >
            All Active
          </button>
          {CRISIS_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setFilter(type.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                filter === type.id ? 'bg-white text-crisis-dark border-white' : 'border-crisis-border text-crisis-mute hover:border-crisis-borderLight'
              }`}
            >
              {type.icon} {type.id.charAt(0).toUpperCase() + type.id.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map(report => (
            <NeedCard key={report.id} report={report} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-crisis-mute">
              <p className="text-4xl mb-3">✅</p>
              <p className="font-medium text-white">No active needs in this category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}