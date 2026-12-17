/* Relative-path PWA cache for Bonjour La France — school boards */
var CACHE='blf-board-v25';
var PRECACHE=[
  './privacy.html',
  './privacy.js?v=20261217pv',
  './',
  './index.html',
  './plan.html',
  './manifest.webmanifest',
  './assets/css/base.css?v=8',
  './assets/css/board.css?v=8',
  './assets/css/menu.css?v=8',
  './assets/js/compat.js?v=8',
  './assets/js/slides.js?v=8',
  './assets/js/audiomap.js?v=9',
  './assets/js/app.js?v=10',
  './assets/js/vimg.js?v=8',
  './assets/js/arcade.js?v=8',
  './assets/js/bookview.js?v=9',
  './assets/js/board.js?v=9',
  './assets/js/menu.js?v=8',
  './assets/css/lesson-scroll.css?v=4',
  './assets/css/redesign.css?v=15',
  './assets/js/lesson-scroll.js?v=2',
  './assets/js/bf-audiofix.js?v=5',
  './assets/js/bf-i18n.js?v=3',
  './assets/js/bookhot.js?v=2',
  './assets/js/bf-hotspots.js?v=2',
  './assets/js/bf-shots.js?v=2',
  './assets/js/bf-dlg.js?v=2',
  './assets/vendor/page-flip/page-flip.browser.js',
  './assets/js/bookreader.js?v=7',
  './assets/css/bookreader.css?v=4',
  './assets/js/redesign.js?v=12',
  './assets/vendor/gsap.min.js',
  './assets/vendor/ScrollTrigger.min.js',
  './assets/vendor/lenis.min.js',
  './assets/fonts/LVAr.woff',
  './assets/fonts/LVFr.woff',
  './assets/img/logo.webp',
  './assets/img/cover.webp',
  './assets/img/cover.thumb.webp'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(PRECACHE).catch(function(){}); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.origin!==location.origin) return;
  var path=url.pathname;
  var isAsset=/\/assets\/(book|audio|img|flex-img|sim)\//.test(path);
  if(isAsset){
    e.respondWith(caches.open(CACHE).then(function(c){
      return c.match(req).then(function(hit){
        if(hit) return hit;
        return fetch(req).then(function(res){
          if(res && res.ok) c.put(req, res.clone());
          return res;
        });
      });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function(res){
    if(res && res.ok){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); });
    }
    return res;
  }).catch(function(){ return caches.match(req).then(function(hit){ return hit||caches.match('./index.html'); }); }));
});
