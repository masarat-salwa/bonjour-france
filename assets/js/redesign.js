/* Redesign shell. Does not replace say()/audiomap/vimg/flex/bookview. */
(function(){
  const FILM=90.833;
  const LESSONS=[
    {n:1,t:"Bienvenue"},{n:2,t:"Salut"},{n:3,t:"À l'aéroport"},{n:4,t:"Dans un taxi"},
    {n:5,t:"À l'hôtel"},{n:6,t:"Dans un café"},{n:7,t:"Au restaurant"},{n:8,t:"C'est où ?"},
    {n:9,t:"Se déplacer"},{n:10,t:"Visiter Paris"},{n:11,t:"Activités de révision"},{n:12,t:"Projet"}
  ];
  const STATIONS=[
    {from:0.2,to:3.6,n:1,t:"Bienvenue"},
    {from:9.3,to:13.6,n:3,t:"À l'aéroport"},
    {from:17.2,to:19.95,n:4,t:"Dans un taxi"}
  ];
  const CAPS=[
    {from:0,to:3.2,k:"Leçon 1 · Bienvenue",h:"Ahmad et Noura arrivent à Paris."},
    {from:3.2,to:6,k:"Le voyage commence",h:"Direction l'aéroport !"},
    {from:6,to:9,k:"Le hall d'arrivée",h:"Le hall d'arrivée"},
    {from:9,to:13.2,k:"Leçon 3 · À l'aéroport",h:"Votre passeport, s'il vous plaît."},
    {from:13.2,to:17,k:"Après le contrôle",h:"Ahmad quitte l'aéroport."},
    {from:17,to:19.9,k:"Leçon 4 · Dans un taxi",h:"Bonjour Monsieur, vous êtes libre ?"}
  ];

  function $(id){return document.getElementById(id)}
  function inShell(){
    const r=document.documentElement;
    return r.classList.contains('bf-gate')||r.classList.contains('bf-livre')||r.classList.contains('bf-sims');
  }
  function mode(m){
    const r=document.documentElement;
    r.classList.remove('bf-gate','bf-livre','bf-sims','bf-app');
    r.classList.add(m);
    if(m==='bf-livre') startJourney();
    if(m!=='bf-livre') stopJourney();
    window.scrollTo(0,0);
    const home=$('bf-home'), sims=$('bf-sims');
    if(home) home.scrollTop=0;
    if(sims) sims.scrollTop=0;
  }
  let hashQuiet=false;
  function routeHash(m){
    if(m==='bf-livre') return '#livre';
    if(m==='bf-sims') return '#sims';
    return '';
  }
  function setRoute(m, fromHist){
    mode(m);
    if(fromHist || hashQuiet) return;
    const h=routeHash(m);
    const url=location.pathname+location.search+h;
    const now=location.pathname+location.search+location.hash;
    if(url===now || (!h && !location.hash)) return;
    try{ history.pushState({bf:m}, '', url); }catch(e){}
  }
  function applyRoute(h){
    h=String(h==null?location.hash:h).replace(/^#/,'').toLowerCase();
    hashQuiet=true;
    try{
      if(h==='livre'||h==='voyage') mode('bf-livre');
      else if(h==='sims'||h==='simulations') mode('bf-sims');
      else if(h==='manuel'||h==='book'){ mode('bf-gate'); setTimeout(function(){ if(typeof window.bfBook==='function') window.bfBook(); },0); }
      else if(h==='flex'){ mode('bf-gate'); setTimeout(function(){ if(typeof window.bfFlex==='function') window.bfFlex(); },0); }
      else if(/^(lecon|leçon|lesson)-?(\d+)$/i.test(h)){ const n=+RegExp.$2; if(n) window.bfLesson(n); else mode('bf-gate'); }
      else mode('bf-gate');
    } finally { hashQuiet=false; }
  }
  window.bfHome=function(fromHist){ setRoute('bf-gate', fromHist===true); };
  window.bfLivre=function(fromHist){ setRoute('bf-livre', fromHist===true); };
  window.bfSims=function(fromHist){ setRoute('bf-sims', fromHist===true); };
  window.bfLesson=function(n){
    window._bfAllowApp=true;
    mode('bf-app');
    if(typeof goLesson==='function') goLesson(n);
    else if(typeof go==='function' && window.LS) go(LS[n]);
    window._bfAllowApp=false;
  };
  window.bfBook=function(){
    if(typeof window.bfReaderOpen==='function'){ window.bfReaderOpen(); return; }
    let n=0, t=setInterval(function(){
      n++;
      if(typeof window.bfReaderOpen==='function'){ clearInterval(t); window.bfReaderOpen(); }
      else if(n>40){ clearInterval(t); }
    }, 50);
  };
  window.bfAbout=function(){
    window._bfAllowApp=true;
    mode('bf-app');
    if(typeof goK==='function') goK('credits');
    window._bfAllowApp=false;
  };
  window.bfFlex=function(){
    if(typeof flexOpen==='function') flexOpen();
  };
  window.bfToggleAr=function(btn){
    if(typeof tgl==='function') tgl('showAr', btn);
    else {
      document.body.classList.toggle('showAr');
      btn && btn.classList.toggle('act');
    }
    syncArBtns();
  };
  function syncArBtns(){
    const on=document.body.classList.contains('showAr');
    document.querySelectorAll('[data-bf-ar]').forEach(b=>b.classList.toggle('act', on));
  }

  /* Wrap go() so the shell never falls through to the legacy book UI.
     go(0) returns to the new home. next/prev/swipes while the shell is up are ignored. */
  function wrapGo(){
    if(typeof window.go!=='function') return;
    if(window.go._bfShell) return;
    const _go=window.go;
    const wrapped=function(i,dir){
      if(i===0 || i==='0'){ bfHome(); return; }
      if(inShell() && !window._bfAllowApp) return;
      mode('bf-app');
      return _go.apply(this, arguments);
    };
    wrapped._bfShell=true;
    window.go=wrapped;
  }
  function wrapNav(){ wrapGo(); }

  /* ---- journey: ScrollTrigger scrub; Lenis on desktop only; tap-to-play if reduced-motion ---- */
  let journeyReady=false, lenis=null, st=null, reduce=false, tickId=0, tickerFn=null, filmBlob=null;
  function filmSrc(){
    const save=navigator.connection && navigator.connection.saveData;
    const mobile=matchMedia('(max-width:900px)').matches;
    const small=matchMedia('(max-width:320px)').matches;
    const lowMem=navigator.deviceMemory && navigator.deviceMemory<=2;
    if(small || lowMem || save) return 'assets/film/film-720.mp4';
    if(mobile) return 'assets/film/film-1080.mp4';
    return 'assets/film/film-1600.mp4';
  }
  function bindFilmFallback(video){
    if(!video || video._bfFilmFb) return; video._bfFilmFb=1;
    video.addEventListener('error', function(){
      const cur=(video.getAttribute('data-src')||'');
      const next=cur.indexOf('film-1600')>=0?'assets/film/film-1080.mp4':cur.indexOf('film-1080')>=0?'assets/film/film-720.mp4':null;
      if(!next) return;
      video.setAttribute('data-src', next); video.src=next; video.load();
    });
  }
  function simpleFilm(){
    /* never replace the scroll journey with a plain video: reduced-motion only softens (no Lenis smoothing), scrolling still scrubs */
    return false;
  }
  function lowPower(){
    return !!(navigator.connection && navigator.connection.saveData)
      || (navigator.deviceMemory && navigator.deviceMemory<=4)
      || (navigator.hardwareConcurrency && navigator.hardwareConcurrency<=4);
  }
  function assignFilm(video, src){
    bindFilmFallback(video);
    if(video.getAttribute('data-src')===src && video.getAttribute('src')) return;
    video.setAttribute('data-src', src);
    const http=/^https?:$/.test(location.protocol);
    if(http && !video._bfBlobTried){
      video._bfBlobTried=1;
      fetch(src).then(function(r){return r.ok?r.blob():Promise.reject();}).then(function(b){
        if(filmBlob) try{ URL.revokeObjectURL(filmBlob); }catch(e){}
        filmBlob=URL.createObjectURL(b);
        if(video.getAttribute('data-src')===src){ video.src=filmBlob; video.load(); }
      }).catch(function(){ video.src=src; video.load(); });
      /* watchdog: if the blob never becomes seekable (iOS memory, slow net), fall back to the direct file URL */
      setTimeout(function(){ if(video.readyState<2 && video.getAttribute('data-src')===src){ video.src=src; video.load(); } }, 12000);
      return;
    }
    video.src=src; video.load();
  }
  function setProg(p){
    const el=$('bf-prog'); if(!el) return;
    el.style.setProperty('--p', (p*100)+'%');
  }
  function captions(t){
    document.querySelectorAll('.bf-cap').forEach(function(c){
      const a=+c.dataset.from, b=+c.dataset.to;
      c.classList.toggle('on', t>=a && t<b);
    });
    let lesson=0;
    document.querySelectorAll('.bf-station').forEach(function(c){
      const a=+c.dataset.from, b=+c.dataset.to;
      const on=t>=a && t<b;
      c.classList.toggle('on', on);
      if(on){
        const m=(c.getAttribute('onclick')||'').match(/bfLesson\((\d+)\)/);
        if(m) lesson=+m[1];
      }
    });
    document.querySelectorAll('.bf-stations button').forEach(function(b){
      b.classList.toggle('on', lesson && +b.dataset.n===lesson);
    });
  }
  function startJourney(){
    const video=$('bf-film');
    if(!video) return;
    const r=document.documentElement;
    reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const simple=simpleFilm();
    const mobile=matchMedia('(max-width:900px)').matches;
    r.classList.toggle('bf-simple-film', simple);
    video.setAttribute('playsinline',''); video.setAttribute('webkit-playsinline','');
    video.muted=true;
    video.preload=simple?'metadata':'auto';
    assignFilm(video, filmSrc());
    if(simple){
      stopJourney(true);
      try{ video.pause(); video.controls=true; }catch(e){}
      return;
    }
    try{ video.controls=false; video.pause(); }catch(e){}
    if(journeyReady){ if(st) st.refresh(); return; }
    if(!window.gsap || !window.ScrollTrigger){
      fallbackScrub(video);
      journeyReady=true;
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const useLenis=!mobile && !reduce && !lowPower() && window.Lenis;
    if(useLenis){
      lenis=new Lenis({duration:1.05, smoothWheel:true, syncTouch:false});
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn=function(t){ if(lenis) lenis.raf(t*1000); };
      gsap.ticker.add(tickerFn);
    }
    let target=0, seeking=false, last=-1, seekT=0;
    st=ScrollTrigger.create({
      trigger:'#bf-track', start:'top top', end:'bottom bottom',
      onUpdate:function(s){
        target=s.progress;
        setProg(s.progress);
        const hint=$('bf-hint'); if(hint) hint.style.opacity=s.progress>0.03?0:1;
      }
    });
    function tick(){
      tickId=0;
      if(!document.documentElement.classList.contains('bf-livre') || document.documentElement.classList.contains('bf-simple-film')) return;
      const t=target*FILM;
      captions(t);
      const now=performance.now();
      if(video.readyState>=2 && !seeking && now-seekT>=80){
        const want=Math.max(0, Math.min(FILM-0.04, t));
        if(last<0 || Math.abs(want-last)>=0.15){
          seeking=true; last=want; seekT=now;
          try{ video.currentTime=want; }catch(e){ seeking=false; }
        }
      }
      tickId=requestAnimationFrame(tick);
    }
    if(!video._bfSeeked){
      video._bfSeeked=1;
      video.addEventListener('seeked', function(){ seeking=false; });
    }
    journeyReady=true;
    try{ video.pause(); }catch(e){}
    tickId=requestAnimationFrame(tick);
  }
  function stopJourney(keepSimple){
    const v=$('bf-film'); if(v) try{ v.pause(); }catch(e){}
    if(tickId){ cancelAnimationFrame(tickId); tickId=0; }
    if(lenis){ try{ lenis.destroy(); }catch(e){} lenis=null; }
    if(st){ try{ st.kill(); }catch(e){} st=null; }
    if(tickerFn && window.gsap){ try{ gsap.ticker.remove(tickerFn); }catch(e){} tickerFn=null; }
    journeyReady=false;
    const r=document.documentElement;
    r.classList.remove('lenis','lenis-smooth','lenis-scrolling','lenis-stopped');
    if(!keepSimple) r.classList.remove('bf-simple-film');
  }
  function fallbackScrub(video){
    if(video._bfFallback) return; video._bfFallback=1;
    let seeking=false, last=-1, raf=0, seekT=0;
    window.addEventListener('scroll', function(){
      if(!document.documentElement.classList.contains('bf-livre') || document.documentElement.classList.contains('bf-simple-film')) return;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=0;
        const el=$('bf-track'); if(!el) return;
        const max=el.offsetHeight-innerHeight;
        const p=Math.max(0, Math.min(1, -el.getBoundingClientRect().top/Math.max(1,max)));
        setProg(p);
        const t=p*FILM;
        captions(t);
        const now=performance.now();
        if(video.readyState>=2 && !seeking && now-seekT>=80){
          const want=Math.max(0, Math.min(FILM-0.04, t));
          if(last<0 || Math.abs(want-last)>=0.15){
            seeking=true; last=want; seekT=now;
            try{ video.currentTime=want; }catch(e){ seeking=false; }
          }
        }
      });
    }, {passive:true});
    video.addEventListener('seeked', function(){ seeking=false; });
  }

  function build(){
    wrapNav();
    const rail=$('bf-all-stations');
    if(rail && !rail.dataset.ready){
      rail.dataset.ready='1';
      LESSONS.forEach(l=>{
        const b=document.createElement('button');
        b.type='button';
        b.dataset.n=l.n;
        b.textContent=l.n+'. '+l.t;
        b.onclick=()=>bfLesson(l.n);
        rail.appendChild(b);
      });
    }
    const grid=$('bf-sim-grid');
    if(grid && !grid.dataset.ready){
      grid.dataset.ready='1';
      LESSONS.forEach(l=>{
        const b=document.createElement('button');
        b.type='button'; b.className='bf-scard';
        b.innerHTML='<img src="assets/img/scenes/'+l.n+'.thumb.webp" alt="" loading="lazy" decoding="async"><span class="shade"></span><span class="lab"><i>Leçon '+l.n+'</i><b>'+l.t+'</b></span>';
        b.onclick=()=>{ if(typeof openSim==='function') openSim(l.n); };
        grid.appendChild(b);
      });
    }

    document.querySelectorAll('[data-bf-ar]').forEach(b=>{
      if(document.body.classList.contains('showAr')) b.classList.add('act');
    });
    document.querySelectorAll('img').forEach(function(img){
      if(!img.hasAttribute('decoding')) img.decoding='async';
      if(img.hasAttribute('loading')) return;
      if(img.closest('#bf-home .bg, .bf-brand, .bf-top, footer')) img.loading='eager';
      else img.loading='lazy';
    });
    /* hide original first-page flash once scripts are ready */
    if(!window._bfRouteBound){
      window._bfRouteBound=1;
      window.addEventListener('popstate', function(){ applyRoute(location.hash); });
      window.addEventListener('pageshow', function(){
        wrapGo();
        if(location.hash) applyRoute(location.hash);
        else if(!inShell() && !document.documentElement.classList.contains('bf-app')) bfHome(true);
      });
      document.addEventListener('touchstart', wrapGo, true);
      document.addEventListener('keydown', function(e){
        if(!inShell() || document.documentElement.classList.contains('bf-reading')) return;
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='PageDown'||e.key==='PageUp'||e.key===' '){
          e.preventDefault(); e.stopImmediatePropagation();
        }
      }, true);
    }
    if(location.hash) applyRoute(location.hash);
    else if(!document.documentElement.classList.contains('bf-app') &&
            !document.documentElement.classList.contains('bf-livre') &&
            !document.documentElement.classList.contains('bf-sims')){
      mode('bf-gate');
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  window.addEventListener('load', wrapNav);
})();
