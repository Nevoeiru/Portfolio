const GRAPH_INSTAGRAM_ENDPOINT = 'https://graph.instagram.com/me/media';
const GRAPH_FACEBOOK_HOST = 'https://graph.facebook.com/v27.0';
const GRAPH_FIELDS =
  'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}';

function resolveMediaSrc(item) {
  if (!item) {
    return '';
  }
  return item.media_type === 'VIDEO'
    ? item.thumbnail_url || item.media_url || ''
    : item.media_url || item.thumbnail_url || '';
}

function mapCarouselSlides(item) {
  const children = Array.isArray(item?.children?.data)
    ? item.children.data
    : [];

  if (item?.media_type === 'CAROUSEL_ALBUM' && children.length > 0) {
    const mapped = children
      .map((child, index) => {
        const src = resolveMediaSrc(child);
        if (!src) {
          return null;
        }
        return {
          id: String(child.id ?? `${item.id}-${index}`),
          src,
          mediaType: child.media_type ?? 'IMAGE',
        };
      })
      .filter(Boolean);

    if (mapped.length > 0) {
      return mapped;
    }
  }

  const singleSrc = resolveMediaSrc(item);
  return singleSrc
    ? [
        {
          id: String(item?.id ?? '0'),
          src: singleSrc,
          mediaType: item?.media_type ?? 'IMAGE',
        },
      ]
    : [];
}

function buildGraphUrl(token, accountId = '', limit = 15) {
  const baseUrl = accountId
    ? `${GRAPH_FACEBOOK_HOST}/${encodeURIComponent(accountId)}/media`
    : GRAPH_INSTAGRAM_ENDPOINT;

  return `${baseUrl}?fields=${GRAPH_FIELDS}&limit=${limit}&access_token=${encodeURIComponent(
    token
  )}`;
}

export async function fetchInstagramMedia(
  token,
  { accountId = '', limit = 15 } = {}
) {
  if (!token) {
    return { configured: false, items: [] };
  }

  const url = buildGraphUrl(token, accountId, limit);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Instagram API HTTP ${response.status}`);
  }

  const payload = await response.json();
  const rawItems = Array.isArray(payload?.data) ? payload.data : [];

  const items = rawItems
    .map((item) => {
      const slides = mapCarouselSlides(item);
      if (slides.length === 0) {
        return null;
      }

      return {
        id: String(item.id ?? ''),
        src: slides[0].src,
        caption: item.caption ?? '',
        mediaType: item.media_type ?? 'IMAGE',
        permalink: item.permalink ?? '',
        timestamp: item.timestamp ?? '',
        photoCount: slides.length,
        slides,
      };
    })
    .filter(Boolean);

  return { configured: true, items };
}

export default async function handler(req, res) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'Método não permitido.' });
    return;
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const accountId = process.env.INSTAGRAM_ACCOUNT_ID || '';

  if (!token) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ configured: false, items: [] });
    return;
  }

  try {
    const result = await fetchInstagramMedia(token, { accountId, limit: 15 });
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=3600'
    );
    res.status(200).json(result);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({
      configured: true,
      items: [],
      error: 'Não foi possível carregar as fotos do Instagram no momento.',
    });
  }
}
