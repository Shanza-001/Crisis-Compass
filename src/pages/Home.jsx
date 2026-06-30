import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Heart, BarChart3, Wifi, Battery, Signal } from 'lucide-react';
import { useCrisis } from '../context/CrisisContext';
import CrisisMap from '../components/CrisisMap';

export default function Home({ t }) {
  const navigate = useNavigate();
  const { reports } = useCrisis();

  const urgent = reports.filter(r => r.status === 'urgent').length;
  const responding = reports.filter(r => r.status === 'responding').length;
  const resolved = reports.filter(r => r.status === 'resolved').length;

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(6,8,12,0.18) 0%, rgba(6,8,12,0.56) 60%, rgba(6,8,12,0.82) 100%), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="pt-20 pb-10 px-4">
        <div className="max-w-5xl mx-auto">

          <div className="flex items-center justify-center gap-3 mb-6 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-1"><Signal size={12} /> 2G READY</div>
            <span className="text-crisis-border">·</span>
            <div className="flex items-center gap-1"><Battery size={12} /> LOW POWER MODE</div>
            <span className="text-crisis-border">·</span>
            <div className="flex items-center gap-1"><Wifi size={12} /> OFFLINE CAPABLE</div>
          </div>

          <div className="text-center mb-8 rise-in">
            <h1 className="font-display text-5xl font-bold text-white mb-3 tracking-tight">
              {t.title}
            </h1>
            <p className="text-slate-300 text-lg">{t.tagline}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6 max-w-lg mx-auto">
            {[
              { value: urgent, label: 'Urgent now', color: 'text-crisis-red' },
              { value: responding, label: 'Responding', color: 'text-crisis-blue' },
              { value: resolved, label: 'Resolved', color: 'text-crisis-green' },
            ].map(stat => (
              <div key={stat.label} className="tilt-card glass border border-crisis-border rounded-2xl p-3 text-center">
                <p className={`text-3xl font-mono font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-[11px] text-slate-300 mt-1 font-mono uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="relative mb-8 rise-in" style={{ animationDelay: '0.1s' }}>
            <CrisisMap reports={reports} height="440px" />
            <div className="absolute top-3 left-3 glass border border-crisis-border rounded-lg px-3 py-1.5 text-xs font-mono text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-crisis-red animate-pulse" />
              LIVE CRISIS MAP
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            <button
              onClick={() => navigate('/report')}
              className="glow-red bg-crisis-red hover:bg-red-600 active:scale-95 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <AlertTriangle size={20} />
              {t.reportBtn}
            </button>
            <button
              onClick={() => navigate('/volunteer')}
              className="tilt-card glass hover:bg-crisis-card2 active:scale-95 border border-crisis-border text-white font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <Heart size={20} className="text-crisis-green" />
              {t.volunteerBtn}
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="tilt-card glass hover:bg-crisis-card active:scale-95 border border-crisis-border text-slate-200 font-medium py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 size={18} />
              {t.dashboardBtn}
            </button>
          </div>

          <p className="text-slate-400 text-xs text-center mt-8 font-mono">
            BUILT FOR DISASTER-HIT COMMUNITIES · OPEN SOURCE · FREE FOREVER
          </p>
        </div>
      </div>
    </div>
  );
}