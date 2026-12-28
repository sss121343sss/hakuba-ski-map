// Network first (4 s), so a new version shows as soon as there is signal; the saved copy when there is none.
// Two pages: the app itself and the previous design under v12/. Both are kept for use without signal.
const C='ski47-v12b',F=['./','v12/','manifest.webmanifest','icon-192.png','icon-512.png'],R=new URL('./',location).pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Pages from v1 to v3 cannot reload themselves, so they are reloaded from here once. Not awaited: the reload waits for this activation.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('ski47-')&&n!=C);await Promise.all(k.map(n=>caches.delete(n)));await self.clients.claim();
 if(k.some(n=>/^ski47-v[123]$/.test(n)))(await self.clients.matchAll({type:'window'})).forEach(c=>c.navigate(c.url).catch(()=>{}))})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const p=u.pathname.slice(R.length);if(p.startsWith('next'))return;
 const page=e.request.mode=='navigate',to=p.startsWith('v12')?'v12/':'./',key=page?to:e.request;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=fetch(page?new Request(to,{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.then(r=>r.ok?r:old,()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})())});
