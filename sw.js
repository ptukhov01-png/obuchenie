// Сайт для iPad: один раз сохраняет всё на устройстве и дальше работает без интернета. Части лежат сжатыми и зашифрованными, ключ получается из кода доступа.
const S = {"sol":"X+C7WU1u3Le6HsJ9G20Qrg==","krug":600000,"proba":"zMgOutleRrY5eRcgiedjmYb57TaYeFR5IiQYmdCN","f":{"dvizhok.js":{"t":"text/javascript; charset=utf-8","z":1,"g":1,"b":"z/8cad20f815039148cee9.bin","n":170832},"dannye.js":{"t":"text/javascript; charset=utf-8","z":1,"g":1,"b":"z/356bf4246b3871cbc5c0.bin","n":7746218},"programma.js":{"t":"text/javascript; charset=utf-8","z":1,"g":1,"b":"z/5f8f5a2d32a7117d7cf0.bin","n":5138207},"app.html":{"t":"text/html; charset=utf-8","z":1,"g":1,"b":"z/051d36f063847be3d445.bin","n":53166},"dokachka.js":{"t":"text/javascript; charset=utf-8","z":1,"g":1,"b":"z/6a5bd6561aef25ed4f6a.bin","n":1056},"put/filmy.html":{"t":"text/html; charset=utf-8","z":1,"b":"z/ecdb78a551d77a19390b.bin","n":3921172},"put/kamera.html":{"t":"text/html; charset=utf-8","z":1,"b":"z/88059f5f25a9da872e48.bin","n":672312},"put/karta.html":{"t":"text/html; charset=utf-8","z":1,"b":"z/a2d1774a6214a7e2cb91.bin","n":52044},"put/oteli.jpg":{"t":"image/jpeg","b":"z/d5fad88f13f946695e4a.bin","n":618551},"put/rezhimy.png":{"t":"image/png","b":"z/01513dfde45ef25a352a.bin","n":471287},"put/scenarii.html":{"t":"text/html; charset=utf-8","z":1,"b":"z/b9ab6a54cd2330b3ff99.bin","n":2291481},"video/dozhd.mp4":{"t":"video/mp4","b":"z/413459486cd9fd2d26ae.bin","n":1279866},"video/fonari.mp4":{"t":"video/mp4","b":"z/e1531accd4c4fb44204c.bin","n":1133322},"video/kot.mp4":{"t":"video/mp4","b":"z/83b234206d31b8357072.bin","n":1777160},"video/kotenok.mp4":{"t":"video/mp4","b":"z/37b1519a9351b4bc5d9e.bin","n":1814609},"video/lodka.mp4":{"t":"video/mp4","b":"z/f5554139c9c07557d94b.bin","n":1063272},"video/master.mp4":{"t":"video/mp4","b":"z/d7f90a1f13defd924b5f.bin","n":1334010},"video/perehod.mp4":{"t":"video/mp4","b":"z/9b47117846c164c8b390.bin","n":1798733},"video/pes.mp4":{"t":"video/mp4","b":"z/4c9c1f4198a73e2ead66.bin","n":1565502},"video/poezd.mp4":{"t":"video/mp4","b":"z/0120c4179a8be37824af.bin","n":1780250},"video/ptica.mp4":{"t":"video/mp4","b":"z/2e6e05f89d4e50094dc4.bin","n":1808062},"video/ruki.mp4":{"t":"video/mp4","b":"z/a2730de9d3ba834d01c5.bin","n":1656432},"video/rynok.mp4":{"t":"video/mp4","b":"z/9fe5ccb19d3db1b6788a.bin","n":1811822},"video/salyut.mp4":{"t":"video/mp4","b":"z/bbf026b49845b2968277.bin","n":1795232},"video/sneg.mp4":{"t":"video/mp4","b":"z/f90c1d3ac610cf9d612f.bin","n":1793545},"video/vdvoem.mp4":{"t":"video/mp4","b":"z/63322e1fef5cf0d162de.bin","n":1501544},"video/volna.mp4":{"t":"video/mp4","b":"z/45fed2d93ec296e1b7fd.bin","n":1742729}}}, KESH = 'trz-chasti', KLYUCH = 'trz-klyuch', OB = 'trz-obolochka', KOREN = new URL('./', self.location).href;
const OBOL = ['./', 'znachok.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(OB).then(c => c.addAll(OBOL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(KESH), nado = new Set(Object.values(S.f).map(x => KOREN + x.b));
  for (const r of await c.keys()) if (!nado.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
let kl = null, posl = [];
const klyuch = async () => { if (kl) return kl; const r = await (await caches.open(KLYUCH)).match('k'); if (!r) return null; return kl = await crypto.subtle.importKey('raw', await r.arrayBuffer(), 'AES-GCM', false, ['decrypt']); };
const syroy = async x => { const c = await caches.open(KESH), u = KOREN + x.b; let r = await c.match(u); if (!r) { r = await fetch(u); if (!r.ok) throw new Error('нет части ' + x.b); await c.put(u, r.clone()); } return r.arrayBuffer(); };
async function chast(x, k) {
  const g = posl.find(p => p[0] === x.b); if (g) return g[1];
  const z = await syroy(x), b = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(z, 0, 12) }, k, new Uint8Array(z, 12));
  const d = x.z ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : b;
  if (/^video/.test(x.t)) posl = [[x.b, d], ...posl].slice(0, 2);
  return d;
}
async function otdat(x, req) {
  const k = await klyuch(); if (!k) return new Response('нужен код', { status: 403 });
  const d = await chast(x, k), h = { 'Content-Type': x.t, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' }, m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m || !m[1] && !m[2]) return new Response(d, { headers: { ...h, 'Content-Length': d.byteLength } });
  const n = d.byteLength, a = m[1] ? +m[1] : Math.max(0, n - m[2]), b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;   // Safari просит видео кусками
  if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(d.slice(a, b + 1), { status: 206, headers: { ...h, 'Content-Range': `bytes ${a}-${b}/${n}`, 'Content-Length': b - a + 1 } });
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(KOREN)) return;
  const p = decodeURIComponent(u.pathname.slice(new URL(KOREN).pathname.length)), x = S.f[p];
  if (e.request.mode === 'navigate' && (p === '' || p === 'index.html')) return e.respondWith((async () => {
    const o = async () => { const s = await (await caches.open(OB)).match('./'); return s || fetch(e.request); };
    try { return await klyuch() && !u.searchParams.has('kod') ? await otdat(S.f['app.html'], e.request) : await o(); } catch (er) { return o(); }
  })());
  if (x) return e.respondWith(otdat(x, e.request));
  if (OBOL.includes(p)) e.respondWith(caches.match(new URL(p, KOREN).href).then(r => r || fetch(e.request)));
});
// страница спрашивает: kod (проверить и запомнить), skachat (сохранить всё или только нужное для запуска)
self.addEventListener('message', e => {
  const o = m => e.ports[0].postMessage(m), d = e.data || {};
  e.waitUntil((async () => { try {
    if (d.t === 'est') return o({ ok: !!await klyuch() });
    if (d.t === 'kod') {
      const n = await crypto.subtle.importKey('raw', new TextEncoder().encode(d.kod), 'PBKDF2', false, ['deriveBits']), r = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(atob(S.sol), c => c.charCodeAt(0)), iterations: S.krug }, n, 256);
      const k = await crypto.subtle.importKey('raw', r, 'AES-GCM', false, ['decrypt']), p = Uint8Array.from(atob(S.proba), c => c.charCodeAt(0));
      try { await crypto.subtle.decrypt({ name: 'AES-GCM', iv: p.slice(0, 12) }, k, p.slice(12)); } catch (er) { return o({ ok: false }); }
      kl = k; await (await caches.open(KLYUCH)).put('k', new Response(r)); return o({ ok: true });
    }
    if (d.t === 'skachat') {
      const c = await caches.open(KESH), l = Object.values(S.f).filter(x => d.vse || x.g), vsego = l.reduce((a, x) => a + x.n, 0); let g = 0, novoe = 0;
      const och = []; for (const x of l) (await c.match(KOREN + x.b)) ? g += x.n : och.push(x);
      o({ g, vsego, novoe });
      const rab = async () => { for (let x; x = och.shift();) { const r = await fetch(KOREN + x.b); if (!r.ok) throw new Error(x.b); await c.put(KOREN + x.b, r); g += x.n; novoe = 1; o({ g, vsego, novoe }); } };
      await Promise.all([rab(), rab(), rab()]); return o({ g, vsego, novoe, gotovo: true });
    }
  } catch (er) { o({ oshibka: String(er && er.message || er) }); } })());
});
