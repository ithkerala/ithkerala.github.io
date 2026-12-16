/* ITH — only receives files shared from other apps (WhatsApp etc). Does not cache the site. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method==='POST'&&u.pathname.endsWith('/share-in')){e.respondWith((async()=>{
  try{const f=await e.request.formData(),c=await caches.open('ith-share');let i=0;const st=Date.now();
   for(const x of f.getAll('files')){if(!x||typeof x==='string'||!x.size)continue;i++;
    await c.put('./shared/'+st+'-'+i,new Response(x,{headers:{'content-type':x.type||'application/octet-stream','x-name':encodeURIComponent(x.name||('file-'+i))}}))}
   const t=[f.get('title'),f.get('text'),f.get('url')].filter(v=>v&&typeof v==='string').join('\n').trim();
   if(t){i++;await c.put('./shared/'+st+'-'+i,new Response(new Blob([t],{type:'text/plain'}),{headers:{'content-type':'text/plain','x-name':encodeURIComponent('WhatsApp സന്ദേശം '+new Date().toISOString().slice(0,16).replace('T',' ').replace(':','-')+'.txt')}}))}
  }catch(_){}
  return Response.redirect(new URL('./?shared=1#official',self.registration.scope).href,303)})())}
});
