import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const LOCAL_VISITS_KEY = 'santteo_site_visits_fallback';
let hasCountedCurrentLoad = false;

export const VisitCounter: React.FC = () => {
  const [count, setCount] = useState<number | null>(null);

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

        if (res.ok) {
          const data = (await res.json()) as { count?: unknown };
          if (active && typeof data.count === 'number' && Number.isFinite(data.count)) {
            setCount(data.count);
            return;
          }
        }
      } catch {
        // Fallback below if API is unreachable
      }

      // Graceful fallback for static environments
      try {
        const stored = Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0');
        const nextCount = shouldIncrement ? stored + 1 : stored;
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

  if (count === null) return null;

  const formattedCount = new Intl.NumberFormat('pt-BR').format(count);

  return (
    <div
      id="site-visit-counter"
      aria-label={`Contador de visitas: ${formattedCount}`}
      className="inline-flex items-center gap-1.5 text-[11px] text-stone-500 select-none"
    >
      <Eye className="w-3 h-3 text-stone-600 shrink-0" />
      <span className="tabular-nums">
        {formattedCount} {count === 1 ? 'visita' : 'visitas'}
      </span>
    </div>
  );
};
