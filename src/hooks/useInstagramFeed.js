import { useEffect, useState } from 'react';

export function useInstagramFeed() {
  const [state, setState] = useState({
    items: [],
    configured: true,
    isLoading: true,
    error: '',
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadFeed() {
      try {
        const response = await fetch('/api/instagram', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        setState({
          items: Array.isArray(payload?.items) ? payload.items : [],
          configured: Boolean(payload?.configured),
          isLoading: false,
          error: payload?.error ?? '',
        });
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setState({
          items: [],
          configured: true,
          isLoading: false,
          error: 'Não foi possível carregar as fotos do Instagram no momento.',
        });
      }
    }

    loadFeed();

    return () => {
      controller.abort();
    };
  }, []);

  return state;
}
