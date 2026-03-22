export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const kpPath = url.searchParams.get('_kp') || '';
  url.searchParams.delete('_kp');
  const queryStr = url.searchParams.toString();

  const targetUrl = `https://api.kinopoisk.dev/${kpPath}${queryStr ? `?${queryStr}` : ''}`;
  const apiKey = process.env.VITE_KINOPOISK_API_KEY || '';

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'X-API-KEY': apiKey,
        'Accept': 'application/json',
      },
    });
    const data = await response.json();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err?.message || 'Proxy error' });
  }
}
