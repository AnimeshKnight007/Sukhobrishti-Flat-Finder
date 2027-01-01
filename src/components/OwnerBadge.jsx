import { ShieldCheck } from 'lucide-react';

export default function OwnerBadge({ variant = 'card', label = 'Direct Owner' }) {
  if (variant === 'prominent') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-sm ring-1 ring-emerald-700/15 backdrop-blur-sm">
      <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
      {label}
    </span>
  );
}
