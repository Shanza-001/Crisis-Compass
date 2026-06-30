import { useState } from 'react';
import { MapPin, Users, Clock, CheckCircle2, UserCheck } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { CRISIS_TYPES } from '../data/mockData';
import { useCrisis } from '../context/CrisisContext';

export default function NeedCard({ report }) {
  const { updateStatus } = useCrisis();
  const [name, setName] = useState('');
  const [showInput, setShowInput] = useState(false);
  const crisisType = CRISIS_TYPES.find(c => c.id === report.type);

  function handleRespond() {
    if (!showInput) { setShowInput(true); return; }
    updateStatus(report.id, 'responding', name || 'A volunteer');
    setShowInput(false);
  }

  return (
    <div className={`tilt-card bg-crisis-card border rounded-2xl p-4 ${
      report.status === 'urgent' ? 'border-crisis-red/40' : 'border-crisis-border'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{crisisType?.icon}</span>
          <div>
            <p className="font-semibold text-white text-sm">{crisisType?.label}</p>
            <div className="flex items-center gap-1 text-crisis-mute text-xs mt-0.5">
              <MapPin size={11} />
              <span>{report.location}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={report.status} />
      </div>

      {report.description && (
        <p className="text-xs text-slate-300 bg-crisis-dark/60 border border-crisis-border rounded-lg p-2 mb-3 italic">
          "{report.description}"
        </p>
      )}

      <div className="flex items-center gap-4 text-xs text-crisis-mute font-mono mb-3">
        <div className="flex items-center gap-1"><Users size={12} /><span>{report.people}</span></div>
        <div className="flex items-center gap-1"><Clock size={12} /><span>{report.time}</span></div>
        {report.volunteer && (
          <div className="flex items-center gap-1 text-crisis-green"><UserCheck size={12} /><span>{report.volunteer}</span></div>
        )}
      </div>

      {report.status !== 'resolved' && (
        <div className="flex gap-2">
          {showInput && (
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleRespond()}
              placeholder="Your name"
              className="flex-1 bg-crisis-dark border border-crisis-border rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-crisis-blue"
            />
          )}
          <button onClick={handleRespond} className="flex-1 bg-crisis-blue/15 text-crisis-blue border border-crisis-blue/30 rounded-lg py-1.5 text-xs font-semibold hover:bg-crisis-blue/25 transition-colors">
            {showInput ? 'Confirm' : report.status === 'responding' ? 'Already responding' : "I'll Respond"}
          </button>
          {report.status === 'responding' && (
            <button onClick={() => updateStatus(report.id, 'resolved')} className="flex-1 bg-crisis-green/15 text-crisis-green border border-crisis-green/30 rounded-lg py-1.5 text-xs font-semibold hover:bg-crisis-green/25 transition-colors flex items-center justify-center gap-1">
              <CheckCircle2 size={12} /> Resolve
            </button>
          )}
        </div>
      )}
    </div>
  );
}