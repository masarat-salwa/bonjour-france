/* Smartboard playback, fade nav, pinch-zoom, memory caps — no device TTS */
(function(){
  'use strict';

  /* ----- layout + 3D class ----- */
  if(!window.USE3D) document.body.classList.add('no3d');
  if(typeof setVH==='function') setVH();
  window.addEventListener('resize', function(){ if(typeof setVH==='function') setVH(); }, {passive:true});
  if(window.visualViewport) visualViewport.addEventListener('resize', function(){ if(typeof setVH==='function') setVH(); });

  /* ----- audio maps ----- */
  function fold(t){ return String(t||'').replace(/[’‘]/g,"'"); }
  function foldL(t){ return fold(t).toLowerCase(); }
  var femFold={}, maleFold={};
  if(typeof AUDIO_FEMALE!=='undefined'){
    Object.keys(AUDIO_FEMALE).forEach(function(k){ femFold[foldL(k)]=AUDIO_FEMALE[k]; });
  }
  if(typeof AUDIO_MALE!=='undefined'){
    Object.keys(AUDIO_MALE).forEach(function(k){ maleFold[foldL(k)]=AUDIO_MALE[k]; });
  }
  function find(text, g){
    var t=String(text||'').replace(/\s+/g,' ').trim();
    if(!t) return null;
    if(g==='m'){
      if(typeof AUDIO_MALE!=='undefined'){
        if(AUDIO_MALE[t]) return AUDIO_MALE[t];
        if(AUDIO_MALE[fold(t)]) return AUDIO_MALE[fold(t)];
        if(maleFold[foldL(t)]) return maleFold[foldL(t)];
      }
    }
    if(typeof AUDIO_FEMALE==='undefined') return null;
    if(AUDIO_FEMALE[t]) return AUDIO_FEMALE[t];
    if(AUDIO_FEMALE[fold(t)]) return AUDIO_FEMALE[fold(t)];
    if(femFold[foldL(t)]) return femFold[foldL(t)];
    return null;
  }
  function words(t){ return String(t).match(/[A-Za-zÀ-ÿŒœ]+(?:['’\-][A-Za-zÀ-ÿŒœ]+)*|\d+(?:[,.]\d+)?/g)||[]; }
  function plan(text, g){
    var t=String(text||'').replace(/\s+/g,' ').trim();
    var exact=find(t, g);
    if(exact) return {items:[{url:exact,text:t}], absent:[], text:t};
    var parts=t.match(/[^.!?;:]+[.!?;:]?/g)||[];
    var items=[], absent=[], i, j, part, u, ws, wu, chunk, ok;
    for(i=0;i<parts.length;i++){
      part=parts[i].trim();
      if(!words(part).length) continue;
      u=find(part, g);
      if(u){ items.push({url:u,text:part}); continue; }
      ws=words(part); chunk=[]; ok=true;
      for(j=0;j<ws.length;j++){
        wu=find(ws[j], g);
        if(wu) chunk.push({url:wu,text:ws[j]});
        else { absent.push(ws[j]); ok=false; }
      }
      if(ok && chunk.length) items=items.concat(chunk);
    }
    return {items:items, absent:absent, text:t};
  }

  var player=null, sayRun=0, unlocked=false;
  function getPlayer(){ if(!player){ player=new Audio(); player.preload='auto'; } return player; }
  function status(msg){
    var n=document.getElementById('aboard-st');
    if(n) n.textContent=msg;
  }
  window.unlockAudio=function(){
    if(unlocked) return;
    try{
      var a=getPlayer();
      var src=(typeof AUDIO_FEMALE!=='undefined' && (AUDIO_FEMALE['Bonjour !']||AUDIO_FEMALE['Bonjour'])) || 'assets/audio/pack/bc7444869484dd1ed34bfc44.mp3';
      a.muted=true; a.src=src;
      var p=a.play();
      function done(){ try{ a.pause(); a.muted=false; a.removeAttribute('src'); a.load(); }catch(e){} unlocked=true; }
      if(p && p.then) p.then(done).catch(function(){ a.muted=false; });
      else done();
    }catch(e){}
  };
  document.addEventListener('pointerdown', window.unlockAudio, true);
  document.addEventListener('keydown', window.unlockAudio, true);
  document.addEventListener('touchstart', window.unlockAudio, {capture:true, passive:true});

  window.stopSay=function(){
    sayRun++;
    if(player){
      try{ player.pause(); player.onended=null; player.ontimeupdate=null; player.onerror=null; player.removeAttribute('src'); player.load(); }catch(e){}
    }
  };

  window.say=function(text, onend, opt){
    opt=opt||{};
    window.stopSay();
    var run=sayRun;
    var g=opt.g || null;
    var p=plan(text, g);
    if(!p.items.length){
      status('التسجيل غير متوفر لهذه الجملة');
      if(onend) onend();
      return;
    }
    window.unlockAudio();
    var a=getPlayer();
    var i=0, base=0;
    function next(){
      if(run!==sayRun) return;
      if(i>=p.items.length){ status('الصوت جاهز'); if(onend) onend(); return; }
      var item=p.items[i++];
      var itemWords=words(item.text).length;
      var itemBase=base; base+=itemWords;
      a.onended=function(){ if(run===sayRun) setTimeout(next, 80); };
      a.onerror=function(){ if(run===sayRun){ status('تعذر تشغيل مقطع صوتي'); if(onend) onend(); } };
      a.ontimeupdate=function(){
        if(run!==sayRun || !opt.onword) return;
        var d=a.duration;
        if(!isFinite(d) || d<=0) return;
        var k=Math.min(itemWords-1, Math.floor(a.currentTime/d*itemWords));
        opt.onword(itemBase+Math.max(0,k));
      };
      a.onplay=function(){
        status('🔊 قراءة مسجّلة');
        if(opt.onchunk) opt.onchunk(itemBase, item.text);
        if(opt.onword) opt.onword(itemBase);
      };
      a.preload='auto';
      try{ a.playbackRate=(typeof slow!=='undefined' && slow)?0.78:1; }catch(e){}
      a.src=item.url;
      var pr=a.play();
      if(pr && pr.catch) pr.catch(function(){ status('اضغط مرة ثانية لتشغيل الصوت'); });
    }
    next();
  };

  /* audio bar */
  function ensureBar(){
    var exist=document.getElementById('aboard'); if(exist) exist.remove(); return;
    var box=document.createElement('div');
    box.id='aboard'; box.dir='rtl';
    box.innerHTML='<b id="aboard-st">الصوت الفرنسي جاهز بدون أصوات الجهاز</b>'+
      '<button type="button" data-a="pause">إيقاف مؤقت</button>'+
      '<button type="button" data-a="resume">متابعة</button>'+
      '<button type="button" data-a="stop">إيقاف</button>';
    box.addEventListener('click', function(e){
      var k=e.target && e.target.getAttribute('data-a');
      if(k==='pause' && player) player.pause();
      if(k==='resume' && player){ var p=player.play(); if(p&&p.catch) p.catch(function(){}); }
      if(k==='stop') window.stopSay();
    });
    document.body.appendChild(box);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', ensureBar);
  else ensureBar();

  /* ----- fade navigation ----- */
  var _go=window.go;
  window.go=function(i, dir){
    if(typeof P==='undefined' || typeof cur==='undefined') return _go && _go(i, dir);
    i=Math.max(0, Math.min(P.length-1, i));
    if(i===cur) return;
    if(window.stopDlg) stopDlg();
    var d=dir||(i>cur?1:-1);
    if(window.USE3D){ return _go(i, d); }
    cur=i;
    var pg=document.getElementById('page');
    if(!pg){ if(window.render) render(); return; }
    pg.classList.add('fade-out');
    setTimeout(function(){
      if(window.render) render();
      pg.classList.remove('fade-out');
      pg.classList.add('fade-in');
      setTimeout(function(){ pg.classList.remove('fade-in'); }, 280);
    }, 160);
  };

  /* swipe: ignore interactive, larger threshold */
  var tx=null, ty=null;
  document.addEventListener('touchstart', function(e){
    if(!e.touches || !e.touches.length) return;
    tx=e.touches[0].clientX; ty=e.touches[0].clientY;
  }, {passive:true});
  document.addEventListener('touchend', function(e){
    if(tx==null) return;
    var t=e.changedTouches[0];
    var dx=t.clientX-tx, dy=t.clientY-ty; tx=null; ty=null;
    if(Math.abs(dx)<110 || Math.abs(dx)<Math.abs(dy)*1.4) return;
    var root=document.documentElement;
    if(root.classList.contains('bf-gate')||root.classList.contains('bf-livre')||root.classList.contains('bf-sims')||root.classList.contains('bf-reading')) return;
    if(e.target && e.target.closest && e.target.closest('#bf-home,#bf-livre,#bf-sims,#bf-reader,#imSim')) return;
    if(window.P && P[cur] && (P[cur].k==='bookview'||P[cur].k==='arcade')) return;
    if(e.target && e.target.closest && e.target.closest('.chip,.cards,.build,.sv,.svimg,.match,.mem,.stage,input,select,textarea,#aboard,#vdlg,.bview,.bookfull,.agrid,.gbody,#gbox,.arcgo')) return;
    if(dx>0){ if(window.next) next(); } else { if(window.prev) prev(); }
  });

  /* keyboard: arrows / page, not space on fields */
  document.addEventListener('keydown', function(e){
    var tag=(e.target && e.target.tagName)||'';
    if(/^(INPUT|SELECT|TEXTAREA|TEXTAREA)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
    if(e.key==='ArrowLeft' || e.key==='PageDown'){ e.preventDefault(); if(window.next) next(); }
    if(e.key==='ArrowRight' || e.key==='PageUp'){ e.preventDefault(); if(window.prev) prev(); }
    if(e.key==='Home'){ if(window.go) go(0); }
    if(e.key===' ' && !/^(BUTTON|A)$/.test(tag)){ e.preventDefault(); if(window.next) next(); }
    if((e.key==='f'||e.key==='F') && (e.ctrlKey||e.metaKey||e.altKey)) return;
  }, true);

  /* ----- pointer / tap for sentence chips (touch boards) ----- */
  (function(){
    var dragC=null, ghost=null, moved=false, sx=0, sy=0;
    document.addEventListener('pointerdown', function(e){
      var c=e.target && e.target.closest && e.target.closest('.chip');
      if(!c || !c.closest('.build') || c.closest('.build').classList.contains('done')) return;
      dragC=c; moved=false; sx=e.clientX; sy=e.clientY;
      try{ c.setPointerCapture(e.pointerId); }catch(err){}
    });
    document.addEventListener('pointermove', function(e){
      if(!dragC) return;
      var dx=e.clientX-sx, dy=e.clientY-sy;
      if(!moved && Math.abs(dx)+Math.abs(dy)<10) return;
      moved=true;
      if(!ghost){
        ghost=dragC.cloneNode(true);
        ghost.className='chip ghost';
        ghost.style.position='fixed'; ghost.style.zIndex='80'; ghost.style.pointerEvents='none';
        document.body.appendChild(ghost);
        dragC.classList.add('dragging');
      }
      ghost.style.left=(e.clientX-40)+'px'; ghost.style.top=(e.clientY-16)+'px';
    });
    document.addEventListener('pointerup', function(e){
      if(!dragC) return;
      var build=dragC.closest('.build');
      if(moved){
        if(ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
        ghost=null; dragC.classList.remove('dragging');
        var el=document.elementFromPoint(e.clientX, e.clientY);
        var z=el && el.closest && el.closest('.slot,.pool');
        if(z && z.closest('.build')===build){
          var t=el.closest && el.closest('.chip');
          if(t && t!==dragC) z.insertBefore(dragC, t); else z.appendChild(dragC);
          if(window.checkB) checkB(build);
        }
      }
      /* click-to-move already handled in original click listener */
      dragC=null; moved=false;
    }, true);
  })();

  /* ----- slide viewer: unload, cap decode, pinch zoom ----- */
  var _svPre=null;
  function capImg(img, box){
    if(!img || !box) return;
    var dpr=Math.min(window.devicePixelRatio||1, 2);
    var cap=1600/dpr;
    var cw=box.clientWidth||1100;
    var disp=Math.min(cw, 1600);
    var layout=Math.min(cap, disp);
    var scale=layout? (disp/layout):1;
    /* visual scale via CSS on inner, layout stays capped */
    var inner=box.querySelector('.svinner')||img.parentNode;
    if(inner && inner.classList.contains('svinner')){
      /* width already 100% of box; box itself is max 1600. At dpr=2 we shrink the bitmap box. */
      if(dpr>1 && disp>cap){
        img.style.width=cap+'px';
        img.style.maxWidth=cap+'px';
        inner.style.transform='scale('+(disp/cap)+')';
        inner.style.transformOrigin='top center';
        box.style.height=Math.round((img.naturalHeight||1595)*(cap/(img.naturalWidth||1241))*(disp/cap))+'px';
      }
    }
  }
  var _svPaint=window.svPaint;
  window.svPaint=function(v){
    if(!v || typeof SLIDEDATA==='undefined') return _svPaint && _svPaint(v);
    var S=SLIDEDATA[v.getAttribute('data-n')];
    if(!S) return;
    var i=+v.getAttribute('data-i');
    var s=S[i];
    var img=v.querySelector('img');
    var box=v.querySelector('.svimg');
    if(!box.querySelector('.svinner')){
      var wrap=document.createElement('div'); wrap.className='svinner';
      if(img && img.parentNode===box){ box.insertBefore(wrap, img); wrap.appendChild(img); }
    }
    if(!box.querySelector('.svzoom')){
      var z=document.createElement('div'); z.className='svzoom';
      z.innerHTML='<button type="button" data-z="in" aria-label="تكبير">+</button><button type="button" data-z="out" aria-label="تصغير">−</button><button type="button" data-z="reset" aria-label="إعادة">1:1</button>';
      box.appendChild(z);
    }
    if(img && s){
      if(img.getAttribute('src')!==s.img){
        img.removeAttribute('src');
        img.alt='صفحة الكتاب '+((s.book!=null)?s.book:s.p);
        img.width=s.w||1241; img.height=s.h||1595;
        img.decoding='async';
        img.onload=function(){ capImg(img, box); };
        img.src=s.img;
      }
    }
    if(_svPaint) _svPaint(v);
    if(_svPre){ try{ _svPre.onload=null; _svPre.src=''; }catch(e){} _svPre=null; }
    if(!window.LOWMEM && S[i+1]){
      var im=new Image(); im.src=S[i+1].img; _svPre=im;
    }
    /* clear other hidden viewers if any */
    resetZoom(box);
  };

  /* override slideViewer image markup is already in unify; pinch on .svimg */
  function resetZoom(box){
    if(!box) return;
    box._zx=0; box._zy=0; box._zs=1;
    var inner=box.querySelector('.svinner');
    if(inner && !inner.style.width){}
    applyZoom(box);
  }
  function applyZoom(box){
    var inner=box.querySelector('.svinner'); if(!inner) return;
    var z=box._zs||1, x=box._zx||0, y=box._zy||0;
    inner.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
    inner.style.transformOrigin='0 0';
  }
  function bindZoom(box){
    if(box._zoomBound) return; box._zoomBound=1;
    box._zs=1; box._zx=0; box._zy=0;
    var pts={};
    box.addEventListener('pointerdown', function(e){
      if(e.target.closest && e.target.closest('.svzoom')) return;
      pts[e.pointerId]={x:e.clientX,y:e.clientY};
      try{ box.setPointerCapture(e.pointerId); }catch(err){}
    });
    box.addEventListener('pointermove', function(e){
      if(!pts[e.pointerId]) return;
      var ids=Object.keys(pts);
      if(ids.length===2){
        var a=pts[ids[0]], b=pts[ids[1]];
        var ox=a.x-b.x, oy=a.y-b.y, od=Math.sqrt(ox*ox+oy*oy)||1;
        pts[e.pointerId]={x:e.clientX,y:e.clientY};
        a=pts[ids[0]]; b=pts[ids[1]];
        var nx=a.x-b.x, ny=a.y-b.y, nd=Math.sqrt(nx*nx+ny*ny)||1;
        var ns=Math.max(1, Math.min(3.2, (box._zs||1)*(nd/od)));
        box._zs=ns; applyZoom(box); e.preventDefault();
      }else if(ids.length===1 && (box._zs||1)>1.02){
        var p=pts[e.pointerId];
        box._zx=(box._zx||0)+(e.clientX-p.x);
        box._zy=(box._zy||0)+(e.clientY-p.y);
        pts[e.pointerId]={x:e.clientX,y:e.clientY};
        applyZoom(box);
      }
    });
    function up(e){ delete pts[e.pointerId]; }
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    box.addEventListener('dblclick', function(){ resetZoom(box); });
    box.addEventListener('click', function(e){
      var b=e.target.closest && e.target.closest('.svzoom button');
      if(!b) return;
      var k=b.getAttribute('data-z');
      if(k==='in') box._zs=Math.min(3.2, (box._zs||1)*1.25);
      if(k==='out') box._zs=Math.max(1, (box._zs||1)/1.25);
      if(k==='reset'){ resetZoom(box); return; }
      if(box._zs===1){ box._zx=0; box._zy=0; }
      applyZoom(box);
    });
    box.addEventListener('wheel', function(e){
      if(!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      box._zs=Math.max(1, Math.min(3.2, (box._zs||1)*(e.deltaY>0?0.9:1.1)));
      if(box._zs===1){ box._zx=0; box._zy=0; }
      applyZoom(box);
    }, {passive:false});
  }
  document.addEventListener('click', function(e){
    /* bind whenever a viewer is present */
    var box=e.target && e.target.closest && e.target.closest('.svimg');
    if(box) bindZoom(box);
  }, true);

  var _r = window.render;
  window.render=function(){
    if(_r) _r();
    document.querySelectorAll('.svimg').forEach(bindZoom);
    /* use thumbs on home lesson grid to save RAM */
    document.querySelectorAll('.lp img, .lgrid2 img').forEach(function(im){
      var s=im.getAttribute('src')||'';
      if(/scenes\/\d+\.webp$/.test(s) && s.indexOf('.thumb')<0){
        im.setAttribute('src', s.replace(/\.webp$/,'')+'.thumb.webp');
        im.setAttribute('loading','lazy');
      }
    });
    /* credits attribution */
    var cred=document.querySelector('#page .credits');
    if(cred && !cred.querySelector('.attr')){
      var d=document.createElement('div');
      d.className='attr';
      d.innerHTML='<b>أصوات الكتاب</b><div>الصوت النسائي (السرد، نورة، ماري، والمفردات): <span lang="fr" dir="ltr">Piper fr_FR-siwis-medium</span> — رخصة <bdi dir="ltr">CC BY 4.0</bdi>، من قاعدة بيانات SIWIS (جامعة إدنبرة). الناشر: rhasspy / Michael Hansen.</div><div>الصوت الرجالي (أحمد، الموظف، السائق، النادل…): <span lang="fr" dir="ltr">Microsoft Neural fr-FR-HenriNeural</span>.</div><small>Yamagishi, J.; Honnet, P.-E.; Garner, P.; Lazaridis, A. (2017). The SIWIS French Speech Synthesis Database. University of Edinburgh. <a href="https://doi.org/10.7488/ds/1705" rel="noopener" target="_blank">doi:10.7488/ds/1705</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" target="_blank">CC BY 4.0</a></small>';
      cred.appendChild(d);
    }
    if(typeof vNotice==='function') vNotice();
  };

  /* voice notice — no install, no device picker */
  window.vNotice=function(){
    var ns=document.querySelectorAll('.vnote');
    if(!ns.length) return;
    var h='🎙️ الصوت مضمّن في الكتاب: صوت نسائي للسرد وللبنات، وصوت رجالي لأحمد والموظفين. ما تحتاج تثبّت شيئاً على الجهاز.';
    ns.forEach(function(n){ n.innerHTML=h; });
  };
  window.vOpen=function(){
    var d=document.getElementById('vdlg');
    if(!d){ d=document.createElement('div'); d.id='vdlg'; document.body.appendChild(d); }
    d.innerHTML='<div class="vbox"><h3>🎙️ أصوات الكتاب</h3><p>التسجيلات جاهزة داخل الملف. صوت نسائي (Piper SIWIS) للسرد وللبنات، وصوت رجالي لأحمد والموظف والسائق والنادل.</p><p class="note">ما في حاجة لتثبيت أصوات على الجهاز أو تغيير إعداداته.</p><button class="big" type="button" onclick="this.closest(\'#vdlg\').remove()">تم ✓</button></div>';
  };
  window.vSettings=function(){ return ''; };

  /* mute original loadVoices filling #vsel */
  var _lv=window.loadVoices;
  window.loadVoices=function(){ /* device voices unused */ };
  window.setVoice=function(){ /* no-op */ };

  /* fullscreen */
  window.toggleFS=function(){
    var el=document.documentElement;
    var cur=document.fullscreenElement||document.webkitFullscreenElement;
    try{
      if(!cur){
        var fn=el.requestFullscreen||el.webkitRequestFullscreen;
        if(fn) fn.call(el);
      }else{
        var ex=document.exitFullscreen||document.webkitExitFullscreen;
        if(ex) ex.call(document);
      }
    }catch(e){}
  };

  /* header: fullscreen + voice help opens vOpen, home button */
  function hookHeader(){
    document.querySelectorAll('header button[onclick="go(1)"]').forEach(function(b){
      b.setAttribute('onclick','go(0)'); b.setAttribute('data-tip','الرئيسية');
    });
    var help=document.querySelector('header [aria-label="مساعدة الصوت"], header button[onclick*="vhelp"]');
    if(help){ help.setAttribute('onclick','vOpen()'); help.setAttribute('data-tip','عن الصوت'); }
    var wrap=document.querySelector('header .vwrap');
    if(wrap){ wrap.addEventListener('click', function(){ vOpen(); }); wrap.setAttribute('data-tip','عن الصوت'); }
    if(!document.getElementById('fsBtn')){
      var tools=document.querySelector('header .tools');
      if(tools){
        var b=document.createElement('button');
        b.id='fsBtn'; b.className='ib fs'; b.setAttribute('aria-label','ملء الشاشة'); b.setAttribute('data-tip','ملء الشاشة');
        b.innerHTML='<svg viewBox="0 0 24 24"><path d="M7 3H3v4M17 3h4v4M7 21H3v-4M21 17v4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
        b.onclick=function(){ toggleFS(); };
        var stars=document.getElementById('stars');
        if(stars) tools.insertBefore(b, stars); else tools.appendChild(b);
      }
    }
    var vh=document.getElementById('vhelp');
    if(vh) vh.classList.add('hide','device-install');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', hookHeader);
  else hookHeader();


  /* ----- Flex lessons (lazy) + simulation overlay ----- */
  var _flexInner=null, _flexWait=null;
  function _loadEl(tag, attrs){
    return new Promise(function(res,rej){
      var el=document.createElement(tag);
      Object.keys(attrs).forEach(function(k){ el.setAttribute(k, attrs[k]); });
      el.onload=res; el.onerror=rej;
      document.head.appendChild(el);
    });
  }
  window.flexOpen=function(){
    function go(){ if(typeof _flexInner==='function') _flexInner(); }
    if(_flexInner){ go(); return; }
    if(_flexWait){ _flexWait.then(go); return; }
    if(!document.querySelector('link[href="assets/css/flex.css"]')){
      var l=document.createElement('link'); l.rel='stylesheet'; l.href='assets/css/flex.css'; document.head.appendChild(l);
    }
    _flexWait=_loadEl('script',{src:'assets/js/flexdata.js'}).then(function(){
      return _loadEl('script',{src:'assets/js/flex.js'});
    }).then(function(){
      _flexInner=window.flexOpen;
      window.flexOpen=function(){ if(typeof _flexInner==='function') _flexInner(); };
      go();
    }).catch(function(err){ _flexWait=null; if(window.console) console.warn(err); });
  };

  function genderWho(who){
    var w=String(who||'');
    if(/^(Ahmad|Ahmed|Julien|L['’]agent|Le voyageur|Le chauffeur|Le serveur|Le réceptionniste|Le passant|Monsieur)\b/i.test(w)) return 'm';
    if(/^(Noura|Marie|L['’]employée|La réceptionniste|La voyageuse|La cliente|Madame|Mademoiselle|Toi)\b/i.test(w)) return 'f';
    return 'f';
  }
  window.simSay=function(text, who){
    if(typeof window.unlockAudio==='function') window.unlockAudio();
    if(typeof window.say==='function') window.say(text, null, {g:genderWho(who)});
  };
  window.simStop=function(){ if(typeof window.stopSay==='function') window.stopSay(); };
  window.openSim=function(n){
    n=+n;
    if(!n||n<1||n>12) return;
    if(typeof window.unlockAudio==='function') window.unlockAudio();
    if(typeof window.stopSay==='function') window.stopSay();
    var box=document.getElementById('imSim');
    if(!box){
      box=document.createElement('div');
      box.id='imSim';
      box.innerHTML='<div class="imbar"><b>Simulation</b><button type="button" id="imSimX" aria-label="Fermer · إغلاق">✕ Fermer</button></div><iframe id="imSimF" title="Simulation" allow="autoplay"></iframe>';
      document.body.appendChild(box);
      document.getElementById('imSimX').onclick=function(){
        try{ window.simStop(); }catch(e){}
        var f=document.getElementById('imSimF');
        if(f) f.src='about:blank';
        box.classList.remove('on');
        box.style.display='none';
      };
    }
    document.getElementById('imSimF').src='assets/sim/l'+n+'/index.html';
    box.style.display='flex';
    box.classList.add('on');
  };

  /* PWA */
  if('serviceWorker' in navigator && location.protocol!=='file:'){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }

  setTimeout(function(){
    hookHeader();
    ensureBar();
    document.querySelectorAll('.svimg').forEach(bindZoom);
    document.querySelectorAll('.lp img, .lgrid2 img').forEach(function(im){
      var s=im.getAttribute('src')||'';
      if(/scenes\/\d+\.webp$/.test(s) && s.indexOf('.thumb')<0){
        im.setAttribute('src', s.replace(/\.webp$/,'')+'.thumb.webp');
        im.setAttribute('loading','lazy');
      }
    });
    if(typeof vNotice==='function') vNotice();
  }, 0);
})();

  /* v5 compact tab bar + karaoke follows the scene */
  (function(){
    if(typeof tabGo!=='function') return;
    var _tg=tabGo;
    window.tabGo=function(b){
      var tb=b&&b.closest&&b.closest('.tabs');
      if(tb&&b.classList.contains('on')&&tb.classList.contains('mini')){ tb.classList.remove('mini'); return; }
      _tg(b);
      if(tb){
        tb.classList.add('mini');
        tb.querySelectorAll('button').forEach(function(x){
          x.setAttribute('aria-label',(x.textContent||'').replace(/\s+/g,' ').trim());
          x.title=x.getAttribute('aria-label');
          x.setAttribute('aria-selected', x===b ? 'true':'false');
        });
      }
      var pg=b&&b.closest&&b.closest('.page');
      var tp=pg&&pg.querySelector('.tp:not(.hide)');
      if(pg&&tp&&tb){
        var y=tp.getBoundingClientRect().top-pg.getBoundingClientRect().top+pg.scrollTop-tb.offsetHeight-6;
        if(pg.scrollTop>y) pg.scrollTop=Math.max(0,y);
      }
    };
  })();

