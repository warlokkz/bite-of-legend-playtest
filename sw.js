const assets=["./", "index.html", "versions.json", "manifest.webmanifest", "art/arrow.webp", "art/drake.webp", "art/favicon-32.png", "art/fire.webp", "art/house.webp", "art/icon-180.png", "art/icon-192-maskable.png", "art/icon-192.png", "art/icon-512-maskable.png", "art/icon-512.png", "art/keys.webp", "art/knob.webp", "art/meal.webp", "art/mouse.webp", "art/one.webp", "art/paper.webp", "art/path.webp", "art/share.jpg", "art/shoot.webp", "art/steam.webp", "art/steps.webp", "art/stick.webp", "art/stroke.webp", "art/target.webp", "art/thumb.webp", "art/title-font-OFL.txt", "art/title.webp", "art/title_tall.webp", "art/two.webp", "art/walk.webp"].map(p=>new URL(p,self.registration.scope).href)
const key='bite-solo-book-v1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const u=new URL(e.request.url);u.search=''
 if(!assets.includes(u.href)||e.request.method!=='GET')return
 e.respondWith(caches.open(key).then(async c=>{
 try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(u.href,r.clone());return r}}catch{}
 return await c.match(u.href)||Response.error()
 }))
}
