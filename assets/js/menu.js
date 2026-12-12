/* Site menu (top) + footer/nav spacing — v7 */
(function(){
  'use strict';
  function $(s,r){ return (r||document).querySelector(s); }
  function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function pages(){ try{ return P; }catch(e){ return []; } }
  function lessons(){ try{ return L; }catch(e){ return []; } }
  function idxK(k){ var a=pages(); for(var i=0;i<a.length;i++){ if(a[i].k===k) return i; } return -1; }
  function curI(){ try{ return cur; }catch(e){ return -1; } }

  /* ---------- footer never covers prev/next ---------- */
  function layout(){
    var f=$('.foot'), nav=$('nav'), tb=$('#table');
    if(!nav || !tb) return;
    /* header must never cover the page either (phone header wraps to two rows) */
    var hd=$('header');
    tb.style.top='';
    if(hd){ var hb=Math.ceil(hd.getBoundingClientRect().bottom), tt=tb.getBoundingClientRect().top; if(hb>tt) tb.style.top=(hb+1)+'px'; }
    var fh=0;
    if(f && getComputedStyle(f).display!=='none') fh=Math.ceil(f.getBoundingClientRect().height);
    if(!fh){ nav.style.bottom=''; tb.style.bottom=''; return; }
    var gap=window.innerWidth>=1600?10:8;
    var nh=Math.ceil(nav.getBoundingClientRect().height)||52;
    nav.style.bottom=(fh+gap)+'px';
    tb.style.bottom=(fh+gap+nh+gap)+'px';
  }
  window.blfLayout=layout;

  /* ---------- menu items (from the site's own pages) ---------- */
  function items(){
    var g=[];
    var main=[{ic:'🏫',t:'الصفحة الرئيسية',k:'home'}];
    if(idxK('home')>=0) main.push({ic:'🧩',t:'صندوق الأدوات',k:'home',sel:'.htools'});
    g.push({h:'الرئيسية',a:main});
    var ls=lessons().map(function(l){ return {n:l.n,ic:l.ic,fr:'Leçon '+l.n+' · '+l.t,t:l.ar}; });
    g.push({h:'الدروس',a:ls,lessons:true});
    var act=[];
    if(typeof window.flexOpen==='function') act.push({ic:'📚',t:'حصص Flex',flex:true});
    [['arcade','🃏','صالة الألعاب','Salle de jeux'],['bookview','🔍','متصفح الكتاب','Le livre officiel'],['challenge','🧠','التحدّي الشامل','Challenge Total'],['exam','📝','نموذج امتحان','Examen blanc']].forEach(function(x){
      if(idxK(x[0])>=0) act.push({k:x[0],ic:x[1],t:x[2],fr:x[3]});
    });
    g.push({h:'الأنشطة',a:act});
    var inf=[];
    if(idxK('credits')>=0){
      inf.push({k:'credits',ic:'📄',t:'عن الكتاب',sel:'#about-book'});
      inf.push({k:'credits',ic:'🔗',t:'عن نسخة الكتاب التفاعلي',sel:'#about-site'});
    }
    if(idxK('end')>=0) inf.push({k:'end',ic:'🎉',t:'الخاتمة',fr:'Bravo !'});
    g.push({h:'عن الكتاب',a:inf});
    return g;
  }
  function itemHTML(it){
    var data=it.n?' data-n="'+it.n+'"':(it.flex?' data-flex="1"':' data-k="'+esc(it.k)+'"'+(it.sel?' data-sel="'+esc(it.sel)+'"':''));
    if(it.n) return '<button type="button" class="smi les"'+data+'><i class="sn">'+it.n+'</i><span class="st"><b lang="fr" dir="ltr">'+esc(it.fr)+'</b><small>'+esc(it.t)+'</small></span><span class="si" aria-hidden="true">'+esc(it.ic||'')+'</span></button>';
    return '<button type="button" class="smi"'+data+'><span class="si" aria-hidden="true">'+esc(it.ic)+'</span><span class="st"><b>'+esc(it.t)+'</b>'+(it.fr?'<small lang="fr" dir="ltr">'+esc(it.fr)+'</small>':'')+'</span></button>';
  }
  function build(){
    var pn=$('#sitemenu'); if(pn) return pn;
    pn=document.createElement('div');
    pn.id='sitemenu'; pn.setAttribute('role','dialog'); pn.setAttribute('aria-label','قائمة صفحات الموقع'); pn.setAttribute('aria-modal','false'); pn.hidden=true; pn.dir='rtl';
    var h='<div class="smhead"><b>قائمة صفحات الموقع</b><button type="button" class="smx" aria-label="إغلاق القائمة">✕ إغلاق</button></div>';
    items().forEach(function(g){
      if(!g.a.length) return;
      h+='<section class="smg'+(g.lessons?' smles':'')+'"><h3>'+esc(g.h)+'</h3><div class="smgrid">'+g.a.map(itemHTML).join('')+'</div></section>';
    });
    pn.innerHTML=h;
    var bd=document.createElement('div'); bd.id='smback'; bd.hidden=true;
    document.body.appendChild(bd); document.body.appendChild(pn);
    bd.addEventListener('click', close);
    pn.addEventListener('click', function(e){
      var b=e.target && e.target.closest && e.target.closest('button');
      if(!b) return;
      if(b.classList.contains('smx')){ close(); return; }
      if(b.classList.contains('smi')) pick(b);
    });
    return pn;
  }
  function mark(){
    var pn=$('#sitemenu'); if(!pn) return;
    var p=pages()[curI()]||{};
    pn.querySelectorAll('.smi').forEach(function(b){
      var on=false;
      if(b.dataset.n) on=(p.k==='lesson' && String(p.n)===b.dataset.n);
      else if(b.dataset.k) on=(p.k===b.dataset.k && !b.dataset.sel);
      b.classList.toggle('on',on);
      if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
    });
  }
  function place(){
    var hd=$('header'), pn=$('#sitemenu'), bd=$('#smback');
    var t=hd?Math.round(hd.getBoundingClientRect().bottom):60;
    if(pn){ pn.style.top=(t+6)+'px'; pn.style.maxHeight='calc(100% - '+(t+14)+'px)'; }
    if(bd) bd.style.top=t+'px';
  }
  function open(){
    var pn=build(); mark(); place();
    pn.hidden=false; $('#smback').hidden=false;
    var b=$('#menuBtn'); if(b){ b.setAttribute('aria-expanded','true'); b.classList.add('act'); }
    var c=pn.querySelector('.smi.on')||pn.querySelector('.smi');
    try{ if(c) c.focus({preventScroll:true}); }catch(e){}
    if(c && c.classList.contains('on')){ var r=c.getBoundingClientRect(), pr=pn.getBoundingClientRect(); if(r.bottom>pr.bottom) pn.scrollTop+=r.bottom-pr.bottom+20; }
  }
  function close(){
    var pn=$('#sitemenu'); if(pn) pn.hidden=true;
    var bd=$('#smback'); if(bd) bd.hidden=true;
    var b=$('#menuBtn'); if(b){ b.setAttribute('aria-expanded','false'); b.classList.remove('act'); }
  }
  window.menuToggle=function(){ var pn=$('#sitemenu'); if(pn && !pn.hidden) close(); else open(); };
  window.menuClose=close;

  function scrollToSel(sel){
    var tries=0;
    (function t(){
      var pg=$('#page'), el=pg && pg.querySelector(sel);
      if(el && !pg.classList.contains('fade-out')){
        /* user picked this section from the menu: bring it to the top of the page (correct for 3D/scaled page) */
        for(var k=0;k<4;k++){
          var d=el.getBoundingClientRect().top-pg.getBoundingClientRect().top-12;
          if(Math.abs(d)<3) break;
          var before=pg.scrollTop; pg.scrollTop=Math.max(0,before+d);
          if(pg.scrollTop===before) break;
        }
        return;
      }
      if(++tries<30) setTimeout(t,50);
    })();
  }
  function pick(b){
    close();
    try{ if(typeof window.flexClose==='function') window.flexClose(); }catch(e){}
    if(b.dataset.flex){ if(typeof window.flexOpen==='function') window.flexOpen(); return; }
    if(b.dataset.n){ if(typeof goLesson==='function') goLesson(+b.dataset.n); return; }
    var k=b.dataset.k, i=idxK(k);
    if(i<0) return;
    if(i!==curI()){ if(typeof go==='function') go(i); }
    var pg=$('#page');
    if(b.dataset.sel) setTimeout(function(){ scrollToSel(b.dataset.sel); }, i!==curI()?60:0);
    else if(pg && i===curI()) pg.scrollTop=0;
  }

  function addButton(){
    if($('#menuBtn')) return;
    var hd=$('header'); if(!hd) return;
    var b=document.createElement('button');
    b.type='button'; b.id='menuBtn'; b.className='ib mbtn';
    b.setAttribute('aria-label','قائمة صفحات الموقع'); b.setAttribute('aria-haspopup','dialog'); b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls','sitemenu');
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span class="mlbl">القائمة</span>';
    b.addEventListener('click', function(e){ e.stopPropagation(); window.menuToggle(); });
    hd.insertBefore(b, hd.firstChild);
  }

  window.addEventListener('keydown', function(e){
    var pn=$('#sitemenu');
    if(!pn || pn.hidden) return;
    if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); close(); var b=$('#menuBtn'); try{ b&&b.focus({preventScroll:true}); }catch(x){} return; }
    /* while the menu is open, arrows/space must not flip book pages */
    if(/^(ArrowLeft|ArrowRight|PageUp|PageDown|Home| )$/.test(e.key) && pn.contains(e.target)) e.stopPropagation();
  }, true);
  document.addEventListener('touchend', function(e){
    var pn=$('#sitemenu');
    if(pn && !pn.hidden && e.target && e.target.closest && e.target.closest('#sitemenu')) e.stopPropagation();
  }, true);

  function hookRender(){
    if(typeof render!=='function') return;
    var _r=render;
    render=function(){ _r(); mark(); };
  }

  function init(){
    addButton(); hookRender(); layout();
    window.addEventListener('resize', function(){ layout(); var pn=$('#sitemenu'); if(pn && !pn.hidden) place(); }, {passive:true});
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    window.addEventListener('load', layout);
    setTimeout(layout, 300);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
