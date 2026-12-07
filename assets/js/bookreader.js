/* Full-screen textbook reader (Le manuel) with real page-turn (StPageFlip, vendored, MIT).
   Whole PDF (p. 1–40): cover [1] alone, then (blank inside-cover|2), 3|4 … 15|16, 17|18 … 39|40 — each lesson's two pages sit together.
   At 100% "Page" fit: flip book (drag the corner / swipe / arrows). Zoomed or "Largeur": static pan view, no flip-drag.
   No fetch: works from file:// and online. */
(function(){
  if(typeof BOOKPAGES==='undefined')return;
  var R,sc,host,stat,no,pct,sel,pf=null,z=1,fit='page',spread=null,lastCur=0,fromPage=false,NW=1241,NH=1595,rt=0;
  var N=BOOKPAGES.length;
  function sv(d){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';}
  var IC={w:sv('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),h:sv('<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M12 7v10M9.5 9.5 12 7l2.5 2.5M9.5 14.5 12 17l2.5-2.5"/>'),
    f:sv('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),one:sv('<rect x="7" y="3" width="10" height="18" rx="1.5"/>'),two:sv('<rect x="2.5" y="4" width="9" height="16" rx="1.2"/><rect x="12.5" y="4" width="9" height="16" rx="1.2"/>')};
  function wide(){return innerWidth>=900&&innerWidth/innerHeight>1.05;}
  function isSpread(){return spread===null?wide():spread&&innerWidth>=600;}
  function pair(i){ // indices shown together in spread mode
    if(!isSpread())return [i];
    if(i<=0)return [0]; if(i>=N-1&&(N-1)%2===1)return [N-1];
    var a=i%2===1?i:i-1;return a+1<N-1||((N-1)%2===0&&a+1<=N-1)?[a,a+1]:[a];
  }
  function label(){var p=pair(cur2()).filter(function(i){return !BOOKPAGES[i].blank;});return p.length>1?'p. '+BOOKPAGES[p[0]].n+'–'+BOOKPAGES[p[1]].n:'p. '+BOOKPAGES[p[0]].n;}
  function cur2(){return Math.max(0,Math.min(N-1,BV));}
  function build(){
    if(R)return;
    var d=document.createElement('div');
    d.innerHTML='<div id="bf-reader" role="dialog" aria-modal="true" aria-label="Le manuel" lang="fr" dir="ltr" data-lenis-prevent>'+
      '<div class="br-bar">'+
        '<div class="br-grp"><button type="button" class="br-close" data-a="close" title="Fermer · إغلاق">✕ <span>Fermer</span></button>'+
        '<b class="br-title">Le manuel <small>p. 1–40</small></b></div>'+
        '<div class="br-grp"><button type="button" data-a="prev" title="Page précédente · السابق">‹</button>'+
        '<select class="br-sel" aria-label="Aller à la page">'+BOOKPAGES.map(function(p,i){return p.blank?'':'<option value="'+i+'">'+(p.cover?'Couverture':'Page '+p.n)+(p.lesson?' · L'+p.lesson.slice(1):'')+'</option>'}).join('')+'</select>'+
        '<span class="br-no"></span><button type="button" data-a="next" title="Page suivante · التالي">›</button></div>'+
        '<div class="br-grp"><button type="button" data-a="one" class="br-txt br-vm" title="Une page · صفحة واحدة">'+IC.one+' <span>1 page</span></button>'+
        '<button type="button" data-a="two" class="br-txt br-vm" title="Deux pages · صفحتان">'+IC.two+' <span>2 pages</span></button>'+
        '<button type="button" data-a="out" title="Zoom − · تصغير">−</button><span class="br-pct">100%</span><button type="button" data-a="in" title="Zoom + · تكبير">+</button>'+
        '<button type="button" data-a="fitw" class="br-txt" title="Ajuster à la largeur · ملء العرض">'+IC.w+' <span>Largeur</span></button>'+
        '<button type="button" data-a="fith" class="br-txt" title="Page entière · الصفحة كاملة">'+IC.h+' <span>Page</span></button>'+
        '<button type="button" data-a="fs" class="br-txt" title="Plein écran · ملء الشاشة">'+IC.f+' <span>Plein écran</span></button></div>'+
      '</div>'+
      '<div class="br-scroll"><div class="br-host"></div><div class="br-static"></div></div>'+
      '<button type="button" class="br-side l" data-a="prev" aria-label="Page précédente">‹</button>'+
      '<button type="button" class="br-side r" data-a="next" aria-label="Page suivante">›</button>'+
      '<div class="br-tip">Tirez le coin de la page pour la tourner</div>'+
    '</div>';
    R=d.firstChild;document.body.appendChild(R);['touchstart','touchmove','touchend','pointerdown','pointerup','mousedown','mouseup','wheel'].forEach(function(t){R.addEventListener(t,function(e){e.stopPropagation();},{passive:true});});
    sc=R.querySelector('.br-scroll');host=R.querySelector('.br-host');stat=R.querySelector('.br-static');
    no=R.querySelector('.br-no');pct=R.querySelector('.br-pct');sel=R.querySelector('.br-sel');
    R.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;e.stopPropagation();act(b.dataset.a);});
    sel.addEventListener('change',function(){go(+sel.value,true);});
    window.addEventListener('resize',function(){if(!open())return;clearTimeout(rt);rt=setTimeout(render2,150);});
    document.addEventListener('keydown',function(e){if(!open())return;var k=e.key;
      if(k==='Escape'&&!document.fullscreenElement){act('close');}
      else if(k==='ArrowRight'||k==='PageDown'){act('next');}else if(k==='ArrowLeft'||k==='PageUp'){act('prev');}
      else if(k==='+'||k==='='){act('in');}else if(k==='-'){act('out');}else return;
      e.preventDefault();e.stopPropagation();},true);
    sc.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();zoomTo(z*(e.deltaY<0?1.1:1/1.1));},{passive:false});
    // static (zoomed) view: drag to pan, pinch to zoom
    var pts={},x0=0,y0=0,sl=0,st=0,pinch=0,pz=1;
    stat.addEventListener('pointerdown',function(e){pts[e.pointerId]=e;var ids=Object.keys(pts);
      if(ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];pinch=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);pz=z;}
      else{x0=e.clientX;y0=e.clientY;sl=sc.scrollLeft;st=sc.scrollTop;try{stat.setPointerCapture(e.pointerId)}catch(_){}}});
    stat.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=e;var ids=Object.keys(pts);
      if(ids.length===2&&pinch){var a=pts[ids[0]],b=pts[ids[1]];zoomTo(pz*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pinch);return;}
      sc.scrollLeft=sl-(e.clientX-x0);sc.scrollTop=st-(e.clientY-y0);});
    function up(e){delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=0;}
    stat.addEventListener('pointerup',up);stat.addEventListener('pointercancel',up);
    // pinch on the flip book also enters zoom
    var fp={},fpd=0;
    host.addEventListener('touchstart',function(e){if(e.touches.length===2){fpd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);}},{passive:true});
    host.addEventListener('touchmove',function(e){if(e.touches.length===2&&fpd){var d2=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(d2/fpd>1.15){fpd=0;zoomTo(1.25);}}},{passive:true});
    document.addEventListener('fullscreenchange',function(){if(open())setTimeout(render2,80);});
  }
  function open(){return R&&R.classList.contains('on');}
  function flipMode(){return z===1&&fit==='page';}
  function area(){return {W:sc.clientWidth-28,H:sc.clientHeight-28};}
  function pageSize(){var a=area(),two=isSpread(),ph=a.H,pw=ph*NW/NH;var maxW=two?a.W/2:a.W;if(pw>maxW){pw=maxW;ph=pw*NH/NW;}return {w:Math.floor(pw),h:Math.floor(ph)};}
  function listOf(){var a=[];BOOKPAGES.forEach(function(p,i){if(isSpread()||!p.blank)a.push(i);});return a;}
  function toL(i){var a=listOf(),k=a.indexOf(i);return k<0?0:k;}
  function killPF(){if(pf){try{pf.destroy();}catch(_){}pf=null;}host.innerHTML='';}
  function mountPF(){
    killPF();var s=pageSize(),two=isSpread();
    host.style.width=(two?s.w*2:Math.floor(s.w*1.5))+'px';host.style.height=s.h+'px';
    var book=document.createElement('div');book.className='br-book';host.appendChild(book);
    var L=listOf();var pages=L.map(function(i){var p=BOOKPAGES[i];var e=document.createElement('div');e.className='br-pg';e.setAttribute('data-density','soft');
      e.innerHTML='<img src="'+p.src+'" alt="Page '+p.n+'" draggable="false"'+(Math.abs(i-BV)>3?' loading="lazy"':'')+'><i class="br-gut"></i>';return e;});
    if(!window.St||!St.PageFlip){ return staticView(); }
    pf=new St.PageFlip(book,{width:s.w,height:s.h,size:'fixed',showCover:true,usePortrait:true,startPage:toL(cur2()),
      drawShadow:true,maxShadowOpacity:0.55,flippingTime:850,mobileScrollSupport:false,clickEventForward:true,useMouseEvents:true,swipeDistance:24,showPageCorners:true,disableFlipByClick:false,autoSize:false});
    pf.loadFromHTML(pages);
    pf.on('flip',function(e){BV=listOf()[e.data]||0;ui();});
    if(pf.getCurrentPageIndex()!==toL(cur2()))try{pf.turnToPage(toL(cur2()));}catch(_){}
  }
  function staticView(){
    killPF();var s=pageSize(),two=isSpread();var a=area();
    var w=fit==='width'?(two?a.W/2:a.W):s.w;w=Math.round(w*z);var h=Math.round(w*NH/NW);
    stat.innerHTML=pair(cur2()).map(function(i){return '<img src="'+BOOKPAGES[i].src+'" alt="Page '+BOOKPAGES[i].n+'" draggable="false" style="width:'+w+'px;height:'+h+'px">';}).join('');
  }
  function render2(){
    if(!R)return;if(!isSpread()&&BOOKPAGES[cur2()].blank)BV=cur2()+1;R.classList.toggle('flip',flipMode());
    if(flipMode()){stat.innerHTML='';mountPF();}else{staticView();}
    ui();
  }
  function ui(){
    var c=cur2();sel.value=String(pair(c).filter(function(i){return !BOOKPAGES[i].blank;})[0]);no.textContent=label();pct.textContent=Math.round(z*100)+'%';
    R.querySelector('.br-side.l').disabled=c<=0;R.querySelector('.br-side.r').disabled=pair(c).slice(-1)[0]>=N-1;
    R.querySelector('[data-a="fitw"]').classList.toggle('on',fit==='width'&&z===1);
    R.querySelector('[data-a="fith"]').classList.toggle('on',fit==='page'&&z===1);
    R.querySelector('[data-a="one"]').classList.toggle('on',!isSpread());R.querySelector('[data-a="two"]').classList.toggle('on',isSpread());
    try{if(typeof bvPaint==='function')bvPaint();}catch(_){}
  }
  function go(i,jump){i=Math.max(0,Math.min(N-1,i));if(!isSpread()&&BOOKPAGES[i].blank)i=i>cur2()?i+1:Math.max(0,i-1);
    if(pf&&flipMode()){ if(jump&&Math.abs(pair(i)[0]-pair(cur2())[0])>2){pf.turnToPage(toL(i));BV=i;ui();} else pf.flip(toL(i)); return; }
    BV=i;sc.scrollTop=0;sc.scrollLeft=0;staticView();ui();}
  function step(d){
    if(pf&&flipMode()){ if(d>0)pf.flipNext('bottom');else pf.flipPrev('bottom'); return; }
    var p=pair(cur2());go(d>0?p[p.length-1]+1:p[0]-1);}
  function zoomTo(nz){nz=Math.max(1,Math.min(4,Math.round(nz*100)/100));if(nz===z)return;
    var cx=(sc.scrollLeft+sc.clientWidth/2)/Math.max(1,sc.scrollWidth),cy=(sc.scrollTop+sc.clientHeight/2)/Math.max(1,sc.scrollHeight);
    var was=flipMode();z=nz;if(was!==flipMode())render2();else{staticView();ui();}
    sc.scrollLeft=cx*sc.scrollWidth-sc.clientWidth/2;sc.scrollTop=cy*sc.scrollHeight-sc.clientHeight/2;}
  function fs(){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);}
    else{var t=document.documentElement,f=t.requestFullscreen||t.webkitRequestFullscreen;if(f)try{var r=f.call(t);r&&r.catch&&r.catch(function(){});}catch(_){}}}
  function act(a){
    if(a==='close')return close();
    if(a==='prev')step(-1);else if(a==='next')step(1);
    else if(a==='in')zoomTo(z*1.25);else if(a==='out')zoomTo(z/1.25);
    else if(a==='fitw'){fit='width';z=1;render2();}
    else if(a==='fith'){fit='page';z=1;render2();}
    else if(a==='one'){spread=false;render2();}else if(a==='two'){spread=true;render2();}
    else if(a==='fs')fs();
  }
  function lessonStart(){var q=(typeof P!=='undefined'&&lastCur!=null)?P[lastCur]:null;if(q&&q.k==='lesson'&&q.n){for(var i=0;i<N;i++)if(BOOKPAGES[i].lesson==='l'+q.n)return i;}return -1;}
  function show(){var ls=lessonStart();if(ls>=0&&!R)BV=ls;else if(ls>=0&&!open())BV=ls;build();R.classList.add('on');document.documentElement.classList.add('bf-reading');z=1;fit='page';requestAnimationFrame(render2);}
  function close(){if(!R)return;R.classList.remove('on');document.documentElement.classList.remove('bf-reading');killPF();
    if(fromPage){fromPage=false;if(typeof P!=='undefined'&&P[cur]&&P[cur].k==='bookview'&&typeof go0==='function')go0();}}
  function go0(){if(typeof window.go==='function')window.go(lastCur&&P[lastCur]&&P[lastCur].k!=='bookview'?lastCur:0);}
  window.bfReaderOpen=function(){fromPage=false;show();};
  window.bfBook=function(){fromPage=false;show();};
  window.bfReaderClose=close;
  window.bfReader={go:go,step:step,act:act,pf:function(){return pf;}};
  var _rr=render;
  render=function(){var p=(typeof P!=='undefined')?P[cur]:null;_rr.apply(this,arguments);
    if(p&&p.k==='bookview'){fromPage=true;show();}else if(p){lastCur=cur;}};
})();
