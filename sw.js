/* Shehzad Pic Resize Pro – service worker. Bump VERSION after every site update. */
const VERSION='v3-2026-12-20';
const CACHE='shehzad-'+VERSION;
const CORE=["./", "index.html", "style.css", "app.js", "banner.jpg", "nikah-menu.js", "icon-192.png", "birth-registration-form.html", "bulk-image-resizer.html", "cnic-merger.html", "contact.html", "death-registration-form.html", "divorce-form.html", "faq.html", "id-photo-160x200.html", "image-compressor.html", "image-converter.html", "image-cropper.html", "image-editor.html", "image-resizer.html", "marriage-registration-form.html", "nikah-nama.html", "passport-photo-maker.html", "petition-writer.html", "privacy.html", "signature-to-png.html", "terms.html", "img-0af313a0d2.png", "img-1a402c034c.jpg", "img-2e3f597a68.png", "img-5f137f91a7.png", "img-76249ca86c.png", "img-d082c1d7fa.png", "img-f7777b6aaf.png", "id-photo-model.js"];
const CDN=['cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('shehzad-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url), same=u.origin===location.origin;
  if(!same&&!CDN.includes(u.hostname))return;           // analytics, chatbot, Hugging Face etc. are never cached
  if(r.mode==='navigate'){                              // pages: network first, cache when offline
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>{                // files: cache first, refresh in background
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>m);
    return m||net;
  }));
});
