import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, CheckCircle, AlertTriangle } from 'lucide-react';
import { CRISIS_TYPES } from '../data/mockData';
import { useCrisis } from '../context/CrisisContext';
import NeedCard from '../components/NeedCard';
import CrisisMap from '../components/CrisisMap';

export default function Dashboard({ t }) {
  const navigate = useNavigate();
  const { reports } = useCrisis();

  const urgent = reports.filter(r => r.status === 'urgent').length;
  const responding = reports.filter(r => r.status === 'responding').length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const totalPeople = reports.reduce((sum, r) => sum + r.people, 0);

  const byType = CRISIS_TYPES.map(type => ({
    ...type,
    count: reports.filter(r => r.type === type.id).length,
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 -z-10"
        style={{
            
          backgroundImage: `linear-gradient(180deg, rgba(6,8,12,0.2) 0%, rgba(6,8,12,0.6) 55%, rgba(6,8,12,0.82) 100%), url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="px-4 pt-24 pb-10">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={18} /> Back
          </button>

          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-3xl font-bold text-white">Aid Dashboard</h2>
            <span className="text-xs text-slate-400 font-mono">UPDATED JUST NOW</span>
          </div>
          <p className="text-slate-400 text-sm mb-6">Real-time operational overview for response coordination.</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { icon: <AlertTriangle size={18} className="text-crisis-red" />, label: 'Urgent', value: urgent, border: 'border-crisis-red/30' },
              { icon: <TrendingUp size={18} className="text-crisis-blue" />, label: 'Responding', value: responding, border: 'border-crisis-blue/30' },
              { icon: <CheckCircle size={18} className="text-crisis-green" />, label: 'Resolved today', value: resolved, border: 'border-crisis-green/30' },
              { icon: <Users size={18} className="text-crisis-amber" />, label: 'People affected', value: totalPeople, border: 'border-crisis-amber/30' },
            ].map(stat => (
              <div key={stat.label} className={`tilt-card glass border ${stat.border} rounded-2xl p-4`}>
                <div className="flex items-center gap-2 mb-1">{stat.icon}<span className="text-xs text-slate-300">{stat.label}</span></div>
                <p className="text-3xl font-mono font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <CrisisMap reports={reports} height="340px" />
          </div>

          <div className="glass border border-crisis-border rounded-2xl p-4 mb-6">
            <h3 className="font-display font-semibold text-white mb-3">Need distribution</h3>
            {byType.map(type => (
              <div key={type.id} className="flex items-center gap-3 mb-2 last:mb-0">
                <span className="text-lg w-7">{type.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{type.label}</span>
                    <span className="text-slate-400 font-mono">{type.count}</span>
                  </div>
                  <div className="h-1.5 bg-crisis-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-crisis-red to-crisis-orange rounded-full transition-all"
                      style={{ width: `${(type.count / reports.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-display font-semibold text-white mb-3">All reports</h3>
          <div className="space-y-3">
            {reports.map(report => <NeedCard key={report.id} report={report} />)}
          </div>
        </div>
      </div>
    </div>
  );
}