const CACHE = 'maker3docs-v1.32';
const SHELL = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('maker3docs-') && k !== CACHE).map(k => caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const r=event.request, u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  const base=new URL('./',self.location.href);
  if(r.mode==='navigate' && (u.pathname===base.pathname || u.pathname===new URL('index.html',base).pathname)){
    event.respondWith(caches.open(CACHE).then(async c=> (await c.match('./index.html')) || fetch(r))); return;
  }
  if(SHELL.some(p=>new URL(p,base).href===u.href))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
