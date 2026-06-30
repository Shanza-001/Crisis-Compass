import { useNavigate, useLocation } from 'react-router-dom';
import { Radio } from 'lucide-react';
import LanguageSelector from './LanguageSelector';

export default function Navbar({ lang, setLang, t }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-crisis-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
        <div className="relative w-8 h-8 bg-crisis-red rounded-lg flex items-center justify-center glow-red">
          <Radio size={16} className="text-white" />
        </div>
        <span className="font-display font-bold text-lg text-white tracking-tight">{t.title}</span>
        <span className="text-[10px] font-mono bg-crisis-red/15 text-crisis-red px-2 py-0.5 rounded-full font-bold tracking-wider border border-crisis-red/30">
          ● LIVE
        </span>
      </div>
      <div className="flex items-center gap-4">
        {location.pathname !== '/' && (
          <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-crisis-mute">
            <button onClick={() => navigate('/volunteer')} className="hover:text-white transition-colors">RESPOND</button>
            <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">DASHBOARD</button>
          </div>
        )}
        <LanguageSelector lang={lang} setLang={setLang} />
      </div>
    </nav>
  );
}