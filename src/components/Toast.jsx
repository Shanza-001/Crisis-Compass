import { useCrisis } from '../context/CrisisContext';
import { Bell } from 'lucide-react';

export default function Toast() {
  const { toast } = useCrisis();
  if (!toast) return null;
  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 glass border border-crisis-borderLight rounded-xl px-4 py-3 shadow-2xl flex items-center gap-2 rise-in">
      <Bell size={16} className="text-crisis-amber" />
      <span className="text-sm text-white font-medium">{toast}</span>
    </div>
  );
}