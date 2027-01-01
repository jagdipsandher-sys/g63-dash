// Keeps the app working with no signal. The page checks for a newer version whenever it has internet.
// Change V whenever any file other than index.html changes.
const V='g63-6',CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','three.min.js','g63model.js','leaflet.js','engine.js?v=5'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const keep=r=>{if(r.ok){const c=r.clone();caches.open(V).then(q=>q.put(e.request.mode==='navigate'?'index.html':e.request,c))}return r};
 if(u.pathname.endsWith('version.txt'))return;
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(keep).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(keep)))});
