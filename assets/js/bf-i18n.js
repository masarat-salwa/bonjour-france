/* Optional Arabic translation for the redesign UI (shown only when the existing ع toggle adds body.showAr),
   plus an Arabic direction fixer (RTL isolation for Arabic text inside French/LTR layouts). French stays default. */
(function(){
  var D={
    "Bonjour La France":"أهلًا بفرنسا","Ahmad et Noura à Paris":"أحمد ونورة في باريس","Traduction":"الترجمة","Flex":"حصص Flex","Le manuel":"الكتاب المدرسي",
    "Pour les élèves de l'option français":"لطلبة مادة اللغة الفرنسية الاختيارية",
    "Le voyage d'Ahmad et Noura, et une simulation pour chaque leçon. La traduction et Flex sont facultatifs.":"رحلة أحمد ونورة، ومحاكاة لكل درس. الترجمة وحصص Flex اختيارية.",
    "12 leçons · à défiler":"12 درسًا · بالتمرير","Le livre":"الكتاب","Le voyage d'Ahmad et Noura, de la terrasse à l'aéroport et au taxi.":"رحلة أحمد ونورة من الشرفة إلى المطار ثم التاكسي.",
    "Le voyage d'Ahmad et Noura, de la terrasse au projet final : 12 leçons.":"رحلة أحمد ونورة من الشرفة حتى المشروع النهائي: 12 درسًا.",
    "Une par leçon":"واحدة لكل درس","Simulations":"المحاكاة","Rejouer le dialogue de chaque leçon, en scène.":"إعادة تمثيل حوار كل درس داخل المشهد.",
    "Pages 15 à 38 · références p. 39":"الصفحات 15 إلى 38 · المراجع ص 39","Le manuel officiel":"الكتاب الرسمي","Feuilletez le livre du cours (pas un nouveau lien).":"تصفّح كتاب المقرر (ليس رابطًا جديدًا).",
    "À propos du livre et du site":"عن الكتاب والموقع","Fonctionne sur le tableau interactif, avec ou sans Internet.":"يعمل على السبورة التفاعلية مع الإنترنت أو بدونه.",
    "Le livre · voyage à défiler":"الكتاب · رحلة بالتمرير","Faites défiler ↓":"مرّروا للأسفل ↓","Accueil":"الرئيسية","Entrer dans la leçon →":"الدخول إلى الدرس ←",
    "Ahmad et Noura arrivent à Paris.":"أحمد ونورة يصلان إلى باريس.","En route":"في الطريق","Une promenade dans Paris…":"نزهة في باريس…",
    "Salut ! Moi, c'est Julien.":"أهلًا! أنا جوليان.","Le hall d'arrivée":"صالة الوصول","Direction le contrôle des passeports.":"إلى مكتب الجوازات.",
    "Votre passeport, s'il vous plaît.":"جواز سفرك، من فضلك.","Après le contrôle":"بعد التفتيش","Ahmad quitte l'aéroport.":"أحمد يغادر المطار.",
    "Bonjour Monsieur, vous êtes libre ?":"مرحبًا سيدي، هل أنت متاح؟","Vers l'hôtel":"إلى الفندق","Ahmad arrive à l'hôtel.":"أحمد يصل إلى الفندق.",
    "J'ai une réservation.":"عندي حجز.","Dans la rue":"في الشارع","Une petite pause ?":"استراحة قصيرة؟","Un café et un croissant, s'il vous plaît.":"قهوة وكرواسون، من فضلك.",
    "Le soir":"المساء","Le soir tombe sur Paris.":"يحلّ المساء على باريس.","Je voudrais le menu, s'il vous plaît.":"أريد قائمة الطعام، من فضلك.",
    "Après le dîner":"بعد العشاء","On sort se promener.":"نخرج للتنزّه.","Excusez-moi, c'est où ?":"عفوًا، أين يقع؟","Tout droit":"إلى الأمام مباشرة",
    "Noura suit le chemin.":"نورة تتبع الطريق.","Je prends le bus.":"أركب الحافلة.","Au bord de la Seine":"على ضفة نهر السين","Voici la tour Eiffel !":"هذا برج إيفل!",
    "Paris est magnifique !":"باريس رائعة!","Fin de journée":"نهاية اليوم","Il est temps de réviser.":"حان وقت المراجعة.","On révise tout le voyage.":"نراجع الرحلة كلها.",
    "De retour en classe":"العودة إلى الصف","Le voyage devient un projet.":"الرحلة تصبح مشروعًا.","Ahmad et Noura présentent leur projet.":"أحمد ونورة يعرضان مشروعهما.",
    "Simulations · une par leçon":"المحاكاة · واحدة لكل درس","Galerie":"المعرض",
    "Douze scènes à jouer, une pour chaque leçon. Les enregistrements existants du site sont conservés.":"اثنا عشر مشهدًا للتمثيل، مشهد لكل درس، بالتسجيلات الصوتية نفسها.",
    "Explication":"الشرح","Dialogue":"الحوار","Vocabulaire":"المفردات","Je retiens":"القواعد","Quiz":"الاختبار","Jeux":"الألعاب","Simulation":"المحاكاة",
    "Défiler":"مرّروا","Comprendre la leçon":"فهم الدرس","Écouter la scène":"الاستماع إلى المشهد","Les mots en images":"الكلمات بالصور","La règle simple":"القاعدة ببساطة",
    "Je vérifie":"أتحقّق","Je joue":"ألعب","Dernière étape":"الخطوة الأخيرة","À toi de jouer !":"دوركم الآن!",
    "Fermer":"إغلاق","1 page":"صفحة واحدة","2 pages":"صفحتان","Largeur":"ملء العرض","Page":"الصفحة كاملة","Plein écran":"ملء الشاشة",
    "Touchez une phrase sur la page pour l’écouter.":"المسوا أي جملة على الصفحة لسماعها.","Tirez le coin de la page pour la tourner":"اسحبوا زاوية الصفحة لقلبها","Le manuel p. 1–40":"الكتاب المدرسي ص 1–40",
    "Choisis ta réplique":"اختاروا الجملة المناسبة","Écouter":"استماع","Rejouer":"إعادة","Retour":"رجوع","Bravo !":"أحسنتم!","Continuer":"متابعة","Recommencer":"البدء من جديد"
  };
  function addLessons(){
    if(typeof L==='undefined')return;
    L.forEach(function(l){var t=l.t,a=l.ar||'';if(!a)return;
      D[t]=D[t]||a;D['Leçon '+l.n+' · '+t]='الدرس '+l.n+' · '+a;D[l.n+'. '+t]=l.n+'. '+a;
      D['Leçon '+l.n]='الدرس '+l.n;D['Station '+l.n+' sur 12']='المحطة '+l.n+' من 12';
      D['Entre dans la scène de la leçon '+l.n+' et parle avec les personnages.']='ادخلوا مشهد الدرس '+l.n+' وتحدّثوا مع الشخصيات.';
    });
    for(var i=1;i<=6;i++){['Explication','Dialogue','Vocabulaire','Je retiens','Quiz','Jeux'].forEach(function(k){D['Étape '+i+' · '+k]='الخطوة '+i+' · '+D[k];});
      D[i+' étapes courtes, puis la simulation. Défile pour avancer.']=i+' خطوات قصيرة ثم المحاكاة. مرّروا للمتابعة.';}
  }
  addLessons();
  window.BF_I18N=D;
  var ROOTS='#bf-home,#bf-gate,#bf-livre,#bf-sims,#bf-reader,.ls,.sim-tr';
  var SKIP='.ls-body,.bf-tr,script,style,select,option,svg,.br-sel,.ls-hero h1,.ls-head h2 .w,[data-no-tr]';
  function norm(s){return String(s||'').replace(/\s+/g,' ').replace(/[\u2019]/g,"'").trim();}
  function translate(){
    document.querySelectorAll(ROOTS).forEach(function(root){
      root.querySelectorAll('*').forEach(function(e){
        if(e.matches(SKIP)||e.closest(SKIP)||e.querySelector(':scope > .bf-tr'))return;
        if(e.children.length&&!/^(H1|H2|H3)$/.test(e.tagName)){ // only leaf-like elements (text + inline children)
          for(var i=0;i<e.children.length;i++){var c=e.children[i];if(!/^(SPAN|I|B|EM|SVG|BDI)$/.test(c.tagName)||c.children.length>0&&c.tagName!=='SVG')return;}
        }
        var t=norm(e.textContent);if(!t||!D[t])return;
        var s=document.createElement('span');s.className='bf-tr';s.setAttribute('dir','rtl');s.setAttribute('lang','ar');s.textContent=D[t];e.appendChild(s);
      });
    });
  }
  var AR=/[\u0600-\u06FF]/,LAT=/[A-Za-zÀ-ÿ]/,RUN=/[\u0600-\u06FF](?:[\u0600-\u06FF\u064B-\u065F\s\d٠-٩.,،؛:!?؟()\-«»"']*[\u0600-\u06FF\u064B-\u065F.!؟?)])?/g;
  function fixAr(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];
    while(n=w.nextNode()){if(AR.test(n.nodeValue)&&n.parentElement&&!n.parentElement.closest('script,style,option,select,textarea,svg,bdi,.bf-tr'))list.push(n);}
    list.forEach(function(n){var e=n.parentElement;if(e._arOk)return;
      var dir=getComputedStyle(e).direction;
      if(!LAT.test(e.textContent)){ if(dir!=='rtl'){e.setAttribute('dir','rtl');} if(!e.lang)e.setAttribute('lang','ar'); e._arOk=1; return; }
      if(!LAT.test(n.nodeValue)&&dir==='rtl')return;
      // mixed French + Arabic text node: isolate each Arabic run
      var v=n.nodeValue,frag=document.createDocumentFragment(),last=0,m;RUN.lastIndex=0;
      while(m=RUN.exec(v)){if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
        var b=document.createElement('bdi');b.setAttribute('dir','rtl');b.setAttribute('lang','ar');b.textContent=m[0];frag.appendChild(b);last=m.index+m[0].length;}
      if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
      n.parentNode.replaceChild(frag,n);
    });
  }
  var t=0,busy=false;
  function run(){if(busy)return;busy=true;try{translate();fixAr();}catch(e){console.warn('bf-i18n',e);}setTimeout(function(){busy=false;},0);}
  function soon(){clearTimeout(t);t=setTimeout(run,120);}
  window.bfI18nRun=run;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();start();});else{run();start();}
  function start(){try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes.length){soon();return;}}}).observe(document.body,{childList:true,subtree:true});}catch(e){}}
})();
