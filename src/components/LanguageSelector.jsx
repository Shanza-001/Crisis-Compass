import { LANGUAGES } from '../data/mockData';
import { Globe } from 'lucide-react';

export default function LanguageSelector({ lang, setLang }) {
  return (
    <div className="flex items-center gap-2">
      <Globe size={14} className="text-crisis-mute" />
      <select
        value={lang}
        onChange={e => setLang(e.target.value)}
        className="bg-crisis-card2 border border-crisis-border text-slate-300 text-sm rounded-lg px-2 py-1 outline-none cursor-pointer font-mono"
      >
        {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    </div>
  );
}