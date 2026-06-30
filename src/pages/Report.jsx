import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle, MapPin, Users, Loader2 } from 'lucide-react';
import { CRISIS_TYPES } from '../data/mockData';
import { useCrisis } from '../context/CrisisContext';
import LocationPicker from '../components/LocationPicker';

export default function Report({ t }) {
  const navigate = useNavigate();
  const { addReport } = useCrisis();
  const [selected, setSelected] = useState(null);
  const [people, setPeople] = useState(1);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sosId, setSosId] = useState(null);
  const [coords, setCoords] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    setLoading(true);

    setTimeout(() => {
      const newReport = addReport({
        type: selected,
        location: location || 'Location not specified',
        people,
        description,
        lat: coords?.lat || 30.18 + (Math.random() - 0.5) * 0.1,
        lng: coords?.lng || 67.01 + (Math.random() - 0.5) * 0.1,
      });
      setSosId(newReport.id);
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative">
        <div
          className="fixed inset-0 -z-10"
          style={{
            background: 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(52,211,153,0.12), transparent 60%), #06080C',
          }}
        />
        <div className="w-full max-w-md text-center rise-in">
          <div className="w-24 h-24 bg-crisis-green/10 border-2 border-crisis-green/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-crisis-green" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-3">Signal Sent</h2>
          <p className="text-slate-400 mb-2">{t.submitted}</p>
          <p className="text-crisis-mute text-sm mb-8 font-mono">
            SOS ID: <span className="text-white">CC-{sosId.toString().slice(-4)}</span>
          </p>
          <div className="bg-crisis-card border border-crisis-border rounded-2xl p-4 mb-6 text-left">
            <p className="text-xs text-crisis-mute mb-2 font-mono uppercase tracking-wide">What happens next</p>
            {['Nearest volunteers are being notified', 'Aid organizations can see your signal', 'You will be prioritized by severity'].map((step, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-300 py-1.5 border-b border-crisis-border last:border-0">
                <span className="w-5 h-5 rounded-full bg-crisis-green/15 text-crisis-green text-xs flex items-center justify-center font-bold font-mono">{i + 1}</span>
                {step}
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/volunteer')} className="w-full bg-crisis-red text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all mb-3 glow-red">
            See it live on Volunteer view →
          </button>
          <button onClick={() => navigate('/')} className="w-full bg-crisis-card border border-crisis-border text-white py-3 rounded-xl font-medium hover:bg-crisis-card2 transition-all">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-24 pb-10 relative">
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(255,59,48,0.12), transparent 60%), #06080C',
        }}
      />
      <div className="max-w-md mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-crisis-mute hover:text-white mb-6 transition-colors">
          <ArrowLeft size={18} /> Back
        </button>

        <h2 className="font-display text-2xl font-bold text-white mb-1">{t.selectNeed}</h2>
        <p className="text-slate-400 text-sm mb-6">Select the most urgent need. Be fast — this works on slow connections.</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {CRISIS_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setSelected(type.id)}
              className={`tilt-card p-4 rounded-2xl border text-left transition-all active:scale-95 ${
                selected === type.id
                  ? 'border-crisis-red bg-crisis-red/10'
                  : 'border-crisis-border bg-crisis-card hover:border-crisis-borderLight'
              }`}
            >
              <span className="text-3xl block mb-2">{type.icon}</span>
              <span className="text-sm font-medium text-white leading-tight">{type.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm text-slate-400 flex items-center gap-1.5 mb-1.5">
              <MapPin size={14} /> {t.yourLocation}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Near the old bridge, Sector 4"
                className="flex-1 bg-crisis-card border border-crisis-border rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none focus:border-crisis-borderLight text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPicker(true)}
                className="bg-crisis-card border border-crisis-border rounded-xl px-3 text-crisis-blue hover:bg-crisis-card2 transition-colors shrink-0"
              >
                <MapPin size={18} />
              </button>
            </div>
            {coords && <p className="text-xs text-crisis-green mt-1">✓ Pinned on map</p>}
          </div>

          <div>
            <label className="text-sm text-slate-400 flex items-center gap-1.5 mb-1.5">
              <Users size={14} /> {t.peopleCount}
            </label>
            <div className="flex items-center gap-3">
              <button onClick={() => setPeople(Math.max(1, people - 1))} className="w-10 h-10 rounded-lg bg-crisis-card border border-crisis-border text-white font-bold hover:bg-crisis-card2 transition-colors">-</button>
              <span className="text-2xl font-bold text-white w-12 text-center font-mono">{people}</span>
              <button onClick={() => setPeople(people + 1)} className="w-10 h-10 rounded-lg bg-crisis-card border border-crisis-border text-white font-bold hover:bg-crisis-card2 transition-colors">+</button>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-400 mb-1.5 block">
              Describe what's happening <span className="text-crisis-mute">(optional, helps responders)</span>
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="e.g. Water rising fast, elderly person can't walk, need boat"
              rows={3}
              className="w-full bg-crisis-card border border-crisis-border rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none focus:border-crisis-borderLight text-sm resize-none"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selected || loading}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
            selected
              ? 'bg-crisis-red hover:bg-red-600 text-white glow-red'
              : 'bg-crisis-card text-crisis-mute border border-crisis-border cursor-not-allowed'
          }`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 size={20} className="animate-spin" />
              Sending signal...
            </span>
          ) : (
            <><Send size={20} /> {t.submit}</>
          )}
        </button>
      </div>

      {showPicker && (
        <LocationPicker
          initialCenter={coords ? [coords.lat, coords.lng] : [30.18, 67.02]}
          onConfirm={({ lat, lng, name }) => {
            setCoords({ lat, lng });
            setLocation(name);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}