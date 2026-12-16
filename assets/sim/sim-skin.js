/* Camera-scene skin: full-screen scene, camera push-in on every location change, intro clip from the journey film,
   choices overlaid as glass cards. Uses the sim's own engine (start/go/say) and existing audio via parent.simSay. */
(function(){
  var m=location.pathname.match(/\/l(\d+)\/index\.html$/)||location.href.match(/sim\/l(\d+)\//);var N=m?+m[1]:1;
  var SEG={1:[0,3],2:[3,9.6],3:[11.1,17],4:[20.6,26.8],5:[27,34.8],6:[35,42.8],7:[43,50.8],8:[51,58.8],9:[59,66.8],10:[67,74.8],11:[75,82.8],12:[83,90.8]};
  var T={1:"Bienvenue",2:"Salut",3:"À l'aéroport",4:"Dans un taxi",5:"À l'hôtel",6:"Dans un café",7:"Au restaurant",8:"C'est où ?",9:"Se déplacer",10:"Visiter Paris",11:"Activités",12:"Projet"};
  document.body.classList.add('skin');
  // audio + translation bridge that also works from file:// (postMessage instead of parent.*)
  function post(o){try{parent.postMessage(o,'*');}catch(e){}}
  window.say=function(t,who){try{if(parent&&parent!==window&&typeof parent.simSay==='function'){parent.simSay(t,who);return;}}catch(e){}post({bfSim:'say',t:t,who:who});};
  try{say=window.say;}catch(e){}
  var _ps=null;try{_ps=parent.simStop;}catch(e){}
  window.addEventListener('message',function(e){var d=e.data;if(d&&d.bfSim==='ar'&&d.on){document.body.classList.add('hints');try{hints=true;}catch(_){}}});
  post({bfSim:'hello'});

  var stage=document.getElementById('stage'),bg=document.getElementById('bg'),layer=document.getElementById('layer');
  if(!stage||!bg)return;
  // frame (keeps hotspot/bubble % positions exact) + camera layer + blurred fill
  var blur=document.createElement('div');blur.className='sk-blur';
  var frame=document.createElement('div');frame.className='sk-frame';
  var cam=document.createElement('div');cam.className='sk-cam';
  var vig=document.createElement('div');vig.className='sk-vig';
  stage.insertBefore(blur,stage.firstChild);stage.insertBefore(frame,blur.nextSibling);
  cam.appendChild(bg);frame.appendChild(cam);frame.appendChild(vig);frame.appendChild(layer);
  var top=document.querySelector('.top'),panel=document.getElementById('panel');
  // optional translation follows the site's ع toggle
  var hb=document.getElementById('hintBtn');if(hb){hb.textContent='ع';hb.title='Traduction (facultative) · الترجمة';}
  // camera move on each location change
  var k=0,O=[[50,55,3,2],[38,52,-3,2],[62,50,3,-2],[50,40,0,3],[45,60,-2,-2]];
  function shoot(){var o=O[(k++)%O.length];cam.style.setProperty('--ox',o[0]+'%');cam.style.setProperty('--oy',o[1]+'%');cam.style.setProperty('--dx',o[2]+'%');cam.style.setProperty('--dy',o[3]+'%');
    cam.classList.remove('go');void cam.offsetWidth;cam.classList.add('go');blur.style.backgroundImage='url("'+bg.getAttribute('src')+'")';}
  var last='';new MutationObserver(function(){var s=bg.getAttribute('src');if(s&&s!==last){last=s;if(bg.complete)shoot();else bg.onload=shoot;}}).observe(bg,{attributes:true,attributeFilter:['src']});
  if(bg.getAttribute('src')){last=bg.getAttribute('src');shoot();}
  // intro: the lesson's segment of the Le livre journey film, then the camera lands in the scene
  function hold(){try{run++;timers.forEach(clearTimeout);timers=[];}catch(e){}try{if(parent&&parent.simStop){parent.simStop();}else post({bfSim:'stop'});}catch(e){post({bfSim:'stop'});}}
  function begin(){try{start();}catch(e){}}
  var seg=SEG[N];var ok=!!seg&&!/[?&]nointro/.test(location.search);
  if(!ok)return;
  hold();
  var box=document.createElement('div');box.className='sk-intro';
  box.innerHTML='<video muted playsinline preload="auto"></video><div class="t"><small>Leçon '+N+' · Simulation</small>'+T[N]+'</div><button class="skip" type="button">Entrer dans la scène ▶</button>';
  document.body.appendChild(box);
  var v=box.querySelector('video'),done=false,t0=Date.now();
  function end(){if(done)return;done=true;box.classList.add('out');try{v.pause();}catch(e){}setTimeout(function(){box.remove();},950);last='';var s=bg.getAttribute('src');begin();if(bg.getAttribute('src')===s)shoot();}
  box.querySelector('.skip').onclick=function(e){e.stopPropagation();end();};
  v.src=innerWidth>=900?'../../film/film-1600.mp4':'../../film/film-1080.mp4';v.addEventListener('error',function onE(){v.removeEventListener('error',onE);if(/1600/.test(v.src))v.src='../../film/film-1080.mp4';else if(/1080/.test(v.src))v.src='../../film/film-720.mp4';});
  v.playbackRate=1.5;
  v.addEventListener('loadedmetadata',function(){try{v.currentTime=seg[0];}catch(e){}});
  v.addEventListener('seeked',function once(){v.removeEventListener('seeked',once);v.playbackRate=1.5;var p=v.play();if(p&&p.catch)p.catch(function(){});});
  v.addEventListener('timeupdate',function(){if(v.currentTime>=seg[1]-0.05)end();});
  v.addEventListener('error',end);
  setTimeout(function(){if(!done&&(v.readyState<2||v.currentTime<seg[0]+0.05))end();},3500); // never block the lesson
  setTimeout(end,(seg[1]-seg[0])/1.5*1000+2500);
})();

/* keep bubbles clear of the top bar and the choices panel */
(function(){var raf=0;
  function fix(){raf=0;var lay=document.getElementById('layer');if(!lay)return;var H=innerHeight,pn=document.querySelector('.panel'),pt=H;
    if(pn&&pn.children.length){var r=pn.getBoundingClientRect();if(r.height>8)pt=r.top;}
    lay.querySelectorAll('.bub').forEach(function(b){if(b.dataset.t0==null){b.dataset.t0=String(b.offsetTop);}
      var want=parseFloat(b.dataset.t0)||58;
      var h=b.offsetHeight,top=Math.max(58,want),max=pt-h-22;if(top>max)top=Math.max(58,max);
      b.style.top=top+'px';b.style.maxHeight=(pt-70)+'px';});}
  function sched(){if(!raf)raf=requestAnimationFrame(fix);}
  new MutationObserver(sched).observe(document.documentElement,{subtree:true,childList:true});
  addEventListener('resize',sched);
})();
