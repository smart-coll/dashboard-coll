// Menyimpan file tampilan saja. Permintaan ke server data (domain lain / POST) tidak disentuh.
const C='tampilan-v1';
const F=['./','index.html','harian.html','bulanan.html','bulanan/body.html','bulanan/app.js','bulanan/engine.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tampilan-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 // ambil dari jaringan dulu agar versi baru langsung terpakai; cadangan hanya saat offline
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(q,s))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
