const COUNTER_BASE_URL = 'https://abacus.jasoncameron.dev';
const COUNTER_NAMESPACE = 'santteo-chopp-balneario';
const COUNTER_KEY = 'site-visits';

interface VercelReq {
  method?: string;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => {
    json: (body: unknown) => void;
  };
}

export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const isPost = req.method === 'POST';
  const endpoint = isPost
    ? `${COUNTER_BASE_URL}/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
    : `${COUNTER_BASE_URL}/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

  try {
    const upstream = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });

    if (!isPost && upstream.status === 404) {
      res.status(200).json({ count: 0 });
      return;
    }

    if (!upstream.ok) {
      res.status(502).json({ error: 'Counter upstream error' });
      return;
    }

    const data = (await upstream.json()) as { value?: unknown };
    if (typeof data.value === 'number' && Number.isFinite(data.value)) {
      res.status(200).json({ count: Math.floor(data.value) });
      return;
    }

    res.status(502).json({ error: 'Invalid counter payload' });
  } catch {
    res.status(502).json({ error: 'Counter service unreachable' });
  }
}
