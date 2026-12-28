// Saved copy first, so the app opens at once with weak or no signal. A new version arrives as a new C: it is
// downloaded in the background, and the page reloads itself when nothing is running.
const C='ski47-d1229a',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'],R=new URL('./',location).pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Pages from v1 to v3, and v15 pages that failed to start, cannot reload themselves, so they are reloaded from here once. Not awaited: the reload waits for this activation.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('ski47-')&&n!=C);await Promise.all(k.map(n=>caches.delete(n)));await self.clients.claim();
 if(k.some(n=>/^ski47-v([123]|14r?|15b?)$/.test(n)))(await self.clients.matchAll({type:'window'})).forEach(c=>c.navigate(c.url).catch(()=>{}))})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const p=u.pathname.slice(R.length);if(p.startsWith('next'))return;
 if(p.startsWith('v12'))return;
 const page=e.request.mode=='navigate',key=page?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);if(old)return old;const r=await fetch(page?new Request('./',{cache:'no-cache'}):e.request);if(r.ok)c.put(key,r.clone());return r})())});
