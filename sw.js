self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!='GET'||r.url.includes('openfoodfacts'))return;
  e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open('ironlog').then(c=>c.put(r,copy));return res})
    .catch(()=>caches.match(r).then(m=>m||Response.error())));
});
