
const SHELL_CACHE='noor-shell-v3';
const AUDIO_CACHE='noor-audio-v3';
const SHELL_URLS=['./','./index.html'];
self.addEventListener('install', (e)=>{
  self.skipWaiting();
  e.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL_URLS).catch(()=>{}) ));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==SHELL_CACHE && k!==AUDIO_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', (e)=>{
  const url=e.request.url;
  const isAudio = url.includes('.mp3') || url.includes('mp3quran.net') || url.includes('quranicaudio.com') || url.includes('islamic.network');
  if(isAudio){
    e.respondWith(
      caches.match(e.request).then(cached=>{
        if(cached) return cached;
        return fetch(e.request).then(res=>{
          if(res && res.status===200){
            const clone=res.clone();
            caches.open(AUDIO_CACHE).then(cache=>cache.put(e.request, clone));
          }
          return res;
        }).catch(()=>cached || new Response('',{status:504}));
      })
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(cached=>{
        if(cached) return cached;
        return fetch(e.request).then(res=>{
          if(res && res.status===200 && e.request.method==='GET' && (url.startsWith(self.location.origin) || e.request.destination==='document')){
            const clone=res.clone();
            caches.open(SHELL_CACHE).then(c=>c.put(e.request, clone));
          }
          return res;
        }).catch(()=>{
          if(e.request.mode==='navigate') return caches.match('./') || caches.match('./index.html');
          return cached;
        });
      })
    );
  }
});
