// Repeteix els avisos de MeteoAlarm perquè la pàgina els pugui llegir des del navegador. No els modifica.
// Memòria de 4 minuts: les condicions de MeteoAlarm demanen que arribin amb menys de 10 de retard.
const ORIGENS = ['https://jponsclaret-cyber.github.io', 'http://localhost:47230'];
const PAISOS = ['spain', 'france', 'andorra'];
export default {
  async fetch(req) {
    const o = req.headers.get('origin');
    const cap = { 'access-control-allow-origin': ORIGENS.includes(o) ? o : ORIGENS[0], vary: 'origin' };
    const pais = new URL(req.url).pathname.slice(1);
    if (req.method !== 'GET' || !PAISOS.includes(pais)) return new Response('', { status: 404, headers: cap });
    try {
      const r = await fetch('https://feeds.meteoalarm.org/api/v1/warnings/feeds-' + pais,
        { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 240, '300-599': 0 } } });
      if (!r.ok) return new Response('', { status: 502, headers: cap });
      return new Response(r.body, { headers: { ...cap, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60' } });
    } catch {
      return new Response('', { status: 502, headers: cap });
    }
  }
};
