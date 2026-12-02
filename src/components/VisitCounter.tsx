import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const LOCAL_VISITS_KEY = 'santteo_site_visits_fallback';
let hasCountedCurrentLoad = false;

function readCachedVisits(): number {
  try {
    const raw = Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0');
    if (Number.isFinite(raw) && raw > 0) {
      return Math.floor(raw);
    }
  } catch {
    // Ignore storage restrictions
  }
  return 1;
}

export const VisitCounter: React.FC = () => {
  const [count, setCount] = useState<number>(() => readCachedVisits());

  useEffect(() => {
    let active = true;

    const recordVisit = async () => {
      const shouldIncrement = !hasCountedCurrentLoad;
      hasCountedCurrentLoad = true;

      try {
        const res = await fetch('/api/visits', {
          method: shouldIncrement ? 'POST' : 'GET',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        });

        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as { count?: unknown };
          if (active && typeof data.count === 'number' && Number.isFinite(data.count)) {
            setCount(data.count);
            try {
              localStorage.setItem(LOCAL_VISITS_KEY, String(data.count));
            } catch {
              // Ignore storage restrictions
            }
            return;
          }
        }
      } catch {
        // Fallback below if API is unreachable
      }

      // Graceful fallback for static environments
      try {
        const stored = Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0');
        const nextCount = shouldIncrement ? stored + 1 : Math.max(1, stored);
        if (shouldIncrement) {
          localStorage.setItem(LOCAL_VISITS_KEY, String(nextCount));
        }
        if (active) {
          setCount(nextCount);
        }
      } catch {
        // Ignore storage restrictions
      }
    };

    recordVisit();

    return () => {
      active = false;
    };
  }, []);

  const formattedCount = new Intl.NumberFormat('pt-BR').format(count);

  return (
    <div
      id="site-visit-counter"
      aria-label={`Contador de visitas: ${formattedCount}`}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-stone-900/75 border border-stone-800/90 text-stone-400 text-[11px] font-medium select-none"
    >
      <Eye className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
      <span className="tabular-nums">
        {formattedCount} {count === 1 ? 'visita' : 'visitas'}
      </span>
    </div>
  );
};
