const C='cakra-v9',F=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 const net=fetch(q,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(q,{ignoreSearch:true}).then(c=>c||net))});
