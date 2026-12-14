// Cache only the application's own static assets; never relay external traffic.
const CACHE = 'api-dashboard-v1';
const FILES = ['./','./index.html','./style.css','./config.js','./script.js','./demo.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('api-dashboard-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!FILES.some(p=>new URL(p,self.registration.scope).href===e.request.url)) return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
