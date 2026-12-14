// Offline-Speicher der Handy-App (Version 66d2568c7a)
const C='schacht-66d2568c7a',FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./pdf-lib.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('schacht-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin||new URL(q.url).pathname.includes('/pc/'))return;
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r});
  const off=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'));
  e.respondWith(Promise.race([net,new Promise((_,rej)=>setTimeout(rej,3500))]).catch(()=>off().then(r=>r||net)))});
