import { useEffect, useState } from 'react';

let cachedFeed = null;
let inflightRequest = null;

async function fetchFeedOnce() {
  if (cachedFeed) {
    return cachedFeed;
  }

  if (!inflightRequest) {
    inflightRequest = fetch('/api/instagram')
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload = await response.json();
        const result = {
          items: Array.isArray(payload?.items) ? payload.items : [],
          configured: Boolean(payload?.configured),
          isLoading: false,
          error: payload?.error ?? '',
        };
        if (!result.error) {
          cachedFeed = result;
        }
        return result;
      })
      .finally(() => {
        inflightRequest = null;
      });
  }

  return inflightRequest;
}

export function useInstagramFeed() {
  const [state, setState] = useState(
    () =>
      cachedFeed ?? {
        items: [],
        configured: true,
        isLoading: true,
        error: '',
      }
  );

  useEffect(() => {
    if (cachedFeed) {
      return undefined;
    }

    let isActive = true;

    fetchFeedOnce()
      .then((result) => {
        if (isActive) {
          setState(result);
        }
      })
      .catch(() => {
        if (isActive) {
          setState({
            items: [],
            configured: true,
            isLoading: false,
            error:
              'Não foi possível carregar as fotos do Instagram no momento.',
          });
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return state;
}
