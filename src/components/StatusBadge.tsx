import { MatchStatus } from '../types';
import { CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

export function StatusBadge({ status }: { status: MatchStatus }) {
  switch (status) {
    case 'Fully Matched':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Fully Matched
        </span>
      );
    case 'Exception':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <AlertTriangle className="w-3.5 h-3.5" />
          Exception
        </span>
      );
    case 'Unmatched':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
          <Clock className="w-3.5 h-3.5" />
          Unmatched
        </span>
      );
  }
}
