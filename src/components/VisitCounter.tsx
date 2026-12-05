import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const LOCAL_VISITS_KEY = 'santteo_site_visits_fallback';
const REMOTE_COUNTER_BASE = 'https://abacus.jasoncameron.dev';
const COUNTER_NAMESPACE = 'santteo-chopp-balneario';
const COUNTER_KEY = 'site-visits';

let pendingVisitPromise: Promise<number> | null = null;

function readCachedVisits(): number | null {
  try {
    const raw = Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0');
    if (Number.isFinite(raw) && raw > 0) {
      return Math.floor(raw);
    }
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

function saveCachedVisits(value: number): void {
  try {
    localStorage.setItem(LOCAL_VISITS_KEY, String(value));
  } catch {
    // Ignore storage restrictions
  }
}

async function incrementAndFetchGlobalVisits(): Promise<number> {
  // 1. Primary path: same-origin API (/api/visits on Vercel serverless or Express server)
  try {
    const res = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = (await res.json()) as { count?: unknown };
      if (typeof data.count === 'number' && Number.isFinite(data.count)) {
        const count = Math.floor(data.count);
        saveCachedVisits(count);
        return count;
      }
    }
  } catch {
    // Fall through to direct global counter API
  }

  // 2. Direct global counter fallback if /api/visits is unavailable
  try {
    const directRes = await fetch(
      `${REMOTE_COUNTER_BASE}/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
      { cache: 'no-store' }
    );
    if (directRes.ok) {
      const data = (await directRes.json()) as { value?: unknown };
      if (typeof data.value === 'number' && Number.isFinite(data.value)) {
        const count = Math.floor(data.value);
        saveCachedVisits(count);
        return count;
      }
    }
  } catch {
    // Fall through to localStorage fallback
  }

  // 3. Offline fallback
  const stored = readCachedVisits() ?? 0;
  const nextCount = stored + 1;
  saveCachedVisits(nextCount);
  return nextCount;
}

export const VisitCounter: React.FC = () => {
  const [count, setCount] = useState<number | null>(() => readCachedVisits());

  useEffect(() => {
    let active = true;

    if (!pendingVisitPromise) {
      pendingVisitPromise = incrementAndFetchGlobalVisits();
    }

    pendingVisitPromise.then((resolvedCount) => {
      if (active) {
        setCount(resolvedCount);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const formattedCount = count !== null ? new Intl.NumberFormat('pt-BR').format(count) : '...';

  return (
    <div
      id="site-visit-counter"
      aria-label={`Contador de visitas: ${formattedCount}`}
      className="inline-flex items-center gap-1.5 text-[11px] text-stone-500 select-none"
    >
      <Eye className="w-3 h-3 text-stone-500 shrink-0" />
      <span className="tabular-nums">
        {count !== null
          ? `${formattedCount} ${count === 1 ? 'visita' : 'visitas'}`
          : '...'}
      </span>
    </div>
  );
};
