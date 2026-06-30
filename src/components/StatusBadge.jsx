const STATUS = {
  urgent:     { label: 'URGENT',     className: 'bg-crisis-red/15 text-crisis-red border-crisis-red/30' },
  responding: { label: 'RESPONDING', className: 'bg-crisis-blue/15 text-crisis-blue border-crisis-blue/30' },
  pending:    { label: 'PENDING',    className: 'bg-crisis-amber/15 text-crisis-amber border-crisis-amber/30' },
  resolved:   { label: 'RESOLVED',   className: 'bg-crisis-green/15 text-crisis-green border-crisis-green/30' },
};

export default function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.pending;
  return (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border tracking-wider ${s.className}`}>
      {s.label}
    </span>
  );
}