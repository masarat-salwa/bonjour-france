
const L=[
{n:1,t:"Bienvenue",ar:"أهلًا وسهلًا",ic:"👋",p:"p.16-17",scene:"class",
 pred:["Combien de jours a une semaine ?","كم يومًا في الأسبوع؟","7 jours : dimanche, lundi, mardi, mercredi, jeudi, vendredi, samedi.","سبعة أيام."],
 cast:{"Ahmad":"m","Noura":"f"},
 dlg:[["Ahmad","Bonjour, Je m'appelle Ahmad. Je suis koweïtien. Je suis étudiant.","مرحبًا، اسمي أحمد. أنا كويتي. أنا طالب."],
      ["Noura","Bonjour, Je m'appelle Noura. Je suis koweïtienne. Je suis étudiante.","مرحبًا، اسمي نورة. أنا كويتية. أنا طالبة."]],
 ret:[["Bonjour","مرحبًا / صباح الخير"],["Je m'appelle Ahmad.","اسمي أحمد."],["Je suis koweïtien.","أنا كويتي."],["Je suis koweïtienne.","أنا كويتية."],["Je suis étudiant.","أنا طالب."],["Je suis étudiante.","أنا طالبة."]],
 voc:[["zéro","٠","0"],["un","١","1"],["deux","٢","2"],["trois","٣","3"],["quatre","٤","4"],["cinq","٥","5"],["six","٦","6"],["sept","٧","7"],["huit","٨","8"],["neuf","٩","9"],["dix","١٠","10"],["dimanche","الأحد","📅"],["lundi","الاثنين","📅"],["mardi","الثلاثاء","📅"],["mercredi","الأربعاء","📅"],["jeudi","الخميس","📅"],["vendredi","الجمعة","📅"],["samedi","السبت","📅"]],
 quiz:[["Ahmad est…","أحمد…",["français","koweïtien","policier"],1],["Noura est…","نورة…",["étudiante","professeur","française"],0]],
 match:[["un","1"],["trois","3"],["cinq","5"],["huit","8"],["dix","10"]],
 build:["Je m'appelle Noura.","Je suis koweïtienne."]},
{n:2,t:"Salut",ar:"أهلًا",ic:"🙋",p:"p.18-19",scene:"street",
 pred:["« Salut » ou « Bonjour » : lequel est pour un ami ?","«Salut» أم «Bonjour»: أيهما نقوله لصديق؟","Salut ! = entre amis.","«Salut» للأصدقاء."],
 cast:{"Ahmad":"m","Julien":"m2"},
 dlg:[["Ahmad","Salut ! Je m'appelle Ahmad. Et toi ?","أهلًا! اسمي أحمد. وأنت؟"],["Julien","Moi, c'est Julien. Je suis français.","أنا جوليان. أنا فرنسي."],["Ahmad","Je suis koweïtien. Tu as quel âge ?","أنا كويتي. كم عمرك؟"],["Julien","J'ai 24 ans. Et toi ?","عمري ٢٤ سنة. وأنت؟"],["Ahmad","J'ai 20 ans. Je suis étudiant.","عمري ٢٠ سنة. أنا طالب."],["Julien","Moi, je suis policier. Tu parles quelles langues ?","أنا شرطي. ما اللغات التي تتكلمها؟"],["Ahmad","Je parle arabe, anglais et un peu le français.","أتكلم العربية والإنجليزية وقليلًا من الفرنسية."],["Julien","Super !","رائع!"]],
 ret:[["Salut ! Et toi ?","أهلًا! وأنت؟"],["Moi, c'est Julien.","أنا جوليان."],["Tu as quel âge ?","كم عمرك؟"],["J'ai 20 ans.","عمري ٢٠ سنة."],["Tu parles quelles langues ?","ما اللغات التي تتكلمها؟"],["Je parle arabe, anglais et un peu le français.","أتكلم العربية والإنجليزية وقليلًا من الفرنسية."]],
 voc:[["onze","١١","11"],["douze","١٢","12"],["treize","١٣","13"],["quatorze","١٤","14"],["quinze","١٥","15"],["seize","١٦","16"],["dix-sept","١٧","17"],["dix-huit","١٨","18"],["dix-neuf","١٩","19"],["vingt","٢٠","20"]],
 quiz:[["Julien a quel âge ?","كم عمر جوليان؟",["20 ans","24 ans","18 ans"],1],["Julien est…","جوليان…",["étudiant","policier","chauffeur"],1],["Ahmad parle…","أحمد يتكلم…",["arabe, anglais et un peu le français","seulement arabe","espagnol"],0]],
 match:[["onze","11"],["quatorze","14"],["seize","16"],["dix-neuf","19"],["vingt","20"]],
 build:["Tu as quel âge ?","J'ai 20 ans."]},
{n:3,t:"À l'aéroport",ar:"في المطار",ic:"✈️",p:"p.20-21",scene:"airport",
 pred:["À l'aéroport, l'agent demande… ?","في المطار، ماذا يطلب الموظف؟","Votre passeport, s'il vous plaît.","جواز سفرك من فضلك."],
 cast:{"L'agent":"u","Le voyageur":"m","L'employée":"f2"},
 dlg:[["L'agent","Bonjour Monsieur, votre passeport s'il vous plaît.","مرحبًا يا سيدي، جواز سفرك من فضلك."],["Le voyageur","Bonjour, le voici.","مرحبًا، ها هو."],["L'agent","Vous venez d'où ?","من أين أنت قادم؟"],["Le voyageur","Je viens du Koweït.","أنا قادم من الكويت."],["L'agent","Quelle est la raison de votre visite ?","ما سبب زيارتك؟"],["Le voyageur","Je suis en vacances à Paris.","أنا في إجازة في باريس."],["L'agent","Très bien. Bienvenue en France !","جيد جدًا. أهلًا بك في فرنسا!"],["Le voyageur","Merci beaucoup.","شكرًا جزيلًا."],["Le voyageur","Excusez-moi, où est la sortie ?","(بعد دقائق) عذرًا، أين المخرج؟"],["L'employée","La sortie est tout droit, après les bagages.","المخرج إلى الأمام مباشرة، بعد الأمتعة."],["Le voyageur","Merci, bonne journée !","شكرًا، يومًا سعيدًا!"],["L'employée","À vous aussi.","ولك أيضًا."]],
 ret:[["Votre passeport, s'il vous plaît.","جواز سفرك من فضلك."],["Vous venez d'où ?","من أين أنت قادم؟"],["Je viens du Koweït.","أنا قادم من الكويت."],["Je suis en vacances à Paris.","أنا في إجازة في باريس."],["Excusez-moi, où est la sortie ?","عذرًا، أين المخرج؟"],["Bienvenue en France !","أهلًا بك في فرنسا!"]],
 voc:[["un passeport","جواز سفر","🛂"],["un billet","تذكرة","🎫"],["les bagages","الأمتعة","🧳"],["un vol","رحلة جوية","✈️"],["le contrôle","التفتيش","🔍"],["le départ","المغادرة","🛫"],["l'arrivée","الوصول","🛬"],["le terminal","مبنى الركاب","🏢"],["la sortie","المخرج","🚪"],["un visa","تأشيرة","📄"]],
 quiz:[["Le voyageur vient d'où ?","من أين جاء المسافر؟",["De France","Du Koweït","D'Italie"],1],["Pourquoi il est à Paris ?","لماذا هو في باريس؟",["Il est en vacances.","Il est étudiant.","Il est policier."],0],["Où est la sortie ?","أين المخرج؟",["À gauche","Tout droit, après les bagages","À droite"],1]],
 match:[["un passeport","جواز سفر"],["les bagages","الأمتعة"],["la sortie","المخرج"],["le départ","المغادرة"],["l'arrivée","الوصول"]],
 build:["Je viens du Koweït.","Où est la sortie ?"]},
{n:4,t:"Dans un taxi",ar:"في سيارة الأجرة",ic:"🚕",p:"p.22-23",scene:"taxi",
 pred:["À Paris, un taxi libre a une lumière… verte ou rouge ?","في باريس، التاكسي المتاح ضوؤه… أخضر أم أحمر؟","Vert = libre 👍 · Rouge = occupé ✋","أخضر = متاح · أحمر = مشغول"],
 cast:{"Ahmad":"m","Le chauffeur":"u"},
 dlg:[["Ahmad","Bonjour Monsieur, vous êtes libre ?","مرحبًا يا سيدي، هل أنت متاح؟"],["Le chauffeur","Oui, montez ! Vous allez où ?","نعم، اصعد! إلى أين تذهب؟"],["Ahmad","À l'hôtel Ibis, 45 rue de Rivoli, s'il vous plaît.","إلى فندق إيبيس، ٤٥ شارع ريفولي، من فضلك."],["Le chauffeur","D'accord, c'est à 20 minutes.","حسنًا، المسافة ٢٠ دقيقة."],["Ahmad","Combien ça coûte ?","كم التكلفة؟"],["Le chauffeur","40 euros.","٤٠ يورو."],["Ahmad","Très bien, merci !","جيد جدًا، شكرًا!"]],
 ret:[["Bonjour Monsieur, vous êtes libre ?","مرحبًا يا سيدي، هل أنت متاح؟"],["Vous allez où ?","إلى أين تذهبين؟"],["Je voudrais aller à cette adresse.","أريد الذهاب إلى هذا العنوان."],["C'est loin d'ici ?","هل هو بعيد من هنا؟"],["Arrêtez-vous ici, s'il vous plaît.","توقف هنا من فضلك."],["Merci beaucoup.","شكرًا جزيلًا."]],
 voc:[["un taxi","سيارة أجرة","🚕"],["un chauffeur","سائق","🧑‍✈️"],["une adresse","عنوان","📍"],["une rue","شارع","🛣️"],["un trajet","مشوار / رحلة","🗺️"],["un hôtel","فندق","🏨"],["le temps","الوقت","⏱️"],["un prix","سعر","🏷️"],["des euros","يوروهات","💶"],["vingt","٢٠","20"],["vingt et un","٢١","21"],["trente","٣٠","30"],["quarante","٤٠","40"],["cinquante","٥٠","50"],["soixante","٦٠","60"]],
 quiz:[["Où va Ahmad ?","إلى أين يذهب أحمد؟",["À la gare","À l'hôtel Ibis","Au musée"],1],["Combien coûte le trajet ?","كم تكلفة المشوار؟",["50 euros","20 euros","40 euros"],2]],
 blanks:[["Je voudrais aller à cette ___.","adresse",["loin","euros","adresse"]],["C'est ___ d'ici ?","loin",["loin","euros","adresse"]],["Ça coûte 20 ___.","euros",["loin","euros","adresse"]]],
 match:[["vingt et un","21"],["vingt-huit","28"],["quarante","40"],["soixante","60"],["trente","30"]],
 build:["Combien ça coûte ?","C'est loin d'ici ?"]},
{n:5,t:"À l'hôtel",ar:"في الفندق",ic:"🏨",p:"p.24-25",scene:"hotel",
 pred:["En France, les hôtels ont des étoiles ⭐ : combien au maximum ?","في فرنسا، تُصنَّف الفنادق بالنجوم: كم نجمة على الأكثر؟","⭐⭐⭐⭐⭐ 5 étoiles !","من نجمة واحدة إلى خمس نجوم"],
 cast:{"Ahmad":"m","Le réceptionniste":"u"},
 dlg:[["Ahmad","Bonjour, j'ai une réservation pour deux nuits.","مرحبًا، لديّ حجز لليلتين."],["Le réceptionniste","Très bien. À quel nom ?","جيد جدًا. باسم من؟"],["Ahmad","Au nom de Ahmad Khaled.","باسم أحمد خالد."],["Le réceptionniste","Oui, une chambre double.","نعم، غرفة مزدوجة."],["Ahmad","Est-ce que le petit déjeuner est inclus ?","هل الفطور مشمول؟"],["Le réceptionniste","Oui, il est servi de 7h à 10h.","نعم، يُقدَّم من السابعة إلى العاشرة."],["Ahmad","Parfait, merci. À quelle heure est le check-out ?","ممتاز، شكرًا. في أي ساعة المغادرة؟"],["Le réceptionniste","À midi.","عند الظهر."],["Ahmad","Très bien. Bonne journée !","جيد جدًا. يومًا سعيدًا!"]],
 ret:[["J'ai une réservation.","لديّ حجز."],["À quel nom ?","باسم مَن الحجز؟"],["Je voudrais une chambre pour deux personnes.","أريد غرفة لشخصين."],["Est-ce que le petit déjeuner est inclus ?","هل الفطور مشمول؟"],["À quelle heure est le check-out ?","في أي ساعة موعد المغادرة؟"],["Bonne journée !","يومًا سعيدًا!"]],
 voc:[["la réception","الاستقبال","🛎️"],["une réservation","حجز","📋"],["le check-in / le check-out","تسجيل الوصول / المغادرة","🧳"],["une clé","مفتاح","🔑"],["une nuit","ليلة","🌙"],["une chambre","غرفة","🚪"],["un lit","سرير","🛏️"],["une salle de bain","حمّام","🛁"],["un ascenseur","مصعد","🛗"],["le petit-déjeuner","الفطور","🥐"]],
 quiz:[["Combien de nuits ?","كم ليلة؟",["une","deux","trois"],1],["Type de chambre ?","نوع الغرفة؟",["simple","double","suite"],1],["Heure de check-out ?","موعد المغادرة؟",["10h","7h","midi"],2]],
 match:[["une clé","مفتاح"],["un lit","سرير"],["une nuit","ليلة"],["un ascenseur","مصعد"],["la réception","الاستقبال"]],
 build:["J'ai une réservation.","À quelle heure est le check-out ?"]},
{n:6,t:"Dans un café",ar:"في المقهى",ic:"☕",p:"p.26-27",scene:"cafe",
 pred:["En français, 🥐 et 🌙 ont le même nom ! Lequel ?","بالفرنسية، لهاتين الصورتين الاسم نفسه! ما هو؟","Un croissant 🥐 · Un croissant de lune 🌙","كرواسون · هلال"],
 cast:{"Ahmad":"m","Le serveur":"u"},
 dlg:[["Ahmad","Bonjour !","مرحبًا!"],["Le serveur","Bonjour Monsieur, vous désirez ?","مرحبًا يا سيدي، ماذا تطلب؟"],["Ahmad","Un café crème et un croissant, s'il vous plaît.","قهوة بالحليب وكرواسون، من فضلك."],["Le serveur","Très bien. Sur place ou à emporter ?","جيد جدًا. هنا أم سَفَري؟"],["Ahmad","Sur place.","هنا."],["Ahmad","L'addition, s'il vous plaît.","الحساب، من فضلك."],["Le serveur","Voilà. Ça fait 5 euros.","تفضل. المجموع ٥ يورو."],["Ahmad","Je paie par carte. Merci !","أدفع بالبطاقة. شكرًا!"],["Le serveur","Merci à vous, bonne journée !","شكرًا لك، يومًا سعيدًا!"]],
 ret:[["Bonjour Monsieur, vous désirez ?","مرحبًا يا سيدي، ماذا تطلب؟"],["Un café crème et un croissant, s'il vous plaît.","قهوة بالحليب وكرواسون، من فضلك."],["Sur place ou à emporter ?","هنا في المقهى أم سَفَري؟"],["L'addition, s'il vous plaît.","الحساب، من فضلك."],["Ça fait 5 euros.","المجموع ٥ يورو."],["Je paie par carte / en espèces.","أدفع بالبطاقة / نقدًا."]],
 voc:[["le serveur","النادل","🧑‍🍳"],["le client","الزبون","🙋"],["commander","يطلب","📝"],["un croissant","كرواسون","🥐"],["un jus d'orange","عصير برتقال","🍊"],["sur place","هنا (في المكان)","🪑"],["à emporter","سَفَري","🛍️"],["l'addition","الحساب","🧾"],["payer","يدفع","💶"],["par carte","بالبطاقة","💳"]],
 quiz:[["Que commande Ahmad ?","ماذا يطلب أحمد؟",["Un jus et un sandwich","Un café crème et un croissant","Un thé et du pain"],1],["Comment Ahmad paie-t-il ?","كيف يدفع أحمد؟",["En espèces","Par carte","Il ne paie pas"],1],["Que veut dire « l'addition » ?","ما معنى «l'addition»؟",["Le menu","La commande","La note à payer"],2]],
 match:[["Le serveur","La personne qui sert"],["L'addition","Le montant à payer"],["Sur place","Rester sur place"]],
 build:["L'addition, s'il vous plaît.","Je paie par carte."]},
{n:7,t:"Au restaurant",ar:"في المطعم",ic:"🍽️",p:"p.28-29",scene:"resto",
 pred:["Le mot « restaurant » vient de quelle langue ?","من أي لغة جاءت كلمة ريستورانت؟","C'est un mot français !","من الفرنسية! والإنجليزية تستعمل الكلمة نفسها."],
 cast:{"Ahmad":"m","Noura":"f","Le serveur":"u"},
 dlg:[["Ahmad","Bonjour ! Je voudrais une table pour deux, s'il vous plaît.","مرحبًا! أريد طاولة لشخصين، من فضلك."],["Le serveur","Prenez place… Voilà la carte. Vous voulez boire quelque chose ?","تفضلوا بالجلوس… ها هي القائمة. هل تريدون شرب شيء؟"],["Ahmad","Oui, un jus d'orange pour moi et un thé pour mademoiselle, s'il vous plaît.","نعم، عصير برتقال لي وشاي للآنسة، من فضلك."],["Le serveur","Et pour manger ?","وللأكل؟"],["Ahmad","Je prends une salade et des frites.","آخذ سلطة وبطاطس مقلية."],["Noura","Moi, je prends un sandwich au fromage.","أنا آخذ شطيرة بالجبن."],["Le serveur","Et comme dessert ?","وماذا للحلوى؟"],["Noura","Une tarte aux pommes.","فطيرة بالتفاح."],["Le serveur","C'est tout ?","هل هذا كل شيء؟"],["Ahmad","Oui, merci.","نعم، شكرًا."],["Ahmad","L'addition, s'il vous plaît.","الحساب، من فضلك."],["Le serveur","Vous payez comment ?","كيف تدفع؟"],["Ahmad","Je paie en espèces.","أدفع نقدًا."]],
 ret:[["Bonjour, je voudrais une table pour deux.","مرحبًا، أريد طاولة لشخصين."],["Voilà la carte.","ها هي قائمة الطعام."],["Je prends une salade / des frites.","سآخذ سلطة / بطاطس مقلية."],["Je voudrais une tarte.","أريد فطيرة."],["Je voudrais un jus d'orange.","أريد عصير برتقال."],["L'addition, s'il vous plaît.","الحساب، من فضلك."],["Je paie en espèces / par carte.","أدفع نقدًا / بالبطاقة."]],
 voc:[["une salade","سلطة","🥗"],["des frites","بطاطس مقلية","🍟"],["des pâtes","معكرونة","🍝"],["un sandwich","شطيرة","🥪"],["une tarte","فطيرة","🥧"],["un gâteau","كعكة","🍰"],["une glace","مثلّجات","🍨"],["un jus d'orange","عصير برتقال","🍊"],["une limonade","ليموناضة","🍋"],["de l'eau","ماء","💧"],["un coca","مشروب غازي (كوكا)","🥤"],["un thé","شاي","🍵"]],
 quiz:[["Noura prend…","نورة تأخذ…",["un sandwich au fromage","une salade","des pâtes"],0],["Comme dessert, Noura prend…","للحلوى تأخذ نورة…",["une glace","une tarte aux pommes","un gâteau"],1],["Ahmad paie…","أحمد يدفع…",["par carte","en espèces","il ne paie pas"],1]],
 match:[["Que voulez-vous manger ?","Je prends une tarte."],["Vous payez comment ?","L'addition, s'il vous plaît."],["Que voulez-vous boire ?","Je voudrais un jus d'orange."]],
 build:["Je voudrais une table pour deux.","Je paie en espèces."]},
{n:8,t:"C'est où ?",ar:"أين هو؟",ic:"🧭",p:"p.30-31",scene:"city",
 pred:["Pour demander un lieu, on dit… ?","لنسأل عن مكان نقول…؟","Où est… ? / C'est où ?","أين…؟"],
 cast:{"Ahmad":"m","Noura":"f","Le passant":"u"},
 dlg:[["Ahmad","Bonjour, excusez-moi, où est le cinéma ?","مرحبًا، عذرًا، أين السينما؟"],["Le passant","Le cinéma ? C'est tout droit, puis à gauche.","السينما؟ إلى الأمام مباشرة، ثم إلى اليسار."],["Ahmad","Merci beaucoup.","شكرًا جزيلًا."],["Noura","Bonjour, c'est où la gare ?","مرحبًا، أين المحطة؟"],["Le passant","La gare est devant le café.","المحطة أمام المقهى."],["Noura","Il est où le café ?","وأين المقهى؟"],["Le passant","C'est à gauche, derrière la banque.","إلى اليسار، خلف البنك."],["Noura","Merci, bonne journée !","شكرًا، يومًا سعيدًا!"]],
 ret:[["Où est le cinéma / la gare / la banque ?","أين السينما / المحطة / البنك؟"],["C'est où ?","أين هو؟"],["C'est à droite / à gauche / tout droit.","إلى اليمين / إلى اليسار / إلى الأمام مباشرة."],["C'est devant le café / derrière la banque.","أمام المقهى / خلف البنك."],["C'est près d'ici.","قريب من هنا."],["Merci beaucoup.","شكرًا جزيلًا."]],
 voc:[["le cinéma","السينما","🎬"],["la gare","المحطة","🚉"],["la banque","البنك","🏦"],["le café","المقهى","☕"],["à droite","إلى اليمين","➡️"],["à gauche","إلى اليسار","⬅️"],["tout droit","إلى الأمام مباشرة","⬆️"],["devant","أمام","🔜"],["derrière","خلف","🔙"],["près d'ici","قريب من هنا","📍"]],
 quiz:[["Où est le cinéma ?","أين السينما؟",["Tout droit, puis à gauche","À droite","Derrière la banque"],0],["La gare est…","المحطة…",["derrière la banque","devant le café","à droite"],1],["Le café est…","المقهى…",["à gauche, derrière la banque","tout droit","près de la gare"],0]],
 match:[["à droite","إلى اليمين"],["à gauche","إلى اليسار"],["tout droit","إلى الأمام مباشرة"],["devant","أمام"],["derrière","خلف"]],
 build:["Où est la gare ?","C'est à gauche."]},
{n:9,t:"Se déplacer",ar:"التنقّل",ic:"🚌",p:"p.32-33",scene:"bus",
 pred:["« Je vais ___ pied » : à ou en ?","«Je vais ___ pied»: à أم en؟","Je vais à pied · Je vais en voiture","à pied (على الأقدام) · en voiture (بالسيارة)"],
 cast:{"Marie":"f2","Noura":"f"},
 dlg:[["Marie","Tu vas comment à l'école ?","كيف تذهب إلى المدرسة؟"],["Noura","Je prends le bus. Et toi ?","آخذ الحافلة. وأنتِ؟"],["Marie","Moi, je vais à pied.","أنا أذهب مشيًا."],["Noura","Et pour aller au cinéma ?","وللذهاب إلى السينما؟"],["Marie","Je prends le métro.","آخذ المترو."],["Noura","Moi, je vais en voiture, c'est plus pratique !","أنا أذهب بالسيارة، هذا أكثر عملية!"]],
 ret:[["Je prends le bus / le métro.","آخذ الحافلة / المترو."],["Je vais en voiture / à pied / à vélo.","أذهب بالسيارة / مشيًا / بالدراجة."],["On peut prendre un taxi.","يمكننا أخذ تاكسي."],["Tu vas comment à l'école ?","كيف تذهب إلى المدرسة؟"],["Pour aller au musée, je prends le métro.","للذهاب إلى المتحف آخذ المترو."]],
 voc:[["le bus","الحافلة","🚌"],["le métro","المترو","🚇"],["la voiture","السيارة","🚗"],["à pied","مشيًا","🚶"],["à vélo","بالدراجة","🚲"],["un taxi","تاكسي","🚕"],["l'école","المدرسة","🏫"],["le musée","المتحف","🏛️"]],
 quiz:[["Noura va à l'école…","نورة تذهب إلى المدرسة…",["en bus","à pied","à vélo"],0],["Marie va à l'école…","ماري تذهب إلى المدرسة…",["en métro","à pied","en voiture"],1],["Pour aller au cinéma, Noura…","للذهاب إلى السينما، نورة…",["prend le métro","va en voiture","prend un taxi"],1]],
 match:[["le bus","🚌"],["le métro","🚇"],["la voiture","🚗"],["à vélo","🚲"],["à pied","🚶"]],
 build:["Je prends le bus.","Tu vas comment à l'école ?"]},
{n:10,t:"Visiter Paris",ar:"زيارة باريس",ic:"🗼",p:"p.34-35",scene:"paris",
 pred:["Quel monument est le symbole de Paris ?","أي مَعلم هو رمز باريس؟","La Tour Eiffel !","برج إيفل!"],
 cast:{"Noura":"f","Ahmad":"m"},
 dlg:[["Noura","C'est la Tour Eiffel.","هذا برج إيفل."],["Ahmad","C'est le musée du Louvre.","هذا متحف اللوفر."],["Noura","C'est magnifique !","إنه رائع!"],["Ahmad","J'aime Paris.","أحب باريس."],["Noura","J'adore la Tour Eiffel.","أعشق برج إيفل."],["Ahmad","Je visite le château de Versailles.","أزور قصر فرساي."]],
 dlgNote:"جمل «Je retiens» للدرس العاشر معروضة كمشهد (لا يوجد حوار مستقل في عرض الدرس).",
 ret:[["C'est la Tour Eiffel.","هذا برج إيفل."],["C'est le musée du Louvre.","هذا متحف اللوفر."],["C'est magnifique / grand / ancien / moderne / très beau.","إنه رائع / كبير / قديم / حديث / جميل جدًا."],["J'aime Paris.","أحب باريس."],["J'adore la Tour Eiffel.","أعشق برج إيفل."],["Je visite le château de Versailles.","أزور قصر فرساي."]],
 voc:[["La Tour Eiffel","برج إيفل","🗼"],["Le musée du Louvre","متحف اللوفر","🏛️"],["Le château de Versailles","قصر فرساي","🏰"],["La cathédrale Notre-Dame","كاتدرائية نوتردام","⛪"],["L'Arc de Triomphe","قوس النصر","🏟️"],["magnifique","رائع","✨"],["grand","كبير","📏"],["ancien","قديم","⏳"],["moderne","حديث","🆕"]],
 quiz:[["« J'adore » veut dire…","«J'adore» تعني…",["أكره","أعشق / أحب كثيرًا","أزور"],1],["Le Louvre est…","اللوفر هو…",["un musée","une gare","un hôtel"],0]],
 match:[["La Tour Eiffel","برج إيفل"],["Le musée du Louvre","متحف اللوفر"],["Le château de Versailles","قصر فرساي"],["L'Arc de Triomphe","قوس النصر"],["ancien","قديم"]],
 build:["J'aime Paris.","C'est la Tour Eiffel."]},
{n:11,t:"Activités de révision",ar:"أنشطة المراجعة",ic:"🔁",p:"p.36-37",scene:"taxi",
 pred:["La semaine en France commence… ?","في فرنسا، يبدأ الأسبوع يوم…؟","Le lundi.","يوم الاثنين."],
 cast:{"Noura":"f","Le chauffeur":"u"},
 dlgTitle:"Activité 5 : Écoutez le modèle (Taxi)",
 dlg:[["Noura","Bonjour Monsieur, vous êtes libre ?","مرحبًا يا سيدي، هل أنت متاح؟"],["Le chauffeur","Oui, montez ! Vous allez où ?","نعم، اصعد! إلى أين تذهب؟"],["Noura","À l'hôtel Ibis, s'il vous plaît. C'est loin d'ici ? Combien ça coûte ?","إلى فندق إيبيس من فضلك. هل هو بعيد؟ كم التكلفة؟"],["Le chauffeur","C'est à 20 minutes. 40 euros.","المسافة ٢٠ دقيقة. ٤٠ يورو."],["Noura","Très bien, merci !","جيد جدًا، شكرًا!"]],
 ret:[["Se présenter","التعريف بالنفس"],["Prendre un taxi","ركوب سيارة أجرة"],["Réserver une chambre à l'hôtel","حجز غرفة في الفندق"],["Commander dans un restaurant / dans un café","الطلب في مطعم أو في مقهى"]],
 retTitle:"🎭 Activité 5 (p.37) : Jeu de rôle",
 voc:[["L'aéroport","المطار","✈️"],["Le taxi","التاكسي","🚕"],["L'hôtel","الفندق","🏨"],["Le café","المقهى","☕"],["La gare","المحطة","🚉"],["Le métro","المترو","🚇"],["La Tour Eiffel","برج إيفل","🗼"],["Le musée du Louvre","متحف اللوفر","🏛️"]],
 quiz:[["Tu veux boire quoi ?","ماذا تريد أن تشرب؟",["Une salade","Un café","Une chambre"],1],["Où est la banque ?","أين البنك؟",["À gauche","Une tarte","En voiture"],0],["Tu as une réservation ?","هل لديك حجز؟",["Je suis fatigué","Oui, au nom de Noura","Je prends un jus"],1],["Quelle boisson voulez-vous ?","ما المشروب الذي تريده؟",["Une station","Une veste","Un jus d'orange"],2],["Que demande l'agent ?","ماذا يطلب الموظف في المطار؟",["Des billets","Un passeport","Les bagages"],1]],
 blanks:[["Je voudrais aller à cette adresse en ___.","taxi",["taxi","jus","chambre","musée","ticket"]],["Je prends un ___ d'orange au café.","jus",["taxi","jus","chambre","musée","ticket"]],["J'ai une ___ simple avec salle de bain.","chambre",["taxi","jus","chambre","musée","ticket"]],["Je visite le ___ du Louvre.","musée",["taxi","jus","chambre","musée","ticket"]],["Je prends un ___ pour le métro.","ticket",["taxi","jus","chambre","musée","ticket"]]],
 match:[["Comment tu t'appelles ?","Je m'appelle Noura."],["Tu veux boire quoi ?","Un jus d'orange, s'il vous plaît."],["Où est la gare, s'il vous plaît ?","C'est à droite."],["Vous avez une réservation ?","Oui, au nom de Ahmad."],["Tu aimes Paris ?","Oui, j'adore cette ville !"]],
 build:["Je suis à l'aéroport.","Je commande une salade."]},
{n:12,t:"Projet",ar:"المشروع",ic:"🎤",p:"p.38",scene:"class",
 pred:["Combien de phrases minimum pour un projet ?","كم جملة على الأقل في المشروع؟","5 phrases minimum !","خمس جمل على الأقل!"],
 projects:[["Projet 1 : Se présenter","👤 Individuellement / en binôme",[["Je m'appelle…","قل اسمك."],["Je suis koweïtienne.","قل جنسيتك."],["J'ai … ans.","قل عمرك."],["Je suis étudiante.","قل مهنتك."],["Je parle arabe, anglais et un peu le français.","قل اللغات التي تتكلمها."]]],
  ["Projet 2 : Dans un taxi","👭 En binôme → Client / Chauffeur",[["Bonjour Monsieur, vous êtes libre ?","اسأل: هل التاكسي متاح؟"],["Je voudrais aller à…","قل إلى أين تذهب."],["C'est loin d'ici ?","اسأل عن مدة الرحلة."],["Combien ça coûte ?","اسأل عن السعر."],["Merci beaucoup.","اشكر السائق."]]],
  ["Projet 3 : À l'hôtel","👭 En binôme → Client / Réceptionniste",[["Bonjour, je voudrais une chambre.","اطلب غرفة."],["Pour deux nuits.","قل عدد الليالي."],["Une chambre simple / double.","اختر نوع الغرفة."],["Est-ce que le petit déjeuner est inclus ?","اسأل عن الفطور."],["À quelle heure est le check-out ?","اسأل عن وقت المغادرة."]]],
  ["Projet 4 : Au restaurant / Au café","👭 En binôme → Client / Serveur",[["Je voudrais un jus d'orange.","اطلب مشروبًا."],["Je prends une salade.","اطلب طبقًا."],["Je voudrais une tarte.","اطلب حلوى."],["L'addition, s'il vous plaît.","اطلب الحساب."],["Je paie par carte / en espèces.","قل كيف تدفع."]]]],
 keys:["Noura · koweïtienne · 17 ans · étudiante · arabe","libre ? · rue de Rivoli · 20 minutes · 40 euros · merci","réservation · chambre double · 2 nuits · petit déjeuner · midi","jus d'orange · salade · tarte · addition · par carte"],
 build:["Je voudrais une chambre.","Combien ça coûte ?","Je paie par carte."]}
];

/* ================= SPEECH ================= */
let slow=false,frVoice=null,voices=[];
const GOOD=/neural|natural|premium|enhanced|online|google|amélie|amelie|thomas|audrey|marie|julie|hortense|denise|henri|eloise|élo|aurélie|vivienne|remy|rémy|celeste|céline|siri/i;
function scoreV(v){let s=0;if(/^fr[-_]FR/i.test(v.lang))s+=50;else if(/^fr/i.test(v.lang))s+=30;if(GOOD.test(v.name))s+=20;if(/neural|natural|online|premium|enhanced/i.test(v.name))s+=25;if(/compact|espeak|mbrola/i.test(v.name))s-=40;if(!v.localService)s+=5;return s;}
function loadVoices(){if(!('speechSynthesis' in window))return;voices=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang)).sort((a,b)=>scoreV(b)-scoreV(a));
 const saved=localStorage.lvVoice;frVoice=voices.find(v=>v.name==saved)||voices[0]||null;
 const sel=document.getElementById('vsel');if(sel){sel.innerHTML=voices.length?voices.map(v=>`<option ${v==frVoice?'selected':''}>${esc(v.name)}</option>`).join(''):'<option>لا يوجد صوت فرنسي</option>';}}
function setVoice(n){frVoice=voices.find(v=>v.name==n)||frVoice;localStorage.lvVoice=n;say('Bonjour ! Je suis votre voix française.');}
if('speechSynthesis' in window){setTimeout(loadVoices,0);speechSynthesis.onvoiceschanged=loadVoices;setTimeout(loadVoices,500);setTimeout(loadVoices,1500);}
const ABBR=[[/\bM\.\s/g,'Monsieur '],[/\bMme\b\.?/g,'Madame'],[/\bMlle\b\.?/g,'Mademoiselle'],[/\bDr\b\.?/g,'Docteur'],[/\bp\.\s?(\d+)/g,'page $1'],[/\bex\.\s?/g,'exemple '],[/\betc\.?/g,'et cetera']];
function sanitize(t){
 t=String(t).replace(/<[^>]*>/g,' ');
 ABBR.forEach(([r,s])=>t=t.replace(r,s));
 t=t.replace(/(\d{1,2})\s?h\s?(\d{2})/g,'$1 heures $2').replace(/(\d{1,2})\s?h\b/g,(m,h)=>h+(h=='1'?' heure':' heures'))
  .replace(/(\d+)\s?€/g,'$1 euros').replace(/€/g,' euros ').replace(/(\d+)\s?%/g,'$1 pour cent')
  .replace(/\b1 euros/g,'1 euro').replace(/(\d+)\s?min\b/g,'$1 minutes');
 t=t.replace(/\((e|ne|le|s|es)\)/gi,'');
 t=t.replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{2BFF}\u{2300}-\u{23FF}\uFE0F\u200D\u20E3]/gu,' ');
 t=t.replace(/_{2,}|\.{2,}|…/g,' . ');
 t=t.replace(/[«»"“”„]/g,' ').replace(/[\/|·•→←—–#=+*\[\]{}<>~^\\@]/g,' . ').replace(/[()]/g,' , ');
 t=t.replace(/^\s*(\d+[.)]|[a-c]\))\s+/,'');
 t=t.replace(/\s+([,.!?;:])/g,'$1').replace(/([,.!?;:])(?=[,.!?;:])/g,'').replace(/\s{2,}/g,' ').trim();
 return t.replace(/^[,.;:\s]+/,'');}
function chunks(t){const s=sanitize(t);const out=[];s.replace(/[^.!?;:]+[.!?;:]?/g,m=>{const c=m.trim();if(c.replace(/[.!?;:,\s]/g,'').length){const end=c.slice(-1);out.push({text:c.replace(/[.;:]$/,'').trim(),q:end=='?',ex:end=='!'});}});return out;}
let sayRun=0;
function say(text,onend,opt={}){
 const run=++sayRun;
 if(!('speechSynthesis' in window)){toast('القراءة الصوتية غير مدعومة في هذا المتصفح');onend&&onend();return;}
 speechSynthesis.cancel();if(!frVoice)loadVoices();if(!frVoice)toast('لا يوجد صوت فرنسي — ثبّت الفرنسية من إعدادات الجهاز (انظر ⚙️)');
 const cs=chunks(text);let i=0,wordBase=0;
 const next=()=>{if(run!=sayRun)return;if(i>=cs.length){onend&&onend();return;}
  const c=cs[i++],u=new SpeechSynthesisUtterance(c.text);u.lang=frVoice?frVoice.lang:'fr-FR';if(opt.g){const gv=gVoice(opt.g);if(gv.v){u.voice=gv.v;u.lang=gv.v.lang;}opt._sh=gv.shift;}else if(frVoice)u.voice=frVoice;
  const base=slow?0.7:0.92;u.rate=base*(c.ex?1.06:1)*(opt.rate||1);u.pitch=Math.min(2,(opt.pitch||1)*(opt._sh||1)*(c.q?1.12:c.ex?1.08:1));u.volume=1;
  const myBase=wordBase;wordBase+=c.text.split(/\s+/).length;
  u.onboundary=e=>{if(e.name&&e.name!='word')return;if(opt.onword){const k=c.text.slice(0,e.charIndex).split(/\s+/).filter(Boolean).length;opt.onword(myBase+k);}};
  u.onstart=()=>opt.onchunk&&opt.onchunk(myBase,c.text);
  u.onend=()=>{if(run!=sayRun)return;setTimeout(next,c.q||c.ex?260:180);};u.onerror=u.onend;
  speechSynthesis.speak(u);};
 next();}
function stopSay(){sayRun++;if('speechSynthesis' in window)speechSynthesis.cancel();}

/* ================= ART (flat vector) ================= */
const DEFS=`<defs>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c7"/><stop offset=".55" stop-color="#ffeedd"/><stop offset="1" stop-color="#fff7ee"/></linearGradient>
<linearGradient id="gSkyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f5"/><stop offset="1" stop-color="#f4fbff"/></linearGradient>
<linearGradient id="gIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e6d6"/><stop offset="1" stop-color="#fdf4ea"/></linearGradient>
<linearGradient id="gThobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1f1ee"/><stop offset="1" stop-color="#dcdcd6"/></linearGradient>
<linearGradient id="gAbaya" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3340"/><stop offset="1" stop-color="#1f1a24"/></linearGradient>
<linearGradient id="gHijP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e79bb8"/><stop offset="1" stop-color="#c2668b"/></linearGradient>
<linearGradient id="gHijG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d6c4"/><stop offset="1" stop-color="#86b29a"/></linearGradient>
<linearGradient id="gTun" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f8a6c"/><stop offset="1" stop-color="#386a51"/></linearGradient>
<linearGradient id="gSkirt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d5a7e"/><stop offset="1" stop-color="#53435f"/></linearGradient>
<linearGradient id="gUni" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c5476"/><stop offset="1" stop-color="#2a3c57"/></linearGradient>
<linearGradient id="gSw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5f93c9"/><stop offset="1" stop-color="#4677ad"/></linearGradient>
<linearGradient id="gSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c9a3"/><stop offset="1" stop-color="#e2ad84"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9845a"/><stop offset="1" stop-color="#8d5f3c"/></linearGradient>
<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f0fb"/><stop offset="1" stop-color="#9fcde6"/></linearGradient>
<linearGradient id="gTaxi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd85a"/><stop offset="1" stop-color="#f2b51f"/></linearGradient>
<linearGradient id="gBus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0e6"/><stop offset="1" stop-color="#2f74c0"/></linearGradient>
<radialGradient id="gSun"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffd77a"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#5a3a2a" flood-opacity=".22"/></filter>
</defs>`;
function cloud(x,y,s,d){return `<g class="cloud" style="animation-duration:${d}s" transform="translate(${x},${y}) scale(${s})"><g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="38" ry="16"/><ellipse cx="-18" cy="-8" rx="20" ry="16"/><ellipse cx="14" cy="-13" rx="22" ry="19"/></g></g>`;}
function face(){return `<ellipse class="eye" cx="-7.5" cy="-2" rx="2.4" ry="2.8" fill="#3a2a22"/><ellipse class="eye" cx="7.5" cy="-2" rx="2.4" ry="2.8" fill="#3a2a22"/><circle cx="-12" cy="6" r="4" fill="#f08f8f" opacity=".35"/><circle cx="12" cy="6" r="4" fill="#f08f8f" opacity=".35"/><path class="mouth" d="M-5 8 Q0 12 5 8" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`;}
function arm(side,fill,cuff){const s=side;return `<g class="arm ${s<0?'aL':'aR'}" transform="translate(${s*30},-142)"><path d="M${-7*s} 0 Q${4*s} 40 ${2*s} 78 L${14*s} 78 Q${18*s} 40 ${9*s} -2Z" fill="${fill}"/>${cuff?`<rect x="${s>0?2:-14}" y="72" width="12" height="7" rx="3" fill="${cuff}"/>`:''}<circle cx="${8*s}" cy="84" r="7" fill="url(#gSkin)"/></g>`;}
function person(type,x,name,id){
 const role=(name||'').toLowerCase();let body='',head='',extra='';
 const neck=`<rect x="-7" y="-160" width="14" height="14" rx="5" fill="#dca37b"/>`;
 const H=`<g transform="translate(0,-178)"><circle r="22" fill="url(#gSkin)"/>${face()}</g>`;
 if(type=='m'){
  body=`<path d="M-32 -150 Q0 -160 32 -150 L40 -4 Q0 4 -40 -4Z" fill="url(#gThobe)" stroke="#d6d6cf"/><path d="M0 -150 L0 -110" stroke="#cfcfc8" stroke-width="2"/><circle cx="0" cy="-138" r="1.8" fill="#bbb"/><circle cx="0" cy="-126" r="1.8" fill="#bbb"/>`+arm(-1,'#f6f6f2')+arm(1,'#f6f6f2')+`<rect x="-26" y="-6" width="18" height="7" rx="3" fill="#6b4a32"/><rect x="8" y="-6" width="18" height="7" rx="3" fill="#6b4a32"/>`;
  head=`<g transform="translate(0,-178)"><path d="M-27 -6 Q-30 -30 0 -32 Q30 -30 27 -6 L36 40 Q20 30 16 14 L-16 14 Q-20 30 -36 40Z" fill="#fbfbf8" stroke="#e1e1da"/><circle r="20" cy="2" fill="url(#gSkin)"/><g transform="translate(0,3)">${face()}</g><path d="M-24 -12 Q0 -26 24 -12" stroke="#fbfbf8" stroke-width="11" fill="none"/><ellipse cx="0" cy="-21" rx="22" ry="5" fill="none" stroke="#222" stroke-width="3.5"/><ellipse cx="0" cy="-16" rx="23" ry="5" fill="none" stroke="#222" stroke-width="3"/></g>`;
 }else if(type=='f'||type=='f2'){
  const hij=type=='f'?'url(#gHijP)':'url(#gHijG)';
  body=type=='f'?`<path d="M-30 -150 Q0 -160 30 -150 L46 -2 Q0 6 -46 -2Z" fill="url(#gAbaya)"/><path d="M-3 -146 L-3 -4" stroke="#c2668b" stroke-width="3" opacity=".7"/>`+arm(-1,'#2d2733','#c2668b')+arm(1,'#2d2733','#c2668b')
   :`<path d="M-44 -70 Q0 -78 44 -70 L50 -2 Q0 6 -50 -2Z" fill="url(#gSkirt)"/><path d="M-30 -150 Q0 -160 30 -150 L38 -62 Q0 -54 -38 -62Z" fill="url(#gTun)"/>`+arm(-1,'#457a5f')+arm(1,'#457a5f');
  head=`<g transform="translate(0,-178)"><path d="M-28 0 Q-30 -34 0 -34 Q30 -34 28 0 L34 42 Q0 56 -34 42Z" fill="${hij}"/><ellipse rx="17" ry="20" cy="2" fill="url(#gSkin)"/><g transform="translate(0,3)">${face()}</g><path d="M-18 -10 Q0 -22 18 -10" stroke="${hij}" stroke-width="7" fill="none"/></g>`;
 }else if(type=='m2'){
  body=`<path d="M-17 -60 L-22 -2 L-6 -2 L0 -50 L6 -2 L22 -2 L17 -60Z" fill="#3b3f4a"/><path d="M-32 -150 Q0 -160 32 -150 L28 -56 Q0 -50 -28 -56Z" fill="url(#gSw)"/><path d="M-10 -152 L0 -140 L10 -152" stroke="#fff" stroke-width="3" fill="none"/>`+arm(-1,'#4c80b8')+arm(1,'#4c80b8')+`<rect x="-26" y="-6" width="20" height="8" rx="4" fill="#2a2a2a"/><rect x="6" y="-6" width="20" height="8" rx="4" fill="#2a2a2a"/>`;
  head=H+`<path d="M-22 -184 Q-20 -206 2 -204 Q24 -202 22 -182 Q12 -194 -4 -190 Q-14 -188 -22 -184Z" fill="#7a4a2a"/>`;
 }else{
  const apron=/serveur/.test(role),cap=/agent|chauffeur/.test(role),casual=/passant/.test(role);
  const top=casual?'#c97b4a':'url(#gUni)';
  body=`<path d="M-17 -60 L-21 -2 L-5 -2 L0 -50 L5 -2 L21 -2 L17 -60Z" fill="#2b2f3a"/><path d="M-32 -150 Q0 -160 32 -150 L28 -56 Q0 -50 -28 -56Z" fill="${top}"/><path d="M-9 -152 L0 -128 L9 -152Z" fill="#fff"/>`
   +(apron?`<path d="M-20 -110 L20 -110 L24 -30 L-24 -30Z" fill="#fff" opacity=".95"/><path d="M-9 -152 L0 -140 L9 -152" fill="#222"/>`:`<path d="M-2 -146 L0 -120 L2 -146Z" fill="#c0394b"/>`)
   +(/agent/.test(role)?`<circle cx="16" cy="-130" r="4" fill="#f2c94c"/>`:'')
   +arm(-1,casual?'#b86c3e':'#33496a')+arm(1,casual?'#b86c3e':'#33496a')+`<rect x="-25" y="-6" width="20" height="8" rx="4" fill="#1d1d1d"/><rect x="5" y="-6" width="20" height="8" rx="4" fill="#1d1d1d"/>`;
  head=H+(cap?`<path d="M-23 -190 Q0 -216 23 -190Z" fill="#253650"/><rect x="-24" y="-193" width="48" height="6" rx="3" fill="#1a273b"/>${/agent/.test(role)?'<circle cx="0" cy="-200" r="3.5" fill="#f2c94c"/>':''}`:`<path d="M-22 -184 Q-20 -206 2 -204 Q24 -202 22 -182 Q10 -192 -22 -184Z" fill="#3a2a22"/>`);
 }
 return `<g class="who" id="${id}" transform="translate(${x},300)"><ellipse cx="0" cy="2" rx="48" ry="8" fill="#5a3a2a" opacity=".15"/><g class="bob" filter="url(#sh)">${body}${neck}${head}</g><g transform="translate(0,12)"><rect x="-58" y="-14" width="116" height="24" rx="12" fill="#fff" opacity=".92"/><text y="3" text-anchor="middle" class="nm">${esc(name)}</text></g></g>`;}
function bg(k){
 const sky=(c='gSky')=>`<rect width="800" height="330" fill="url(#${c})"/>`;
 const sun=`<circle cx="690" cy="60" r="60" fill="url(#gSun)"/><circle cx="690" cy="60" r="22" fill="#ffe08a"/>`;
 const clouds=cloud(120,60,1,38)+cloud(420,40,.8,52)+cloud(600,95,.6,44);
 const street=`<rect y="270" width="800" height="60" fill="#d9c2a7"/><rect y="270" width="800" height="6" fill="#c7ab8c"/>${[...Array(10)].map((_,i)=>`<rect x="${i*84}" y="290" width="40" height="4" rx="2" fill="#efe1cf"/>`).join('')}`;
 const tree=(x,s=1)=>`<g transform="translate(${x},270) scale(${s})"><rect x="-4" y="-50" width="8" height="50" fill="#8d5f3c"/><circle cy="-66" r="26" fill="#7fb38f"/><circle cx="-16" cy="-54" r="16" fill="#6aa17c"/><circle cx="16" cy="-56" r="17" fill="#8cc29b"/></g>`;
 const bld=(x,w,h,c,win)=>`<g filter="url(#sh)"><rect x="${x}" y="${270-h}" width="${w}" height="${h}" rx="4" fill="${c}"/>${[...Array(Math.floor((h-40)/44))].map((_,r)=>[...Array(Math.floor((w-16)/34))].map((_,q)=>`<rect x="${x+14+q*34}" y="${270-h+18+r*44}" width="20" height="28" rx="3" fill="${win||'#fff6e0'}"/>`).join('')).join('')}<rect x="${x-4}" y="${270-h}" width="${w+8}" height="8" rx="3" fill="#00000018"/></g>`;
 const floor=`<rect y="262" width="800" height="68" fill="#e8d3bb"/>${[...Array(9)].map((_,i)=>`<path d="M${i*100} 262 L${i*100-60} 330" stroke="#dcc4a8" stroke-width="2"/>`).join('')}`;
 const B={
 class:sky('gIn')+`<rect x="0" y="0" width="800" height="18" fill="#e7c9b2"/><g filter="url(#sh)"><rect x="230" y="50" width="340" height="150" rx="10" fill="#7a5034"/><rect x="242" y="62" width="316" height="126" rx="6" fill="#2f6b55"/></g><text x="400" y="118" text-anchor="middle" fill="#fff" font-size="38" font-family="Georgia" font-style="italic">Bonjour !</text><text x="400" y="160" text-anchor="middle" fill="#cfe9dc" font-size="18" font-family="Georgia">lundi · mardi · mercredi…</text><g transform="translate(90,70)" filter="url(#sh)"><rect width="70" height="90" rx="6" fill="#fff"/><rect width="70" height="22" rx="6" fill="#c96f93"/><text x="35" y="70" text-anchor="middle" font-size="36" font-weight="700" fill="#7a2949">16</text></g><g transform="translate(640,60)" filter="url(#sh)"><rect width="100" height="70" rx="4" fill="#fff"/><rect x="4" y="4" width="30" height="62" fill="#2f4fa0"/><rect x="34" y="4" width="32" height="62" fill="#fff"/><rect x="66" y="4" width="30" height="62" fill="#e04a4a"/></g>`+floor,
 street:sky('gSkyB')+sun+clouds+bld(20,150,190,'#f1cfa8')+bld(190,110,140,'#e7b9a3')+bld(560,120,170,'#d8c5e4')+bld(690,110,210,'#f4dcb6')+tree(330)+tree(470,.85)+street,
 airport:sky('gSkyB')+clouds+`<g class="plane"><g transform="translate(470,70)"><path d="M0 14 Q10 0 40 2 L170 6 Q196 10 170 20 L40 24 Q10 26 0 14Z" fill="#fff" stroke="#c9d6e3"/><path d="M80 12 L40 -30 L60 -30 L120 10Z" fill="#c96f93"/><path d="M90 16 L60 56 L80 56 L130 18Z" fill="#b25a7d"/><path d="M160 8 L176 -18 L188 -18 L182 10Z" fill="#c96f93"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${60+i*16}" cy="12" r="3" fill="#9fcde6"/>`).join('')}</g></g><g filter="url(#sh)"><rect x="0" y="150" width="800" height="120" fill="#eef3f7"/><rect x="0" y="150" width="800" height="12" fill="#c9d6e3"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${10+i*100}" y="170" width="80" height="88" rx="4" fill="url(#gGlass)" opacity=".8"/>`).join('')}</g><g filter="url(#sh)"><rect x="300" y="176" width="200" height="40" rx="8" fill="#253650"/><text x="400" y="203" text-anchor="middle" fill="#ffd34d" font-size="20" font-weight="700" font-family="Arial">SORTIE ➜</text></g>`+floor,
 taxi:sky('gSkyB')+sun+clouds+bld(20,140,170,'#f1cfa8')+bld(640,140,190,'#e7c6d6')+tree(200,.9)+`<g filter="url(#sh)" transform="translate(290,170)"><path d="M10 50 Q14 30 40 28 L64 0 Q72 -8 90 -8 L150 -8 Q166 -8 176 2 L200 28 Q226 30 228 52 L228 82 L10 82Z" fill="url(#gTaxi)"/><path d="M74 4 L100 4 L100 28 L56 28Z M110 4 L148 4 Q156 4 162 12 L176 28 L110 28Z" fill="url(#gGlass)"/><rect x="10" y="50" width="218" height="10" fill="#222" opacity=".15"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${20+i*20}" y="62" width="10" height="8" fill="${i%2?'#222':'#fff'}"/>`).join('')}<rect x="92" y="-24" width="56" height="16" rx="5" fill="#fff"/><text x="120" y="-12" text-anchor="middle" font-size="11" font-weight="800" fill="#222" font-family="Arial">TAXI</text><circle class="blink" cx="140" cy="-16" r="4" fill="#3bc46b"/><circle cx="58" cy="84" r="20" fill="#2b2b2b"/><circle cx="58" cy="84" r="8" fill="#bbb"/><circle cx="182" cy="84" r="20" fill="#2b2b2b"/><circle cx="182" cy="84" r="8" fill="#bbb"/><rect x="216" y="44" width="12" height="8" rx="3" fill="#fff3b0"/></g>`+street,
 hotel:sky('gIn')+`<g filter="url(#sh)"><rect x="250" y="20" width="300" height="250" fill="#f3dbe4"/><rect x="250" y="20" width="300" height="56" fill="#7a2949"/></g><text x="400" y="58" text-anchor="middle" font-size="26" fill="#ffe7a3" font-family="Georgia" letter-spacing="3">HÔTEL ★★★</text><g transform="translate(400,120)"><rect x="-60" y="0" width="120" height="70" rx="8" fill="#fff" filter="url(#sh)"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${-40+(i%3)*40}" cy="${20+Math.floor(i/3)*30}" r="6" fill="#c9a24a"/><rect x="${-42+(i%3)*40}" y="${24+Math.floor(i/3)*30}" width="4" height="10" fill="#c9a24a"/>`).join('')}</g><g filter="url(#sh)"><rect x="300" y="208" width="200" height="56" rx="6" fill="url(#gWood)"/><rect x="292" y="200" width="216" height="12" rx="4" fill="#6e4a2e"/></g><g transform="translate(400,192)"><path d="M-16 8 Q0 -14 16 8Z" fill="#e0b84a"/><rect x="-20" y="8" width="40" height="4" rx="2" fill="#c9a24a"/></g><g transform="translate(150,190)"><rect x="-14" y="0" width="28" height="72" rx="8" fill="#cf9b6a"/><circle cy="-6" r="30" fill="#7fb38f"/></g>`+floor,
 cafe:sky('gIn')+`<g filter="url(#sh)"><path d="M180 70 L620 70 L600 110 L200 110Z" fill="#c96f93"/>${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<path d="M${200+i*36.4} 110 q18 18 36.4 0" fill="${i%2?'#fff':'#c96f93'}"/>`).join('')}</g><text x="400" y="99" text-anchor="middle" fill="#fff" font-size="26" font-family="Georgia" font-style="italic">Le Petit Café</text><g filter="url(#sh)"><rect x="560" y="150" width="120" height="100" rx="8" fill="#3b2a22"/></g><text x="620" y="178" text-anchor="middle" fill="#fff" font-size="15" font-family="Georgia">Menu</text><text x="620" y="202" text-anchor="middle" fill="#ffe7a3" font-size="13" font-family="Georgia">café crème</text><text x="620" y="222" text-anchor="middle" fill="#ffe7a3" font-size="13" font-family="Georgia">croissant</text><g filter="url(#sh)"><ellipse cx="400" cy="220" rx="80" ry="12" fill="#fff"/><rect x="396" y="224" width="8" height="40" fill="#8d6a4a"/><rect x="370" y="260" width="60" height="6" rx="3" fill="#8d6a4a"/></g><g transform="translate(370,196)"><path d="M0 0 L26 0 L22 22 L4 22Z" fill="#fff" stroke="#c96f93" stroke-width="2"/><path d="M26 6 q8 2 0 10" stroke="#c96f93" stroke-width="2" fill="none"/><path class="steam" d="M8 -4 q-4 -8 2 -14 M16 -4 q-4 -8 2 -14" stroke="#c9b6a6" stroke-width="2" fill="none"/></g><g transform="translate(420,206)"><path d="M0 10 Q4 -6 18 -4 Q32 -6 36 10 Q18 16 0 10Z" fill="#e5a24a"/><path d="M8 4 L10 12 M18 0 L18 12 M28 4 L26 12" stroke="#b87a2a" stroke-width="2"/></g>`+floor,
 resto:sky('gIn')+`<g filter="url(#sh)"><rect x="220" y="30" width="360" height="56" rx="28" fill="#2f6b55"/></g><text x="400" y="66" text-anchor="middle" fill="#fff" font-size="26" font-family="Georgia" font-style="italic">Restaurant</text><g transform="translate(120,70)" filter="url(#sh)"><rect width="90" height="110" rx="6" fill="#7a5034"/><rect x="8" y="8" width="74" height="94" fill="url(#gSkyB)"/><path d="M8 80 L30 60 L50 76 L82 50 L82 102 L8 102Z" fill="#7fb38f"/></g><g filter="url(#sh)"><ellipse cx="400" cy="214" rx="120" ry="18" fill="#fff"/><path d="M280 214 L284 250 L516 250 L520 214Z" fill="#fff"/><path d="M280 214 L520 214 L520 226 L280 226Z" fill="#c96f93" opacity=".25"/><rect x="330" y="250" width="8" height="20" fill="#8d6a4a"/><rect x="462" y="250" width="8" height="20" fill="#8d6a4a"/></g><g transform="translate(360,198)"><ellipse rx="26" ry="7" fill="#fff" stroke="#ddd"/><circle cx="-8" cy="-5" r="6" fill="#7fb38f"/><circle cx="4" cy="-6" r="6" fill="#9cc96f"/><circle cx="10" cy="-3" r="4" fill="#e05a4a"/></g><g transform="translate(440,184)"><path d="M-8 0 L8 0 L6 22 L-6 22Z" fill="#ffb347" opacity=".9"/><rect x="-8" y="-2" width="16" height="4" fill="#fff"/></g>`+floor,
 city:sky('gSkyB')+sun+clouds+bld(20,150,200,'#e8d5b0')+`<g filter="url(#sh)"><rect x="40" y="90" width="110" height="26" rx="4" fill="#c0394b"/></g><text x="95" y="109" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Arial">CINÉMA</text>`+bld(630,150,190,'#cfd8e0')+`<g filter="url(#sh)"><rect x="650" y="100" width="110" height="26" rx="4" fill="#2f6b55"/></g><text x="705" y="119" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Arial">BANQUE</text><g transform="translate(400,70)" filter="url(#sh)"><rect x="-4" y="0" width="8" height="200" fill="#6b6b6b"/><path d="M4 14 h76 l14 13 l-14 13 h-76z" fill="#2f6b55"/><text x="40" y="32" text-anchor="middle" font-size="12" fill="#fff" font-family="Arial">GARE</text><path d="M-4 52 h-76 l-14 13 l14 13 h76z" fill="#c96f93"/><text x="-42" y="70" text-anchor="middle" font-size="12" fill="#fff" font-family="Arial">CAFÉ</text></g>`+tree(260,.8)+tree(540,.9)+street,
 bus:sky('gSkyB')+sun+clouds+bld(20,120,160,'#f4dcb6')+`<g transform="translate(150,110)" filter="url(#sh)"><rect width="40" height="40" rx="6" fill="#2f74c0"/><text x="20" y="28" text-anchor="middle" fill="#fff" font-weight="800" font-size="22" font-family="Arial">M</text></g>`+bld(650,130,200,'#d8c5e4')+`<g class="drive"><g filter="url(#sh)" transform="translate(280,150)"><rect width="250" height="110" rx="18" fill="url(#gBus)"/><rect y="70" width="250" height="10" fill="#fff" opacity=".5"/>${[0,1,2,3].map(i=>`<rect x="${16+i*56}" y="16" width="44" height="40" rx="6" fill="url(#gGlass)"/>`).join('')}<rect x="226" y="16" width="16" height="70" rx="4" fill="url(#gGlass)"/><circle cx="56" cy="110" r="18" fill="#2b2b2b"/><circle cx="56" cy="110" r="7" fill="#bbb"/><circle cx="196" cy="110" r="18" fill="#2b2b2b"/><circle cx="196" cy="110" r="7" fill="#bbb"/></g></g>`+street,
 paris:sky('gSky')+sun+clouds+`<g fill="#c8a7b5" opacity=".55">${bld(0,120,110,'#e3c4cf')}${bld(660,140,120,'#e3c4cf')}</g><g transform="translate(400,22)" filter="url(#sh)"><path d="M-6 0 L6 0 L10 40 L-10 40Z" fill="#8a6a55"/><path d="M-10 40 L10 40 L22 110 L-22 110Z" fill="#7a5a45"/><rect x="-28" y="108" width="56" height="8" rx="2" fill="#5e4434"/><path d="M-26 116 L26 116 L80 248 L42 248 Q0 176 -42 248 L-80 248Z" fill="#7a5a45"/><rect x="-46" y="168" width="92" height="8" rx="2" fill="#5e4434"/><path d="M-36 248 Q0 196 36 248" fill="none" stroke="#fdeee4" stroke-width="5"/><path d="M-14 120 L-48 246 M14 120 L48 246 M-20 140 L20 160 M20 140 L-20 160" stroke="#a88a72" stroke-width="2"/><circle cy="-4" r="3" fill="#c96f93"/></g>`+tree(220)+tree(590,.9)+`<rect y="270" width="800" height="60" fill="#cfe3c6"/><path d="M0 300 Q400 280 800 300 L800 330 L0 330Z" fill="#bcd8b2"/>`};
 return B[k]||B.class;}
const SCIMG={"1": "assets/img/scenes/1.webp", "2": "assets/img/scenes/2.webp", "3": "assets/img/scenes/3.webp", "4": "assets/img/scenes/4.webp", "5": "assets/img/scenes/5.webp", "6": "assets/img/scenes/6.webp", "7": "assets/img/scenes/7.webp", "8": "assets/img/scenes/8.webp", "9": "assets/img/scenes/9.webp", "10": "assets/img/scenes/10.webp", "11": "assets/img/scenes/11.webp", "12": "assets/img/scenes/12.webp"};const SCPOS={"1": [28, 70], "2": [25, 77], "3": [14, 45, 71], "4": [22, 62], "5": [28, 78], "6": [30, 83], "7": [22, 83, 61], "8": [18, 37, 86], "9": [33, 68], "10": [22, 42], "11": [29, 59], "12": [30, 77]};const CICO={"bubble": "assets/img/icons/bubble.webp", "cards": "assets/img/icons/cards.webp", "star": "assets/img/icons/star.webp", "link": "assets/img/icons/link.webp", "brain": "assets/img/icons/brain.webp", "puzzle": "assets/img/icons/puzzle.webp", "mic": "assets/img/icons/mic.webp", "key": "assets/img/icons/key.webp", "pencil": "assets/img/icons/pencil.webp", "play": "assets/img/icons/play.webp", "stop": "assets/img/icons/stop.webp", "think": "assets/img/icons/think.webp", "trophy": "assets/img/icons/trophy.webp", "book": "assets/img/icons/book.webp", "plane": "assets/img/icons/plane.webp", "heart": "assets/img/icons/heart.webp", "taxi": "assets/img/icons/taxi.webp", "croissant": "assets/img/icons/croissant.webp", "hotel": "assets/img/icons/hotel.webp", "moon": "assets/img/icons/moon.webp", "coffee": "assets/img/icons/coffee.webp", "bus": "assets/img/icons/bus.webp", "metro": "assets/img/icons/metro.webp", "museum": "assets/img/icons/museum.webp", "eiffel": "assets/img/icons/eiffel.webp", "calendar": "assets/img/icons/calendar.webp", "suitcase": "assets/img/icons/suitcase.webp", "door": "assets/img/icons/door.webp", "pin": "assets/img/icons/pin.webp", "coin": "assets/img/icons/coin.webp", "orange": "assets/img/icons/orange.webp", "compass": "assets/img/icons/compass.webp", "train": "assets/img/icons/train.webp", "car": "assets/img/icons/car.webp", "steps": "assets/img/icons/steps.webp", "bike": "assets/img/icons/bike.webp", "school": "assets/img/icons/school.webp", "books": "assets/img/icons/books.webp", "party": "assets/img/icons/party.webp", "hand": "assets/img/icons/hand.webp", "passport": "assets/img/icons/passport.webp", "ticket": "assets/img/icons/ticket.webp", "search": "assets/img/icons/search.webp", "receipt": "assets/img/icons/receipt.webp", "card": "assets/img/icons/card.webp", "plate": "assets/img/icons/plate.webp", "salad": "assets/img/icons/salad.webp", "cake": "assets/img/icons/cake.webp"};const EMAP={"⭐": "star", "✈️": "plane", "🚕": "taxi", "🥐": "croissant", "🏨": "hotel", "🌙": "moon", "☕": "coffee", "🚌": "bus", "🚇": "metro", "🏛️": "museum", "🗼": "eiffel", "📅": "calendar", "👭": "bubble", "🔊": "mic", "🧩": "puzzle", "🙋": "hand", "🧳": "suitcase", "🚪": "door", "🧑": "hand", "📍": "pin", "💶": "coin", "🔑": "key", "🍊": "orange", "🧭": "compass", "🚉": "train", "🚗": "car", "🚶": "steps", "🚲": "bike", "🏫": "school", "🎤": "mic", "📚": "books", "🤔": "think", "🔗": "link", "🎉": "party", "🎙️": "mic", "👋": "hand", "🛂": "passport", "🎫": "ticket", "🔍": "search", "🛫": "plane", "🛬": "plane", "🏢": "hotel", "📄": "receipt", "👍": "hand", "✋": "hand", "🛣️": "compass", "🗺️": "compass", "🏷️": "ticket", "🛎️": "hotel", "📋": "receipt", "🛏️": "hotel", "🛁": "hotel", "🛗": "door", "🍳": "plate", "📝": "pencil", "🪑": "plate", "🛍️": "suitcase", "🧾": "receipt", "💳": "card", "🍽️": "plate", "🥗": "salad", "🍟": "plate", "🍝": "plate", "🥪": "plate", "🥧": "cake", "🍰": "cake", "🍨": "cake", "🍋": "orange", "💧": "coffee", "🥤": "coffee", "🍵": "coffee", "🎬": "ticket", "🏦": "museum", "➡️": "pin", "🔜": "pin", "🔙": "pin", "🏰": "museum", "⛪": "museum", "🏟️": "museum", "✨": "star", "📏": "pencil", "🔁": "cards", "🎭": "ticket", "👤": "hand", "⚙️": "key", "🐢": "steps", "👩": "hand", "👀": "search", "💬": "bubble", "▶️": "play", "⏹️": "stop", "🧠": "brain", "✏️": "pencil", "🃏": "cards"};const COVERIMG="assets/img/cover.webp";
function scene(l){
 const names=Object.keys(l.cast||{}),pos=SCPOS[l.n]||[30,70];
 const chips=names.map((n,i)=>`<span class="who" id="p${l.n}_${i}" style="left:${pos[i]}%"><i class="mk"></i><b>${esc(n)}</b></span>`).join('');
 return `<div class="cscene"><img src="${SCIMG[l.n]}" alt="" draggable="false">${chips}</div>`;}
/* ---- vocabulary icons ---- */
const IC={
passeport:`<rect x="16" y="8" width="32" height="48" rx="4" fill="#7a2949"/><circle cx="32" cy="28" r="9" fill="none" stroke="#f2c94c" stroke-width="2"/><path d="M23 28h18M32 19v18" stroke="#f2c94c" stroke-width="1.5"/><rect x="22" y="44" width="20" height="3" rx="1.5" fill="#f2c94c"/>`,
billet:`<path d="M8 20h48v8a4 4 0 000 8v8H8v-8a4 4 0 000-8z" fill="#ffd36b"/><path d="M40 20v24" stroke="#c99a2a" stroke-dasharray="3 3"/><path d="M16 32l10-4 4 4 6-2" stroke="#7a2949" stroke-width="2" fill="none"/>`,
bagages:`<rect x="14" y="20" width="36" height="32" rx="6" fill="#c96f93"/><path d="M24 20v-6h16v6" stroke="#7a2949" stroke-width="3" fill="none"/><path d="M26 20v32M38 20v32" stroke="#a24f72" stroke-width="3"/><circle cx="20" cy="54" r="3" fill="#333"/><circle cx="44" cy="54" r="3" fill="#333"/>`,
vol:`<path d="M6 34 L58 22 Q62 26 58 30 L40 36 L30 54 L24 54 L28 38 L14 42 L10 48 L6 48 L8 38Z" fill="#5f93c9"/>`,
taxi:`<path d="M8 40q0-8 8-9l6-10h20l6 10q8 1 8 9v8H8z" fill="#f6bf2a"/><path d="M24 23h16l4 8H20z" fill="#cde9f8"/><rect x="26" y="14" width="12" height="6" rx="2" fill="#333"/><circle cx="20" cy="48" r="6" fill="#333"/><circle cx="44" cy="48" r="6" fill="#333"/>`,
hotel:`<rect x="14" y="12" width="36" height="44" rx="3" fill="#c96f93"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${19+c*10}" y="${18+r*10}" width="6" height="6" fill="#fff3d6"/>`).join('')).join('')}<rect x="27" y="46" width="10" height="10" fill="#7a2949"/>`,
cle:`<circle cx="22" cy="32" r="10" fill="none" stroke="#e0b030" stroke-width="5"/><path d="M32 32h22M46 32v8M52 32v6" stroke="#e0b030" stroke-width="5" stroke-linecap="round"/>`,
lit:`<rect x="8" y="30" width="48" height="14" rx="3" fill="#c96f93"/><rect x="8" y="20" width="6" height="32" rx="2" fill="#8d5f3c"/><rect x="50" y="26" width="6" height="26" rx="2" fill="#8d5f3c"/><rect x="16" y="24" width="14" height="8" rx="4" fill="#fff"/>`,
nuit:`<path d="M40 12a20 20 0 1 0 12 30a16 16 0 1 1-12-30z" fill="#f2c94c"/><circle cx="48" cy="16" r="2" fill="#f2c94c"/><circle cx="16" cy="18" r="1.5" fill="#f2c94c"/>`,
croissant:`<path d="M8 40 Q14 16 32 16 Q50 16 56 40 Q46 34 40 40 Q32 30 24 40 Q18 34 8 40Z" fill="#e5a24a"/><path d="M24 24l2 14M32 18v20M40 24l-2 14" stroke="#b87a2a" stroke-width="2"/>`,
cafe:`<path d="M14 24h30v16a12 12 0 01-12 12h-6a12 12 0 01-12-12z" fill="#fff" stroke="#7a4b2a" stroke-width="3"/><path d="M44 28h4a6 6 0 010 12h-4" stroke="#7a4b2a" stroke-width="3" fill="none"/><rect x="17" y="26" width="24" height="5" fill="#7a4b2a"/><path d="M24 18q-3-5 1-9M32 18q-3-5 1-9" stroke="#c9b6a6" stroke-width="2" fill="none"/>`,
jus:`<path d="M20 16h24l-3 38H23z" fill="#ffb347"/><path d="M20 16h24l-1 8H21z" fill="#fff" opacity=".6"/><path d="M36 16l6-10" stroke="#c96f93" stroke-width="3"/><circle cx="46" cy="18" r="8" fill="#ff9a2e" opacity=".85"/>`,
bus:`<rect x="8" y="14" width="48" height="34" rx="6" fill="#2f74c0"/><rect x="12" y="18" width="12" height="12" rx="2" fill="#cde9f8"/><rect x="26" y="18" width="12" height="12" rx="2" fill="#cde9f8"/><rect x="40" y="18" width="12" height="12" rx="2" fill="#cde9f8"/><circle cx="18" cy="50" r="5" fill="#333"/><circle cx="46" cy="50" r="5" fill="#333"/>`,
metro:`<rect x="14" y="10" width="36" height="40" rx="10" fill="#7a2949"/><rect x="19" y="16" width="26" height="14" rx="3" fill="#cde9f8"/><circle cx="23" cy="40" r="3" fill="#ffd34d"/><circle cx="41" cy="40" r="3" fill="#ffd34d"/><path d="M20 50l-6 8M44 50l6 8" stroke="#555" stroke-width="3"/>`,
voiture:`<path d="M6 40q0-8 8-9l8-11h20l8 11q8 1 8 9v8H6z" fill="#c0394b"/><path d="M24 23h16l5 8H19z" fill="#cde9f8"/><circle cx="18" cy="48" r="6" fill="#333"/><circle cx="46" cy="48" r="6" fill="#333"/>`,
velo:`<circle cx="16" cy="40" r="11" fill="none" stroke="#2f6b55" stroke-width="3"/><circle cx="48" cy="40" r="11" fill="none" stroke="#2f6b55" stroke-width="3"/><path d="M16 40l12-16h14l6 16M28 24l6 16h14M26 20h8" stroke="#c96f93" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
pied:`<path d="M22 54c-6 0-8-8-6-16s6-16 12-14 4 12 2 18-2 12-8 12z" fill="#e2ad84"/><path d="M42 44c-5 0-7-6-5-12s5-12 10-11 3 9 1 14-1 9-6 9z" fill="#e2ad84" opacity=".7"/>`,
eiffel:`<path d="M30 6h4l2 14h-8zM28 20h8l4 16h-16zM24 36h16l10 22h-8q-10-14-20 0h-8z" fill="#7a5a45"/>`,
louvre:`<path d="M32 10 L56 52 L8 52Z" fill="url(#gGlass)" stroke="#5f93c9" stroke-width="2"/><path d="M32 10v42M20 31h24M14 42h36" stroke="#5f93c9" stroke-width="1.2"/>`,
chateau:`<rect x="10" y="26" width="44" height="28" fill="#e9d6a8"/><path d="M8 26l24-14 24 14z" fill="#5f6f8c"/>${[0,1,2,3].map(i=>`<rect x="${15+i*10}" y="34" width="5" height="10" fill="#7a95b5"/>`).join('')}<path d="M30 12v-6l6 2-6 2" fill="#c0394b" stroke="#555"/>`,
cathedrale:`<rect x="12" y="20" width="14" height="36" fill="#b9a48a"/><rect x="38" y="20" width="14" height="36" fill="#b9a48a"/><rect x="24" y="30" width="16" height="26" fill="#cbb79c"/><circle cx="32" cy="40" r="5" fill="#8fb8d8"/><path d="M28 56v-8a4 4 0 018 0v8" fill="#7a5a45"/>`,
arc:`<path d="M10 14h44v42H40V38a8 8 0 00-16 0v18H10z" fill="#d8c3a0"/><rect x="8" y="10" width="48" height="6" fill="#bfa780"/>`,
gare:`<rect x="10" y="22" width="44" height="32" rx="3" fill="#cfd8e0"/><path d="M6 24l26-14 26 14z" fill="#2f6b55"/><circle cx="32" cy="34" r="7" fill="#fff" stroke="#2f6b55" stroke-width="2"/><path d="M32 30v4l3 2" stroke="#333" stroke-width="1.5" fill="none"/>`,
banque:`<path d="M6 22l26-14 26 14z" fill="#c9a24a"/><rect x="10" y="22" width="44" height="4" fill="#a8842e"/>${[0,1,2,3].map(i=>`<rect x="${13+i*11}" y="28" width="6" height="20" fill="#e9dcc0"/>`).join('')}<rect x="8" y="48" width="48" height="6" fill="#a8842e"/>`,
cinema:`<rect x="8" y="18" width="48" height="34" rx="4" fill="#333"/><rect x="12" y="22" width="40" height="26" fill="#c0394b"/><path d="M28 28l10 7-10 7z" fill="#fff"/>`,
ecole:`<rect x="10" y="26" width="44" height="28" fill="#f4dcb6"/><path d="M6 28l26-16 26 16z" fill="#c0394b"/><rect x="28" y="40" width="8" height="14" fill="#7a4b2a"/><path d="M32 12V4l8 3-8 3" fill="#2f6b55"/>`,
musee:`<path d="M6 22l26-14 26 14z" fill="#b9a48a"/>${[0,1,2,3].map(i=>`<rect x="${12+i*11}" y="24" width="6" height="24" fill="#e9dcc0"/>`).join('')}<rect x="8" y="48" width="48" height="6" fill="#b9a48a"/>`,
addition:`<path d="M16 8h32v48l-5-4-5 4-6-4-6 4-5-4-5 4z" fill="#fff" stroke="#bbb"/><path d="M22 18h20M22 26h20M22 34h12" stroke="#999" stroke-width="2"/><text x="40" y="48" font-size="12" font-weight="700" fill="#2f6b55" text-anchor="middle">€</text>`,
carte:`<rect x="8" y="16" width="48" height="32" rx="5" fill="#5f93c9"/><rect x="8" y="22" width="48" height="6" fill="#2b4a7a"/><rect x="14" y="36" width="12" height="7" rx="1.5" fill="#f2c94c"/>`,
euro:`<circle cx="32" cy="32" r="22" fill="#f2c94c"/><circle cx="32" cy="32" r="17" fill="none" stroke="#c99a2a" stroke-width="2"/><text x="32" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="#8a6a1a">€</text>`,
salade:`<path d="M8 32h48a24 18 0 01-48 0z" fill="#fff" stroke="#ccc"/><circle cx="22" cy="28" r="8" fill="#7fb38f"/><circle cx="34" cy="26" r="9" fill="#9cc96f"/><circle cx="44" cy="29" r="6" fill="#e05a4a"/>`,
frites:`<path d="M18 30h28l-4 26H22z" fill="#c0394b"/>${[0,1,2,3,4].map(i=>`<rect x="${20+i*5}" y="${12+(i%2)*4}" width="4" height="20" rx="1" fill="#f6c84a"/>`).join('')}`,
the:`<path d="M12 26h32v12a14 14 0 01-14 14h-4a14 14 0 01-14-14z" fill="#7fb38f"/><path d="M44 30h4a5 5 0 010 10h-4" stroke="#5a9a72" stroke-width="3" fill="none"/><path d="M26 22q-3-5 1-9" stroke="#c9b6a6" stroke-width="2" fill="none"/>`,
eau:`<path d="M32 8 Q48 30 48 40 a16 16 0 01-32 0 Q16 30 32 8z" fill="#5fb3e6"/><path d="M24 40a8 8 0 008 8" stroke="#fff" stroke-width="3" fill="none"/>`,
gateau:`<rect x="12" y="30" width="40" height="22" rx="3" fill="#f3c6d6"/><rect x="12" y="38" width="40" height="5" fill="#c96f93"/><path d="M12 30q5-6 10 0 5-6 10 0 5-6 10 0 5-6 10 0" fill="#fff"/><rect x="30" y="18" width="4" height="10" fill="#5f93c9"/><path d="M32 12q3 3 0 6q-3-3 0-6" fill="#ffb347"/>`};
const ICMAP=[[/passeport|visa/,'passeport'],[/billet|ticket/,'billet'],[/bagage/,'bagages'],[/vol|départ|arrivée|aéroport/,'vol'],[/taxi|chauffeur/,'taxi'],[/hôtel|réception|ascenseur|terminal/,'hotel'],[/clé/,'cle'],[/lit|chambre/,'lit'],[/nuit/,'nuit'],[/croissant|petit-déj/,'croissant'],[/café|serveur/,'cafe'],[/jus|limonade|coca/,'jus'],[/bus/,'bus'],[/métro/,'metro'],[/voiture/,'voiture'],[/vélo/,'velo'],[/pied/,'pied'],[/eiffel/i,'eiffel'],[/louvre/i,'louvre'],[/château|versailles/i,'chateau'],[/notre-dame/i,'cathedrale'],[/arc de/i,'arc'],[/gare/,'gare'],[/banque/,'banque'],[/cinéma/,'cinema'],[/école/,'ecole'],[/musée/,'musee'],[/addition|prix/,'addition'],[/carte|payer/,'carte'],[/euro/,'euro'],[/salade|pâtes/,'salade'],[/frites/,'frites'],[/thé/,'the'],[/eau/,'eau'],[/gâteau|tarte|glace|sandwich/,'gateau']];
const DAYS={dimanche:'DIM',lundi:'LUN',mardi:'MAR',mercredi:'MER',jeudi:'JEU',vendredi:'VEN',samedi:'SAM'};

/* icon() provided by vimg.js (comic illustrations) */


const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let stars=+(localStorage.lvStars||0),cur=0;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600);}
function F(fr,ar,cls=''){return `<span class="say ${cls}" data-fr="${esc(fr)}"><span class="spk">🔊</span><span class="frt" lang="fr" dir="ltr">${esc(fr)}</span>${ar?`<button class="tr" title="ترجمة">ع</button><span class="ar">${esc(ar)}</span>`:''}</span>`;}
function star(n=1){stars+=n;localStorage.lvStars=stars;$('#stars').textContent='⭐ '+stars;const s=document.createElement('div');s.className='pop';s.textContent='+'+n+'⭐';document.body.appendChild(s);setTimeout(()=>s.remove(),1100);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- pages ---------- */
const P=[];
const LOGO='assets/img/logo.webp';
P.push({k:'cover',h:`<div class="cover"><div class="tric" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="lockup"><img class="logo" src="${LOGO}" alt="شعار ثانوية سلوى - نظام المسارات"><div><div class="school">وزارة التربية، منطقة حولي التعليمية · ثانوية سلوى - نظام المسارات</div><div class="dept">قسم اللغة الفرنسية</div></div></div>
<div class="kicker">الكتاب التفاعلي — المقرر الاختياري</div>
<h1 lang="fr" dir="ltr">Bonjour La France !</h1><div class="sub" lang="fr" dir="ltr">Le livre vivant · Optionnelle · Bon voyage ! ✈️</div>
<div class="rule" aria-hidden="true"><span></span>✦<span></span></div>
<div class="deco">${["eiffel","croissant","taxi","louvre","billet"].map(k=>`<svg viewBox="0 0 64 64">${IC[k]}</svg>`).join("")}</div>
<button class="big" onclick="go(1)">افتح الكتاب</button> <button class="big flexbtn" onclick="flexOpen()">📚 حصص Flex</button>
<div class="cmeta"><div class="teacher"><div class="credblk"><b>وزارة التربية</b><b>منطقة حولي التعليمية</b><b class="sch">ثانوية سلوى - نظام المسارات</b>مدير إدارة التوجيه الفني للغة الفرنسية: أ. أنوار عيسى الرضوان<br>الموجه الفني: أ. وفاء العلي | المديرة: أ. شريفة عبدالعزيز سعود الصقر<br>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص<br>إعداد المعلمة: أ. بروج م. شعيب</div></div><div class="year">العام الدراسي <bdi dir="ltr">2026 / 2027</bdi> · 12 درسًا</div></div></div>`});
P.push({k:'toc',h:`<h2>📚 الفهرس · <span lang="fr">Sommaire</span></h2><div class="toc">${L.map(l=>`<button onclick="goLesson(${l.n})"><b>${l.ic}</b><span lang="fr" dir="ltr">Leçon ${l.n} · ${esc(l.t)}</span><small>${esc(l.ar)} · <bdi dir="ltr">${l.p}</bdi></small></button>`).join('')}</div>
<div class="howto"><h3>🧭 كيف أستعمل الكتاب؟</h3><ul><li>🔊 انقر على أي جملة فرنسية لتسمعها. 🐢 زر «بطيء» يبطّئ القراءة.</li><li>ع انقر على زر «ع» بجانب الجملة لترجمتها، أو فعّل «الترجمة» لكل الجمل.</li><li>🤔 خمّن أولًا ثم اكتشف — 🃏 اقلب البطاقات — 🧩 رتّب الكلمات — 🔗 صِل — ⭐ اجمع النجوم!</li><li>👩‍🏫 وضع المعلمة: خط كبير، إخفاء/إظهار الإجابات، والتنقل بالأسهم.</li></ul></div>`});
const LS={};
L.forEach(l=>{
 LS[l.n]=P.length;
 const hd=s=>`<div class="lh"><span lang="fr" dir="ltr">${l.ic} Leçon ${l.n} · ${esc(l.t)}</span><span>${esc(l.ar)} · <bdi dir="ltr">${l.p}</bdi></span></div><h2>${s}</h2>`;
 P.push({h:`<div class="lopen"><div class="num">${l.n}</div><div class="ic">${l.ic}</div><h1 lang="fr" dir="ltr">${esc(l.t)}</h1><div class="sub2">${esc(l.ar)} · الكتاب <bdi dir="ltr">${l.p}</bdi></div>
 <div class="predict"><div class="ptag">🤔 Devine puis découvre · خمّن ثم اكتشف</div>${F(l.pred[0],l.pred[1],'q')}<button class="reveal" onclick="reveal(this)">👀 اكتشف الجواب</button><div class="ans hide">${F(l.pred[2],l.pred[3])}</div></div></div>`});
 if(l.dlg){P.push({k:'dlg',h:hd(`💬 ${l.dlgTitle?esc(l.dlgTitle):'Le dialogue ('+l.p.split('-')[0]+')'}`)+`<div class="stage">${scene(l)}<div class="bubble" id="bub${l.n}"></div></div>
 <div class="ctrl"><button onclick="playDlg(${l.n})">▶️ شغّل المشهد (كاريوكي)</button><button onclick="stopDlg()">⏹️ إيقاف</button></div>${l.dlgNote?`<p class="note">${l.dlgNote}</p>`:''}
 <div class="lines" id="lines${l.n}">${l.dlg.map((d,i)=>`<div class="line" data-i="${i}"><b class="sp">${esc(d[0])}</b>${F(d[1],d[2])}</div>`).join('')}</div>`});}
 if(l.ret)P.push({h:hd(l.retTitle||'🧠 Je retiens · أتذكّر')+`<div class="ret">${l.ret.map(r=>`<div class="rc">${F(r[0],r[1])}</div>`).join('')}</div>`+(l.build?`<h3>🧩 Je construis la phrase · رتّب الكلمات</h3>${l.build.map((s,i)=>builder(s,l.n+'_'+i)).join('')}`:'')});
 if(l.voc)P.push({h:hd('🃏 Vocabulaire · بطاقات تنقلب')+`<p class="note">انقر البطاقة لتنقلب وتسمع الكلمة، ثم اقرأ الترجمة.</p><div class="cards">${l.voc.map(v=>`<div class="card" onclick="flip(this)" data-fr="${esc(v[0])}"><div class="fc front">${icon(v[0],v[2])}<span lang="fr" dir="ltr">${esc(v[0])}</span></div><div class="fc back">${icon(v[0],v[2])}<span>${esc(v[1])}</span></div></div>`).join('')}</div>`});
 if(l.quiz||l.blanks)P.push({k:'game',h:hd('⭐ Quiz · اختبر نفسك')+(l.quiz?l.quiz.map((q,i)=>quiz(q,l.n+'_'+i)).join(''):'')+(l.blanks?`<h3>✏️ Complétez · أكمل بالكلمة المناسبة</h3>${l.blanks.map((b,i)=>blank(b,l.n+'b'+i)).join('')}`:'')});
 if(l.match)P.push({k:'game',h:hd('🔗 Reliez · لعبة التوصيل')+matcher(l.match,l.n)});
 if(l.projects){P.push({h:hd('🎤 Les 4 projets (p.38) · المشاريع')+`<p class="note">اختر مشروعًا واحدًا — 5 phrases minimum.</p><div class="projs">${l.projects.map((p,i)=>`<div class="proj"><h3 lang="fr" dir="ltr">${esc(p[0])}</h3><small lang="fr" dir="ltr">${esc(p[1])}</small>${p[2].map(s=>`<label class="chk"><input type="checkbox" onchange="this.checked&&star()">${F(s[0],s[1])}</label>`).join('')}</div>`).join('')}</div>`});
  P.push({h:hd('🔑 5 mots-clés, pas de phrases ! · الملصق المساعد')+`<div class="ret">${l.keys.map(k=>`<div class="rc">${F(k,'')}</div>`).join('')}</div><h3>🧩 Je construis la phrase</h3>${l.build.map((s,i)=>builder(s,'12_'+i)).join('')}`});}
});
P.push({k:'credits',h:`<div class="credits"><img class="logo sm" src="${LOGO}" alt=""><h2 id="about-book">عن الكتاب · <span lang="fr">À propos</span></h2>
<dl><dt>العنوان</dt><dd><span lang="fr" dir="ltr">Bonjour La France — Programme de français EL101</span> · اللغة الفرنسية - مادة الاختياري الحر - مقرر رقم <bdi dir="ltr">EL101</bdi></dd>
<dt lang="fr" dir="ltr">Élaboré par</dt><dd lang="fr" dir="ltr">Anwar Issa Al-Radhwan (Superviseur)<br>Mohammad Abdullah AlOtaibi<br>Abdulkarim Hussain AlMoumen<br>Latifa Faisal Fathallah<br>Hafsa Saleh AlZaidani</dd>
<dt lang="fr" dir="ltr">Révisé par</dt><dd lang="fr" dir="ltr">Bachaèr Moussa Bughdadi (Superviseur)<br>Mohammad Abdullah AlOtaibi</dd>
<dt>الجهة</dt><dd>وزارة التربية · <span lang="fr" dir="ltr">Département des programmes</span></dd>
<dt>العام الدراسي</dt><dd><bdi dir="ltr">1448 · 2026 – 2027</bdi></dd>
<dt>الإصدار</dt><dd><span lang="fr" dir="ltr">1ère édition</span> · <bdi dir="ltr">2026 - 2027</bdi></dd></dl>

<h2 id="about-site">عن نسخة الكتاب التفاعلي</h2>
<div class="credblk"><b>وزارة التربية</b><b>منطقة حولي التعليمية</b><b class="sch">ثانوية سلوى - نظام المسارات</b>مدير إدارة التوجيه الفني للغة الفرنسية: أ. أنوار عيسى الرضوان<br>الموجه الفني: أ. وفاء العلي | المديرة: أ. شريفة عبدالعزيز سعود الصقر<br>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص<br>إعداد المعلمة: أ. بروج م. شعيب</div>
<dl><dt>العنوان</dt><dd><span lang="fr" dir="ltr">Bonjour La France ! — Le livre vivant</span> · الكتاب التفاعلي للمقرر الاختياري</dd>
<dt>الجهة</dt><dd>وزارة التربية، منطقة حولي التعليمية · ثانوية سلوى - نظام المسارات · قسم اللغة الفرنسية</dd>
<dt>العام الدراسي</dt><dd><bdi dir="ltr">2026 / 2027</bdi></dd><dt>الإصدار</dt><dd><bdi dir="ltr">v2.1 · 2026-11</bdi></dd>
<dt>المصدر</dt><dd>مبني على دروس كتاب <span lang="fr" dir="ltr">Bonjour La France</span> (المقرر الاختياري) لأغراض تعليمية داخل الصف.</dd>
<dt>الخصوصية</dt><dd>يعمل الكتاب دون إنترنت، ولا يجمع أي بيانات ولا يستخدم أدوات تتبّع. النجوم تُحفظ على جهاز الطالب فقط.</dd>
<dt>ملاحظات</dt><dd>نرحّب بملاحظات المعلمين والطلاب عبر قسم اللغة الفرنسية بالمدرسة.</dd></dl>
<p class="fine">© <bdi dir="ltr">2026</bdi> أ. بروج م. شعيب، ثانوية سلوى - نظام المسارات، منطقة حولي التعليمية. جميع الحقوق محفوظة. يُمنع النشر التجاري.</p>
<div class="attr"><b>أصوات الكتاب</b><div>الصوت النسائي (السرد، نورة، ماري، والمفردات): <span lang="fr" dir="ltr">Piper fr_FR-siwis-medium</span> — رخصة <bdi dir="ltr">CC BY 4.0</bdi>، من قاعدة بيانات SIWIS (جامعة إدنبرة). الناشر: rhasspy / Michael Hansen.</div><div>الصوت الرجالي (أحمد، الموظف، السائق، النادل…): <span lang="fr" dir="ltr">Microsoft Neural fr-FR-HenriNeural</span>.</div><small>Yamagishi, J.; Honnet, P.-E.; Garner, P.; Lazaridis, A. (2017). The SIWIS French Speech Synthesis Database. University of Edinburgh. <a href="https://doi.org/10.7488/ds/1705" rel="noopener" target="_blank">doi:10.7488/ds/1705</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" target="_blank">CC BY 4.0</a></small></div></div>`});
P.push({k:'end',h:`<div class="cover end"><img class="logo" src="${LOGO}" alt=""><h1 lang="fr" dir="ltr">Bravo ! 🎉</h1><div class="sub2">أحسنت! أنهيت الكتاب</div><div class="bigstar" id="endstars"></div><div class="teacher"><div class="credblk"><b>وزارة التربية</b><b>منطقة حولي التعليمية</b><b class="sch">ثانوية سلوى - نظام المسارات</b>مدير إدارة التوجيه الفني للغة الفرنسية: أ. أنوار عيسى الرضوان<br>الموجه الفني: أ. وفاء العلي | المديرة: أ. شريفة عبدالعزيز سعود الصقر<br>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص<br>إعداد المعلمة: أ. بروج م. شعيب</div></div><button class="big" onclick="go(1)">📚 الفهرس</button> <button class="big alt" onclick="if(confirm('تصفير النجوم؟')){stars=0;localStorage.lvStars=0;star(0)}">↺ تصفير النجوم</button></div>`});

function builder(s,id){const w=s.split(' ');return `<div class="build" data-s="${esc(s)}" id="bd${id}"><div class="slot"></div><div class="pool">${shuffle(w).map(x=>`<span class="chip" draggable="true">${esc(x)}</span>`).join('')}</div><div class="bctl"><button onclick="bReset(this)">↺</button><button onclick="say(this.closest('.build').dataset.s)">🔊</button><span class="ok ans hide" lang="fr" dir="ltr">${esc(s)}</span></div></div>`;}
function quiz(q,id){return `<div class="quiz" data-a="${q[3]}">${F(q[0],q[1],'q')}<div class="opts">${q[2].map((o,i)=>`<button data-i="${i}" lang="fr" dir="ltr">${esc(o)}</button>`).join('')}</div></div>`;}
function blank(b,id){return `<div class="blank" data-a="${esc(b[1])}"><div class="bs" lang="fr" dir="ltr">${esc(b[0]).replace('___','<span class="gap">_____</span>')}</div><div class="opts">${b[2].map(o=>`<button lang="fr" dir="ltr">${esc(o)}</button>`).join('')}</div><span class="ans hide" lang="fr" dir="ltr">✓ ${esc(b[0].replace('___',b[1]))}</span></div>`;}
function matcher(pairs,n){return `<div class="match" data-n="${n}"><div class="col a">${pairs.map((p,i)=>`<button data-k="${i}" lang="fr" dir="ltr">${esc(p[0])}</button>`).join('')}</div><div class="col b">${shuffle(pairs.map((p,i)=>[p[1],i])).map(p=>`<button data-k="${p[1]}" dir="auto">${esc(p[0])}</button>`).join('')}</div></div><div class="ans hide note">${pairs.map(p=>esc(p[0])+' ↔ '+esc(p[1])).join(' · ')}</div>`;}

/* ---------- interactions ---------- */
document.addEventListener('click',e=>{
 const tr=e.target.closest('.tr');if(tr){tr.parentElement.classList.toggle('open');e.stopPropagation();return;}
 const sp=e.target.closest('.say');if(sp&&!e.target.closest('input')){document.querySelectorAll('.speaking').forEach(x=>x.classList.remove('speaking'));sp.classList.add('speaking');say(sp.dataset.fr,()=>sp.classList.remove('speaking'),sayEl(sp));return;}
 const qb=e.target.closest('.quiz .opts button');if(qb){const q=qb.closest('.quiz');if(q.classList.contains('done'))return;if(+qb.dataset.i==+q.dataset.a){qb.classList.add('good');q.classList.add('done');star();say(qb.textContent);}else{qb.classList.add('bad');setTimeout(()=>qb.classList.remove('bad'),700);}return;}
 const bb=e.target.closest('.blank .opts button');if(bb){const q=bb.closest('.blank');if(q.classList.contains('done'))return;if(bb.textContent==q.dataset.a){q.querySelector('.gap').textContent=bb.textContent;q.querySelector('.gap').classList.add('filled');bb.classList.add('good');q.classList.add('done');star();say(q.querySelector('.bs').textContent);}else{bb.classList.add('bad');setTimeout(()=>bb.classList.remove('bad'),700);}return;}
 const mb=e.target.closest('.match button');if(mb&&!mb.classList.contains('good')){const m=mb.closest('.match');const side=mb.closest('.col').classList.contains('a')?'a':'b';
  if(side=='a'&&/[a-zA-Zéèàç]/.test(mb.textContent))say(mb.textContent);
  m.querySelectorAll('.col.'+side+' .sel').forEach(x=>x.classList.remove('sel'));mb.classList.add('sel');
  const A=m.querySelector('.col.a .sel'),B=m.querySelector('.col.b .sel');
  if(A&&B){if(A.dataset.k==B.dataset.k){A.className=B.className='good';star();if(!m.querySelector('.col.a button:not(.good)')){toast('🎉 Bravo ! أحسنت');star(2);}}else{A.classList.add('bad');B.classList.add('bad');setTimeout(()=>{A.className='';B.className='';},600);}}return;}
 const ch=e.target.closest('.chip');if(ch){const b=ch.closest('.build');(ch.parentElement.classList.contains('pool')?b.querySelector('.slot'):b.querySelector('.pool')).appendChild(ch);checkB(b);return;}
});
function checkB(b){const got=[...b.querySelectorAll('.slot .chip')].map(c=>c.textContent).join(' ');if(!b.querySelector('.pool .chip')){if(got==b.dataset.s){b.classList.add('done');star();say(got);}else{b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),700);}}}
function bReset(btn){const b=btn.closest('.build');b.classList.remove('done');shuffle([...b.querySelectorAll('.chip')]).forEach(c=>b.querySelector('.pool').appendChild(c));}
let dragC=null;document.addEventListener('dragstart',e=>{if(e.target.classList&&e.target.classList.contains('chip'))dragC=e.target;});
document.addEventListener('dragover',e=>{if(dragC&&e.target.closest('.slot,.pool'))e.preventDefault();});
document.addEventListener('drop',e=>{const z=e.target.closest('.slot,.pool');if(dragC&&z&&z.closest('.build')==dragC.closest('.build')){e.preventDefault();const t=e.target.closest('.chip');t&&t!=dragC?z.insertBefore(dragC,t):z.appendChild(dragC);checkB(z.closest('.build'));}dragC=null;});
function flip(c){c.classList.toggle('flipped');if(c.classList.contains('flipped'))say(c.dataset.fr);}
function reveal(b){b.nextElementSibling.classList.remove('hide');b.nextElementSibling.classList.add('shown');b.remove();star();}
let dlgRun=0;
function stopDlg(){dlgRun++;stopSay();document.querySelectorAll('.line.on,.who.talk').forEach(x=>x.classList.remove('on','talk'));document.querySelectorAll('.bubble').forEach(b=>b.classList.remove('show'));}
function playDlg(n){stopDlg();const run=dlgRun,l=L.find(x=>x.n==n),names=Object.keys(l.cast);let i=0;
 const pitches=[1.04,0.94,1.12];
 const step=()=>{if(run!=dlgRun)return;document.querySelectorAll('#lines'+n+' .line').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.who').forEach(x=>x.classList.remove('talk'));
  if(i>=l.dlg.length){$('#bub'+n).classList.remove('show');star();return;}
  const d=l.dlg[i],ln=document.querySelector(`#lines${n} .line[data-i="${i}"]`),wi=names.indexOf(d[0]);ln.classList.add('on');/* no auto-scroll during playback: highlight only */
  const who=document.getElementById('p'+n+'_'+wi);who&&who.classList.add('talk');const bub=$('#bub'+n);
  const toks=d[1].split(' ');bub.innerHTML=`<b>${esc(d[0])}</b><span lang="fr" dir="ltr">${toks.map(w=>`<i>${esc(w)}</i>`).join(' ')}</span><em class="ar">${esc(d[2])}</em>`;bub.className='bubble show '+(wi==0?'l':'r');
  const ws=[...bub.querySelectorAll('i')];const spoken=ws.map((w,j)=>sanitize(w.textContent)?j:-1).filter(j=>j>=0);
  let got=false,k=0;const light=m=>{for(let j=0;j<=Math.min(m,spoken.length-1);j++)ws[spoken[j]].classList.add('lit');ws.forEach((w,j)=>{if(!sanitize(w.textContent)&&j<(spoken[m]||0))w.classList.add('lit')});};
  const tick=setInterval(()=>{if(run!=dlgRun||got){clearInterval(tick);return;}light(k++);},slow?480:330);
  say(d[1],()=>{clearInterval(tick);ws.forEach(w=>w.classList.add('lit'));setTimeout(()=>{i++;step();},420);},{g:spkG(d[0]),pitch:1,onword:m=>{if(!got){got=true;clearInterval(tick);}light(m);}});};
 step();}
/* ---------- book / flip ---------- */
function render(){const pg=$('#page');pg.innerHTML=P[cur].h;pg.className='page '+(P[cur].k||'');pg.scrollTop=0;
 $('#bar').style.width=(cur/(P.length-1)*100)+'%';$('#pno').textContent=(cur+1)+' / '+P.length;
 const es=$('#endstars');if(es)es.textContent='⭐ '+stars;applyTeacher();}
function go(i,dir){i=Math.max(0,Math.min(P.length-1,i));if(i==cur)return;stopDlg();const d=dir||(i>cur?1:-1);
 const leaf=document.createElement('div');leaf.className='page leaf '+(d>0?'fwd':'back');leaf.innerHTML=$('#page').innerHTML;$('#book').appendChild(leaf);
 cur=i;render();setTimeout(()=>leaf.remove(),750);}
function goLesson(n){go(LS[n]);}
const next=()=>go(cur+1),prev=()=>go(cur-1);
document.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='ArrowLeft'||e.key=='PageDown'||e.key==' '){e.preventDefault();next();}if(e.key=='ArrowRight'||e.key=='PageUp'){e.preventDefault();prev();}if(e.key=='Home')go(0);});
let tx=null;document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>90&&!e.target.closest('.chip,.cards'))dx>0?next():prev();tx=null;});
function tgl(k,b){document.body.classList.toggle(k);b.classList.toggle('act');if(k=='teacher')applyTeacher();}
let showAns=false;function applyTeacher(){document.querySelectorAll('#page .ans').forEach(a=>{if(document.body.classList.contains('teacher'))a.classList.toggle('hide',!showAns&&!a.classList.contains('shown'));});}
function toggleAns(b){showAns=!showAns;b.classList.toggle('act',showAns);document.querySelectorAll('#page .ans').forEach(a=>a.classList.toggle('hide',!showAns));}
$('#stars').textContent='⭐ '+stars;
document.body.insertAdjacentHTML('afterbegin',`<svg width=0 height=0 style=position:absolute aria-hidden=true>${DEFS.replace('</defs>','<linearGradient id="gN" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c528c"/><stop offset="1" stop-color="#13284a"/></linearGradient></defs>')}</svg>`);loadVoices&&loadVoices();


const EMRE=(function(){
  const src=Object.keys(EMAP).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  try{return new RegExp(src+'|\\p{Extended_Pictographic}\\uFE0F?','gu');}catch(e){return new RegExp(src,'g');}
})();
function ci(n){return `<img class="ci" src="${CICO[n]||CICO.star}" alt="" aria-hidden="true">`;}
function comicify(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode.closest('script,style,textarea,svg')?2:(EMRE.lastIndex=0,EMRE.test(n.nodeValue)?1:2)});
 const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const sp=document.createElement('span');sp.className='cw';sp.innerHTML=esc(n.nodeValue).replace(EMRE,m=>ci(EMAP[m]||EMAP[m.replace('\uFE0F','')]||'star'));n.replaceWith(sp);});}
const _render=render;render=function(){_render();const pg=$('#page');comicify(pg);
 const lo=pg.querySelector('.lopen');if(lo&&!lo.querySelector('.ohero')){const n=+lo.querySelector('.num').textContent;if(SCIMG[n]){const d=document.createElement('div');d.className='ohero';d.innerHTML=`<img src="${SCIMG[n]}" alt="">`;lo.insertBefore(d,lo.querySelector('h1'));}}
 const cv=pg.querySelector('.cover:not(.end)');if(cv&&!cv.querySelector('.chero')){const d=document.createElement('div');d.className='chero';d.innerHTML=`<img src="${COVERIMG}" alt="">`;const btn=cv.querySelector('button,.big,.cta');btn?btn.parentNode.insertBefore(d,btn):cv.appendChild(d);}
 const dc=pg.querySelector('.cover .deco');if(dc&&!dc.dataset.c){dc.dataset.c=1;dc.innerHTML=['eiffel','croissant','taxi','museum','ticket'].map(k=>ci(k)).join('');}
 const en=pg.querySelector('.cover.end');if(en&&!en.querySelector('.ehero')){const d=document.createElement('div');d.className='ehero';d.innerHTML=ci('trophy');en.insertBefore(d,en.querySelector('h1'));}
 const h2=pg.querySelector('h2');if(h2&&/Les 4 projets/.test(h2.textContent)&&!pg.querySelector('.ohero')){const d=document.createElement('div');d.className='ohero pj';d.innerHTML=`<img src="${SCIMG[12]}" alt="">`;h2.after(d);}
 };
const _star=star;star=function(n){_star(n);comicify($('#stars'));document.querySelectorAll('.pop').forEach(comicify);};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(x=>{const e=x.nodeType==1?x:x.parentNode;if(e&&e.closest&&!e.closest('.cw'))comicify(e)}))).observe(document.body,{childList:true,subtree:true});
/* SLIDEDATA external */

/* ===== Voix par genre ===== */
const FEM=/am[ée]lie|audrey|aur[ée]lie|marie|julie|hortense|denise|[ée]lo[iï]se|c[ée]line|vivienne|celeste|c[ée]leste|virginie|chantal|sylvie|brigitte|claire|josephine|joséphine|yvette|coralie|charline|jacqueline|ariane|\bfemale\b|femme|google français|google francais|fr-fr-standard-[ace]|fr-fr-wavenet-[ace]|neural2-[ace]/i;
const MASC=/thomas|daniel|nicolas|henri|antoine|paul|claude|r[ée]my|jean|alain|guillaume|fabrice|gerard|gérard|yves|mathieu|olivier|jérôme|jerome|\bmale\b|homme|fr-fr-standard-[bd]|fr-fr-wavenet-[bd]|neural2-[bd]/i;
function vGender(v){const n=v.name+' '+(v.voiceURI||'');if(/female|femme/i.test(n))return 'f';if(/\bmale\b|homme/i.test(n))return 'm';if(FEM.test(n))return 'f';if(MASC.test(n))return 'm';return '?';}
function pickGV(list,g,saved){const fr=list.filter(v=>/^fr/i.test(v.lang));const s=fr.find(v=>v.name==saved);if(s)return {v:s,shift:1};
 const best=fr.filter(v=>vGender(v)==g).sort((a,b)=>(typeof scoreV=='function'?scoreV(b)-scoreV(a):0))[0];
 if(best)return {v:best,shift:1};const any=fr[0]||null;return {v:any,shift:g=='f'?1.25:0.78};}
function spkG(name){if(!name)return null;for(const l of L){if(l.cast&&l.cast[name]!=null)return /^f/.test(l.cast[name])?'f':'m';}
 return /noura|marie|employée|réceptionniste|la voyageuse|julie|femme|fille|madame/i.test(name)?'f':'m';}
function gVoice(g){const list=('speechSynthesis' in window)?speechSynthesis.getVoices():[];return pickGV(list,g,localStorage['lvVoice_'+g]);}
function vSettings(){const list=('speechSynthesis' in window)?speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang)):[];
 const f=gVoice('f'),m=gVoice('m');const opt=g=>list.map(v=>`<option ${((g=='f'?f:m).v==v)?'selected':''} value="${esc(v.name)}">${esc(v.name)} ${vGender(v)=='f'?'♀':vGender(v)=='m'?'♂':''}</option>`).join('');
 const warn=[];if(f.shift!=1)warn.push('ما في صوت فرنسي نسائي واضح على الجهاز — نستخدم صوت متوفر مع رفع الطبقة.');if(m.shift!=1)warn.push('ما في صوت فرنسي رجالي واضح — نستخدم صوت متوفر مع خفض الطبقة.');
 return `<div class="vset"><h3>🎙️ أصوات الشخصيات</h3><label>👩 صوت البنات (Noura، Marie…) <select onchange="localStorage.lvVoice_f=this.value;say('Bonjour, je m\\'appelle Noura.',null,{g:\'f\'})">${opt('f')||'<option>—</option>'}</select></label>
 <label>👨 صوت الرجال (Ahmad، الموظف، السائق…) <select onchange="localStorage.lvVoice_m=this.value;say('Bonjour, je m\\'appelle Ahmad.',null,{g:\'m\'})">${opt('m')||'<option>—</option>'}</select></label>${warn.map(w=>`<p class="vwarn">⚠️ ${w}</p>`).join('')}</div>`;}
function vNotice(){const ns=document.querySelectorAll('.vnote');if(!ns.length)return;const f=gVoice('f'),m=gVoice('m');
 const h=`🎙️ ♀ ${f.v?esc(f.v.name):'—'}${f.shift!=1?' (طبقة مرفوعة)':''} · ♂ ${m.v?esc(m.v.name):'—'}${m.shift!=1?' (طبقة منخفضة)':''} <button onclick="vOpen()">⚙️ اختر الأصوات</button>`;ns.forEach(n=>n.innerHTML=h);}
function vOpen(){let d=document.getElementById('vdlg');if(!d){d=document.createElement('div');d.id='vdlg';document.body.appendChild(d);}d.innerHTML=`<div class="vbox">${vSettings()}<button class="big" onclick="this.closest('#vdlg').remove();vNotice()">تم ✓</button></div>`;}
if('speechSynthesis' in window){speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',vNotice);setTimeout(vNotice,1600);}

function sayEl(sp){const ln=sp.closest('.line');const b=ln&&ln.querySelector('.sp');return {g:b?spkG(b.textContent):(sp.dataset.g||null)};}

/* ===== Projet unifié : framework ===== */
const SLIDES={}; /* SLIDES[n]=[{k:'kicker',t:{fr,ar},l:[{fr,ar,a}]}] — à remplir quand l'enseignante choisit ses présentations */
const OLDP=P.slice(),OLDLS=Object.assign({},LS);
const DONE=(function(){try{return JSON.parse(localStorage.lvDone||'{}')||{}}catch(e){return {}}}());
function markDone(n,t){DONE[n]=DONE[n]||[];if(!DONE[n].includes(t)){DONE[n].push(t);localStorage.lvDone=JSON.stringify(DONE);}}
const TABS=[['exp','📽️','Explication','شرح الدرس'],['dlg','💬','Dialogue','الحوار'],['voc','🃏','Vocabulaire','المفردات'],['ret','🧠','Je retiens','القواعد'],['jeux','🧩','Jeux','الألعاب'],['quiz','⭐','Quiz','الاختبار']];
const pct=n=>Math.round(100*((DONE[n]||[]).length)/TABS.length);
const strip=h=>h.replace(/<div class="lh">[\s\S]*?<\/div><h2>/,'<h2>');
function slideViewer(l){const S=(typeof SLIDEDATA!='undefined'&&SLIDEDATA[l.n])||[];
 if(!S.length)return `<div class="sv ph"><div class="draft">🚧 هذا الدرس بانتظار اختيار المعلمة لعرض الشرح</div><div class="sl on"><div class="sk" lang="fr" dir="ltr">Leçon ${l.n} · Explication</div><h3 lang="fr" dir="ltr">${esc(l.t)}</h3><p>المعلمة بتحدد ملف الشرح لهالدرس قريب، وبينعرض هني.</p><p class="note">Placeholder — en attente du choix de l'enseignante.</p></div></div>`;
 return `<div class="sv" data-n="${l.n}" data-i="0"><div class="svimg"><img alt="Diapositive" decoding="async"></div><div class="svflag"></div><div class="svtxt" aria-live="polite"></div><div class="svnav"><button onclick="svGo(this,-1)" aria-label="السابق">›</button><span class="svc"></span><button onclick="svGo(this,1)" aria-label="التالي">‹</button><button class="svall" onclick="svRead(this)">🔊 اقرأ الشريحة</button></div><div class="svcred credblk"><b>وزارة التربية</b><b>منطقة حولي التعليمية</b><b class="sch">ثانوية سلوى - نظام المسارات</b>مدير إدارة التوجيه الفني للغة الفرنسية: أ. أنوار عيسى الرضوان<br>الموجه الفني: أ. وفاء العلي | المديرة: أ. شريفة عبدالعزيز سعود الصقر<br>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص<br>إعداد المعلمة: أ. بروج م. شعيب</div></div>`;}
function svPaint(v){const S=SLIDEDATA[v.dataset.n],i=+v.dataset.i,s=S[i];v.querySelector('img').src=s.img;v.querySelector('.svc').textContent=(i+1)+' / '+S.length;
 v.querySelector('.svtxt').innerHTML=s.l.length?s.l.map(x=>`<span class="say svl" data-fr="${esc(x)}" lang="fr" dir="ltr">🔈 ${esc(x)}</span>`).join(''):'<span class="note">—</span>';
 const f=v.querySelector('.svflag');f.textContent=s.f?'⚠️ للمراجعة (وضع المعلمة): '+s.f+' — شريحة '+s.p+' في الملف الأصلي':'';f.style.display=s.f?'':'none';
 if(S[i+1]){const im=new Image();im.src=S[i+1].img;}}
function svRead(b){const v=b.closest('.sv');say(SLIDEDATA[v.dataset.n][+v.dataset.i].l.join('. '));}
document.addEventListener('click',e=>{const x=e.target.closest('.svl');if(x){e.stopPropagation();say(x.dataset.fr);}},true);
function svGo(b,d){const v=b.closest('.sv'),S=SLIDEDATA[v.dataset.n];v.dataset.i=Math.max(0,Math.min(S.length-1,+v.dataset.i+d));stopSay();svPaint(v);}
function memory(l,id){const v=(l.voc||[]).filter(x=>!/^[\d٠-٩]+$/.test(x[1])||true).slice(0,6);if(v.length<3)return '';
 const c=shuffle(v.flatMap((x,i)=>[{k:i,t:x[0],fr:1},{k:i,t:x[1],fr:0}]));
 return `<h3>🧠 Memory · لعبة الذاكرة</h3><p class="note">اقلب بطاقتين: الكلمة الفرنسية ومعناها.</p><div class="mem" id="mem${id}">${c.map(x=>`<button class="mc" data-k="${x.k}" ${x.fr?`data-fr="${esc(x.t)}" lang="fr" dir="ltr"`:''}><span>${esc(x.t)}</span></button>`).join('')}</div>`;}
document.addEventListener('click',e=>{const m=e.target.closest('.mc');if(!m||m.classList.contains('ok')||m.classList.contains('up'))return;const g=m.closest('.mem');const up=g.querySelectorAll('.mc.up');if(up.length>=2)return;m.classList.add('up');if(m.dataset.fr)say(m.dataset.fr);
 const u=g.querySelectorAll('.mc.up');if(u.length==2){if(u[0].dataset.k==u[1].dataset.k){u.forEach(x=>{x.classList.remove('up');x.classList.add('ok')});star();if(!g.querySelector('.mc:not(.ok)')){toast('🎉 Bravo ! أحسنت');star(2);}}else setTimeout(()=>u.forEach(x=>x.classList.remove('up')),900);}},true);
function lessonPage(l,i){const s=OLDLS[l.n],e=i+1<L.length?OLDLS[L[i+1].n]:OLDP.findIndex(p=>p.k=='credits');const sub=OLDP.slice(s,e);
 const B={dlg:[],voc:[],ret:[],jeux:[],quiz:[]};
 sub.slice(1).forEach(p=>{const h=p.h;const k=/class="stage"/.test(h)?'dlg':/class="cards"/.test(h)?'voc':/class="match"/.test(h)?'jeux':/class="(quiz|blank)"/.test(h)?'quiz':'ret';B[k].push(strip(h));});
 B.dlg=B.dlg.map(h=>'<div class="vnote"></div>'+h);const mem=memory(l,l.n);if(mem)B.jeux.push(mem);
 const tabs=TABS.filter(t=>t[0]=='exp'||B[t[0]].length);
 return {k:'lesson',n:l.n,h:`<div class="lhero"><div class="lnum">${l.n}</div><div><div class="lk" lang="fr" dir="ltr">Leçon ${l.n} · ${l.p}</div><h1 lang="fr" dir="ltr">${l.ic} ${esc(l.t)}</h1><div class="sub2">${esc(l.ar)}</div><button type="button" class="imSimBtn" onclick="event.stopPropagation();openSim(${l.n})">🎬 Simulation · المحاكاة</button></div>${SCIMG[l.n]?`<img class="lhimg" src="${SCIMG[l.n]}" alt="">`:''}</div>
 <div class="tabs" role="tablist">${tabs.map((t,j)=>`<button role="tab" class="${j?'':'on'}" data-t="${t[0]}" onclick="tabGo(this)"><b>${t[1]}</b><span lang="fr" dir="ltr">${t[2]}</span><small>${t[3]}</small></button>`).join('')}</div>
 ${tabs.map((t,j)=>`<section class="tp${j?' hide':''}" data-t="${t[0]}">${t[0]=='exp'?`<h2>📽️ Explication de la leçon · شرح الدرس</h2>${slideViewer(l)}<div class="predict"><div class="ptag">🤔 Devine puis découvre · خمّن ثم اكتشف</div>${F(l.pred[0],l.pred[1],'q')}<button class="reveal" onclick="reveal(this)">👀 اكتشف الجواب</button><div class="ans hide">${F(l.pred[2],l.pred[3])}</div></div>`:B[t[0]].join('<hr class="sep2">')}</section>`).join('')}`};}
function tabGo(b){const pg=b.closest('.page');stopDlg();pg.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x==b));pg.querySelectorAll('.tp').forEach(x=>x.classList.toggle('hide',x.dataset.t!=b.dataset.t));markDone(P[cur].n,b.dataset.t);}
/* --- banque de questions (contenu du livre uniquement) --- */
function bank(level){const Q=[];
 L.forEach(l=>{const tag='L'+l.n;
  (l.quiz||[]).forEach(q=>Q.push({lv:2,tag,q:q[0],ar:q[1],o:q[2],a:q[3]}));
  const v=(l.voc||[]).filter(x=>!/^[\d٠-٩]+$/.test(x[1]));v.forEach(x=>{const d=shuffle(v.filter(y=>y!=x)).slice(0,2);if(d.length<2)return;const o=shuffle([x,...d]);Q.push({lv:1,tag,q:x[0],ar:'ما معنى الكلمة؟',o:o.map(y=>y[1]),a:o.indexOf(x),oar:1});});
  const r=l.ret||[];r.forEach(x=>{const d=shuffle(L.flatMap(z=>z.ret||[]).filter(y=>y!=x&&y[1])).slice(0,2);if(!x[1])return;const o=shuffle([x,...d]);Q.push({lv:3,tag,q:x[1],ar:'اختر الجملة الفرنسية الصحيحة',o:o.map(y=>y[0]),a:o.indexOf(x),qar:1});});});
 const f=level==1?Q.filter(x=>x.lv<=2):level==2?Q:Q.filter(x=>x.lv>=2);return shuffle(f).slice(0,20);}
let CH=null;
function chStart(level){CH={lv:level,q:bank(level),i:0,ok:0};chShow();}
function chShow(){const w=$('#chbox');if(!CH){return;}if(CH.i>=CH.q.length){const best=Math.max(+(localStorage['lvBest'+CH.lv]||0),CH.ok);localStorage['lvBest'+CH.lv]=best;w.innerHTML=`<div class="chend"><div class="big2">${CH.ok} / ${CH.q.length}</div><p>${CH.ok>=16?'🏆 Excellent ! ممتاز':'💪 Continue ! كمّل'}</p><p class="note">أفضل نتيجة: ${best}/20</p><button class="big" onclick="chStart(${CH.lv})">🔁 تحدٍّ جديد</button></div>`;if(CH.ok)star(CH.ok>=16?3:1);return;}
 const q=CH.q[CH.i];w.innerHTML=`<div class="chq"><div class="chp"><span>${CH.i+1} / ${CH.q.length}</span><span>✅ ${CH.ok}</span><span lang="fr" dir="ltr">${q.tag.replace('L','Leçon ')}</span></div><div class="chbar"><i style="width:${100*CH.i/CH.q.length}%"></i></div>
 <div class="chqq">${q.qar?`<div class="arq">${esc(q.q)}</div>`:F(q.q,q.ar,'q')}${q.qar||q.oar?`<div class="note">${esc(q.ar)}</div>`:''}</div><div class="cho">${q.o.map((o,i)=>`<button data-i="${i}" ${q.oar?'':'lang="fr" dir="ltr"'} onclick="chAns(this)">${esc(o)}</button>`).join('')}</div></div>`;}
function chAns(b){const q=CH.q[CH.i];if(b.parentNode.dataset.done)return;b.parentNode.dataset.done=1;const ok=+b.dataset.i==q.a;b.classList.add(ok?'good':'bad');if(!ok)b.parentNode.children[q.a].classList.add('good');if(ok)CH.ok++;if(!q.oar)say(q.o[q.a]);setTimeout(()=>{CH.i++;chShow();},ok?900:1700);}
/* --- examen blanc --- */
function exBuild(){const l=L.filter(x=>x.dlg&&x.quiz&&x.quiz.length>=2)[Math.random()*8|0]||L[2];const all=bank(2);
 const p1=(l.quiz||[]).map(q=>({q:q[0],ar:q[1],o:q[2],a:q[3]}));const p2=all.filter(x=>x.oar).slice(0,6);const p3=bank(3).filter(x=>x.qar).slice(0,6);
 const mq=(q,k)=>`<div class="exq" data-a="${q.a}"><div class="exn">${k}</div>${q.qar?`<div class="arq">${esc(q.q)}</div>`:F(q.q,q.ar||'','q')}<div class="cho">${q.o.map((o,i)=>`<label><input type="radio" name="x${k}" value="${i}"> <span ${q.oar?'':'lang="fr" dir="ltr"'}>${esc(o)}</span></label>`).join('')}</div></div>`;
 let k=0;$('#exbox').innerHTML=`<h3>Partie 1 · Compréhension écrite — فهم المقروء</h3><div class="lines">${l.dlg.map(d=>`<div class="line"><b class="sp">${esc(d[0])}</b>${F(d[1],d[2])}</div>`).join('')}</div>${p1.map(q=>mq(q,++k)).join('')}
 <h3>Partie 2 · Vocabulaire — المفردات</h3>${p2.map(q=>mq(q,++k)).join('')}<h3>Partie 3 · Expressions — التعابير</h3>${p3.map(q=>mq(q,++k)).join('')}
 <h3>Partie 4 · Production — رتّب الجملة</h3>${(l.build||L[0].build).map((s,i)=>builder(s,'ex'+i)).join('')}
 <button class="big" onclick="exCorr()">✅ صحّح الامتحان</button><div id="exres"></div>`;}
function exCorr(){let ok=0,n=0;document.querySelectorAll('.exq').forEach(q=>{n++;const c=q.querySelector('input:checked');const a=+q.dataset.a;q.querySelectorAll('label').forEach((lb,i)=>lb.classList.toggle('good',i==a));if(c&&+c.value==a)ok++;else q.classList.add('wrong');});
 const b=document.querySelectorAll('#exbox .build');b.forEach(x=>{n+=1;if(x.classList.contains('done'))ok+=1;});const s=Math.round(20*ok/n);$('#exres').innerHTML=`<div class="chend"><div class="big2">${s} / 20</div><p class="note">${ok} إجابة صحيحة من ${n}</p></div>`;localStorage.lvExam=s;}
/* --- pages globales --- */
const NP=[];
const TOOLS=[['🎭','مشاهد تتكلم','شغّل المشهد وتابع كل كلمة وهي تنقرأ بصوت الشخصية','dlg'],['🔄','اقلب واحفظ','بطاقة بوجهين: الصورة والكلمة، ونطقها بضغطة','voc'],['🎯','تحدّي العشرين','عشرين سؤال يتغيرون كل مرة، وانت تختار الصعوبة','ch'],['🧱','ركّب الجملة','قواعد الدرس بخطوات صغيرة وترتيب كلمات','ret'],['🃏','طابق واربح','لعبة ذاكرة وتوصيل بين الفرنسي والعربي','jeux'],['📜','اقرأ وافهم','نص الحوار كامل مع أسئلة على الفهم','ex'],['🎧','أذن فرنسية','اسمع قبل لا تقرا، وخمّن المعنى','dlg'],['🗂️','بروفة الامتحان','ورقة تدريبية تنصحح وتطلع درجتك من ٢٠','ex']];
function lastL(){return +(localStorage.lvLast||1);}
NP.push({k:'home',h:`<div class="home2">
<section class="mast"><div class="mlogo"><img class="logo" src="${LOGO}" alt="شعار ثانوية سلوى - نظام المسارات"><div><b>وزارة التربية، منطقة حولي التعليمية · ثانوية سلوى - نظام المسارات</b><small>قسم اللغة الفرنسية · <bdi dir="ltr">2026 / 2027</bdi></small></div></div>
<div class="mpanel"><img src="${COVERIMG}" alt=""><div class="mcap"><div class="kick">دفترك الفرنسي المصوَّر</div><h1 lang="fr" dir="ltr">Bonjour La France !</h1><p>أحمد ونورة مسافرين باريس… وانت معاهم! كل محطة درس، وكل درس فيه مشهد وكلمات وألعاب.</p>
<div class="hbtn"><button class="big" onclick="goLesson(lastL())">📖 كمّل من وين وقفت</button><button class="big flexbtn" onclick="flexOpen()">📚 حصص Flex</button><button class="big alt" onclick="goK('challenge')">🎯 اختبر نفسك</button></div><div class="by"><div class="credblk"><b>وزارة التربية</b><b>منطقة حولي التعليمية</b><b class="sch">ثانوية سلوى - نظام المسارات</b>مدير إدارة التوجيه الفني للغة الفرنسية: أ. أنوار عيسى الرضوان<br>الموجه الفني: أ. وفاء العلي | المديرة: أ. شريفة عبدالعزيز سعود الصقر<br>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص<br>إعداد المعلمة: أ. بروج م. شعيب</div></div></div></div></section>
<section class="myway"><div><b>⭐ <span>${stars}</span></b><small>نجومك</small></div><div><b>${L.filter(l=>pct(l.n)==100).length}/12</b><small>دروس خلصتها</small></div><div><b>${localStorage.lvBest2||0}/20</b><small>أعلى نتيجة بالتحدّي</small></div><div><b>${localStorage.lvExam||'—'}</b><small>آخر بروفة امتحان</small></div></section>
<section><div class="strip"><span>🗺️</span><h2>رحلة الدروس</h2><small>من المطار لين آخر يوم في باريس</small></div><div class="lgrid2">${L.map(l=>`<button class="lp${pct(l.n)==100?' done':''}" onclick="goLesson(${l.n})"><i>${l.n}</i>${SCIMG[l.n]?`<img src="${SCIMG[l.n]}" alt="" loading="lazy">`:''}<b lang="fr" dir="ltr">${esc(l.t)}</b><small>${esc(l.ar)}</small><span class="pbar"><i style="width:${pct(l.n)}%"></i></span>${SLIDEDATA[l.n]?'<em>📽️ شرح مصوّر</em>':''}</button>`).join('')}</div></section>
<section><div class="strip"><span>🧰</span><h2>صندوق الأدوات</h2><small>اختر طريقتك في المراجعة</small></div><div class="htools">${TOOLS.map(f=>`<button class="tool" onclick="featGo('${f[3]}')"><span>${f[0]}</span><div><b>${f[1]}</b><small>${f[2]}</small></div></button>`).join('')}</div></section>
<section class="tnote"><img class="tav" src="${LOGO}" alt=""><div class="tbub"><div class="thead">من ابلتكم مدام بروج</div><blockquote id="tmsg" class="tm">هلا والله بعيالنا! هالموقع سويته عشانكم: افتحوه أي وقت، اسمعوا الجملة وعيدوها بصوتكم، وجربوا الألعاب لين تحسون إن الكلمة صارت لكم. الغلط جزء من التعلم، فلا تستحون منه. أنا فخورة فيكم.</blockquote><div class="sig">— أ. بروج م. شعيب</div></div></section>
<section class="vnote-wrap"><div class="vnote"></div></section>
<section class="bookbtn"><div class="strip"><span>📖</span><h2>متصفح الكتاب</h2><small>الكتاب الرسمي · الكتاب كاملًا · الغلاف إلى المراجع</small></div><button type="button" class="arcgo bookgo" onclick="goK('bookview')"><b>تصفح الكتاب →</b></button></section>
<section class="finale"><b>كل درس تخلصه = نجمة جديدة ⭐</b><button class="big" onclick="goLesson(1)">يلا نسافر ✈️</button></section></div>`});
const LP={};L.forEach((l,i)=>{LP[l.n]=NP.length;NP.push(lessonPage(l,i));});
NP.push({k:'challenge',h:`<h2>⚡ Challenge Total · التحدّي الشامل</h2><p class="note">عشرين سؤال من دروس الكتاب تتبدّل كل محاولة — حدد الصعوبة وانطلق:</p><div class="lvls"><button class="big" onclick="chStart(1)">🟢 Facile · سهل</button><button class="big" onclick="chStart(2)">🟡 Moyen · متوسط</button><button class="big" onclick="chStart(3)">🔴 Difficile · صعب</button></div><div id="chbox" class="chbox"></div>`});
NP.push({k:'exam',h:`<h2>📝 Examen blanc · نموذج امتحان</h2><p class="note">نموذج تدريبي مبني على محتوى الكتاب فقط. ليس امتحانًا رسميًا.</p><button class="big alt" onclick="exBuild()">🔁 نموذج جديد</button><div id="exbox"></div>`});
OLDP.filter(p=>p.k=='credits'||p.k=='end').forEach(p=>NP.push(p));
P.length=0;NP.forEach(p=>P.push(p));Object.keys(LS).forEach(k=>delete LS[k]);Object.assign(LS,LP);cur=0;
function goK(k){go(P.findIndex(p=>p.k==k));}
function featGo(t){if(t=='ch')return goK('challenge');if(t=='ex')return goK('exam');goLesson(1);setTimeout(()=>{const b=document.querySelector(`.tabs button[data-t="${t}"]`);b&&tabGo(b);},50);}
const _r2=render;render=function(){_r2();const p=P[cur];if(p.k=='lesson')localStorage.lvLast=p.n;vNotice();if(p.k=='lesson')markDone(p.n,'exp');document.querySelectorAll('.sv[data-n]').forEach(svPaint);if(p.k=='exam'&&!$('#exbox').innerHTML)exBuild();
 /* teacher message is the approved text; not overwritten from localStorage */};
document.querySelectorAll('header button[onclick="go(1)"]').forEach(b=>{b.setAttribute('onclick','go(0)');b.dataset.tip='الرئيسية';});

render();comicify(document.body);
