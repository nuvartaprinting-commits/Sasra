// Naikkan angka versi setiap kali file aplikasi diubah
const V='bukukas-v37',ISI=['./','index.html','style.css','logos.js','manifest.webmanifest','icon-192.png','icon-512.png','logo-saras.png','maskot.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ISI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bukukas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
if(q.method!=='GET'||(u.origin!==location.origin&&!font))return;
const ambil=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const s=r.clone();caches.open(V).then(c=>c.put(q,s))}return r});
e.respondWith(font?caches.match(q).then(r=>r||ambil()):ambil().catch(()=>caches.match(q,{ignoreSearch:true})))});
