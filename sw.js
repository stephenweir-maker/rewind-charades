/* Network first, so updates show straight away. Falls back to the saved copy with no signal. */
const C="rewind-1",FILES=["./", "manifest.webmanifest", "img/icon-192.png", "fonts/audiowide.woff2", "fonts/bangers.woff2", "fonts/righteous.woff2", "fonts/rubik-500.woff2", "fonts/rubik-700.woff2", "fonts/rubik-900.woff2", "fonts/shrikhand.woff2", "img/movies70.jpg", "img/movies70-b.jpg", "img/movies80.jpg", "img/movies80-b.jpg", "img/movies90.jpg", "img/movies90-b.jpg", "img/movies00.jpg", "img/movies00-b.jpg", "img/moviesmix.jpg", "img/moviesmix-b.jpg", "img/music70.jpg", "img/music70-b.jpg", "img/music80.jpg", "img/music80-b.jpg", "img/music90.jpg", "img/music90-b.jpg", "img/music00.jpg", "img/music00-b.jpg", "img/musicmix.jpg", "img/musicmix-b.jpg"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
