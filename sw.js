const C='chess-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(
  ['./','./manifest.json','./launchericon-192x192.png','./launchericon-512x512.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('chess-')&&n!==C).map(n=>caches.delete(n))))
  .then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(location.origin))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return n})
  .catch(()=>caches.open(C).then(async c=>await c.match(r)||await c.match(r,{ignoreSearch:true})||(r.mode=='navigate'?c.match('./'):Response.error()))))});
