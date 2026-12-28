/* privacy notice: footer line + clear-my-progress on privacy.html (only this site's own keys) */
(function(){
  var S=document.currentScript;
  var ROOT=S?S.src.replace(/privacy\.js.*$/,''):'./';
  var LINE="الخصوصية: الموقع لا يطلب بريداً ولا يرسل أي بيانات؛ الاسم الذي يُكتب على الشهادة (اختياري) والتقدّم يُحفظان على جهازك فقط.";
  function rel(u){ try{ var a=document.createElement('a'); a.href=u; return a.href; }catch(e){ return u; } }
  var TARGET=rel(ROOT+'privacy.html');
  function mk(){
    var d=document.createElement('div');
    d.className='pv-line'; d.setAttribute('dir','rtl'); d.setAttribute('lang','ar');
    d.style.cssText='flex:0 0 100%;flex-basis:100%;width:100%;max-width:100%;box-sizing:border-box;text-align:center;font-size:13px;line-height:1.9;padding:6px 12px 8px;margin:4px 0 0;white-space:normal;opacity:.95';
    var a=document.createElement('a'); a.href=TARGET; a.textContent=LINE;
    a.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:3px;display:inline-block;max-width:100%;white-space:normal';
    d.appendChild(a);
    if(!document.getElementById('pv-style')){ var st=document.createElement('style'); st.id='pv-style'; st.textContent='@media (max-width:760px){.pv-line{padding-bottom:62px !important}}'
      +'.pv-line.pv-sim{position:fixed !important;left:6px !important;right:6px !important;top:54px !important;bottom:auto !important;width:auto !important;max-width:none !important;margin:0 !important;padding:3px 10px !important;border-radius:10px;font-size:12px !important;line-height:1.5 !important;color:#f3f6fc !important;background:rgba(12,28,52,.88) !important;opacity:1 !important;z-index:2147482000 !important;pointer-events:none}'
      +'.pv-line.pv-sim a{pointer-events:auto;color:#f3f6fc !important}'
      +'@media (max-width:760px){.pv-line.pv-sim{font-size:11px !important}}'
      +'@media (min-width:761px){.pv-line.pv-sim{left:auto !important;right:12px !important;top:58px !important;bottom:auto !important;width:auto !important;max-width:46vw !important;border-radius:10px;padding:3px 12px !important}}'
      +'@media (max-width:900px){html.bf-livre:not(.bf-simple-film) .bf-station{top:150px !important}}'
      +'.pv-line.pv-livre{position:fixed !important;left:8px !important;right:8px !important;top:97px !important;bottom:auto !important;width:auto !important;margin:0 !important;padding:3px 10px !important;font-size:12px !important;line-height:1.5 !important;color:#f3f6fc !important;background:rgba(12,28,52,.86) !important;border-radius:10px;opacity:1 !important;z-index:60 !important}'; (document.head||document.documentElement).appendChild(st); }
    return d;
  }
  function visible(el){ if(!el || !(el.offsetWidth||el.offsetHeight||el.getClientRects().length)) return false;
    if(el.getClientRects().length===0 || getComputedStyle(el).visibility==='hidden') return false;
    var r=el.getBoundingClientRect();
    if(r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth) return true;
    var x=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)), y=Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,20)));
    var top=document.elementFromPoint(x,y);
    return !top || top===el || el.contains(top) || top.contains(el); }
  function pick(){
    var all=Array.prototype.slice.call(document.querySelectorAll('footer, .bf-credit, .bf-cred'));
    var cand=all.filter(function(f){ return !f.classList.contains('pv-foot') && !f.closest('.pv-line') && visible(f) && !f.closest('[hidden]'); });
    var cred=cand.filter(function(f){ return /بروج|المديرة|مديرة/.test(f.textContent||''); });
    if(cred.length) return cred[cred.length-1];
    if(cand.length) return cand[cand.length-1];
    return null;
  }
  function place(){
    if(document.body && document.body.classList.contains('pv-page')) return;
    var lines=document.querySelectorAll('.pv-line');
    var isSim=/\/assets\/sim\/l\d+\//.test(location.pathname);
    var isLivrePhone=document.documentElement.classList.contains('bf-livre') && window.innerWidth<=900;
    if(isSim || isLivrePhone){
      var cls=isSim?'pv-line pv-sim':'pv-line pv-livre';
      if(lines.length===1 && lines[0].parentNode===document.body && lines[0].className===cls) return;
      for(var k=0;k<lines.length;k++) lines[k].parentNode.removeChild(lines[k]);
      var dd=mk(); dd.className=cls; document.body.appendChild(dd); return;
    }
    var f=pick();
    if(lines.length===1 && ((f && lines[0].parentNode===f) || (!f && lines[0].parentNode===document.body))) return;
    for(var i=0;i<lines.length;i++) lines[i].parentNode.removeChild(lines[i]);
    var d=mk();
    if(f){
      var disc=f.querySelector(':scope > .salwa-disclaimer, :scope > footer.salwa-disclaimer');
      var fcs=getComputedStyle(f);
      if(fcs.display.indexOf('flex')>=0 && fcs.flexWrap==='nowrap') f.style.setProperty('flex-wrap','wrap','important');
      if(disc) f.insertBefore(d,disc); else f.appendChild(d);
    } else if(document.body){ document.body.appendChild(d); }
  }
  var t=null;
  function schedule(){ if(t) return; t=setTimeout(function(){ t=null; place(); },120); }
  function start(){
    place();
    try{ new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true}); }catch(e){}
    window.addEventListener('hashchange',schedule);
    window.addEventListener('resize',schedule);
    window.addEventListener('load',schedule);
    setInterval(schedule,700);
    window.addEventListener('scroll',schedule,true);
    document.addEventListener('click',function(){ setTimeout(schedule,400); },true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();

  /* clear button (privacy.html only) */
  function initClear(){
    var btn=document.getElementById('pvClear'); if(!btn) return;
    document.body.classList.add('pv-page');
    var cfg=window.PV_CFG||{ls:[],ss:[]};
    function match(k,list){ for(var i=0;i<list.length;i++){ if(k===list[i] || (list[i].slice(-1)!=='' && k.indexOf(list[i])===0)) return true; } return false; }
    function keys(store,list){ var out=[]; try{ for(var i=0;i<store.length;i++){ var k=store.key(i); if(k!==null && match(k,list)) out.push(k); } }catch(e){} return out; }
    btn.addEventListener('click',function(){
      if(!confirm('هل تريد مسح تقدّمك وبيانات هذا الموقع من هذا الجهاز؟ لن تتأثر بيانات المواقع الأخرى.')) return;
      var n=0;
      try{ keys(localStorage,cfg.ls).forEach(function(k){ localStorage.removeItem(k); n++; }); }catch(e){}
      try{ keys(sessionStorage,cfg.ss).forEach(function(k){ sessionStorage.removeItem(k); n++; }); }catch(e){}
      var m=document.getElementById('pvMsg');
      if(m) m.textContent = n? ('تم المسح: حُذفت بيانات هذا الموقع من هذا الجهاز ('+n+').') : 'لا توجد بيانات محفوظة لهذا الموقع على هذا الجهاز.';
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initClear); else initClear();
})();

/* salwa-offline v1: register the service worker from every page (privacy.js
   is included site-wide), then warm the runtime cache with the media this
   page actually loaded so a first visit already works offline afterwards. */
(function(){
  try{
    if(!('serviceWorker' in navigator)||location.protocol.indexOf('http')!==0)return;
    var S=document.currentScript;
    var ROOT=S?S.src.replace(/privacy\.js.*$/,''):'./';
    var SWREF=null;
    function warm(){
      var sw=SWREF||navigator.serviceWorker.controller;
      if(!sw)return;
      var urls=[],seen={};
      function add(u){if(u&&u.indexOf(location.origin)===0&&!seen[u]){seen[u]=1;urls.push(u);}}
      try{performance.getEntriesByType('resource').forEach(function(en){add(en.name);});}catch(e){}
      try{document.querySelectorAll('img[src]').forEach(function(im){add(im.src);});}catch(e){}
      try{sw.postMessage({type:'salwa-warm',urls:urls.slice(0,300)});}catch(e){}
    }
    navigator.serviceWorker.register(ROOT+'sw.js',{scope:ROOT}).then(function(reg){
      if(reg&&reg.update)reg.update().catch(function(){});
      return navigator.serviceWorker.ready;
    }).then(function(reg){
      SWREF=(reg&&reg.active)||navigator.serviceWorker.controller;
      warm();
      if(document.readyState!=='complete')window.addEventListener('load',warm);
      navigator.serviceWorker.addEventListener('controllerchange',function(){
        SWREF=navigator.serviceWorker.controller||SWREF;warm();
      });
    }).catch(function(){});
  }catch(e){}
})();
