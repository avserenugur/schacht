// Offline-Speicher des PC-Tools (Version 1ec9eabfd1)
const C='adek-pc-1ec9eabfd1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('adek-pc-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.txt'))return;
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r});
  e.respondWith(Promise.race([net,new Promise((_,rej)=>setTimeout(rej,8000))]).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./')).then(r=>r||net)))});
