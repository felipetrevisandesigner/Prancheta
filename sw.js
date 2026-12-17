/* Guarda o jogo no aparelho e abre sempre da copia local. */
const V='prancheta-cdd02487',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('prancheta-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const n=e.request.mode==='navigate';e.respondWith(caches.match(n?'index.html':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
