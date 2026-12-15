(function(){
  var sec = document.getElementById("sec-catechisme");
  if(!sec) return;
  var KEY = "cat_chapter";
  var input = document.getElementById("cat-search");
  var count = document.getElementById("cat-count");
  var empty = document.getElementById("cat-empty");
  var frh = document.getElementById("cat-frh");
  var fhp = document.getElementById("cat-fhp");
  var prev = document.getElementById("cat-prev");
  var next = document.getElementById("cat-next");
  var btns = Array.prototype.slice.call(frh.querySelectorAll(".fh"));
  var arts = Array.prototype.slice.call(sec.querySelectorAll("article.cat-chapter"));
  var qas = Array.prototype.slice.call(sec.querySelectorAll(".cat-qa"));
  var heads = Array.prototype.slice.call(sec.querySelectorAll(".cat-h"));
  var cur = 0;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function norm(s){ return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
  qas.forEach(function(q){ q._t = norm(q.textContent); });

  function pick(i, scroll){
    cur = i;
    btns.forEach(function(b,k){ b.classList.toggle("on", k===i); b.setAttribute("aria-pressed", k===i); });
    arts.forEach(function(a,k){ a.hidden = k!==i; });
    var d = arts[i].dataset;
    fhp.innerHTML = '<span class="tl-date">Chapitre '+d.num+' · '+d.mins+' min de lecture · '+esc(d.range)+'</span><h3>'+esc(d.title)+'</h3><p>'+esc(d.epi)+'</p>';
    prev.hidden = i===0; next.hidden = i===arts.length-1;
    if(i>0) prev.textContent = "← Chapitre "+arts[i-1].dataset.num+" · "+arts[i-1].dataset.title;
    if(i<arts.length-1) next.textContent = "Chapitre "+arts[i+1].dataset.num+" · "+arts[i+1].dataset.title+" →";
    try{ localStorage.setItem(KEY, i); }catch(e){}
    if(scroll) frh.scrollIntoView({behavior:"smooth", block:"start"});
    var b = btns[i];
    if(b && frh.scrollWidth > frh.clientWidth && frh.style.flexWrap !== "wrap"){ try{ b.scrollIntoView({inline:"center", block:"nearest"}); }catch(e){} }
  }
  frh.addEventListener("click", function(e){
    var b = e.target.closest(".fh"); if(!b) return;
    if(input.value){ input.value = ""; filter(); }
    pick(+b.dataset.p, true);
  });
  prev.addEventListener("click", function(){ pick(cur-1, true); });
  next.addEventListener("click", function(){ pick(cur+1, true); });

  function filter(){
    var terms = norm(input.value).split(/\s+/).filter(Boolean);
    if(!terms.length){
      sec.classList.remove("cat-searching");
      qas.forEach(function(q){ q.hidden = false; });
      heads.forEach(function(h){ h.hidden = false; });
      count.textContent = ""; empty.hidden = true; pick(cur, false); return;
    }
    sec.classList.add("cat-searching");
    var total = 0;
    qas.forEach(function(q){
      var ok = terms.every(function(t){ return q._t.indexOf(t) !== -1; });
      q.hidden = !ok; if(ok) total++;
    });
    heads.forEach(function(h){ h.hidden = true; });
    arts.forEach(function(a){ a.hidden = !a.querySelector(".cat-qa:not([hidden])"); });
    count.textContent = total + (total > 1 ? " questions trouvées" : " question trouvée") + " dans tout le catéchisme";
    empty.hidden = total > 0;
  }
  var timer;
  input.addEventListener("input", function(){ clearTimeout(timer); timer = setTimeout(filter, 150); });

  var start = 0;
  try{ var s = parseInt(localStorage.getItem(KEY), 10); if(s >= 0 && s < arts.length) start = s; }catch(e){}
  pick(start, false);
})();

/* ---------------- DATA ---------------- */

const ALPHABET = [
  {l:"А а", name:"a", sound:'comme "a" de "papa"', ex:"апартамент — appartement"},
  {l:"Б б", name:"бъ (be)", sound:'comme "b"', ex:"баба — grand-mère"},
  {l:"В в", name:"въ (ve)", sound:'comme "v"', ex:"вода — eau"},
  {l:"Г г", name:"гъ (gue)", sound:'comme "g" dur de "gare"', ex:"град — ville"},
  {l:"Д д", name:"дъ (de)", sound:'comme "d"', ex:"ден — jour"},
  {l:"Е е", name:"e", sound:'comme "è" de "mère"', ex:"есен — automne"},
  {l:"Ж ж", name:"жъ (je)", sound:'comme "j" de "jour"', ex:"жена — femme"},
  {l:"З з", name:"зъ (ze)", sound:'comme "z"', ex:"здраве — santé"},
  {l:"И и", name:"i", sound:'comme "i" de "ici"', ex:"име — prénom"},
  {l:"Й й", name:"и кратко (i court)", sound:'comme "y" de "yaourt"', ex:"той — lui"},
  {l:"К к", name:"къ (ke)", sound:'comme "k"', ex:"къща — maison"},
  {l:"Л л", name:"лъ (le)", sound:'comme "l"', ex:"лято — été"},
  {l:"М м", name:"мъ (me)", sound:'comme "m"', ex:"море — mer"},
  {l:"Н н", name:"нъ (ne)", sound:'comme "n"', ex:"небе — ciel"},
  {l:"О о", name:"o", sound:'comme "o" de "porte"', ex:"око — œil"},
  {l:"П п", name:"пъ (pe)", sound:'comme "p"', ex:"приятел — ami"},
  {l:"Р р", name:"ръ (re)", sound:'"r" roulé', ex:"риба — poisson"},
  {l:"С с", name:"съ (se)", sound:'comme "s" de "sale"', ex:"слънце — soleil"},
  {l:"Т т", name:"тъ (te)", sound:'comme "t"', ex:"тук — ici"},
  {l:"У у", name:"u", sound:'comme "ou" de "fou"', ex:"улица — rue"},
  {l:"Ф ф", name:"фъ (fe)", sound:'comme "f"', ex:"филм — film"},
  {l:"Х х", name:"хъ (he)", sound:'"h" fortement aspiré', ex:"хляб — pain"},
  {l:"Ц ц", name:"цъ (tse)", sound:'comme "ts" de "tsar"', ex:"цвете — fleur"},
  {l:"Ч ч", name:"чъ (tche)", sound:'comme "tch" de "tchèque"', ex:"час — heure"},
  {l:"Ш ш", name:"шъ (che)", sound:'comme "ch" de "chat"', ex:"шапка — chapeau"},
  {l:"Щ щ", name:"щъ (chte)", sound:'comme "cht"', ex:"щастие — bonheur"},
  {l:"Ъ ъ", name:"ер голям", sound:'voyelle neutre, "e" muet', ex:"възраст — âge"},
  {l:"Ь ь", name:"ер малък", sound:"signe mou", ex:"рядко използван"},
  {l:"Ю ю", name:"ю (yu)", sound:'comme "you"', ex:"юг — sud"},
  {l:"Я я", name:"я (ya)", sound:'comme "ya"', ex:"ябълка — pomme"},
];

function getWordItems(catKey){
  return VOCAB[catKey].items.filter(it => it.type !== "table");
}

const VOCAB = {
  lecon00: {label:"Leçon 0 : Alphabet & prononciation", items:[
    {bg:"българската азбука", tr:"balgarskata azbuka", fr:"l'alphabet bulgare"},
    {bg:"аз", tr:"az", fr:"je / moi"},
    {bg:"баба", tr:"baba", fr:"grand-mère"},
    {bg:"баща", tr:"bashta", fr:"père"},
    {bg:"българин", tr:"balgarin", fr:"Bulgare (homme)"},
    {bg:"вода", tr:"voda", fr:"eau"},
    {bg:"град", tr:"grad", fr:"ville"},
    {bg:"ден", tr:"den", fr:"jour"},
    {bg:"добре", tr:"dobre", fr:"bien"},
    {bg:"жена", tr:"zhena", fr:"femme / épouse"},
    {bg:"зима", tr:"zima", fr:"hiver"},
    {bg:"зелен", tr:"zelen", fr:"vert"},
    {bg:"име", tr:"ime", fr:"prénom / nom"},
    {bg:"кафе", tr:"kafe", fr:"café"},
    {bg:"книга", tr:"kniga", fr:"livre"},
    {bg:"лампа", tr:"lampa", fr:"lampe"},
    {bg:"лимон", tr:"limon", fr:"citron"},
    {bg:"майка", tr:"mayka", fr:"mère"},
    {bg:"мама", tr:"mama", fr:"maman"},
    {bg:"море", tr:"more", fr:"mer"},
    {bg:"мъж", tr:"mazh", fr:"homme / mari"},
    {bg:"небе", tr:"nebe", fr:"ciel"},
    {bg:"нощ", tr:"nosht", fr:"nuit"},
    {bg:"око", tr:"oko", fr:"œil"},
    {bg:"отивам", tr:"otivam", fr:"aller"},
    {bg:"път", tr:"pat", fr:"route / chemin / voyage"},
    {bg:"рамо", tr:"ramo", fr:"épaule"},
    {bg:"ръка", tr:"raka", fr:"main / bras"},
    {bg:"сирене", tr:"sirene", fr:"fromage blanc saumuré (féta)"},
    {bg:"слънце", tr:"slantse", fr:"soleil"},
    {bg:"сняг", tr:"snyag", fr:"neige"},
    {bg:"татко", tr:"tatko", fr:"papa"},
    {bg:"тук", tr:"tuk", fr:"ici"},
    {bg:"улица", tr:"ulitsa", fr:"rue"},
    {bg:"умен", tr:"umen", fr:"intelligent"},
    {bg:"филм", tr:"film", fr:"film"},
    {bg:"Франция", tr:"Frantsiya", fr:"France"},
    {bg:"хляб", tr:"hlyab", fr:"pain"},
    {bg:"хората", tr:"horata", fr:"les gens"},
    {bg:"хубав / хубава", tr:"hubav / hubava", fr:"beau / belle / joli"},
    {bg:"цвете", tr:"tsvete", fr:"fleur"},
    {bg:"час", tr:"chas", fr:"heure"},
    {bg:"четка", tr:"chetka", fr:"brosse"},
    {bg:"шапка", tr:"shapka", fr:"chapeau"},
    {bg:"шест", tr:"shest", fr:"six"},
    {bg:"щастие", tr:"shtastie", fr:"bonheur"},
    {bg:"ъгъл", tr:"agal", fr:"angle"},
    {bg:"юг", tr:"yug", fr:"sud"},
    {bg:"ябълка", tr:"yabalka", fr:"pomme"},
  ]},
  lecon01: {label:"Leçon 1 : Rencontre", items:[
    {bg:"среща", tr:"sreshta", fr:"rencontre"},
    {bg:"добър ден", tr:"dobar den", fr:"bonjour (dans la journée)"},
    {bg:"как сте?", tr:"kak ste?", fr:"comment allez-vous ?"},
    {bg:"добре съм", tr:"dobre sam", fr:"je vais bien"},
    {bg:"благодаря", tr:"blagodarya", fr:"merci"},
    {bg:"мерси", tr:"mersi", fr:"merci (courant / familier)"},
    {bg:"а Вие?", tr:"a Vie?", fr:"et vous ? (politesse)"},
    {bg:"вие", tr:"vie", fr:"vous (pluriel)"},
    {bg:"и аз съм добре", tr:"i az sam dobre", fr:"moi aussi, je vais bien"},
    {bg:"съм (съм, си, е, сме, сте, са)", tr:"sam (sam, si, e, sme, ste, sa)", fr:"être (présent)"},
    {bg:"добър / добре", tr:"dobar / dobre", fr:"bon / bien"},
    {bg:"капка по капка вир става", tr:"kapka po kapka vir stava", fr:"les petits ruisseaux font les grandes rivières"},
  ]},
  lecon02: {label:"Leçon 2 : Je suis de Sofia", items:[
    {bg:"откъде сте?", tr:"otkade ste?", fr:"d'où êtes-vous ?"},
    {bg:"от", tr:"ot", fr:"de (provenance) / depuis"},
    {bg:"София", tr:"Sofiya", fr:"Sofia"},
    {bg:"а Вие?", tr:"a Vie?", fr:"et vous ?"},
    {bg:"аз съм от Варна", tr:"az sam ot Varna", fr:"je suis de Varna"},
    {bg:"Варна", tr:"Varna", fr:"Varna"},
    {bg:"как се казвате?", tr:"kak se kazvate?", fr:"comment vous appelez-vous ?"},
    {bg:"казвам се...", tr:"kazvam se...", fr:"je m'appelle..."},
    {bg:"се", tr:"se", fr:"particule pronominale réfléchie"},
    {bg:"казвам", tr:"kazvam", fr:"dire / appeler (3e groupe)"},
    {bg:"пиша", tr:"pisha", fr:"écrire"},
    {bg:"чета", tr:"cheta", fr:"lire"},
    {bg:"буква (мн. букви)", tr:"bukva (mn. bukvi)", fr:"lettre (alphabet)"},
    {bg:"дума (мн. думи)", tr:"duma (mn. dumi)", fr:"mot (mots)"},
  ]},
  lecon03: {label:"Leçon 3 : Bienvenue", items:[
    {bg:"добре дошли!", tr:"dobre doshli!", fr:"bienvenue !"},
    {bg:"в България", tr:"v Balgariya", fr:"en Bulgarie"},
    {bg:"България", tr:"Balgariya", fr:"Bulgarie"},
    {bg:"коя е столицата на България?", tr:"koya e stolitsata na Balgariya?", fr:"quelle est la capitale de la Bulgarie ?"},
    {bg:"кой / коя / кое / кои", tr:"koy / koya / koe / koi", fr:"qui ? / quel(le) ?"},
    {bg:"столица (столицата)", tr:"stolitsa (stolitsata)", fr:"capitale (la capitale)"},
    {bg:"красиво име", tr:"krasivo ime", fr:"joli nom / beau prénom"},
    {bg:"красив / красиво", tr:"krasiv / krasivo", fr:"beau / joli"},
    {bg:"нали?", tr:"nali?", fr:"n'est-ce pas ?"},
    {bg:"да", tr:"da", fr:"oui"},
    {bg:"наистина", tr:"naistina", fr:"vraiment / en vérité"},
  ]},
  lecon04: {label:"Leçon 4 : Au bureau", items:[
    {bg:"здравейте!", tr:"zdraveyte!", fr:"salut ! (pluriel / politesse)"},
    {bg:"здравей!", tr:"zdravey!", fr:"salut ! (singulier familier)"},
    {bg:"здраве", tr:"zdrave", fr:"santé"},
    {bg:"къде отивате?", tr:"kade otivate?", fr:"où allez-vous ?"},
    {bg:"къде", tr:"kade", fr:"où ?"},
    {bg:"отивам", tr:"otivam", fr:"aller (3e groupe)"},
    {bg:"на работа", tr:"na rabota", fr:"au travail"},
    {bg:"работа", tr:"rabota", fr:"travail"},
    {bg:"къде е офисът Ви?", tr:"kade e ofisat Vi?", fr:"où est votre bureau ?"},
    {bg:"офис (офисът)", tr:"ofis (ofisat)", fr:"bureau (le bureau — sujet)"},
    {bg:"Ви", tr:"Vi", fr:"votre / à vous (pronom possessif court de politesse)"},
    {bg:"в центъра", tr:"v tsentara", fr:"dans le centre (non-sujet)"},
    {bg:"център (центърът)", tr:"tsentar (tsentarat)", fr:"centre (le centre — sujet)"},
    {bg:"булевард „Витоша“", tr:"bulevard „Vitosha“", fr:"boulevard Vitocha"},
    {bg:"булевард", tr:"bulevard", fr:"boulevard"},
    {bg:"номер", tr:"nomer", fr:"numéro"},
  ]},
  lecon05: {label:"Leçon 5 : Quelle heure est-il ?", items:[
    {bg:"колко е часът?", tr:"kolko e chasat?", fr:"quelle heure est-il ?"},
    {bg:"колко", tr:"kolko", fr:"combien ?"},
    {bg:"часът", tr:"chasat", fr:"l'heure (sujet)"},
    {bg:"два без пет", tr:"dva bez pet", fr:"deux heures moins cinq"},
    {bg:"два / две", tr:"dva / dve", fr:"deux (masc. / fém. et neutre)"},
    {bg:"без", tr:"bez", fr:"sans / moins (heure et soustraction)"},
    {bg:"пет", tr:"pet", fr:"cinq"},
    {bg:"ти", tr:"ti", fr:"tu / toi"},
    {bg:"бързаш ли?", tr:"barzash li?", fr:"te dépêches-tu ? / es-tu pressé(e) ?"},
    {bg:"бързам", tr:"barzam", fr:"se dépêcher / être pressé"},
    {bg:"ли", tr:"li", fr:"particule interrogative"},
    {bg:"тръгвам за Бургас", tr:"tragvam za Burgas", fr:"je pars pour Bourgas"},
    {bg:"тръгвам", tr:"tragvam", fr:"partir (3e groupe)"},
    {bg:"за", tr:"za", fr:"pour (destination / but)"},
    {bg:"Бургас", tr:"Burgas", fr:"Bourgas"},
    {bg:"кога тръгва влакът?", tr:"koga tragva vlakat?", fr:"quand part le train ?"},
    {bg:"кога", tr:"koga", fr:"quand ?"},
    {bg:"влакът", tr:"vlakat", fr:"le train (sujet)"},
    {bg:"в два часа и половина", tr:"v dva chasa i polovina", fr:"à deux heures et demie"},
    {bg:"часа", tr:"chasa", fr:"heures (forme numérale après un chiffre)"},
    {bg:"и", tr:"i", fr:"et / aussi"},
    {bg:"половина", tr:"polovina", fr:"demie"},
    {bg:"добър път!", tr:"dobar pat!", fr:"bon voyage ! / bonne route !"},
    {bg:"път", tr:"pat", fr:"chemin / route / voyage"},
  ]},
  lecon06: {label:"Leçon 6 : Quel jour sommes-nous ?", items:[
    {bg:"кой ден сме днес?", tr:"koy den sme dnes?", fr:"quel jour sommes-nous aujourd'hui ?"},
    {bg:"ден (мн. дни)", tr:"den (mn. dni)", fr:"jour (jours)"},
    {bg:"днес", tr:"dnes", fr:"aujourd'hui"},
    {bg:"сряда", tr:"sryada", fr:"mercredi"},
    {bg:"утре е четвъртък", tr:"utre e chetvartak", fr:"demain c'est jeudi"},
    {bg:"утре", tr:"utre", fr:"demain"},
    {bg:"четвъртък", tr:"chetvartak", fr:"jeudi"},
    {bg:"в петък", tr:"v petak", fr:"vendredi (jour précis)"},
    {bg:"петък", tr:"petak", fr:"vendredi"},
    {bg:"заминаваме за Пловдив", tr:"zaminavame za Plovdiv", fr:"nous partons pour Plovdiv"},
    {bg:"заминавам", tr:"zaminavam", fr:"partir (vers une destination)"},
    {bg:"Пловдив", tr:"Plovdiv", fr:"Plovdiv"},
    {bg:"колко дни ще останете там?", tr:"kolko dni shte ostanete tam?", fr:"combien de jours resterez-vous là-bas ?"},
    {bg:"ще останете", tr:"shte ostanete", fr:"vous resterez (futur)"},
    {bg:"там", tr:"tam", fr:"là / là-bas"},
    {bg:"три", tr:"tri", fr:"trois"},
    {bg:"събота", tr:"sabota", fr:"samedi"},
    {bg:"неделя", tr:"nedelya", fr:"dimanche"},
    {bg:"понеделник", tr:"ponedelnik", fr:"lundi"},
    {bg:"вторник", tr:"vtornik", fr:"mardi"},
    {bg:"вчера", tr:"vchera", fr:"hier"},
  ]},
  lecon07: {label:"Leçon 7 : Révision", items:[
    {bg:"преговор", tr:"pregovor", fr:"révision"},
    {bg:"но", tr:"no", fr:"mais"},
    {bg:"сега", tr:"sega", fr:"maintenant"},
    {bg:"живея (живееш, живее...)", tr:"zhiveya (zhiveesh, zhivee...)", fr:"habiter / vivre"},
    {bg:"рано", tr:"rano", fr:"tôt"},
    {bg:"гара (гарата)", tr:"gara (garata)", fr:"gare (la gare)"},
    {bg:"осем", tr:"osem", fr:"huit"},
    {bg:"върна се / ще се върнете", tr:"varna se / shte se varnete", fr:"revenir / vous reviendrez"},
    {bg:"вечер (вечерта)", tr:"vecher (vecherta)", fr:"soir (le soir)"},
    {bg:"така че", tr:"taka che", fr:"de sorte que / ainsi"},
    {bg:"ще остана", tr:"shte ostana", fr:"je resterai"},
    {bg:"само", tr:"samo", fr:"seulement"},
    {bg:"довиждане!", tr:"dovizhdane!", fr:"au revoir !"},
  ]},
  lecon08: {label:"Leçon 8 : Une rencontre agréable", items:[
    {bg:"извинете", tr:"izvinete", fr:"excusez-moi"},
    {bg:"българин (мн. българи)", tr:"balgarin (mn. balgari)", fr:"Bulgare (homme)"},
    {bg:"не", tr:"ne", fr:"non / ne... pas"},
    {bg:"не съм", tr:"ne sam", fr:"je ne suis pas"},
    {bg:"французин / французойка", tr:"frantsuzin / frantsuzoyka", fr:"Français / Française"},
    {bg:"българка", tr:"balgarka", fr:"Bulgare (femme)"},
    {bg:"приятно ми е!", tr:"priyatno mi e!", fr:"enchanté(e) !"},
    {bg:"говоря (говориш, говори...)", tr:"govorya (govorish, govori...)", fr:"parler"},
    {bg:"френски", tr:"frenski", fr:"français (la langue)"},
    {bg:"малко", tr:"malko", fr:"un peu / petit"},
    {bg:"много", tr:"mnogo", fr:"beaucoup / très"},
    {bg:"български", tr:"balgarski", fr:"bulgare (la langue)"},
    {bg:"уча (учиш, учи...)", tr:"ucha (uchish, uchi...)", fr:"apprendre / étudier"},
    {bg:"от шест месеца", tr:"ot shest mesetsa", fr:"depuis six mois"},
    {bg:"месец (мн. месеци / бр. ф. месеца)", tr:"mesets (mn. mesetsi / br. f. mesetsa)", fr:"mois"},
  ]},
  lecon09: {label:"Leçon 9 : Quel temps fait-il ?", items:[
    {bg:"добро утро!", tr:"dobro utro!", fr:"bonjour ! (le matin)"},
    {bg:"какво е времето днес?", tr:"kakvo e vremeto dnes?", fr:"quel temps fait-il aujourd'hui ?"},
    {bg:"време (времето)", tr:"vreme (vremeto)", fr:"temps (météo / durée)"},
    {bg:"слънчево е", tr:"slanchevo e", fr:"il fait soleil / c'est ensoleillé"},
    {bg:"топло е", tr:"toplo e", fr:"il fait chaud"},
    {bg:"духа лек вятър", tr:"duha lek vyatar", fr:"un vent léger souffle"},
    {bg:"лек / лека / леко", tr:"lek / leka / leko", fr:"léger / légère"},
    {bg:"вятър (вятърът, ветрове)", tr:"vyatar (vyatarat, vetrove)", fr:"vent"},
    {bg:"колко градуса е температурата?", tr:"kolko gradusa e temperaturata?", fr:"quelle est la température en degrés ?"},
    {bg:"градус (мн. градуси / бр. ф. градуса)", tr:"gradus (mn. gradusi / br. f. gradusa)", fr:"degré"},
    {bg:"температура", tr:"temperatura", fr:"température"},
    {bg:"двайсет и пет", tr:"dvayset i pet", fr:"vingt-cinq"},
    {bg:"чудесно!", tr:"chudesno!", fr:"merveilleux ! / formidable !"},
    {bg:"валя дъжд", tr:"valya dazhd", fr:"il a plu / il pleuvait"},
    {bg:"дъжд (дъждът, дъждове)", tr:"dazhd (dazhdat, dazhdove)", fr:"pluie"},
    {bg:"беше студено", tr:"beshe studeno", fr:"il faisait froid"},
    {bg:"студено е", tr:"studeno e", fr:"il fait froid"},
    {bg:"разходка", tr:"razhodka", fr:"promenade"},
    {bg:"парк (паркът, паркове)", tr:"park (parkat, parkove)", fr:"parc"},
  ]},
  lecon10: {label:"Leçon 10 : Au café", items:[
    {bg:"кафене (кафенето)", tr:"kafene (kafeneto)", fr:"café (l'établissement)"},
    {bg:"заповядайте!", tr:"zapovyadayte!", fr:"je vous en prie ! / voilà !"},
    {bg:"какво ще поръчате?", tr:"kakvo shte porachate?", fr:"que commanderez-vous ?"},
    {bg:"поръчам / поръчвам", tr:"poracham / porachvam", fr:"commander"},
    {bg:"едно кафе", tr:"edno kafe", fr:"un café (neutre)"},
    {bg:"със захар", tr:"sas zahar", fr:"avec du sucre"},
    {bg:"захар (ж.р.)", tr:"zahar (zh.r.)", fr:"sucre (nom féminin)"},
    {bg:"една минерална вода", tr:"edna mineralna voda", fr:"une eau minérale"},
    {bg:"минерална вода", tr:"mineralna voda", fr:"eau minérale"},
    {bg:"моля", tr:"molya", fr:"s'il vous plaît / je vous en prie"},
    {bg:"за Вас", tr:"za Vas", fr:"pour vous"},
    {bg:"госпожо", tr:"gospozho", fr:"madame (vocatif)"},
    {bg:"господине", tr:"gospodine", fr:"monsieur (vocatif)"},
    {bg:"за мен", tr:"za men", fr:"pour moi"},
    {bg:"един билков чай с лимон", tr:"edin bilkov chay s limon", fr:"une tisane au citron"},
    {bg:"чай (чаят, чайове)", tr:"chay (chayat, chayove)", fr:"thé / tisane"},
    {bg:"лимон", tr:"limon", fr:"citron"},
    {bg:"една торта", tr:"edna torta", fr:"un gâteau / une tarte"},
    {bg:"ако обичате", tr:"ako obichate", fr:"s'il vous plaît (litt. si vous aimez)"},
    {bg:"веднага", tr:"vednaga", fr:"tout de suite"},
    {bg:"ето", tr:"eto", fr:"voici / voilà"},
    {bg:"колко струва всичко?", tr:"kolko struva vsichko?", fr:"combien coûte le tout ?"},
    {bg:"струва", tr:"struva", fr:"il/elle coûte"},
    {bg:"всичко", tr:"vsichko", fr:"tout / le tout"},
    {bg:"осем лева и петдесет стотинки", tr:"osem leva i petdeset stotinki", fr:"huit leva et cinquante stotinki"},
    {bg:"лев (левове / бр. ф. лева)", tr:"lev (levove / br. f. leva)", fr:"lev (monnaie bulgare)"},
    {bg:"стотинка (мн. стотинки)", tr:"stotinka (mn. stotinki)", fr:"stotinka (centime du lev)"},
  ]},
  lecon11: {label:"Leçon 11 : Au téléphone", items:[
    {bg:"по телефона", tr:"po telefona", fr:"au téléphone"},
    {bg:"ало!", tr:"alo!", fr:"allô !"},
    {bg:"може ли да разговарям с...?", tr:"mozhe li da razgovaryam s...?", fr:"puis-je parler avec... ?"},
    {bg:"мога (можеш, може...)", tr:"moga (mozhesh, mozhe...)", fr:"pouvoir"},
    {bg:"разговарям", tr:"razgovaryam", fr:"converser / parler avec"},
    {bg:"съжалявам", tr:"sazhalyavam", fr:"être désolé / regretter"},
    {bg:"в момента", tr:"v momenta", fr:"en ce moment"},
    {bg:"кой се обажда?", tr:"koy se obazhda?", fr:"qui appelle ?"},
    {bg:"обаждам се / обадя се", tr:"obazhdam se / obadya se", fr:"appeler / se manifester"},
    {bg:"бихте ли му предали...?", tr:"bihte li mu predali...?", fr:"voudriez-vous lui transmettre... ?"},
    {bg:"му", tr:"mu", fr:"lui (pronom COI court masc./neutre)"},
    {bg:"предавам / предам", tr:"predavam / predam", fr:"transmettre / remettre"},
    {bg:"пак", tr:"pak", fr:"encore / de nouveau"},
    {bg:"разбира се", tr:"razbira se", fr:"bien sûr"},
    {bg:"оставям / оставя", tr:"ostavyam / ostavya", fr:"laisser"},
    {bg:"съобщение", tr:"saobshtenie", fr:"message"},
    {bg:"кажете му", tr:"kazhete mu", fr:"dites-lui"},
    {bg:"ще пристигна", tr:"shte pristigna", fr:"j'arriverai (perfectif)"},
    {bg:"записах си", tr:"zapisah si", fr:"j'ai noté"},
    {bg:"хубав ден!", tr:"hubav den!", fr:"bonne journée !"},
  ]},
  lecon12: {label:"Leçon 12 : À la banque", items:[
    {bg:"банка (банката)", tr:"banka (bankata)", fr:"banque (la banque)"},
    {bg:"искам да сменя...", tr:"iskam da smenya...", fr:"je veux changer..."},
    {bg:"искам", tr:"iskam", fr:"vouloir"},
    {bg:"сменям / сменя", tr:"smenyam / smenya", fr:"changer (de l'argent)"},
    {bg:"сто евро в левове", tr:"sto evro v levove", fr:"cent euros en leva"},
    {bg:"какъв е курсът днес?", tr:"kakav e kursat dnes?", fr:"quel est le taux aujourd'hui ?"},
    {bg:"курс (курсът)", tr:"kurs (kursat)", fr:"taux de change"},
    {bg:"взимате ли комисиона?", tr:"vzimate li komisiona?", fr:"prenez-vous une commission ?"},
    {bg:"взимам / вземам", tr:"vzimam / vzemam", fr:"prendre"},
    {bg:"комисиона", tr:"komisiona", fr:"commission"},
    {bg:"няма комисиона", tr:"nyama komisiona", fr:"il n'y a pas de commission"},
    {bg:"няма", tr:"nyama", fr:"il n'y a pas / ne pas avoir"},
    {bg:"паспорт (паспорта)", tr:"pasport (pasporta)", fr:"passeport"},
    {bg:"подпишете тук", tr:"podpishete tuk", fr:"signez ici"},
    {bg:"платя / плащам с карта", tr:"platya / plashtam s karta", fr:"payer par carte"},
    {bg:"банкова карта", tr:"bankova karta", fr:"carte bancaire"},
  ]},
  lecon13: {label:"Leçon 13 : Dans la ville", items:[
    {bg:"трамвайна спирка", tr:"tramvayna spirka", fr:"arrêt de tramway"},
    {bg:"спирка", tr:"spirka", fr:"arrêt"},
    {bg:"близо", tr:"blizo", fr:"proche / près"},
    {bg:"вървете направо по улицата", tr:"varvete napravo po ulitsata", fr:"allez tout droit dans la rue"},
    {bg:"направо", tr:"napravo", fr:"tout droit"},
    {bg:"улица (улицата)", tr:"ulitsa (ulitsata)", fr:"rue (la rue)"},
    {bg:"до светофара", tr:"do svetofara", fr:"jusqu'au feu tricolore"},
    {bg:"светофар", tr:"svetofar", fr:"feu tricolore"},
    {bg:"след това", tr:"sled tova", fr:"ensuite / après cela"},
    {bg:"завийте наляво", tr:"zaviyte nalyavo", fr:"tournez à gauche"},
    {bg:"наляво", tr:"nalyavo", fr:"à gauche"},
    {bg:"надясно", tr:"nadyasno", fr:"à droite"},
    {bg:"ще видите", tr:"shte vidite", fr:"vous verrez"},
    {bg:"площад (площадът / площада)", tr:"ploshtad (ploshtadat / ploshtada)", fr:"place"},
    {bg:"срещу музея", tr:"sreshtu muzeya", fr:"en face du musée"},
    {bg:"срещу", tr:"sreshtu", fr:"en face de"},
    {bg:"музей (музеят / музея)", tr:"muzey (muzeyat / muzeya)", fr:"musée"},
    {bg:"няма защо!", tr:"nyama zashto!", fr:"il n'y a pas de quoi ! / de rien !"},
  ]},
  lecon14: {label:"Leçon 14 : À la gare", items:[
    {bg:"билет (мн. билети)", tr:"bilet (mn. bileti)", fr:"billet (billets)"},
    {bg:"отиване и връщане", tr:"otivane i vrashtane", fr:"aller-retour"},
    {bg:"само отиване", tr:"samo otivane", fr:"aller simple"},
    {bg:"следващият влак", tr:"sledvashtiyat vlak", fr:"le prochain train (sujet)"},
    {bg:"следващ", tr:"sledvasht", fr:"prochain / suivant"},
    {bg:"втори коловоз", tr:"vtori kolovoz", fr:"voie deux"},
    {bg:"коловоз", tr:"kolovoz", fr:"voie / quai"},
    {bg:"приятно пътуване!", tr:"priyatno patuvane!", fr:"bon voyage !"},
    {bg:"пътуване", tr:"patuvane", fr:"voyage"},
  ]},
  lecon15: {label:"Leçon 15 : Le temps et les saisons", items:[
    {bg:"сезон", tr:"sezon", fr:"saison"},
    {bg:"обичам", tr:"obicham", fr:"aimer"},
    {bg:"най-много", tr:"nay-mnogo", fr:"le plus / davantage"},
    {bg:"пролет (пролетта)", tr:"prolet (proletta)", fr:"printemps (le printemps)"},
    {bg:"лято (лятото)", tr:"lyato (lyatoto)", fr:"été (l'été)"},
    {bg:"защото", tr:"zashtoto", fr:"parce que"},
    {bg:"зима (зимата)", tr:"zima (zimata)", fr:"hiver (l'hiver)"},
    {bg:"харесваш ли я?", tr:"haresvash li ya?", fr:"tu l'aimes ? (elle)"},
    {bg:"я", tr:"ya", fr:"la / elle (pronom COD court fém.)"},
    {bg:"през зимата", tr:"prez zimata", fr:"en hiver / pendant l'hiver"},
    {bg:"вали сняг", tr:"vali snyag", fr:"il neige"},
    {bg:"пък", tr:"pak", fr:"par contre / quant à"},
    {bg:"есен (есента)", tr:"esen (esenta)", fr:"automne (l'automne)"},
    {bg:"меко", tr:"meko", fr:"doux (temps)"},
    {bg:"ходя на планина", tr:"hodya na planina", fr:"aller à la montagne"},
    {bg:"планина (планината)", tr:"planina (planinata)", fr:"montagne"},
  ]},
  lecon16: {label:"Leçon 16 : Les vacances et les voyages", items:[
    {bg:"ваканция", tr:"vakantsiya", fr:"vacances"},
    {bg:"лятната си ваканция", tr:"lyatnata si vakantsiya", fr:"ses / tes propres vacances d'été"},
    {bg:"си", tr:"si", fr:"possessif réfléchi court"},
    {bg:"тази година", tr:"tazi godina", fr:"cette année"},
    {bg:"година (мн. години)", tr:"godina (mn. godini)", fr:"année / an"},
    {bg:"ще отида на море", tr:"shte otida na more", fr:"j'irai à la mer"},
    {bg:"море (морето)", tr:"more (moreto)", fr:"mer"},
    {bg:"две седмици", tr:"dve sedmitsi", fr:"deux semaines"},
    {bg:"седмица (мн. седмици)", tr:"sedmitsa (mn. sedmitsi)", fr:"semaine"},
    {bg:"с кой?", tr:"s koy?", fr:"avec qui ?"},
    {bg:"приятел (мн. приятели)", tr:"priyatel (mn. priyateli)", fr:"ami"},
    {bg:"пътувам", tr:"patuvam", fr:"voyager"},
    {bg:"с влак", tr:"s vlak", fr:"en train"},
    {bg:"със самолет", tr:"sas samolet", fr:"en avion"},
    {bg:"самолет", tr:"samolet", fr:"avion"},
    {bg:"по-бързо", tr:"po-barzo", fr:"plus rapidement / plus vite"},
    {bg:"по-удобно", tr:"po-udobno", fr:"plus confortablement / plus pratique"},
  ]},
  lecon17: {label:"Leçon 17 : La santé et le médecin", items:[
    {bg:"докторе", tr:"doktore", fr:"docteur (vocatif)"},
    {bg:"не се чувствам добре", tr:"ne se chuvstvam dobre", fr:"je ne me sens pas bien"},
    {bg:"чувствам се", tr:"chuvstvam se", fr:"se sentir"},
    {bg:"какво Ви боли?", tr:"kakvo Vi boli?", fr:"qu'est-ce qui vous fait mal ?"},
    {bg:"боли ме", tr:"boli me", fr:"j'ai mal"},
    {bg:"глава (главата)", tr:"glava (glavata)", fr:"tête"},
    {bg:"кашлица", tr:"kashlitsa", fr:"toux"},
    {bg:"лека температура", tr:"leka temperatura", fr:"légère fièvre"},
    {bg:"хрема", tr:"hrema", fr:"rhume / nez qui coule"},
    {bg:"не е нищо сериозно", tr:"ne e nishto seriozno", fr:"ce n'est rien de grave"},
    {bg:"трябва да...", tr:"tryabva da...", fr:"il faut / devoir..."},
    {bg:"почивам", tr:"pochivam", fr:"se reposer"},
    {bg:"пиете", tr:"piete", fr:"vous buvez"},
    {bg:"ще Ви изпиша лекарства", tr:"shte Vi izpisha lekarstva", fr:"je vais vous prescrire des médicaments"},
    {bg:"лекарство (мн. лекарства)", tr:"lekarstvo (mn. lekarstva)", fr:"médicament"},
  ]},
  lecon18: {label:"Leçon 18 : Les loisirs et les sorties", items:[
    {bg:"свободно време", tr:"svobodno vreme", fr:"temps libre"},
    {bg:"развлечение (мн. развлечения)", tr:"razvlechenie (mn. razvlecheniya)", fr:"divertissement / sortie / loisir"},
    {bg:"уикенд (уикендът)", tr:"uikend (uikendat)", fr:"week-end"},
    {bg:"чета книги", tr:"cheta knigi", fr:"lire des livres"},
    {bg:"книга (мн. книги)", tr:"kniga (mn. knigi)", fr:"livre"},
    {bg:"слушам музика", tr:"slusham muzika", fr:"écouter de la musique"},
    {bg:"музика", tr:"muzika", fr:"musique"},
    {bg:"ходя на кино", tr:"hodya na kino", fr:"aller au cinéma"},
    {bg:"кино (киното)", tr:"kino (kinoto)", fr:"cinéma"},
    {bg:"театър (театърът / театъра)", tr:"teatar (teatarat / teatara)", fr:"théâtre"},
    {bg:"тази вечер", tr:"tazi vecher", fr:"ce soir"},
    {bg:"с удоволствие!", tr:"s udovolstvie!", fr:"avec plaisir !"},
    {bg:"удоволствие", tr:"udovolstvie", fr:"plaisir"},
    {bg:"кога започва представлението?", tr:"koga zapochva predstavlenieto?", fr:"quand commence la représentation ?"},
    {bg:"започва", tr:"zapochva", fr:"il/elle commence"},
    {bg:"представление (представлението)", tr:"predstavlenie (predstavlenieto)", fr:"représentation / spectacle"},
    {bg:"да се срещнем", tr:"da se sreshtnem", fr:"retrouvons-nous / rencontrons-nous"},
    {bg:"пред", tr:"pred", fr:"devant"},
  ]},
  lecon19: {label:"Leçon 19 : Le travail et les métiers", items:[
    {bg:"професия (мн. професии)", tr:"profesiya (mn. profesii)", fr:"profession / métier"},
    {bg:"работя", tr:"rabotya", fr:"travailler"},
    {bg:"като учителка", tr:"kato uchitelka", fr:"comme enseignante"},
    {bg:"учител / учителка", tr:"uchitel / uchitelka", fr:"enseignant / enseignante"},
    {bg:"училище", tr:"uchilishte", fr:"école"},
    {bg:"колко езици говорите?", tr:"kolko ezitsi govorite?", fr:"combien de langues parlez-vous ?"},
    {bg:"език (мн. езици)", tr:"ezik (mn. ezitsi)", fr:"langue"},
    {bg:"английски", tr:"angliyski", fr:"anglais (la langue)"},
    {bg:"доволна съм от...", tr:"dovolna sam ot...", fr:"je suis satisfaite de... (fém.)"},
    {bg:"доволен / доволни", tr:"dovolen / dovolni", fr:"satisfait(e) / satisfaits"},
    {bg:"колега (мн. колеги)", tr:"kolega (mn. kolegi)", fr:"collègue"},
  ]},
  lecon20: {label:"Leçon 20 : Hier et aujourd'hui", items:[
    {bg:"бях", tr:"byah", fr:"j'étais / je fus"},
    {bg:"беше", tr:"beshe", fr:"tu étais / il était"},
    {bg:"видях", tr:"vidyah", fr:"j'ai vu (aoriste)"},
    {bg:"по работа", tr:"po rabota", fr:"pour le travail / par affaires"},
    {bg:"тръгнах", tr:"tragnah", fr:"je suis parti(e) (aoriste)"},
    {bg:"сутринта", tr:"sutrinta", fr:"le matin"},
    {bg:"пътувах", tr:"patuvah", fr:"j'ai voyagé (aoriste)"},
    {bg:"как мина срещата?", tr:"kak mina sreshtata?", fr:"comment s'est passée la réunion ?"},
    {bg:"среща", tr:"sreshta", fr:"réunion / rencontre"},
    {bg:"подписахме договора", tr:"podpisahme dogovora", fr:"nous avons signé le contrat"},
    {bg:"договор (договорът / договора)", tr:"dogovor (dogovorat / dogovora)", fr:"contrat"},
    {bg:"върнах се", tr:"varnah se", fr:"je suis rentré(e) / revenu(e)"},
    {bg:"снощи", tr:"snoshti", fr:"hier soir"},
  ]},
  lecon21: {label:"Leçon 21 : Révision", items:[
    {bg:"ела при мен!", tr:"ela pri men!", fr:"viens chez moi !"},
    {bg:"какво има?", tr:"kakvo ima?", fr:"qu'est-ce qu'il y a ?"},
    {bg:"вкъщи", tr:"vkashti", fr:"à la maison"},
    {bg:"моята стая", tr:"moyata staya", fr:"ma chambre"},
    {bg:"стая (стаята)", tr:"staya (stayata)", fr:"chambre / pièce"},
    {bg:"топла и уютна", tr:"topla i uyutna", fr:"chaude et confortable"},
    {bg:"моята", tr:"moyata", fr:"la mienne"},
    {bg:"топло палто", tr:"toplo palto", fr:"manteau chaud"},
    {bg:"палто", tr:"palto", fr:"manteau"},
    {bg:"докога?", tr:"dokoga?", fr:"jusqu'à quand ?"},
    {bg:"до края на септември", tr:"do kraya na septemvri", fr:"jusqu'à la fin de septembre"},
    {bg:"септември", tr:"septemvri", fr:"septembre"},
    {bg:"планове", tr:"planove", fr:"projets"},
    {bg:"всяка вечер", tr:"vsyaka vecher", fr:"chaque soir"},
    {bg:"излизам", tr:"izlizam", fr:"sortir (imperfectif)"},
    {bg:"опера", tr:"opera", fr:"opéra"},
    {bg:"да пием по едно кафе!", tr:"da piem po edno kafe!", fr:"buvons chacun un café !"},
    {bg:"по", tr:"po", fr:"chacun / par (distributif)"},
    {bg:"нямам нищо против", tr:"nyamam nishto protiv", fr:"je n'ai rien contre"},
  ]},
  lecon22: {label:"Leçon 22 : Je meurs de faim !", items:[
    {bg:"умирам от глад!", tr:"umiram ot glad!", fr:"je meurs de faim !"},
    {bg:"глад", tr:"glad", fr:"faim"},
    {bg:"време е за обяд", tr:"vreme e za obyad", fr:"il est l'heure de déjeuner"},
    {bg:"обяд (обядът)", tr:"obyad (obyadat)", fr:"déjeuner / midi"},
    {bg:"гладен / гладна", tr:"gladen / gladna", fr:"affamé(e) / qui a faim"},
    {bg:"закусвах", tr:"zakusvah", fr:"j'ai petit-déjeuné"},
    {bg:"сутрин", tr:"sutrin", fr:"le matin"},
    {bg:"ям (ядеш, яде, ядем, ядете, ядат)", tr:"yam (yadesh, yade, yadem, yadete, yadat)", fr:"manger"},
    {bg:"винаги", tr:"vinagi", fr:"toujours"},
    {bg:"закусвам", tr:"zakusvam", fr:"prendre le petit-déjeuner"},
    {bg:"топъл сандвич", tr:"topal sandvich", fr:"sandwich chaud"},
    {bg:"сандвич", tr:"sandvich", fr:"sandwich"},
    {bg:"кашкавал", tr:"kashkaval", fr:"fromage jaune à pâte pressée bulgare"},
    {bg:"сирене", tr:"sirene", fr:"fromage blanc en saumure"},
    {bg:"чаша кафе", tr:"chasha kafe", fr:"tasse de café"},
    {bg:"чаша", tr:"chasha", fr:"tasse / verre"},
    {bg:"затова", tr:"zatova", fr:"c'est pourquoi"},
    {bg:"ще дойда с тебе", tr:"shte doyda s tebe", fr:"je viendrai avec toi"},
    {bg:"с тебе", tr:"s tebe", fr:"avec toi (forme longue)"},
    {bg:"да хапна нещо", tr:"da hapna neshto", fr:"manger un morceau / quelque chose"},
    {bg:"хапна / хапвам", tr:"hapna / hapvam", fr:"manger un morceau / grignoter"},
    {bg:"обикновено", tr:"obiknoveno", fr:"d'habitude"},
    {bg:"самообслужване", tr:"samoobsluzhvane", fr:"self-service"},
    {bg:"скъпо", tr:"skapo", fr:"cher / coûteux"},
    {bg:"по-евтини", tr:"po-evtini", fr:"moins chers / meilleur marché"},
    {bg:"предлагам", tr:"predlagam", fr:"proposer"},
    {bg:"най-големия", tr:"nay-golemiya", fr:"le plus grand (forme courte)"},
    {bg:"малки ресторанти", tr:"malki restoranti", fr:"petits restaurants"},
    {bg:"голям избор", tr:"golyam izbor", fr:"grand choix"},
    {bg:"избор", tr:"izbor", fr:"choix"},
    {bg:"съгласна съм", tr:"saglasna sam", fr:"je suis d'accord (fém.)"},
  ]},
  lecon23: {label:"Leçon 23 : Au restaurant", items:[
    {bg:"ресторант (ресторантът / ресторанта)", tr:"restorant (restorantat / restoranta)", fr:"restaurant"},
    {bg:"ти си права", tr:"ti si prava", fr:"tu as raison (fém.)"},
    {bg:"прав / права / прави", tr:"prav / prava / pravi", fr:"qui a raison / droit(e)"},
    {bg:"приятно", tr:"priyatno", fr:"agréable"},
    {bg:"чиниите са чисти", tr:"chiniite sa chisti", fr:"les assiettes sont propres"},
    {bg:"чиния (мн. чинии)", tr:"chiniya (mn. chinii)", fr:"assiette"},
    {bg:"чист / чиста / чисти", tr:"chist / chista / chisti", fr:"propre / pur(e)"},
    {bg:"приборите", tr:"priborite", fr:"les couverts"},
    {bg:"върху салфетки", tr:"varhu salfetki", fr:"sur des serviettes"},
    {bg:"върху", tr:"varhu", fr:"sur (à la surface de)"},
    {bg:"салфетка (мн. салфетки)", tr:"salfetka (mn. salfetki)", fr:"serviette"},
    {bg:"хора", tr:"hora", fr:"gens"},
    {bg:"предястие", tr:"predyastie", fr:"entrée (repas)"},
    {bg:"шопска салата", tr:"shopska salata", fr:"salade shopska"},
    {bg:"после", tr:"posle", fr:"ensuite / après"},
    {bg:"ще изям", tr:"shte izyam", fr:"je mangerai entièrement (perfectif)"},
    {bg:"сигурно", tr:"sigurno", fr:"sûrement / certainement"},
    {bg:"месо", tr:"meso", fr:"viande"},
    {bg:"чаша вино", tr:"chasha vino", fr:"verre de vin"},
    {bg:"вино", tr:"vino", fr:"vin"},
    {bg:"цаца", tr:"tsatsa", fr:"friture de sprats (petits poissons)"},
    {bg:"десерт", tr:"desert", fr:"dessert"},
    {bg:"ще взема", tr:"shte vzema", fr:"je prendrai (perfectif)"},
    {bg:"крем-карамел", tr:"krem-karamel", fr:"crème caramel"},
  ]},
  lecon24: {label:"Leçon 24 : Des jumeaux", items:[
    {bg:"близнаци", tr:"bliznatsi", fr:"jumeaux"},
    {bg:"защо бързаш толкова?", tr:"zashto barzash tolkova?", fr:"pourquoi te dépêches-tu tant ?"},
    {bg:"защо", tr:"zashto", fr:"pourquoi ?"},
    {bg:"толкова", tr:"tolkova", fr:"tant / si / tellement"},
    {bg:"дъщеря ми", tr:"dashterya mi", fr:"ma fille"},
    {bg:"болна", tr:"bolna", fr:"malade (fém.)"},
    {bg:"майка ми", tr:"mayka mi", fr:"ma mère"},
    {bg:"баща ми", tr:"bashta mi", fr:"mon père"},
    {bg:"да я прибера у нас", tr:"da ya pribera u nas", fr:"la ramener chez nous"},
    {bg:"прибера / прибирам", tr:"pribera / pribiram", fr:"ramener / rentrer"},
    {bg:"у нас", tr:"u nas", fr:"chez nous (à la maison)"},
    {bg:"по-големият ми син", tr:"po-golemiyat mi sin", fr:"mon fils aîné"},
    {bg:"син", tr:"sin", fr:"fils"},
    {bg:"следва математика", tr:"sledva matematika", fr:"étudie les mathématiques"},
    {bg:"на колко години са...?", tr:"na kolko godini sa...?", fr:"quel âge ont... ?"},
    {bg:"на седем години", tr:"na sedem godini", fr:"sept ans (à sept ans)"},
    {bg:"играе ми се", tr:"igrae mi se", fr:"j'ai envie de jouer"},
  ]},
  lecon25: {label:"Leçon 25 : Louisa", items:[
    {bg:"кажи ми", tr:"kazhi mi", fr:"dis-moi"},
    {bg:"цял ден", tr:"tsyal den", fr:"toute la journée"},
    {bg:"ставам късно", tr:"stavam kasno", fr:"je me lève tard"},
    {bg:"късно", tr:"kasno", fr:"tard"},
    {bg:"щом стана", tr:"shtom stana", fr:"dès que je me lève"},
    {bg:"щом", tr:"shtom", fr:"dès que / aussitôt que"},
    {bg:"бързо се мия", tr:"barzo se miya", fr:"je me lave vite"},
    {bg:"мия се", tr:"miya se", fr:"se laver"},
    {bg:"веднъж / един път", tr:"vednazh / edin pat", fr:"une fois"},
    {bg:"като се измия", tr:"kato se izmiya", fr:"une fois lavée / quand je me suis lavée"},
    {bg:"кафето си", tr:"kafeto si", fr:"mon café (réfléchi)"},
    {bg:"с удоволствие", tr:"s udovolstvie", fr:"avec plaisir"},
    {bg:"котката ми", tr:"kotkata mi", fr:"mon chat"},
    {bg:"след като закуся", tr:"sled kato zakusya", fr:"après avoir petit-déjeuné"},
    {bg:"след като", tr:"sled kato", fr:"après que"},
    {bg:"не се връщам", tr:"ne se vrashtam", fr:"je ne rentre pas"},
    {bg:"връщам се / върна се", tr:"vrashtam se / varna se", fr:"revenir / rentrer"},
    {bg:"не ми се стои вкъщи", tr:"ne mi se stoi vkashti", fr:"je n'ai pas envie de rester à la maison"},
    {bg:"стоя", tr:"stoya", fr:"rester / se tenir"},
    {bg:"за мене", tr:"za mene", fr:"pour moi (forme longue)"},
    {bg:"навън", tr:"navan", fr:"dehors"},
    {bg:"разхождам се", tr:"razhozhdam se", fr:"se promener (imperfectif)"},
    {bg:"разглеждам", tr:"razglezhdam", fr:"regarder / visiter en détail"},
    {bg:"магазин (мн. магазини)", tr:"magazin (mn. magazini)", fr:"magasin"},
    {bg:"бутик (мн. бутици)", tr:"butik (mn. butitsi)", fr:"boutique"},
    {bg:"художествена галерия", tr:"hudozhestvena galeriya", fr:"galerie d'art"},
    {bg:"ясно", tr:"yasno", fr:"clair / c'est clair"},
    {bg:"не скучаеш", tr:"ne skuchaesh", fr:"tu ne t'ennuies pas"},
    {bg:"блазе ти!", tr:"blaze ti!", fr:"veinard(e) ! / heureux es-tu !"},
  ]},
  lecon26: {label:"Leçon 26 : Change de devise", items:[
    {bg:"обмяна на валута", tr:"obmyana na valuta", fr:"change de devise"},
    {bg:"валута", tr:"valuta", fr:"devise / monnaie étrangère"},
    {bg:"искам да обменя валута", tr:"iskam da obmenya valuta", fr:"je veux changer des devises"},
    {bg:"обменям / обменя", tr:"obmenyam / obmenya", fr:"changer (de l'argent)"},
    {bg:"курсът на обмена", tr:"kursat na obmena", fr:"le taux de change"},
    {bg:"доларът / долара", tr:"dolarat / dolara", fr:"le dollar"},
    {bg:"можете да ги преброите", tr:"mozhete da gi prebroite", fr:"vous pouvez les compter"},
    {bg:"ги", tr:"gi", fr:"les (pronom COD court pluriel)"},
    {bg:"преброя / преброявам", tr:"prebroya / prebroyavam", fr:"compter / recompter"},
    {bg:"исках да обменя", tr:"iskah da obmenya", fr:"je voulais changer (imparfait de politesse)"},
    {bg:"сумата", tr:"sumata", fr:"la somme"},
    {bg:"по-едри банкноти", tr:"po-edri banknoti", fr:"de plus grosses coupures / billets"},
    {bg:"едър / едра / едро / едри", tr:"edar / edra / edro / edri", fr:"gros / grand (en volume ou valeur)"},
    {bg:"банкнота (мн. банкноти)", tr:"banknota (mn. banknoti)", fr:"billet de banque"},
    {bg:"устройва ли Ви?", tr:"ustroyva li Vi?", fr:"cela vous convient-il / arrange-t-il ?"},
    {bg:"напълно", tr:"napalno", fr:"tout à fait / complètement"},
    {bg:"любезна", tr:"lyubezna", fr:"aimable (fém.)"},
  ]},
  lecon27: {label:"Leçon 27 : Une bonne recette", items:[
    {bg:"рецепта", tr:"retsepta", fr:"recette / ordonnance"},
    {bg:"разбира се, че...", tr:"razbira se, che...", fr:"bien sûr que..."},
    {bg:"че", tr:"che", fr:"que (conjonction)"},
    {bg:"срещам", tr:"sreshtam", fr:"rencontrer (imperfectif)"},
    {bg:"познати", tr:"poznati", fr:"connaissances (personnes connues)"},
    {bg:"с които", tr:"s koito", fr:"avec lesquels / avec lesquelles"},
    {bg:"разговарям", tr:"razgovaryam", fr:"converser / discuter"},
    {bg:"парите си", tr:"parite si", fr:"son argent (réfléchi)"},
    {bg:"пари", tr:"pari", fr:"argent (toujours pluriel)"},
    {bg:"лека-полека", tr:"leka-poleka", fr:"petit à petit / tout doucement"},
    {bg:"ще се возя", tr:"shte se vozya", fr:"je me ferai conduire / roulerai en voiture"},
    {bg:"преди да стигна", tr:"predi da stigna", fr:"avant d'atteindre / d'arriver à"},
    {bg:"преди да", tr:"predi da", fr:"avant de / avant que"},
    {bg:"стигна / стигам", tr:"stigna / stigam", fr:"atteindre / arriver à"},
    {bg:"НДК", tr:"NDK", fr:"Palais national de la culture (à Sofia)"},
    {bg:"деца", tr:"detsa", fr:"enfants"},
    {bg:"възрастни", tr:"vazrastni", fr:"adultes / personnes âgées"},
    {bg:"умееш да...", tr:"umeesh da...", fr:"tu sais faire..."},
    {bg:"общувам с...", tr:"obshtuvam s...", fr:"communiquer / échanger avec..."},
    {bg:"всякакви хора", tr:"vsyakakvi hora", fr:"toutes sortes de gens"},
    {bg:"своята рецепта", tr:"svoyata retsepta", fr:"sa propre recette (réfléchi long)"},
  ]},
  lecon28: {label:"Leçon 28 : Révision", items:[
    {bg:"стаята ми", tr:"stayata mi", fr:"ma chambre"},
    {bg:"Вашата стая", tr:"Vashata staya", fr:"votre chambre"},
    {bg:"третият етаж / третия етаж", tr:"tretiyat etazh / tretiya etazh", fr:"le troisième étage"},
    {bg:"етаж", tr:"etazh", fr:"étage"},
    {bg:"топла вода", tr:"topla voda", fr:"eau chaude"},
    {bg:"нощувка", tr:"noshtuvka", fr:"nuitée"},
    {bg:"закуска", tr:"zakuska", fr:"petit-déjeuner"},
    {bg:"на човек", tr:"na chovek", fr:"par personne"},
    {bg:"три нощи", tr:"tri noshti", fr:"trois nuits"},
    {bg:"нощ (мн. нощи)", tr:"nosht (mn. noshti)", fr:"nuit"},
  ]},
  lecon29: {label:"Leçon 29 : Chez le médecin / À la pharmacie", items:[
    {bg:"аптека (аптеката)", tr:"apteka (aptekata)", fr:"pharmacie"},
    {bg:"не изглеждаш добре", tr:"ne izglezhdash dobre", fr:"tu n'as pas bonne mine / pas l'air bien"},
    {bg:"изглеждам", tr:"izglezhdam", fr:"avoir l'air / paraître"},
    {bg:"какво ти е?", tr:"kakvo ti e?", fr:"qu'est-ce que tu as ?"},
    {bg:"главоболие", tr:"glavobolie", fr:"mal de tête / céphalée"},
    {bg:"гърлото", tr:"garloto", fr:"la gorge"},
    {bg:"май", tr:"may", fr:"probablement / j'ai l'impression que"},
    {bg:"ще ти препоръча", tr:"shte ti preporacha", fr:"il te recommandera"},
    {bg:"препоръчам / препоръчвам", tr:"preporacham / preporachvam", fr:"recommander"},
    {bg:"настинка", tr:"nastinka", fr:"rhume / refroidissement"},
    {bg:"витамини", tr:"vitamini", fr:"vitamines"},
    {bg:"лечебен чай", tr:"lecheben chay", fr:"tisane médicinale"},
    {bg:"използвай", tr:"izpolzvay", fr:"utilise (impératif)"},
    {bg:"използвам", tr:"izpolzvam", fr:"utiliser"},
    {bg:"полезна", tr:"polezna", fr:"utile (fém.)"},
  ]},
  lecon30: {label:"Leçon 30 : À votre santé ! / Tchin-tchin !", items:[
    {bg:"наздраве!", tr:"nazdrave!", fr:"à votre santé ! / tchin-tchin !"},
    {bg:"гроздова ракия", tr:"grozdova rakiya", fr:"eau-de-vie de raisin (rakia)"},
    {bg:"ракия", tr:"rakiya", fr:"rakia (eau-de-vie traditionnelle)"},
    {bg:"червено вино", tr:"cherveno vino", fr:"vin rouge"},
    {bg:"червен / червена / червено", tr:"cherven / chervena / cherveno", fr:"rouge"},
    {bg:"келнер", tr:"kelner", fr:"garçon de café / serveur"},
    {bg:"донесете ни", tr:"donesete ni", fr:"apportez-nous"},
    {bg:"донеса / донасям", tr:"donesa / donasyam", fr:"apporter"},
    {bg:"ни", tr:"ni", fr:"nous / à nous (pronom COI court)"},
    {bg:"да се чукнем!", tr:"da se chuknem!", fr:"trinquons !"},
    {bg:"чукна се / чукам се", tr:"chukna se / chukam se", fr:"trinquer"},
    {bg:"черпя ви", tr:"cherpya vi", fr:"je vous offre la tournée / un verre"},
    {bg:"черпя / почерпя", tr:"cherpya / pocherpya", fr:"offrir à boire ou à manger"},
  ]},
  lecon31: {label:"Leçon 31 : Bon appétit", items:[
    {bg:"добър апетит!", tr:"dobar apetit!", fr:"bon appétit !"},
    {bg:"обядът е готов!", tr:"obyadat e gotov!", fr:"le déjeuner est prêt !"},
    {bg:"готов / готова / готово / готови", tr:"gotov / gotova / gotovo / gotovi", fr:"prêt(e)"},
    {bg:"на масата", tr:"na masata", fr:"à table"},
    {bg:"маса", tr:"masa", fr:"table"},
    {bg:"сготвила", tr:"sgotvila", fr:"cuisiné (participe passé fém. de сготвя)"},
    {bg:"мила", tr:"mila", fr:"chérie (vocatif)"},
    {bg:"мирише чудесно", tr:"mirishe chudesno", fr:"ça sent merveilleusement bon"},
    {bg:"мириша", tr:"mirisha", fr:"sentir / dégager une odeur"},
    {bg:"направих", tr:"napravih", fr:"j'ai fait (aoriste)"},
    {bg:"пиле с ориз", tr:"pile s oriz", fr:"poulet au riz"},
    {bg:"пиле", tr:"pile", fr:"poulet"},
    {bg:"ориз", tr:"oriz", fr:"riz"},
    {bg:"пържени картофи", tr:"parzheni kartofi", fr:"pommes de terre frites / frites"},
    {bg:"картоф (мн. картофи)", tr:"kartof (mn. kartofi)", fr:"pomme de terre"},
    {bg:"таратор", tr:"tarator", fr:"tarator (soupe froide au yaourt et concombre)"},
    {bg:"супер!", tr:"super!", fr:"super !"},
    {bg:"да Ви е сладко!", tr:"da Vi e sladko!", fr:"bon appétit ! (litt. qu'il vous soit doux)"},
    {bg:"вкусно", tr:"vkusno", fr:"savoureux / bon au goût"},
  ]},
  lecon32: {label:"Leçon 32 : Aux sports d'hiver", items:[
    {bg:"зимен спорт", tr:"zimen sport", fr:"sport d'hiver"},
    {bg:"спорт", tr:"sport", fr:"sport"},
    {bg:"на ски", tr:"na ski", fr:"au ski / faire du ski"},
    {bg:"ски", tr:"ski", fr:"ski"},
    {bg:"Банско", tr:"Bansko", fr:"Bansko (station de ski)"},
    {bg:"достатъчно сняг", tr:"dostatachno snyag", fr:"suffisamment de neige"},
    {bg:"достатъчно", tr:"dostatachno", fr:"suffisamment / assez"},
    {bg:"пистите", tr:"pistite", fr:"les pistes"},
    {bg:"писта", tr:"pista", fr:"piste"},
    {bg:"условията са отлични", tr:"usloviyata sa otlichni", fr:"les conditions sont excellentes"},
    {bg:"условие (мн. условия)", tr:"uslovie (mn. usloviya)", fr:"condition"},
    {bg:"отличен / отлични", tr:"otlichen / otlichni", fr:"excellent(e) / excellents"},
    {bg:"скиор", tr:"skior", fr:"skieur"},
    {bg:"карам ски", tr:"karam ski", fr:"faire du ski / conduire"},
    {bg:"карам", tr:"karam", fr:"conduire / faire (vélo, ski)"},
    {bg:"от малък", tr:"ot malak", fr:"depuis tout petit"},
    {bg:"кънки на лед", tr:"kanki na led", fr:"patins à glace"},
    {bg:"лед", tr:"led", fr:"glace"},
    {bg:"елате с нас!", tr:"elate s nas!", fr:"venez avec nous !"},
    {bg:"с нас", tr:"s nas", fr:"avec nous (forme longue)"},
    {bg:"ледена пързалка", tr:"ledena parzalka", fr:"patinoire"},
  ]},
  lecon33: {label:"Leçon 33 : À l'exposition", items:[
    {bg:"изложба", tr:"izlozhba", fr:"exposition"},
    {bg:"новата изложба", tr:"novata izlozhba", fr:"la nouvelle exposition"},
    {bg:"не съм я виждала", tr:"ne sam ya vizhdala", fr:"je ne l'ai pas encore vue (fém.)"},
    {bg:"показват", tr:"pokazvat", fr:"ils/elles montrent"},
    {bg:"картина (мн. картини)", tr:"kartina (mn. kartini)", fr:"tableau / peinture"},
    {bg:"скулптура (мн. скулптури)", tr:"skulptura (mn. skulpturi)", fr:"sculpture"},
    {bg:"съвременни художници", tr:"savremenni hudozhnitsi", fr:"artistes peintres contemporains"},
    {bg:"съвременен / съвременни", tr:"savremenen / savremenni", fr:"contemporain(e) / contemporains"},
    {bg:"художник (мн. художници)", tr:"hudozhnik (mn. hudozhnitsi)", fr:"peintre / artiste"},
    {bg:"откриването", tr:"otkrivaneto", fr:"le vernissage / l'inauguration"},
    {bg:"откривам / открия", tr:"otkrivam / otkriya", fr:"ouvrir / inaugurer / découvrir"},
    {bg:"посетител (мн. посетители)", tr:"posetitel (mn. posetiteli)", fr:"visiteur"},
    {bg:"звучи интересно", tr:"zvuchi interesno", fr:"cela a l'air intéressant"},
    {bg:"заедно", tr:"zaedno", fr:"ensemble"},
    {bg:"пред входа", tr:"pred vhoda", fr:"devant l'entrée"},
    {bg:"вход", tr:"vhod", fr:"entrée"},
  ]},
  lecon34: {label:"Leçon 34 : Pourquoi es-tu en retard ?", items:[
    {bg:"закъсняваш", tr:"zakasnyavash", fr:"tu es en retard / tu prends du retard"},
    {bg:"закъснявам / закъснея", tr:"zakasnyavam / zakasneya", fr:"être en retard / prendre du retard"},
    {bg:"извинявай!", tr:"izvinyavay!", fr:"excuse-moi !"},
    {bg:"отдавна", tr:"otdavna", fr:"depuis longtemps"},
    {bg:"задръстване", tr:"zadrastvane", fr:"embouteillage / bouchon"},
    {bg:"автобусът", tr:"avtobusat", fr:"le bus"},
    {bg:"спокойно!", tr:"spokoyno!", fr:"du calme ! / tranquille !"},
    {bg:"горе-долу", tr:"gore-dolu", fr:"à peu près / plus ou moins"},
    {bg:"да платим сметката", tr:"da platim smetkata", fr:"payons l'addition"},
    {bg:"сметка (сметката)", tr:"smetka (smetkata)", fr:"addition / facture / compte"},
    {bg:"да не изпуснем влака", tr:"da ne izpusnem vlaka", fr:"pour ne pas rater le train"},
    {bg:"изпускам / изпусна", tr:"izpuskam / izpusna", fr:"laisser échapper / rater"},
  ]},
  lecon35: {label:"Leçon 35 : Révision", items:[
    {bg:"върнах се от ваканция", tr:"varnah se ot vakantsiya", fr:"je suis rentré(e) de vacances"},
    {bg:"карахме ски", tr:"karahme ski", fr:"nous avons skié"},
    {bg:"механа", tr:"mehana", fr:"taverne traditionnelle bulgare"},
    {bg:"където", tr:"kadeto", fr:"où (pronom relatif de lieu)"},
    {bg:"ядяхме", tr:"yadyahme", fr:"nous mangions (imparfait)"},
    {bg:"традиционни ястия", tr:"traditsionni yastiya", fr:"plats traditionnels"},
    {bg:"ястие (мн. ястия)", tr:"yastie (mn. yastiya)", fr:"plat (mets cuisiné)"},
    {bg:"опитахме", tr:"opitahme", fr:"nous avons goûté / essayé"},
    {bg:"опитвам / опитам", tr:"opitvam / opitam", fr:"goûter / essayer"},
    {bg:"капама", tr:"kapama", fr:"kapama (plat traditionnel bulgare mijoté)"},
    {bg:"баница", tr:"banitsa", fr:"banitsa (feuilleté traditionnel bulgare)"},
  ]},
  lecon36: {label:"Leçon 36 : À la poste", items:[
    {bg:"поща (пощата)", tr:"poshta (poshtata)", fr:"poste"},
    {bg:"да изпратя", tr:"da izpratya", fr:"envoyer (perfectif)"},
    {bg:"изпращам / изпратя", tr:"izprashtam / izpratya", fr:"envoyer"},
    {bg:"картичка", tr:"kartichka", fr:"carte postale"},
    {bg:"писмо", tr:"pismo", fr:"lettre"},
    {bg:"препоръчано писмо", tr:"preporachano pismo", fr:"lettre recommandée"},
    {bg:"да бъде", tr:"da bade", fr:"qu'elle soit (perfectif de съм)"},
    {bg:"бъде (бъда, бъдеш...)", tr:"bade (bada, badesh...)", fr:"être (forme perfective)"},
    {bg:"пощенски марки", tr:"poshtenski marki", fr:"timbres-poste"},
    {bg:"марка (мн. марки)", tr:"marka (mn. marki)", fr:"timbre / marque"},
    {bg:"единайсет", tr:"edinayset", fr:"onze"},
    {bg:"пликове", tr:"plikove", fr:"enveloppes"},
    {bg:"плик (мн. пликове)", tr:"plik (mn. plikove)", fr:"enveloppe"},
    {bg:"съседното гише", tr:"sasednoto gishe", fr:"le guichet voisin"},
    {bg:"гише", tr:"gishe", fr:"guichet"},
    {bg:"вдясно", tr:"vdyasno", fr:"à droite"},
    {bg:"когато напишете адреса", tr:"kogato napishete adresa", fr:"quand vous aurez écrit l'adresse"},
    {bg:"напиша / пиша", tr:"napisha / pisha", fr:"écrire"},
    {bg:"адрес", tr:"adres", fr:"adresse"},
  ]},
  lecon37: {label:"Leçon 37 : La météo et la température", items:[
    {bg:"прогноза за времето", tr:"prognoza za vremeto", fr:"prévisions météo"},
    {bg:"казаха, че...", tr:"kazaha, che...", fr:"ils ont dit / on a dit que..."},
    {bg:"проливен дъжд", tr:"proliven dazhd", fr:"pluie torrentielle / averse"},
    {bg:"силен вятър", tr:"silen vyatar", fr:"vent fort"},
    {bg:"облаците ще се разсеят", tr:"oblatsite shte se razseyat", fr:"les nuages se dissiperont"},
    {bg:"облак (мн. облаци)", tr:"oblak (mn. oblatsi)", fr:"nuage"},
    {bg:"разсея се", tr:"razseya se", fr:"se dissiper"},
    {bg:"ще грее слънце", tr:"shte gree slantse", fr:"le soleil brillera"},
    {bg:"грея", tr:"greya", fr:"briller (soleil)"},
    {bg:"максималната температура", tr:"maksimalnata temperatura", fr:"la température maximale"},
    {bg:"осемнайсет", tr:"osemnayset", fr:"dix-huit"},
    {bg:"знаеш ли?", tr:"znaesh li?", fr:"sais-tu ?"},
  ]},
  lecon38: {label:"Leçon 38 : Faire sa valise / Les vêtements", items:[
    {bg:"приготвяне на куфара", tr:"prigotvyane na kufara", fr:"préparation de la valise"},
    {bg:"куфар (куфарът / куфара)", tr:"kufar (kufarat / kufara)", fr:"valise"},
    {bg:"стегна ли си куфара?", tr:"stegna li si kufara?", fr:"as-tu bouclé ta valise ?"},
    {bg:"стягам / стегна", tr:"styagam / stegna", fr:"serrer / boucler / préparer"},
    {bg:"почти", tr:"pochti", fr:"presque"},
    {bg:"сложих", tr:"slozhih", fr:"j'ai mis / posé (aoriste)"},
    {bg:"слагам / сложа", tr:"slagam / slozha", fr:"mettre / poser"},
    {bg:"риза (мн. ризи)", tr:"riza (mn. rizi)", fr:"chemise"},
    {bg:"пуловер", tr:"pulover", fr:"pull-over"},
    {bg:"панталони", tr:"pantaloni", fr:"pantalons"},
    {bg:"бельо", tr:"belo", fr:"sous-vêtements / linge"},
    {bg:"не забравяй!", tr:"ne zabravyay!", fr:"n'oublie pas !"},
    {bg:"забравям / забравя", tr:"zabravyam / zabravya", fr:"oublier"},
    {bg:"топли обувки", tr:"topli obuvki", fr:"chaussures chaudes"},
    {bg:"обувка (мн. обувки)", tr:"obuvka (mn. obuvki)", fr:"chaussure"},
    {bg:"дебело яке", tr:"debelo yake", fr:"veste épaisse"},
    {bg:"дебел / дебела / дебело", tr:"debel / debela / debelo", fr:"épais(se) / gros(se)"},
    {bg:"яке", tr:"yake", fr:"veste / blouson"},
    {bg:"чадърът ми", tr:"chadarat mi", fr:"mon parapluie"},
    {bg:"чадър", tr:"chadar", fr:"parapluie / parasol"},
    {bg:"коридор (коридорът / коридора)", tr:"koridor (koridorat / koridora)", fr:"couloir"},
    {bg:"врата (вратата)", tr:"vrata (vratata)", fr:"porte"},
    {bg:"сложим го най-отгоре", tr:"slozhim go nay-otgore", fr:"mets-le tout en haut"},
    {bg:"най-отгоре", tr:"nay-otgore", fr:"tout au-dessus / tout en haut"},
    {bg:"готово", tr:"gotovo", fr:"prêt (neutre)"},
    {bg:"навреме", tr:"navreme", fr:"à l'heure / à temps"},
  ]},
  lecon39: {label:"Leçon 39 : Une rencontre fortuite", items:[
    {bg:"случайна среща", tr:"sluchayna sreshta", fr:"rencontre fortuite"},
    {bg:"случаен / случайна", tr:"sluchaen / sluchayna", fr:"fortuit(e) / aléatoire"},
    {bg:"изненада", tr:"iznenada", fr:"surprise"},
    {bg:"откога не сме се виждали?", tr:"otkoga ne sme se vizhdali?", fr:"depuis quand ne nous sommes-nous pas vus ?"},
    {bg:"откога", tr:"otkoga", fr:"depuis quand ?"},
    {bg:"виждам се / видя се", tr:"vizhdam se / vidya se", fr:"se voir"},
    {bg:"цяла година", tr:"tsyala godina", fr:"toute une année"},
    {bg:"цял / цяла / цяло / цели", tr:"tsyal / tsyala / tsyalo / tseli", fr:"tout / entier"},
    {bg:"същата фирма", tr:"sashtata firma", fr:"la même entreprise"},
    {bg:"същ / съща / също / същи", tr:"sasht / sashta / sashto / sashti", fr:"même (toujours avec article défini)"},
    {bg:"фирма", tr:"firma", fr:"entreprise / société"},
    {bg:"преди три месеца", tr:"predi tri mesetsa", fr:"il y a trois mois"},
    {bg:"преди", tr:"predi", fr:"avant / il y a (durée passée)"},
    {bg:"смених работата си", tr:"smenih rabotata si", fr:"j'ai changé de travail"},
    {bg:"сменям / сменя", tr:"smenyam / smenya", fr:"changer / remplacer"},
    {bg:"туристическа агенция", tr:"turisticheska agentsiya", fr:"agence de voyages"},
    {bg:"поговорим по-дълго", tr:"pogovorim po-dalgo", fr:"bavarder un peu plus longtemps"},
    {bg:"поговоря", tr:"pogovorya", fr:"parler un peu / bavarder"},
    {bg:"дълго / по-дълго", tr:"dalgo / po-dalgo", fr:"longtemps / plus longtemps"},
    {bg:"задължително", tr:"zadalzhitelno", fr:"obligatoirement / sans faute"},
    {bg:"ще ти се обадя", tr:"shte ti se obadya", fr:"je t'appellerai"},
    {bg:"ти", tr:"ti", fr:"te / toi (pronom COI court)"},
    {bg:"за да се уговорим", tr:"za da se ugovorim", fr:"pour que nous convenions"},
    {bg:"уговарям се / уговоря се", tr:"ugovaryam se / ugovorya se", fr:"se mettre d'accord / convenir"},
  ]},
  lecon40: {label:"Leçon 40 : Au cinéma", items:[
    {bg:"довечера", tr:"dovechera", fr:"ce soir"},
    {bg:"дават нов филм", tr:"davat nov film", fr:"ils passent / projettent un nouveau film"},
    {bg:"жанр", tr:"zhanr", fr:"genre"},
    {bg:"комедия", tr:"komediya", fr:"comédie"},
    {bg:"трилър", tr:"trilar", fr:"thriller"},
    {bg:"историческа драма", tr:"istoricheska drama", fr:"drame historique"},
    {bg:"драма", tr:"drama", fr:"drame"},
    {bg:"вълнуващ", tr:"valnuvasht", fr:"émouvant / captivant"},
    {bg:"от колко часа е прожекцията?", tr:"ot kolko chasa e prozhektsiyata?", fr:"à partir de quelle heure est la séance ?"},
    {bg:"прожекция", tr:"prozhektsiya", fr:"projection / séance"},
    {bg:"нека да купим билети", tr:"neka da kupim bileti", fr:"achetons des billets"},
    {bg:"нека", tr:"neka", fr:"particule exhortative (faisons / que...)"},
    {bg:"онлайн", tr:"onlayn", fr:"en ligne"},
    {bg:"хубави места", tr:"hubavi mesta", fr:"de bonnes places"},
    {bg:"място (мн. места)", tr:"myasto (mn. mesta)", fr:"place / lieu"},
    {bg:"след филма", tr:"sled filma", fr:"après le film"},
    {bg:"вечеряме", tr:"vecheryame", fr:"nous dînons"},
    {bg:"вечерям / вечеря", tr:"vecheryam / vecherya", fr:"dîner"},
    {bg:"близкия ресторант", tr:"blizkiya restorant", fr:"le restaurant tout proche / voisin"},
    {bg:"близък / близка / близко / близки", tr:"blizak / blizka / blizko / blizki", fr:"proche / voisin(e)"},
  ]},
  lecon41: {label:"Leçon 41 : Sur la plage", items:[
    {bg:"плаж (плажът / плажа)", tr:"plazh (plazhat / plazha)", fr:"plage"},
    {bg:"спокойно", tr:"spokoyno", fr:"calme / paisible"},
    {bg:"слънцето пече силно", tr:"slantseto peche silno", fr:"le soleil tape fort"},
    {bg:"пека", tr:"peka", fr:"cuire / rôtir / taper (soleil)"},
    {bg:"силно", tr:"silno", fr:"fort / fortement"},
    {bg:"кърпа (мн. кърпи)", tr:"karpa (mn. karpi)", fr:"serviette (de bain / de plage)"},
    {bg:"пясък (пясъкът / пясъка)", tr:"pyasak (pyasakat / pyasaka)", fr:"sable"},
    {bg:"намажеш се / намажа се", tr:"namazhesh se / namazha se", fr:"s'enduire / se tartiner"},
    {bg:"слънцезащитен крем", tr:"slantsezashtiten krem", fr:"crème solaire"},
    {bg:"крем", tr:"krem", fr:"crème"},
    {bg:"изгориш / изгоря", tr:"izgorish / izgorya", fr:"brûler / prendre un coup de soleil"},
    {bg:"плувам", tr:"pluvam", fr:"nager"},
    {bg:"след малко", tr:"sled malko", fr:"dans un petit moment / tout à l'heure"},
    {bg:"прочета", tr:"procheta", fr:"que je lise (perfectif de чета)"},
    {bg:"няколко страници", tr:"nyakolko stranitsi", fr:"quelques pages"},
    {bg:"няколко", tr:"nyakolko", fr:"quelques / plusieurs"},
    {bg:"страница (мн. страници)", tr:"stranitsa (mn. stranitsi)", fr:"page"},
    {bg:"списание", tr:"spisanie", fr:"revue / magazine"},
    {bg:"ще изпием", tr:"shte izpiem", fr:"nous boirons entièrement (perfectif)"},
    {bg:"студен сок", tr:"studen sok", fr:"jus frais / froid"},
    {bg:"сок", tr:"sok", fr:"jus"},
    {bg:"бар (барът / бара)", tr:"bar (barat / bara)", fr:"bar"},
  ]},
  lecon42: {label:"Leçon 42 : Révision", items:[
    {bg:"бяхме на почивка", tr:"byahme na pochivka", fr:"nous étions en vacances"},
    {bg:"почивка", tr:"pochivka", fr:"vacances / repos"},
    {bg:"Черно море", tr:"Cherno more", fr:"mer Noire"},
    {bg:"Созопол", tr:"Sozopol", fr:"Sozopol"},
    {bg:"плувахме", tr:"pluvahme", fr:"nous nagions"},
    {bg:"печехме се на слънце", tr:"pechehme se na slantse", fr:"nous nous faisions bronzer au soleil"},
    {bg:"решихме", tr:"reshihme", fr:"nous avons décidé"},
    {bg:"решавам / реша", tr:"reshavam / resha", fr:"décider / résoudre"},
    {bg:"разгледаме стария град", tr:"razgledame stariya grad", fr:"visiter la vieille ville"},
    {bg:"вечеряхме", tr:"vecheryahme", fr:"nous avons dîné"},
    {bg:"брега на морето", tr:"brega na moreto", fr:"le bord de la mer"},
    {bg:"бряг (брегът / брега)", tr:"bryag (bregat / brega)", fr:"bord / rive / côte"},
    {bg:"започваме работа", tr:"zapochvame rabota", fr:"nous recommençons le travail"},
  ]},
  lecon43: {label:"Leçon 43 : Au marché", items:[
    {bg:"пазар (пазарът / пазара)", tr:"pazar (pazarat / pazara)", fr:"marché"},
    {bg:"домат (мн. домати)", tr:"domat (mn. domati)", fr:"tomate"},
    {bg:"краставица (мн. краставици)", tr:"krastavitsa (mn. krastavitsi)", fr:"concombre"},
    {bg:"за килограм", tr:"za kilogram", fr:"le kilo / par kilogramme"},
    {bg:"килограм", tr:"kilogram", fr:"kilogramme"},
    {bg:"пресен / прясна / прясно / пресни", tr:"presen / pryasna / pryasno / presni", fr:"frais / fraîche"},
    {bg:"дайте ми", tr:"dayte mi", fr:"donnez-moi (impératif)"},
    {bg:"дам / давам", tr:"dam / davam", fr:"donner"},
    {bg:"половин килограм", tr:"polovin kilogram", fr:"un demi-kilo"},
    {bg:"половин", tr:"polovin", fr:"demi"},
    {bg:"връзка магданоз", tr:"vrazka magdanoz", fr:"une botte de persil"},
    {bg:"връзка", tr:"vrazka", fr:"botte / bouquet / lien"},
    {bg:"магданоз", tr:"magdanoz", fr:"persil"},
    {bg:"пресни плодове", tr:"presni plodove", fr:"fruits frais"},
    {bg:"плод (мн. плодове)", tr:"plod (mn. plodove)", fr:"fruit"},
    {bg:"сладки ябълки", tr:"sladki yabalki", fr:"pommes sucrées"},
    {bg:"сладък / сладка / сладки", tr:"sladak / sladka / sladki", fr:"sucré(e) / doux (douce)"},
    {bg:"круша (мн. круши)", tr:"krusha (mn. krushi)", fr:"poire"},
    {bg:"грозде", tr:"grozde", fr:"raisin"},
    {bg:"колко прави всичко?", tr:"kolko pravi vsichko?", fr:"combien fait le tout ?"},
    {bg:"общо", tr:"obshto", fr:"au total / en général"},
    {bg:"рестото Ви", tr:"restoto Vi", fr:"votre monnaie (le rendu)"},
    {bg:"ресто", tr:"resto", fr:"monnaie rendue"},
  ]},
  lecon44: {label:"Leçon 44 : Dans le magasin de vêtements", items:[
    {bg:"магазин за дрехи", tr:"magazin za drehi", fr:"magasin de vêtements"},
    {bg:"дрехи", tr:"drehi", fr:"vêtements / habits"},
    {bg:"мога ли да Ви помогна с нещо?", tr:"moga li da Vi pomogna s neshto?", fr:"puis-je vous aider en quelque chose ?"},
    {bg:"помагам / помогна", tr:"pomagam / pomogna", fr:"aider"},
    {bg:"търся", tr:"tarsya", fr:"chercher"},
    {bg:"панталон (мн. панталони)", tr:"pantalon (mn. pantaloni)", fr:"pantalon"},
    {bg:"бяла риза", tr:"byala riza", fr:"chemise blanche"},
    {bg:"бял / бяла / бяло / бели", tr:"byal / byala / byalo / beli", fr:"blanc / blanche"},
    {bg:"риза", tr:"riza", fr:"chemise"},
    {bg:"кой номер носите?", tr:"koy nomer nosite?", fr:"quelle taille portez-vous ?"},
    {bg:"номер", tr:"nomer", fr:"taille / pointure / numéro"},
    {bg:"нося", tr:"nosya", fr:"porter (un vêtement)"},
    {bg:"четиридесет и втори", tr:"chetirideset i vtori", fr:"quarante-deuxième"},
    {bg:"модел", tr:"model", fr:"modèle"},
    {bg:"модерен / модерна", tr:"moderen / moderna", fr:"moderne"},
    {bg:"пробната", tr:"probnata", fr:"la cabine d'essayage"},
    {bg:"премерите / премервам", tr:"premerite / premervam", fr:"essayer (un vêtement)"},
    {bg:"стои ми добре", tr:"stoi mi dobre", fr:"cela me va bien"},
    {bg:"тясна", tr:"tyasna", fr:"étroite"},
    {bg:"тесен / тясна / тясно / тесни", tr:"tesen / tyasna / tyasno / tesni", fr:"étroit(e) / serré(e)"},
    {bg:"размер", tr:"razmer", fr:"taille / dimension"},
    {bg:"четиридесет и четвърти", tr:"chetirideset i chetvarti", fr:"quarante-quatrième"},
  ]},
  lecon45: {label:"Leçon 45 : Chez le dentiste", items:[
    {bg:"зъболекар", tr:"zabolekar", fr:"dentiste"},
    {bg:"зъб (мн. зъби)", tr:"zab (mn. zabi)", fr:"dent"},
    {bg:"седнете на стола", tr:"sednete na stola", fr:"asseyez-vous sur la chaise / le fauteuil"},
    {bg:"седна / сядам", tr:"sedna / syadam", fr:"s'asseoir"},
    {bg:"стол (столът / стола)", tr:"stol (stolat / stola)", fr:"chaise / fauteuil"},
    {bg:"отворете широко устата!", tr:"otvorete shiroko ustata!", fr:"ouvrez grand la bouche !"},
    {bg:"отворя / отварям", tr:"otvorya / otvaryam", fr:"ouvrir"},
    {bg:"широко", tr:"shiroko", fr:"largement / grand"},
    {bg:"уста (устата)", tr:"usta (ustata)", fr:"bouche"},
    {bg:"горе вляво", tr:"gore vlyavo", fr:"en haut à gauche"},
    {bg:"последният", tr:"posledniyat", fr:"le / la dernier(ère)"},
    {bg:"не мога да дъвча", tr:"ne moga da davcha", fr:"je ne peux pas mâcher"},
    {bg:"дъвча", tr:"davcha", fr:"mâcher"},
    {bg:"на тази страна", tr:"na tazi strana", fr:"de ce côté"},
    {bg:"страна", tr:"strana", fr:"côté / pays"},
    {bg:"малък кариес", tr:"malak karies", fr:"petite carie"},
    {bg:"кариес", tr:"karies", fr:"carie"},
    {bg:"сложим пломба", tr:"slozhim plomba", fr:"mettre un plombage"},
    {bg:"пломба", tr:"plomba", fr:"plombage"},
    {bg:"не се притеснявайте!", tr:"ne se pritesnyavayte!", fr:"ne vous inquiétez pas !"},
    {bg:"притеснявам се / притесня се", tr:"pritesnyavam se / pritesnya se", fr:"s'inquiéter / être gêné"},
    {bg:"упойка", tr:"upoyka", fr:"anesthésie"},
    {bg:"няма да усетите нищо!", tr:"nyama da usetite nishto!", fr:"vous ne sentirez rien !"},
    {bg:"усетя / усещам", tr:"usetya / useshtam", fr:"sentir / ressentir"},
    {bg:"нищо", tr:"nishto", fr:"rien"},
    {bg:"няма смисъл", tr:"nyama smisal", fr:"ça ne sert à rien / il n'y a pas de sens"},
    {bg:"смисъл", tr:"smisal", fr:"sens / signification"},
    {bg:"търпя", tr:"tarpya", fr:"supporter / endurer"},
    {bg:"болката", tr:"bolkata", fr:"la douleur"},
    {bg:"повече", tr:"poveche", fr:"davantage / plus"},
  ]},
  lecon46: {label:"Leçon 46 : L'appartement", items:[
    {bg:"апартаментът / апартамента", tr:"apartamentat / apartamenta", fr:"l'appartement"},
    {bg:"преместили сте се", tr:"premestili ste se", fr:"vous avez déménagé"},
    {bg:"преместя се / премествам се", tr:"premestya se / premestvam se", fr:"déménager / se déplacer"},
    {bg:"тристаен", tr:"tristaen", fr:"trois-pièces"},
    {bg:"светъл / светла / светло / светли", tr:"svetal / svetla / svetlo / svetli", fr:"lumineux / lumineuse"},
    {bg:"просторен / просторна", tr:"prostoren / prostorna", fr:"spacieux / spacieuse"},
    {bg:"гледка", tr:"gledka", fr:"vue / panorama"},
    {bg:"гледка към планината", tr:"gledka kam planinata", fr:"vue sur la montagne"},
    {bg:"хол", tr:"hol", fr:"salon / séjour"},
    {bg:"спалня (мн. спални)", tr:"spalnya (mn. spalni)", fr:"chambre à coucher"},
    {bg:"кухня", tr:"kuhnya", fr:"cuisine"},
    {bg:"баня", tr:"banya", fr:"salle de bains"},
    {bg:"тоалетна", tr:"toaletna", fr:"toilettes"},
    {bg:"у нас", tr:"u nas", fr:"chez nous (à la maison)"},
  ]},
  lecon47: {label:"Leçon 47 : Demander son chemin", items:[
    {bg:"къде се намира...?", tr:"kade se namira...?", fr:"où se trouve... ?"},
    {bg:"намирам се / намеря се", tr:"namiram se / namerya se", fr:"se trouver"},
    {bg:"храм-паметник", tr:"hram-pametnik", fr:"cathédrale-monument"},
    {bg:"„Александър Невски“", tr:"„Aleksandar Nevski“", fr:"Alexandre Nevski"},
    {bg:"кръстовището", tr:"krastovishteto", fr:"le carrefour / le croisement"},
    {bg:"кръстовище", tr:"krastovishte", fr:"carrefour / croisement"},
    {bg:"далече ли е оттук?", tr:"daleche li e ottuk?", fr:"est-ce loin d'ici ?"},
    {bg:"далече", tr:"daleche", fr:"loin"},
    {bg:"оттук", tr:"ottuk", fr:"d'ici"},
    {bg:"пеша", tr:"pesha", fr:"à pied"},
    {bg:"няма как да...", tr:"nyama kak da...", fr:"il n'y a pas moyen de... / impossible de..."},
    {bg:"объркате се / объркам се", tr:"obarkate se / obarkam se", fr:"se tromper / s'égarer"},
    {bg:"златните куполи", tr:"zlatnite kupoli", fr:"les coupoles dorées"},
    {bg:"купол (мн. куполи)", tr:"kupol (mn. kupoli)", fr:"coupole / dôme"},
    {bg:"отдалече", tr:"otdaleche", fr:"de loin"},
    {bg:"сърдечно", tr:"sardechno", fr:"cordialement / chaleureusement"},
    {bg:"помощта", tr:"pomoshtta", fr:"l'aide"},
    {bg:"помощ (ж.р.)", tr:"pomosht (zh.r.)", fr:"aide"},
  ]},
  lecon48: {label:"Leçon 48 : Les études et l'université", items:[
    {bg:"университет (университетът / университета)", tr:"universitet (universitetat / universiteta)", fr:"université"},
    {bg:"следвам", tr:"sledvam", fr:"suivre des études / étudier"},
    {bg:"френска филология", tr:"frenska filologiya", fr:"philologie (lettres) française"},
    {bg:"филология", tr:"filologiya", fr:"philologie / lettres"},
    {bg:"трети курс", tr:"treti kurs", fr:"troisième année d'université"},
    {bg:"курс", tr:"kurs", fr:"année d'études / cours"},
    {bg:"труден / трудна / трудно / трудни", tr:"truden / trudna / trudno / trudni", fr:"difficile"},
    {bg:"изпит (мн. изпити)", tr:"izpit (mn. izpiti)", fr:"examen"},
    {bg:"понякога", tr:"ponyakoga", fr:"parfois"},
    {bg:"лекция (мн. лекции)", tr:"lektsiya (mn. lektsii)", fr:"cours magistral / conférence"},
    {bg:"след като завършиш", tr:"sled kato zavarshish", fr:"après avoir terminé (ses études)"},
    {bg:"завършвам / завърша", tr:"zavarshvam / zavarsha", fr:"terminer / obtenir son diplôme"},
    {bg:"бих искала", tr:"bih iskala", fr:"je voudrais (conditionnel fém.)"},
    {bg:"стана / ставам", tr:"stana / stavam", fr:"devenir / se passer"},
    {bg:"преводачка", tr:"prevodachka", fr:"traductrice"},
    {bg:"участвам в...", tr:"uchastvam v...", fr:"participer à..."},
    {bg:"международни проекти", tr:"mezhdunarodni proekti", fr:"projets internationaux"},
    {bg:"международен / международни", tr:"mezhdunaroden / mezhdunarodni", fr:"international(e) / internationaux"},
    {bg:"проект (мн. проекти)", tr:"proekt (mn. proekti)", fr:"projet"},
    {bg:"желая ти успех!", tr:"zhelaya ti uspeh!", fr:"je te souhaite du succès !"},
    {bg:"желая", tr:"zhelaya", fr:"souhaiter"},
    {bg:"успех", tr:"uspeh", fr:"succès"},
    {bg:"предстоящата сесия", tr:"predstoyashtata sesiya", fr:"la prochaine session d'examens"},
    {bg:"сесия", tr:"sesiya", fr:"session d'examens"},
  ]},
  lecon49: {label:"Leçon 49 : Révision", items:[
    {bg:"станах рано", tr:"stanah rano", fr:"je me suis levé(e) tôt"},
    {bg:"минах през...", tr:"minah prez...", fr:"je suis passé(e) par..."},
    {bg:"минавам / мина", tr:"minavam / mina", fr:"passer"},
    {bg:"купих си", tr:"kupih si", fr:"je me suis acheté(e)"},
    {bg:"наскоро", tr:"naskoro", fr:"récemment"},
    {bg:"покани ме", tr:"pokani me", fr:"il/elle m'a invité(e)"},
    {bg:"каня / поканя", tr:"kanya / pokanya", fr:"inviter"},
    {bg:"у тях", tr:"u tyah", fr:"chez eux / chez elles"},
    {bg:"ще сготви", tr:"shte sgotvi", fr:"il/elle cuisinera"},
    {bg:"сготвя / готвя", tr:"sgotvya / gotvya", fr:"cuisiner"},
    {bg:"нямам търпение", tr:"nyamam tarpenie", fr:"j'ai hâte (je n'ai pas patience)"},
    {bg:"търпение", tr:"tarpenie", fr:"patience"},
    {bg:"дом", tr:"dom", fr:"maison / foyer"},
  ]},
  lecon50: {label:"Leçon 50 : En visite chez des amis", items:[
    {bg:"на гости", tr:"na gosti", fr:"en visite / invité chez quelqu'un"},
    {bg:"влизайте!", tr:"vlizayte!", fr:"entrez !"},
    {bg:"влизам / вляза", tr:"vlizam / vlyaza", fr:"entrer"},
    {bg:"поканата", tr:"pokanata", fr:"l'invitation"},
    {bg:"носим ви", tr:"nosim vi", fr:"nous vous apportons"},
    {bg:"нося", tr:"nosya", fr:"porter / apporter (avec soi)"},
    {bg:"цвете (мн. цветя)", tr:"tsvete (mn. tsvetya)", fr:"fleur"},
    {bg:"домакинята", tr:"domakinyata", fr:"la maîtresse de maison"},
    {bg:"домакин / домакиня", tr:"domakin / domakinya", fr:"hôte / maîtresse de maison"},
    {bg:"много мило от ваша страна!", tr:"mnogo milo ot vasha strana!", fr:"très gentil de votre part !"},
    {bg:"мило", tr:"milo", fr:"gentil / aimable"},
    {bg:"чувствайте се като у дома си!", tr:"chuvstvayte se kato u doma si!", fr:"sentez-vous comme chez vous !"},
    {bg:"у дома", tr:"u doma", fr:"à la maison / chez soi"},
    {bg:"обзаведен е с вкус", tr:"obzaveden e s vkus", fr:"il est meublé avec goût"},
    {bg:"обзаведен", tr:"obzaveden", fr:"meublé / aménagé"},
    {bg:"вкус", tr:"vkus", fr:"goût"},
    {bg:"радвам се, че...", tr:"radvam se, che...", fr:"je suis ravi(e) / content(e) que..."},
    {bg:"радвам се / зарадвам се", tr:"radvam se / zaradvam se", fr:"se réjouir / être content"},
    {bg:"с какво да ви почерпя?", tr:"s kakvo da vi pocherpya?", fr:"que puis-je vous offrir ?"},
    {bg:"почерпя / черпя", tr:"pocherpya / cherpya", fr:"offrir à boire ou à manger"},
    {bg:"по-силно", tr:"po-silno", fr:"plus fort"},
  ]},
  essentiel: {label:"Mots essentiel", items:[
    {bg:"Свобо́да и́ли смъ́рт", tr:"svoboda ili smart", fr:"La liberté ou la mort"},
    {bg:"страна́", tr:"strana", fr:"pays"},
    {bg:"държа́ва", tr:"darzhava", fr:"État / pays"},
    {bg:"въпро́с", tr:"vapros", fr:"question"},
    {bg:"не́що", tr:"neshto", fr:"quelque chose"},
    {bg:"ня́кой", tr:"nyakoy", fr:"quelqu'un"},
    {bg:"ни́кой", tr:"nikoy", fr:"personne (ne… personne)"},
    {bg:"зле", tr:"zle", fr:"mal"},
    {bg:"то́зи", tr:"tozi", fr:"ce / cet"},
    {bg:"та́зи", tr:"tazi", fr:"cette"},
    {bg:"това́", tr:"tova", fr:"ceci / cela"},
    {bg:"те́зи", tr:"tezi", fr:"ces"},
    {bg:"о́нзи", tr:"onzi", fr:"celui-là"},
    {bg:"она́зи", tr:"onazi", fr:"celle-là"},
    {bg:"оно́ва", tr:"onova", fr:"cela (là-bas)"},
    {bg:"оне́зи", tr:"onezi", fr:"ceux-là"},
    {bg:"твой", tr:"tvoy", fr:"ton / tien"},
    {bg:"не́гов", tr:"negov", fr:"son / le sien"},
    {bg:"не́ин", tr:"nein", fr:"son / le sien (fém.)"},
    {bg:"те́хен", tr:"tehen", fr:"leur / le leur"},
    {bg:"се́бе си", tr:"sebe si", fr:"soi-même"},
    {bg:"по́сле", tr:"posle", fr:"après / plus tard"},
    {bg:"ве́че", tr:"veche", fr:"déjà"},
    {bg:"Спо́мням си", tr:"Spomnyam si", fr:"je m'en rappelle"},
    {bg:"Така́ ли?", tr:"Taka li?", fr:"Ah bon ? / Vraiment ?"},
    {bg:"така́", tr:"taka", fr:"comme ça / ainsi / de cette manière"},
    {bg:"Вче́ра", tr:"Vchera", fr:"hier"},
    {bg:"преди́", tr:"predi", fr:"Avant"},
    {bg:"след", tr:"sled", fr:"Après"},
    {bg:"сле́дващата се́дмица", tr:"sledvashtata sedmitsa", fr:"la semaine prochaine"},
    {bg:"У́тре", tr:"Utre", fr:"Demain"},
    {bg:"Днес", tr:"Dnes", fr:"Aujourd'hui"},
    {bg:"да", tr:"da", fr:"à, que"},
    {bg:"и́ма", tr:"ima", fr:"il y a"},
    {bg:"за да", tr:"za da", fr:"pour que"},
    {bg:"И́скам да полу́ча бъ́лгарско гражда́нство", tr:"Iskam da polucha balgarsko grazhdanstvo", fr:"Je veux obtenir la nationalité bulgare."},
    {bg:"И́мам ну́жда от по́мощ", tr:"Imam nuzhda ot pomosht", fr:"J'ai besoin d'aide."},
    {bg:"А́ко Бог е за нас, кой мо́же да бъ́де проти́в нас?", tr:"Ako Bog e za nas, koy mozhe da bade protiv nas?", fr:"Si Dieu est pour nous, qui peut être contre nous ?"},
    {bg:"Ба́ща ми", tr:"Bashta mi", fr:"mon père"},
    {bg:"По вре́ме на", tr:"po vreme na", fr:"pendant (la réunion)"},
    {bg:"В продълже́ние на", tr:"v prodalzhenie na", fr:"pendant (3 semaines)"},
    {bg:"единаде́сет", tr:"edinadeset", fr:"onze (11)"},
    {bg:"два́десет", tr:"dvadeset", fr:"vingt (20)"},
    {bg:"два́десет и де́вет", tr:"dvadeset i devet", fr:"vingt-neuf (29)"},
    {bg:"Ще до́йда.", tr:"Shte doyda.", fr:"Je viendrai."},
    {bg:"Ще тръ́гнем.", tr:"Shte tragnem.", fr:"Nous partirons."},
    {bg:"Изо́бщо", tr:"Izobshto", fr:"Pas du tout"},
    {bg:"часа́", tr:"chasa", fr:"l'heure"},
    {bg:"в ко́йто", tr:"v koyto", fr:"à laquelle"},
    {bg:"жа́ден/жа́дна съм", tr:"zhaden/zhadna sam", fr:"j'ai soif"},
    {bg:"и́мам ну́жда от", tr:"imam nuzhda ot", fr:"j'ai besoin de"},
    {bg:"Пома́га", tr:"Pomaga", fr:"Ça aide"},
    {bg:"Пода́рък", tr:"Podarak", fr:"cadeau"},
    {bg:"автога́рата", tr:"avtogarata", fr:"la gare routière"},
    {bg:"лети́щето", tr:"letishteto", fr:"l'aéroport"},
    {bg:"наля́во", tr:"nalyavo", fr:"à gauche"},
    {bg:"надя́сно", tr:"nadyasno", fr:"à droite"},
    {bg:"Мно́го вку́сно!", tr:"Mnogo vkusno!", fr:"Délicieux !"},
    {bg:"понеде́лник", tr:"ponedelnik", fr:"lundi"},
    {bg:"вто́рник", tr:"vtornik", fr:"mardi"},
    {bg:"сря́да", tr:"sryada", fr:"mercredi"},
    {bg:"четвъ́ртък", tr:"chetvartak", fr:"jeudi"},
    {bg:"пе́тък", tr:"petak", fr:"vendredi"},
    {bg:"съ́бота", tr:"sabota", fr:"samedi"},
    {bg:"неде́ля", tr:"nedelya", fr:"dimanche"},
    {bg:"януа́ри / февруа́ри / март", tr:"yanuari / fevruari / mart", fr:"janvier / février / mars"},
    {bg:"апри́л / май / ю́ни", tr:"april / may / juni", fr:"avril / mai / juin"},
    {bg:"ю́ли / а́вгуст / септе́мври", tr:"juli / avgust / septemvri", fr:"juillet / août / septembre"},
    {bg:"окто́мври / ное́мври / деке́мври", tr:"oktomvri / noemvri / dekemvri", fr:"octobre / novembre / décembre"},
    {bg:"сега́", tr:"sega", fr:"maintenant"},
    {bg:"Ко́лко стру́ва?", tr:"Kolko struva?", fr:"Combien ça coûte ?"}
  ]},
  greetings: {label:"Salutations & Civilités", items:[
    {bg:"Здраве́й", tr:"Zdravey", fr:"Salut (tu)"},
    {bg:"Здраве́йте", tr:"Zdraveyte", fr:"Bonjour / Salut (vous)"},
    {bg:"Добро́ у́тро", tr:"Dobro utro", fr:"Bonjour (matin)"},
    {bg:"Добъ́р ден", tr:"Dobar den", fr:"Bonjour (journée)"},
    {bg:"Добъ́р ве́чер", tr:"Dobar vecher", fr:"Bonsoir"},
    {bg:"Ле́ка нощ", tr:"Leka nosht", fr:"Bonne nuit"},
    {bg:"Дови́ждане", tr:"Dovizhdane", fr:"Au revoir"},
    {bg:"Ча́о", tr:"Chao", fr:"Salut (au revoir)"},
    {bg:"Благодаря́", tr:"Blagodarya", fr:"Merci"},
    {bg:"Мо́ля", tr:"Molya", fr:"S'il vous plaît / Je vous en prie"},
    {bg:"Извине́те", tr:"Izvinete", fr:"Excusez-moi"},
    {bg:"Съжаля́вам", tr:"Sazhalyavam", fr:"Désolé"},
    {bg:"Да", tr:"Da", fr:"Oui"},
    {bg:"Не", tr:"Ne", fr:"Non"},
    {bg:"Как си?", tr:"Kak si?", fr:"Comment vas-tu ?"},
    {bg:"Добре́ съм", tr:"Dobre sam", fr:"Je vais bien"},
    {bg:"Прия́тно ми е", tr:"Priyatno mi e", fr:"Enchanté(e)"},
    {bg:"Ка́звам се...", tr:"Kazvam se...", fr:"Je m'appelle..."},
    {bg:"Аз съм французи́н", tr:"Az sam frantsuzin", fr:"Je suis français (homme)"},
    {bg:"Аз съм французо́йка", tr:"Az sam frantsuzoyka", fr:"Je suis française"},
    {bg:"Как се ка́звате?", tr:"Kak se kazvate?", fr:"Comment vous appelez-vous ?"},
    {bg:"Откъде́ сте?", tr:"Otkade ste?", fr:"D'où êtes-vous ?"},
    {bg:"Аз съм от Фра́нция", tr:"Az sam ot Frantsiya", fr:"Je viens de France"},
  ]},
  verbs: {label:"Verbes & Conjugaisons", items:[
    {bg:"съм / си / е / сме / сте / са", tr:"sam, si, e, sme, ste, sa", fr:"être (je suis, tu es, il est...)"},
    {bg:"и́мам / и́маш / и́ма...", tr:"imam, imash, ima...", fr:"avoir (j'ai, tu as, il a...)"},
    {bg:"пра́вя / пра́виш / пра́ви", tr:"pravya, pravish, pravi", fr:"faire (je fais, tu fais, il fait)"},
    {bg:"напра́вих / напра́ви", tr:"napravih, napravi", fr:"j'ai fait / tu as fait"},
    {bg:"мо́га / мо́жеш / мо́же", tr:"moga, mozhesh, mozhe", fr:"pouvoir (je peux, tu peux, il peut)"},
    {bg:"и́скам", tr:"iskam", fr:"vouloir"},
    {bg:"зна́м", tr:"znam", fr:"savoir"},
    {bg:"разби́рам", tr:"razbiram", fr:"comprendre"},
    {bg:"говоря́", tr:"govorya", fr:"parler"},
    {bg:"оти́вам / оти́да / хо́дя", tr:"otivam, otida, hodya", fr:"aller (en train d'aller / une fois / habituellement)"},
    {bg:"оти́дох / оти́де / оти́доха", tr:"otidoh, otide, otidoha", fr:"je suis allé / tu es allé / ils sont allés"},
    {bg:"живе́я / живе́еш / живе́е", tr:"zhiveya, zhiveesh, zhivee", fr:"habiter / vivre"},
    {bg:"рабо́тя", tr:"rabotya", fr:"travailler"},
    {bg:"бях / бе́ше / бя́хме", tr:"byah, beshe, byahme", fr:"j'étais / tu étais / nous étions"},
    {bg:"ка́звам / ка́зваш / ка́зва", tr:"kazvam, kazvash, kazva", fr:"dire / appeler"},
    {bg:"да дам / да даде́ш / да даде́", tr:"da dam, da dadesh, da dade", fr:"que je donne / que tu donnes / qu'il donne"},
    {bg:"да́вам / да́ваш / да́ва", tr:"davam, davash, dava", fr:"donner (présent)"},
    {bg:"у́ча / у́чиш / у́чи", tr:"ucha, uchish, uchi", fr:"apprendre / étudier"},
    {bg:"ям", tr:"yam", fr:"manger"},
    {bg:"пи́я", tr:"piya", fr:"boire"},
  ]},
  lucy: {label:"Notes & Expressions", items:[
    {bg:"Това́ е за мен.", tr:"", fr:"C'est pour moi."},
    {bg:"Как да кажа́…?", tr:"kak da kazha", fr:"Comment dire… ? (littéralement : как « comment » + да + кажа « je dis »)"},
    {bg:"говоря́", tr:"govorya", fr:"parler"},
    {bg:"И́скам да говоря́ за…", tr:"iskam da govorya za", fr:"Je veux parler de…"},
    {bg:"Бих и́скал/и́скала да говоря́ за…", tr:"bih iskal/iskala da govorya za", fr:"Je voudrais parler de…"},
    {bg:"с Лю́си", tr:"s Lyusi", fr:"avec Lucy"},
    {bg:"Чести́та Ба́ба Ма́рта", tr:"chestita Baba Marta", fr:"Joyeuse Baba Marta ! (fête traditionnelle du 1er mars)"},
    {bg:"брое́ница", tr:"broenitsa", fr:"chapelet / rosaire (fil à compter)"},
    {bg:"Спо́мням си", tr:"", fr:"je m'en rappelle"},
    {bg:"краси́во е", tr:"", fr:"c'est beau"},
    {bg:"Тру́дно е", tr:"", fr:"c'est difficile"},
    {bg:"На два́десет и две годи́ни съм", tr:"", fr:"J'ai vingt-deux ans."},
    {bg:"И́скам да чета́.", tr:"", fr:"Je veux lire. (Infinitif)"},
    {bg:"Така́ ли?", tr:"", fr:"Ah bon ? / Vraiment ?"},
    {bg:"така́", tr:"", fr:"comme ça / ainsi / de cette manière"},
    {bg:"Това́ е мо́ята прия́телка Лучи́я", tr:"", fr:"C'est mon amie Lucía."},
    {bg:"Днес хо́дих на рабо́та", tr:"", fr:"Aujourd'hui, je suis allé(e) au travail."},
    {bg:"У́тре ще хо́дя на рабо́та", tr:"", fr:"Demain, j'irai au travail."},
    {bg:"Вче́ра", tr:"", fr:"hier"},
    {bg:"преди́", tr:"", fr:"Avant"},
    {bg:"след", tr:"", fr:"Après"},
    {bg:"сле́дващата се́дмица", tr:"", fr:"la semaine prochaine"},
    {bg:"У́ча се да говоря́ бъ́лгарски.", tr:"", fr:"J'apprends à parler bulgare."},
    {bg:"Да гово́рим на бъ́лгарски", tr:"", fr:"Parlons en bulgare."},
    {bg:"да", tr:"", fr:"à, que"},
    {bg:"си́чко", tr:"", fr:"tout"},
    {bg:"и́ма", tr:"", fr:"il y a"},
    {bg:"за да", tr:"", fr:"pour que"},
    {bg:"Сме́свам", tr:"", fr:"je mélange"},
    {bg:"кой", tr:"", fr:"qui ?, който = qui, lequel"},
    {bg:"И́скам да полу́ча бъ́лгарско гражда́нство", tr:"", fr:"Je veux obtenir la nationalité bulgare."},
    {bg:"и осве́н това́", tr:"i osven tova", fr:"et en plus"},
    {bg:"Ни́що не пра́ви", tr:"", fr:"Il/Elle ne fait rien."},
    {bg:"И́мам ну́жда от по́мощ", tr:"", fr:"J'ai besoin d'aide."},
    {bg:"И́скаш ли по́мощ?", tr:"", fr:"Veux-tu de l'aide ?"},
    {bg:"А́ко Бог е за нас, кой мо́же да бъ́де проти́в нас?", tr:"", fr:"Si Dieu est pour nous, qui peut être contre nous ?"},
    {bg:"Лю́си, би ли ми напра́вила едно́ кафе́, мо́ля?", tr:"", fr:"Lucy, pourrais-tu me faire un café, s'il te plaît ?"},
    {bg:"Мо́же ли едно́ кафе́, мо́ля?", tr:"", fr:"Je pourrais avoir un café, s'il vous plaît ?"},
    {bg:"Бих и́скал едно́ кафе́, мо́ля", tr:"", fr:"Je voudrais un café, s'il vous plaît."},
    {bg:"вме́сто", tr:"", fr:"au lieu de"},
    {bg:"Предпочи́там да у́ча бъ́лгарски", tr:"", fr:"Je préfère apprendre le bulgare."},
    {bg:"в съ́щото вре́ме", tr:"", fr:"au même moment / en même temps"},
    {bg:"Ба́ща ми", tr:"", fr:"mon père"},
    {bg:"тя", tr:"tya", fr:"elle"},
    {bg:"Мо́же ли еди́н стол?", tr:"", fr:"Je pourrais avoir une chaise ?"},
    {bg:"Мо́же ли сто́лът?", tr:"", fr:"Je pourrais avoir la chaise ?"},
    {bg:"Днес оти́дох на рабо́та. Бе́ше тру́дно", tr:"", fr:"Aujourd'hui je suis allé(e) au travail. C'était difficile."},
    {bg:"По вре́ме на", tr:"po vreme na", fr:"pendant (la réunion)"},
    {bg:"В продълже́ние на", tr:"v prodalzhenie na", fr:"pendant (3 semaines)"},
    {bg:"Попи́тах го", tr:"", fr:"je lui ai demandé"},
    {bg:"се", tr:"se", fr:"particule réfléchie « se »"},
    {bg:"Да́вам ти кни́гата.", tr:"", fr:"Je te donne le livre."},
    {bg:"Все́ки ден да́вам храна́ на ку́чето.", tr:"", fr:"Chaque jour, je donne de la nourriture au chien."},
    {bg:"единаде́сет", tr:"edinadeset", fr:"onze (11)"},
    {bg:"два́десет", tr:"dvadeset", fr:"vingt (20)"},
    {type:"table", title:"Les jours de la semaine", rows:[
      ["Lundi","понеде́лник"],["Mardi","вто́рник"],["Mercredi","сря́да"],["Jeudi","четвъ́ртък"],
      ["Vendredi","пе́тък"],["Samedi","съ́бота"],["Dimanche","неде́ля"]
    ]},
    {type:"table", title:"Aller (passé) — отидох", rows:[
      ["Je suis allé","оти́дох"],["Tu es allé","оти́де"],["Il/Elle est allé(e)","оти́де"],
      ["Nous sommes allés","оти́дохме"],["Vous êtes allés","оти́дохте"],["Ils/Elles sont allés","оти́доха"]
    ]},
    {type:"table", title:"Être (imparfait) — бях", rows:[
      ["J'étais","бях"],["Tu étais","бе́ше"],["Il/Elle était","бе́ше"],
      ["Nous étions","бя́хме"],["Vous étiez","бя́хте"],["Ils/Elles étaient","бя́ха"]
    ]},
    {type:"table", title:"Adjectifs possessifs (forme courte)", rows:[
      ["mon / ma / mes","ми"],["ton / ta / tes","ти"],["son / sa / ses (à lui)","му"],
      ["son / sa / ses (à elle)","ѝ"],["notre / nos","ни"],["votre / vos","ви"],["leur / leurs","им"]
    ]},
    {type:"table", title:"Vivre — живея", rows:[
      ["Je vis","живе́я"],["Tu vis","живе́еш"],["Il/Elle vit","живе́е"],
      ["Nous vivons","живе́ем"],["Vous vivez","живе́ете"],["Ils/Elles vivent","живе́ят"]
    ]},
    {type:"table", title:"Dire — казвам", rows:[
      ["Je dis","ка́звам"],["Tu dis","ка́зваш"],["Il/Elle dit","ка́зва"],
      ["Nous disons","ка́зваме"],["Vous dites","ка́звате"],["Ils/Elles disent","ка́зват"]
    ]},
    {type:"table", title:"Subjonctif de donner — да дам", rows:[
      ["que je donne","да дам"],["que tu donnes","да даде́ш"],["qu'il/elle donne","да даде́"],
      ["que nous donnions","да даде́м"],["que vous donniez","да даде́те"],["qu'ils donnent","да дада́т"]
    ]},
    {type:"table", title:"Donner (présent) — давам", rows:[
      ["Je donne","да́вам"],["Tu donnes","да́ваш"],["Il/Elle donne","да́ва"],
      ["Nous donnons","да́ваме"],["Vous donnez","да́вате"],["Ils/Elles donnent","да́ват"]
    ]},
    {type:"table", title:"Mots interrogatifs", rows:[
      ["Qui ?","Кой? (homme), Коя? (femme), Кое? (neutre), Кои? (pluriel)"],
      ["Quoi ?","Какво́?"],["Où ?","Къде́?"],["Quand ?","Кога́?"],["Comment ?","Как?"],
      ["Pourquoi ?","Защо́?"],["Combien ?","Ко́лко?"],["Lequel ?","Кой? / Коя? / Кое?"]
    ]},
    {type:"table", title:"Apprendre — уча", rows:[
      ["J'apprends","у́ча"],["Tu apprends","у́чиш"],["Il/Elle apprend","у́чи"],
      ["Nous apprenons","у́чим"],["Vous apprenez","у́чите"],["Ils/Elles apprennent","у́чат"]
    ]},
    {type:"table", title:"Aller : отивам / отида / ходя", rows:[
      ["","оти́вам (être en train d'aller) — оти́да (aller une fois, perfectif) — хо́дя (aller habituellement)"],
      ["Je","оти́вам — оти́да — хо́дя"],["Tu","оти́ваш — оти́деш — хо́диш"],["Il/Elle","оти́ва — оти́де — хо́ди"],
      ["Nous","оти́ваме — оти́дем — хо́дим"],["Vous","оти́вате — оти́дете — хо́дите"],["Ils/Elles","оти́ват — оти́дат — хо́дят"]
    ]},
    {type:"table", title:"Pronoms personnels sujets", rows:[
      ["je","аз"],["tu","ти"],["il","той"],["elle","тя"],["il/elle (neutre, « cela »)","то"],
      ["nous","ни́е"],["vous (pluriel ou politesse)","ви́е"],["ils / elles","те"]
    ]},
    {type:"table", title:"Expressions de base", rows:[
      ["bonjour","здраве́й"],["merci","благодаря́"],["oui","да"],["non","не"],
      ["je suis","аз съм"],["tu es","ти си"],["il est","той е"],
      ["avoir","и́мам"],["aimer","оби́чам"],["manger","ям"],["boire","пи́я"]
    ]},
    {type:"table", title:"Être — съм", rows:[
      ["je suis","съм"],["tu es","си"],["il est","е"],["elle est","е"],
      ["nous sommes","сме"],["vous êtes","сте"],["ils sont","са"]
    ]},
    {type:"table", title:"Avoir — имам", rows:[
      ["j'ai","и́мам"],["tu as","и́маш"],["il a","и́ма"],
      ["nous avons","и́маме"],["vous avez","и́мате"],["ils ont","и́мат"]
    ]},
    {type:"table", title:"Faire (présent) — правя", rows:[
      ["je fais","пра́вя"],["tu fais","пра́виш"],["il fait","пра́ви"],
      ["nous faisons","пра́вим"],["vous faites","пра́вите"],["ils font","пра́вят"]
    ]},
    {type:"table", title:"Faire (passé) — направих", rows:[
      ["j'ai fait","напра́вих"],["tu as fait","напра́ви"],["il/elle a fait","напра́ви"],
      ["nous avons fait","напра́вихме"],["vous avez fait","напра́вихте"],["ils/elles ont fait","напра́виха"]
    ]},
    {type:"table", title:"Pouvoir — мога", rows:[
      ["je peux","мо́га"],["tu peux","мо́жеш"],["il peut","мо́же"],
      ["nous pouvons","мо́жем"],["vous pouvez","мо́жете"],["ils peuvent","мо́гат"]
    ]},
    {bg:"Това́ е", tr:"", fr:"c'est"},
    {bg:"И́маш ли кни́га? / И́маш ли кни́гата?", tr:"", fr:"As-tu un livre ? / As-tu le livre ?"},
    {bg:"Какво́ е това́?", tr:"", fr:"Qu'est-ce que c'est ? (à comparer au russe : Что это?)"},
    {bg:"Ще присти́гна в Со́фия на 29-и.", tr:"", fr:"J'arriverai à Sofia le 29."},
    {bg:"два́десет и де́вет", tr:"", fr:"vingt-neuf (29)"},
    {bg:"Ще до́йда.", tr:"", fr:"Je viendrai."},
    {bg:"Ще тръ́гнем.", tr:"", fr:"Nous partirons."},
    {bg:"ни", tr:"", fr:"nous"},
    {bg:"Тя и́ма", tr:"", fr:"Elle a"},
    {bg:"Ще хо́дя", tr:"", fr:"j'irai / je vais marcher"},
    {bg:"Ще вали́", tr:"", fr:"il va pleuvoir"},
    {bg:"Тя чете́", tr:"", fr:"elle lit"},
    {bg:"Не яде́", tr:"", fr:"elle ne mange pas"},
    {bg:"Изо́бщо", tr:"", fr:"Pas du tout"},
    {bg:"Къ́сно е", tr:"", fr:"il est tard"},
    {bg:"То лети́", tr:"", fr:"il vole"},
    {bg:"Сме́е се", tr:"", fr:"Il rit"},
    {bg:"зака́ра", tr:"", fr:"emmener, conduire"},
    {bg:"до", tr:"", fr:"jusqu'à, vers, à"},
    {bg:"в зави́симост от", tr:"", fr:"selon"},
    {bg:"часа́", tr:"", fr:"l'heure"},
    {bg:"в ко́йто", tr:"", fr:"à laquelle"},
    {bg:"биле́тът", tr:"", fr:"billet"},
    {bg:"за автобу́са", tr:"", fr:"le bus"},
    {bg:"Ми́тко ще ни зака́ра до Ри́лския манасти́р на 30-и или на 31-ви, в зави́симост от часа́, в ко́йто е биле́тът ни за автобу́са до Ва́рна.", tr:"", fr:"Mitko nous emmènera au monastère de Rila le 30 ou le 31, selon l'heure de notre billet de bus pour Varna."},
    {bg:"Аз съм у Лю́си", tr:"", fr:"Je suis chez Lucy."},
    {bg:"здраве́й", tr:"", fr:"salut / bonjour"},
    {bg:"защо́то", tr:"", fr:"parce que"},
    {bg:"защо́", tr:"", fr:"pourquoi"},
    {bg:"какво́", tr:"", fr:"quoi / que"},
    {bg:"а́ко", tr:"", fr:"si"},
    {bg:"и́ли", tr:"", fr:"ou"},
    {bg:"затова́", tr:"", fr:"donc / c'est pourquoi"},
    {bg:"и така́", tr:"", fr:"donc / alors"},
    {bg:"но", tr:"", fr:"mais"},
    {bg:"не разби́рам", tr:"", fr:"Je ne comprends pas"},
    {bg:"мо́ля, мо́га ли да полу́ча", tr:"", fr:"S'il vous plaît, puis-je avoir…"},
    {bg:"не зна́м", tr:"", fr:"Je ne sais pas"},
    {bg:"не съм си́гурен", tr:"", fr:"Je ne suis pas sûr(e)"},
    {bg:"съжаля́вам", tr:"", fr:"Je suis désolé(e) / Pardon"},
    {bg:"аз съм", tr:"", fr:"je suis"},
    {bg:"и́мам", tr:"", fr:"j'ai"},
    {bg:"тъ́рсене", tr:"", fr:"chercher / la recherche"},
    {bg:"и́скам", tr:"", fr:"je veux"},
    {bg:"жа́ден/жа́дна съм", tr:"", fr:"j'ai soif"},
    {bg:"и́мам ну́жда от", tr:"", fr:"j'ai besoin de"},
    {bg:"аз пи́я", tr:"", fr:"je bois"},
    {bg:"ям", tr:"", fr:"je mange"},
    {bg:"сега́", tr:"", fr:"maintenant"},
    {bg:"Пома́га", tr:"", fr:"Ça aide"},
    {bg:"Пода́рък", tr:"", fr:"cadeau"},
    {bg:"ча́кай", tr:"", fr:"attends"},
    {bg:"Извине́те", tr:"", fr:"Excusez-moi"},
    {bg:"Мо́жете ли да ми помо́гнете?", tr:"", fr:"Pouvez-vous m'aider ?"},
    {bg:"Къде́ е...?", tr:"", fr:"Où est...?"},
    {bg:"автога́рата", tr:"", fr:"la gare routière"},
    {bg:"лети́щето", tr:"", fr:"l'aéroport"},
    {bg:"наля́во", tr:"", fr:"à gauche"},
    {bg:"надя́сно", tr:"", fr:"à droite"},
    {bg:"Мно́го вку́сно!", tr:"", fr:"Délicieux !"},
    {bg:"Ко́лко стру́ва?", tr:"", fr:"Combien ça coûte ?"},
    {bg:"До то́зи адре́с, мо́ля.", tr:"", fr:"À cette adresse, s'il vous plaît."}
  ]},
  grammar: {label:"Pronoms, Questions & Grammaire", items:[
    {bg:"аз / ти / той / тя / то", tr:"az, ti, toy, tya, to", fr:"je, tu, il, elle, il/elle (neutre)"},
    {bg:"ни́е / ви́е / те", tr:"nie, vie, te", fr:"nous, vous, ils / elles"},
    {bg:"ми / ти / му / ѝ / ни / ви / им", tr:"mi, ti, mu, i, ni, vi, im", fr:"mon, ton, son (lui), son (elle), notre, votre, leur"},
    {bg:"Как? / Кой? / Какво́?", tr:"Kak? / Koy? / Kakvo?", fr:"Comment ? / Qui ? / Quoi ?"},
    {bg:"Къде́? / Кога́? / Защо́? / Ко́лко?", tr:"Kade? / Koga? / Zashto? / Kolko?", fr:"Où ? / Quand ? / Pourquoi ? / Combien ?"},
    {bg:"Кой? Коя? Кое? Кои?", tr:"Koy? Koya? Koe? Koi?", fr:"Lequel (masc, fém, neutre, pluriel)"},
    {bg:"Това́ е", tr:"Tova e", fr:"C'est"},
    {bg:"И́маш ли кни́га? / кни́гата?", tr:"Imash li kniga? / knigata?", fr:"As-tu un livre ? / le livre ?"},
    {bg:"Какво́ е това́? (Что это?)", tr:"Kakvo e tova?", fr:"Qu'est-ce que c'est ?"},
  ]},
  numbers: {label:"Nombres & Chiffres", items:[
    {bg:"ну́ла", tr:"nula", fr:"0 - zéro"},
    {bg:"едно́", tr:"edno", fr:"1 - un"},
    {bg:"две", tr:"dve", fr:"2 - deux"},
    {bg:"три", tr:"tri", fr:"3 - trois"},
    {bg:"че́тири", tr:"chetiri", fr:"4 - quatre"},
    {bg:"пет", tr:"pet", fr:"5 - cinq"},
    {bg:"шест", tr:"shest", fr:"6 - six"},
    {bg:"се́дем", tr:"sedem", fr:"7 - sept"},
    {bg:"о́сем", tr:"osem", fr:"8 - huit"},
    {bg:"де́вет", tr:"devet", fr:"9 - neuf"},
    {bg:"де́сет", tr:"deset", fr:"10 - dix"},
    {bg:"единаде́сет", tr:"edinadeset", fr:"11 - onze"},
    {bg:"дванаде́сет", tr:"dvanadeset", fr:"12 - douze"},
    {bg:"тринаде́сет", tr:"trinadeset", fr:"13 - treize"},
    {bg:"четиринаде́сет", tr:"chetirinadeset", fr:"14 - quatorze"},
    {bg:"петнаде́сет", tr:"petnadeset", fr:"15 - quinze"},
    {bg:"шестнаде́сет", tr:"shestnadeset", fr:"16 - seize"},
    {bg:"седемнаде́сет", tr:"sedemnadeset", fr:"17 - dix-sept"},
    {bg:"осемнаде́сет", tr:"osemnadeset", fr:"18 - dix-huit"},
    {bg:"деветнаде́сет", tr:"devetnadeset", fr:"19 - dix-neuf"},
    {bg:"два́десет", tr:"dvadeset", fr:"20 - vingt"},
    {bg:"два́десет и де́вет", tr:"dvadeset i devet", fr:"29 - vingt-neuf"},
    {bg:"три́десет", tr:"trideset", fr:"30 - trente"},
    {bg:"сто", tr:"sto", fr:"100 - cent"},
  ]},
  time: {label:"Jours, Mois & Temps", items:[
    {bg:"понеде́лник", tr:"ponedelnik", fr:"lundi"},
    {bg:"вто́рник", tr:"vtornik", fr:"mardi"},
    {bg:"сря́да", tr:"sryada", fr:"mercredi"},
    {bg:"четвъ́ртък", tr:"chetvartak", fr:"jeudi"},
    {bg:"пе́тък", tr:"petak", fr:"vendredi"},
    {bg:"съ́бота", tr:"sabota", fr:"samedi"},
    {bg:"неде́ля", tr:"nedelya", fr:"dimanche"},
    {bg:"януа́ри / февруа́ри / март", tr:"yanuari / fevruari / mart", fr:"janvier / février / mars"},
    {bg:"апри́л / май / ю́ни", tr:"april / may / juni", fr:"avril / mai / juin"},
    {bg:"ю́ли / а́вгуст / септе́мври", tr:"juli / avgust / septemvri", fr:"juillet / août / septembre"},
    {bg:"окто́мври / ное́мври / деке́мври", tr:"oktomvri / noemvri / dekemvri", fr:"octobre / novembre / décembre"},
    {bg:"сега́", tr:"sega", fr:"maintenant"},
  ]},
  food: {label:"Nourriture, Boissons & Restaurant", items:[
    {bg:"Вода́", tr:"Voda", fr:"Eau"},
    {bg:"Кафе́", tr:"Kafe", fr:"Café"},
    {bg:"Чай", tr:"Chay", fr:"Thé"},
    {bg:"Би́ра", tr:"Bira", fr:"Bière"},
    {bg:"Ви́но", tr:"Vino", fr:"Vin"},
    {bg:"Хляб", tr:"Hlyab", fr:"Pain"},
    {bg:"мля́ко", tr:"mlyako", fr:"lait"},
    {bg:"си́рене", tr:"sirene", fr:"fromage blanc bulgare"},
    {bg:"сала́та", tr:"salata", fr:"salade"},
    {bg:"су́па", tr:"supa", fr:"soupe"},
    {bg:"месо́", tr:"meso", fr:"viande"},
    {bg:"Меню́", tr:"Menu", fr:"Menu"},
    {bg:"Сме́тката, мо́ля", tr:"Smetkata, molya", fr:"L'addition, s'il vous plaît"},
    {bg:"Мно́го вку́сно!", tr:"Mnogo vkusno!", fr:"C'est très délicieux !"},
  ]},
  travel: {label:"Hôtel, Transport & Ville", items:[
    {bg:"Ста́я", tr:"Staya", fr:"Chambre"},
    {bg:"Ключ", tr:"Klyuch", fr:"Clé"},
    {bg:"Резерва́ция", tr:"Rezervatsiya", fr:"Réservation"},
    {bg:"Ба́ня", tr:"Banya", fr:"Salle de bain"},
    {bg:"Заку́ска", tr:"Zakuska", fr:"Petit-déjeuner"},
    {bg:"Автобу́с", tr:"Avtobus", fr:"Bus"},
    {bg:"Влак", tr:"Vlak", fr:"Train"},
    {bg:"Лети́ще", tr:"Letishte", fr:"Aéroport"},
    {bg:"Биле́т", tr:"Bilet", fr:"Billet"},
    {bg:"Такси́", tr:"Taksi", fr:"Taxi"},
    {bg:"Га́ра", tr:"Gara", fr:"Gare"},
    {bg:"автога́рата / лети́щето", tr:"avtogarata / letishteto", fr:"la gare routière / l'aéroport"},
    {bg:"наля́во / надя́сно", tr:"nalyavo / nadyasno", fr:"à gauche / à droite"},
    {bg:"Къде́ е...?", tr:"Kade e...?", fr:"Où est... ?"},
    {bg:"До то́зи адре́с, мо́ля.", tr:"Do tozi adres, molya.", fr:"À cette adresse, s'il vous plaît."},
  ]},
  survival: {label:"Survie & Anglais-Bulgare", items:[
    {bg:"Не разби́рам", tr:"Ne razbiram", fr:"Je ne comprends pas"},
    {bg:"Гово́рите ли фре́нски / англи́йски?", tr:"Govorite li frenski / angliyski?", fr:"Parlez-vous français / anglais ?"},
    {bg:"По́мощ! / Помо́жете ми", tr:"Pomosht! / Pomozhete mi", fr:"Au secours ! / Aidez-moi !"},
    {bg:"Къде́ е тоале́тната?", tr:"Kade e tualetnata?", fr:"Où sont les toilettes ?"},
    {bg:"Ко́лко стру́ва?", tr:"Kolko struva?", fr:"Combien ça coûte ?"},
    {bg:"Мо́же ли? / Еди́н моме́нт", tr:"Mozhe li? / Edin moment", fr:"Est-ce possible ? / Un instant"},
    {bg:"защо́то / защо́ / какво́", tr:"zashtoto / zashto / kakvo", fr:"parce que / pourquoi / quoi"},
    {bg:"а́ко / и́ли / затова́ / но", tr:"ako / ili / zatova / no", fr:"si / ou / par conséquent / mais"},
    {bg:"не зна́м / не съм си́гурен", tr:"ne znam / ne sam siguren", fr:"je ne sais pas / je ne suis pas sûr"},
    {bg:"и́мам ну́жда от / жа́ден съм", tr:"imam nuzhda ot / zhaden sam", fr:"j'ai besoin de / j'ai soif"},
    {bg:"Пома́га / Пода́рък / Ча́кай", tr:"Pomaga / Podarak / Chakay", fr:"Ça aide / Cadeau / Attends"},
  ]},
  base: {label:"Base : pronoms, gens & questions", items:[
    {bg:"аз", tr:"az", fr:"je"},
    {bg:"ти", tr:"ti", fr:"tu"},
    {bg:"той", tr:"toy", fr:"il"},
    {bg:"тя", tr:"tya", fr:"elle"},
    {bg:"то", tr:"to", fr:"il/elle (neutre)"},
    {bg:"ни́е", tr:"nie", fr:"nous"},
    {bg:"ви́е", tr:"vie", fr:"vous"},
    {bg:"те", tr:"te", fr:"ils / elles"},
    {bg:"чове́к", tr:"chovek", fr:"personne / être humain"},
    {bg:"хо́ра", tr:"hora", fr:"gens"},
    {bg:"мъж", tr:"mazh", fr:"homme"},
    {bg:"жена́", tr:"zhena", fr:"femme"},
    {bg:"дете́", tr:"dete", fr:"enfant"},
    {bg:"момче́", tr:"momche", fr:"garçon"},
    {bg:"моми́че", tr:"momiche", fr:"fille"},
    {bg:"прия́тел", tr:"priyatel", fr:"ami"},
    {bg:"прия́телка", tr:"priyatelka", fr:"amie"},
    {bg:"съсе́д", tr:"sased", fr:"voisin"},
    {bg:"съсе́дка", tr:"sasedka", fr:"voisine"},
    {bg:"господи́н", tr:"gospodin", fr:"monsieur"},
    {bg:"госпожа́", tr:"gospozha", fr:"madame"},
    {bg:"госпо́жица", tr:"gospozhitsa", fr:"mademoiselle"},
    {bg:"и́ме", tr:"ime", fr:"nom / prénom"},
    {bg:"фами́лия", tr:"familiya", fr:"nom de famille"},
    {bg:"адре́с", tr:"adres", fr:"adresse"},
    {bg:"телефо́н", tr:"telefon", fr:"téléphone"},
    {bg:"страна́", tr:"strana", fr:"pays"},
    {bg:"държа́ва", tr:"darzhava", fr:"État / pays"},
    {bg:"град", tr:"grad", fr:"ville"},
    {bg:"се́ло", tr:"selo", fr:"village"},
    {bg:"ези́к", tr:"ezik", fr:"langue"},
    {bg:"ду́ма", tr:"duma", fr:"mot"},
    {bg:"въпро́с", tr:"vapros", fr:"question"},
    {bg:"отго́вор", tr:"otgovor", fr:"réponse"},
    {bg:"пробле́м", tr:"problem", fr:"problème"},
    {bg:"не́що", tr:"neshto", fr:"quelque chose"},
    {bg:"ни́що", tr:"nishto", fr:"rien"},
    {bg:"вси́чко", tr:"vsichko", fr:"tout"},
    {bg:"ня́кой", tr:"nyakoy", fr:"quelqu'un"},
    {bg:"ни́кой", tr:"nikoy", fr:"personne (ne… personne)"},
    {bg:"здраве́й", tr:"zdravey", fr:"salut (tu)"},
    {bg:"здраве́йте", tr:"zdraveyte", fr:"bonjour (vous)"},
    {bg:"добъ́р ден", tr:"dobar den", fr:"bonjour"},
    {bg:"добро́ у́тро", tr:"dobro utro", fr:"bonjour (le matin)"},
    {bg:"добъ́р ве́чер", tr:"dobar vecher", fr:"bonsoir"},
    {bg:"ле́ка нощ", tr:"leka nosht", fr:"bonne nuit"},
    {bg:"дови́ждане", tr:"dovizhdane", fr:"au revoir"},
    {bg:"ча́о", tr:"chao", fr:"salut / au revoir"},
    {bg:"благодаря́", tr:"blagodarya", fr:"merci"},
    {bg:"мо́ля", tr:"molya", fr:"s'il vous plaît / de rien"},
    {bg:"извиня́вай", tr:"izvinyavay", fr:"excuse-moi"},
    {bg:"извине́те", tr:"izvinete", fr:"excusez-moi"},
    {bg:"съжаля́вам", tr:"sazhalyavam", fr:"je suis désolé"},
    {bg:"да", tr:"da", fr:"oui"},
    {bg:"не", tr:"ne", fr:"non / ne… pas"},
    {bg:"добре́", tr:"dobre", fr:"bien"},
    {bg:"зле", tr:"zle", fr:"mal"},
    {bg:"мо́же", tr:"mozhe", fr:"c'est possible / on peut"},
    {bg:"разби́ра се", tr:"razbira se", fr:"bien sûr"},
    {bg:"вя́рно", tr:"vyarno", fr:"vrai / correct"},
    {bg:"гре́шно", tr:"greshno", fr:"faux / incorrect"},
    {bg:"как", tr:"kak", fr:"comment"},
    {bg:"какво́", tr:"kakvo", fr:"quoi / que"},
    {bg:"кой", tr:"koy", fr:"qui"},
    {bg:"коя", tr:"koya", fr:"qui (fém.)"},
    {bg:"кое", tr:"koe", fr:"lequel / laquelle (neutre)"},
    {bg:"кои", tr:"koi", fr:"lesquels"},
    {bg:"къде́", tr:"kade", fr:"où"},
    {bg:"откъде́", tr:"otkade", fr:"d'où"},
    {bg:"накъде́", tr:"nakade", fr:"vers où"},
    {bg:"кога́", tr:"koga", fr:"quand"},
    {bg:"защо́", tr:"zashto", fr:"pourquoi"},
    {bg:"ко́лко", tr:"kolko", fr:"combien"},
    {bg:"чий", tr:"chiy", fr:"à qui / de qui"},
    {bg:"чия́", tr:"chiya", fr:"à qui (fém.)"},
    {bg:"то́зи", tr:"tozi", fr:"ce / cet"},
    {bg:"та́зи", tr:"tazi", fr:"cette"},
    {bg:"това́", tr:"tova", fr:"ceci / cela"},
    {bg:"те́зи", tr:"tezi", fr:"ces"},
    {bg:"о́нзи", tr:"onzi", fr:"celui-là"},
    {bg:"она́зи", tr:"onazi", fr:"celle-là"},
    {bg:"оно́ва", tr:"onova", fr:"cela (là-bas)"},
    {bg:"оне́зи", tr:"onezi", fr:"ceux-là"},
    {bg:"мой", tr:"moy", fr:"mon / mien"},
    {bg:"твой", tr:"tvoy", fr:"ton / tien"},
    {bg:"не́гов", tr:"negov", fr:"son / le sien"},
    {bg:"не́ин", tr:"nein", fr:"son / le sien (fém.)"},
    {bg:"наш", tr:"nash", fr:"notre / nôtre"},
    {bg:"ваш", tr:"vash", fr:"votre / vôtre"},
    {bg:"те́хен", tr:"tehen", fr:"leur / le leur"},
    {bg:"се́бе си", tr:"sebe si", fr:"soi-même"},
    {bg:"тук", tr:"tuk", fr:"ici"},
    {bg:"там", tr:"tam", fr:"là-bas"},
    {bg:"сега́", tr:"sega", fr:"maintenant"},
    {bg:"по́сле", tr:"posle", fr:"après / plus tard"},
    {bg:"ве́че", tr:"veche", fr:"déjà"},
    {bg:"о́ще", tr:"oshte", fr:"encore"},
    {bg:"мно́го", tr:"mnogo", fr:"beaucoup / très"},
    {bg:"ма́лко", tr:"malko", fr:"peu / un peu"}
  ]},
  family: {label:"Famille, maison & objets", items:[
    {bg:"семе́йство", tr:"semeystvo", fr:"famille"},
    {bg:"ма́йка", tr:"mayka", fr:"mère"},
    {bg:"ба́ща", tr:"bashta", fr:"père"},
    {bg:"роди́тели", tr:"roditeli", fr:"parents"},
    {bg:"син", tr:"sin", fr:"fils"},
    {bg:"дъщеря́", tr:"dashterya", fr:"fille (de qqn)"},
    {bg:"брат", tr:"brat", fr:"frère"},
    {bg:"сестра́", tr:"sestra", fr:"sœur"},
    {bg:"съпру́г", tr:"saprug", fr:"mari / époux"},
    {bg:"съпру́га", tr:"sapruga", fr:"épouse"},
    {bg:"ба́ба", tr:"baba", fr:"grand-mère"},
    {bg:"дя́до", tr:"dyado", fr:"grand-père"},
    {bg:"внук", tr:"vnuk", fr:"petit-fils"},
    {bg:"вну́чка", tr:"vnuchka", fr:"petite-fille"},
    {bg:"чи́чо", tr:"chicho", fr:"oncle"},
    {bg:"ле́ля", tr:"lelya", fr:"tante"},
    {bg:"братовче́д", tr:"bratovched", fr:"cousin"},
    {bg:"братовче́дка", tr:"bratovchedka", fr:"cousine"},
    {bg:"родни́на", tr:"rodnina", fr:"parent (de la famille)"},
    {bg:"брак", tr:"brak", fr:"mariage"},
    {bg:"сва́тба", tr:"svatba", fr:"noces / cérémonie"},
    {bg:"любо́в", tr:"lyubov", fr:"amour"},
    {bg:"прия́телство", tr:"priyatelstvo", fr:"amitié"},
    {bg:"възра́стен", tr:"vazrasten", fr:"adulte"},
    {bg:"въ́зраст", tr:"vazrast", fr:"âge"},
    {bg:"бе́бе", tr:"bebe", fr:"bébé"},
    {bg:"домаки́н", tr:"domakin", fr:"hôte"},
    {bg:"домаки́ня", tr:"domakinya", fr:"hôtesse"},
    {bg:"гост", tr:"gost", fr:"invité"},
    {bg:"дом", tr:"dom", fr:"foyer / maison"},
    {bg:"къ́ща", tr:"kashta", fr:"maison"},
    {bg:"апартаме́нт", tr:"apartament", fr:"appartement"},
    {bg:"жи́лище", tr:"zhilishte", fr:"logement"},
    {bg:"сгра́да", tr:"sgrada", fr:"bâtiment"},
    {bg:"ета́ж", tr:"etazh", fr:"étage"},
    {bg:"ста́я", tr:"staya", fr:"pièce / chambre"},
    {bg:"спа́лня", tr:"spalnya", fr:"chambre à coucher"},
    {bg:"ку́хня", tr:"kuhnya", fr:"cuisine"},
    {bg:"ба́ня", tr:"banya", fr:"salle de bains"},
    {bg:"тоале́тна", tr:"toaletna", fr:"toilettes"},
    {bg:"хол", tr:"hol", fr:"salon"},
    {bg:"коридо́р", tr:"koridor", fr:"couloir"},
    {bg:"балко́н", tr:"balkon", fr:"balcon"},
    {bg:"гради́на", tr:"gradina", fr:"jardin"},
    {bg:"двор", tr:"dvor", fr:"cour"},
    {bg:"гара́ж", tr:"garazh", fr:"garage"},
    {bg:"врата́", tr:"vrata", fr:"porte"},
    {bg:"прозо́рец", tr:"prozorets", fr:"fenêtre"},
    {bg:"стена́", tr:"stena", fr:"mur"},
    {bg:"под", tr:"pod", fr:"sol"},
    {bg:"тава́н", tr:"tavan", fr:"plafond / grenier"},
    {bg:"по́крив", tr:"pokriv", fr:"toit"},
    {bg:"стъ́лба", tr:"stalba", fr:"escalier"},
    {bg:"асансьо́р", tr:"asansyor", fr:"ascenseur"},
    {bg:"ключ", tr:"klyuch", fr:"clé"},
    {bg:"ма́са", tr:"masa", fr:"table"},
    {bg:"стол", tr:"stol", fr:"chaise"},
    {bg:"дива́н", tr:"divan", fr:"canapé"},
    {bg:"легло́", tr:"leglo", fr:"lit"},
    {bg:"шкаф", tr:"shkaf", fr:"armoire / placard"},
    {bg:"гардеро́б", tr:"garderob", fr:"armoire"},
    {bg:"рафт", tr:"raft", fr:"étagère"},
    {bg:"огледа́ло", tr:"ogledalo", fr:"miroir"},
    {bg:"ла́мпа", tr:"lampa", fr:"lampe"},
    {bg:"светлина́", tr:"svetlina", fr:"lumière"},
    {bg:"телеви́зор", tr:"televizor", fr:"télévision"},
    {bg:"ра́дио", tr:"radio", fr:"radio"},
    {bg:"компю́тър", tr:"kompyutar", fr:"ordinateur"},
    {bg:"часо́вник", tr:"chasovnik", fr:"horloge / montre"},
    {bg:"карти́на", tr:"kartina", fr:"tableau / image"},
    {bg:"сни́мка", tr:"snimka", fr:"photo"},
    {bg:"кни́га", tr:"kniga", fr:"livre"},
    {bg:"тетра́дка", tr:"tetradka", fr:"cahier"},
    {bg:"химика́л", tr:"himikal", fr:"stylo"},
    {bg:"мо́лив", tr:"moliv", fr:"crayon"},
    {bg:"ха́ртия", tr:"hartiya", fr:"papier"},
    {bg:"ча́нта", tr:"chanta", fr:"sac"},
    {bg:"кути́я", tr:"kutiya", fr:"boîte"},
    {bg:"бути́лка", tr:"butilka", fr:"bouteille"},
    {bg:"ча́ша", tr:"chasha", fr:"verre / tasse"},
    {bg:"чи́ния", tr:"chiniya", fr:"assiette"},
    {bg:"лъжи́ца", tr:"lazhitsa", fr:"cuillère"},
    {bg:"ви́лица", tr:"vilitsa", fr:"fourchette"},
    {bg:"нож", tr:"nozh", fr:"couteau"},
    {bg:"те́нджера", tr:"tendzhera", fr:"casserole"},
    {bg:"тига́н", tr:"tigan", fr:"poêle"},
    {bg:"къ́рпа", tr:"karpa", fr:"serviette"},
    {bg:"сапу́н", tr:"sapun", fr:"savon"},
    {bg:"шампоа́н", tr:"shampoan", fr:"shampoing"},
    {bg:"че́тка", tr:"chetka", fr:"brosse"},
    {bg:"кърпи́чка", tr:"karpichka", fr:"mouchoir"}
  ]},
  kitchen: {label:"Nourriture, boissons & restaurant", items:[
    {bg:"храна́", tr:"hrana", fr:"nourriture"},
    {bg:"я́стие", tr:"yastie", fr:"plat"},
    {bg:"заку́ска", tr:"zakuska", fr:"petit-déjeuner"},
    {bg:"обя́д", tr:"obyad", fr:"déjeuner"},
    {bg:"вечеря́", tr:"vecherya", fr:"dîner"},
    {bg:"хляб", tr:"hlyab", fr:"pain"},
    {bg:"ма́сло", tr:"maslo", fr:"beurre"},
    {bg:"си́рене", tr:"sirene", fr:"fromage (blanc)"},
    {bg:"кашкава́л", tr:"kashkaval", fr:"fromage jaune"},
    {bg:"мля́ко", tr:"mlyako", fr:"lait"},
    {bg:"ки́село мля́ко", tr:"kiselo mlyako", fr:"yaourt"},
    {bg:"смета́на", tr:"smetana", fr:"crème"},
    {bg:"яйце́", tr:"yaytse", fr:"œuf"},
    {bg:"месо́", tr:"meso", fr:"viande"},
    {bg:"сви́нско", tr:"svinsko", fr:"porc"},
    {bg:"те́лешко", tr:"teleshko", fr:"bœuf / veau"},
    {bg:"пи́лешко", tr:"pileshko", fr:"poulet"},
    {bg:"а́гнешко", tr:"agneshko", fr:"agneau"},
    {bg:"ри́ба", tr:"riba", fr:"poisson"},
    {bg:"сьо́мга", tr:"syomga", fr:"saumon"},
    {bg:"шу́нка", tr:"shunka", fr:"jambon"},
    {bg:"наде́ница", tr:"nadenitsa", fr:"saucisse"},
    {bg:"су́па", tr:"supa", fr:"soupe"},
    {bg:"сала́та", tr:"salata", fr:"salade"},
    {bg:"ори́з", tr:"oriz", fr:"riz"},
    {bg:"карто́ф", tr:"kartof", fr:"pomme de terre"},
    {bg:"дома́т", tr:"domat", fr:"tomate"},
    {bg:"кра́ставица", tr:"krastavitsa", fr:"concombre"},
    {bg:"лук", tr:"luk", fr:"oignon"},
    {bg:"че́сън", tr:"chesan", fr:"ail"},
    {bg:"мо́рков", tr:"morkov", fr:"carotte"},
    {bg:"зе́ле", tr:"zele", fr:"chou"},
    {bg:"чу́шка", tr:"chushka", fr:"poivron / piment"},
    {bg:"грах", tr:"grah", fr:"pois"},
    {bg:"боб", tr:"bob", fr:"haricot"},
    {bg:"царе́вица", tr:"tsarevitsa", fr:"maïs"},
    {bg:"гъ́ба", tr:"gaba", fr:"champignon"},
    {bg:"плод", tr:"plod", fr:"fruit"},
    {bg:"я́бълка", tr:"yabalka", fr:"pomme"},
    {bg:"кру́ша", tr:"krusha", fr:"poire"},
    {bg:"бана́н", tr:"banan", fr:"banane"},
    {bg:"портока́л", tr:"portokal", fr:"orange"},
    {bg:"мандари́на", tr:"mandarina", fr:"mandarine"},
    {bg:"лимо́н", tr:"limon", fr:"citron"},
    {bg:"гро́зде", tr:"grozde", fr:"raisin"},
    {bg:"я́года", tr:"yagoda", fr:"fraise"},
    {bg:"чере́ша", tr:"cheresha", fr:"cerise"},
    {bg:"пра́скова", tr:"praskova", fr:"pêche"},
    {bg:"кайси́я", tr:"kaysiya", fr:"abricot"},
    {bg:"ди́ня", tr:"dinya", fr:"pastèque"},
    {bg:"пъ́пеш", tr:"papesh", fr:"melon"},
    {bg:"анана́с", tr:"ananas", fr:"ananas"},
    {bg:"я́дка", tr:"yadka", fr:"fruit à coque"},
    {bg:"о́рех", tr:"oreh", fr:"noix"},
    {bg:"фъстъ́к", tr:"fastak", fr:"cacahuète"},
    {bg:"за́хар", tr:"zahar", fr:"sucre"},
    {bg:"сол", tr:"sol", fr:"sel"},
    {bg:"пипе́р", tr:"piper", fr:"poivre"},
    {bg:"подпра́вка", tr:"podpravka", fr:"épice"},
    {bg:"о́цет", tr:"otset", fr:"vinaigre"},
    {bg:"о́лио", tr:"olio", fr:"huile"},
    {bg:"мед", tr:"med", fr:"miel"},
    {bg:"сла́дко", tr:"sladko", fr:"confiture"},
    {bg:"шокола́д", tr:"shokolad", fr:"chocolat"},
    {bg:"бонбо́н", tr:"bonbon", fr:"bonbon"},
    {bg:"то́рта", tr:"torta", fr:"gâteau"},
    {bg:"сладоле́д", tr:"sladoled", fr:"glace"},
    {bg:"бискви́та", tr:"biskvita", fr:"biscuit"},
    {bg:"кафе́", tr:"kafe", fr:"café"},
    {bg:"чай", tr:"chay", fr:"thé"},
    {bg:"вода́", tr:"voda", fr:"eau"},
    {bg:"сок", tr:"sok", fr:"jus"},
    {bg:"лимона́да", tr:"limonada", fr:"limonade"},
    {bg:"напи́тка", tr:"napitka", fr:"boisson"},
    {bg:"би́ра", tr:"bira", fr:"bière"},
    {bg:"ви́но", tr:"vino", fr:"vin"},
    {bg:"черве́но ви́но", tr:"cherveno vino", fr:"vin rouge"},
    {bg:"бя́ло ви́но", tr:"byalo vino", fr:"vin blanc"},
    {bg:"ка́на", tr:"kana", fr:"carafe"},
    {bg:"рестора́нт", tr:"restorant", fr:"restaurant"},
    {bg:"кафене́", tr:"kafene", fr:"café (lieu)"},
    {bg:"меню́", tr:"menyu", fr:"menu"},
    {bg:"сервитьо́р", tr:"servityor", fr:"serveur"},
    {bg:"сервитьо́рка", tr:"servityorka", fr:"serveuse"},
    {bg:"клие́нт", tr:"klient", fr:"client"},
    {bg:"сме́тка", tr:"smetka", fr:"addition"},
    {bg:"цена́", tr:"tsena", fr:"prix"},
    {bg:"по́рция", tr:"portsiya", fr:"portion"},
    {bg:"вкус", tr:"vkus", fr:"goût"},
    {bg:"миризма́", tr:"mirizma", fr:"odeur"},
    {bg:"глад", tr:"glad", fr:"faim"},
    {bg:"жа́жда", tr:"zhazhda", fr:"soif"},
    {bg:"заку́свам", tr:"zakusvam", fr:"prendre le petit-déjeuner"},
    {bg:"обя́двам", tr:"obyadvam", fr:"déjeuner"},
    {bg:"вечеря́м", tr:"vecheryam", fr:"dîner"},
    {bg:"ям", tr:"yam", fr:"manger"},
    {bg:"пи́я", tr:"piya", fr:"boire"},
    {bg:"го́твя", tr:"gotvya", fr:"cuisiner"}
  ]},
  verbs1: {label:"Verbes essentiels (1)", items:[
    {bg:"съм", tr:"sam", fr:"être"},
    {bg:"и́мам", tr:"imam", fr:"avoir"},
    {bg:"ста́вам", tr:"stavam", fr:"devenir / se lever"},
    {bg:"живе́я", tr:"zhiveya", fr:"vivre / habiter"},
    {bg:"рабо́тя", tr:"rabotya", fr:"travailler"},
    {bg:"у́ча", tr:"ucha", fr:"étudier / apprendre"},
    {bg:"препода́вам", tr:"prepodavam", fr:"enseigner"},
    {bg:"говоря́", tr:"govorya", fr:"parler"},
    {bg:"ка́звам", tr:"kazvam", fr:"dire"},
    {bg:"пи́там", tr:"pitam", fr:"demander"},
    {bg:"отгова́рям", tr:"otgovaryam", fr:"répondre"},
    {bg:"слу́шам", tr:"slusham", fr:"écouter"},
    {bg:"чу́вам", tr:"chuvam", fr:"entendre"},
    {bg:"разби́рам", tr:"razbiram", fr:"comprendre"},
    {bg:"знам", tr:"znam", fr:"savoir"},
    {bg:"позна́вам", tr:"poznavam", fr:"connaître"},
    {bg:"по́мня", tr:"pomnya", fr:"se souvenir"},
    {bg:"забра́вям", tr:"zabravyam", fr:"oublier"},
    {bg:"ми́сля", tr:"mislya", fr:"penser"},
    {bg:"вя́рвам", tr:"vyarvam", fr:"croire"},
    {bg:"и́скам", tr:"iskam", fr:"vouloir"},
    {bg:"жела́я", tr:"zhelaya", fr:"désirer"},
    {bg:"мо́га", tr:"moga", fr:"pouvoir"},
    {bg:"тря́бва", tr:"tryabva", fr:"devoir / falloir"},
    {bg:"оби́чам", tr:"obicham", fr:"aimer"},
    {bg:"харе́свам", tr:"haresvam", fr:"aimer / apprécier"},
    {bg:"мра́зя", tr:"mrazya", fr:"détester"},
    {bg:"предпочи́там", tr:"predpochitam", fr:"préférer"},
    {bg:"тъ́рся", tr:"tarsya", fr:"chercher"},
    {bg:"нами́рам", tr:"namiram", fr:"trouver"},
    {bg:"ви́ждам", tr:"vizhdam", fr:"voir"},
    {bg:"гле́дам", tr:"gledam", fr:"regarder"},
    {bg:"пока́звам", tr:"pokazvam", fr:"montrer"},
    {bg:"чета́", tr:"cheta", fr:"lire"},
    {bg:"пи́ша", tr:"pisha", fr:"écrire"},
    {bg:"рису́вам", tr:"risuvam", fr:"dessiner"},
    {bg:"изпо́лзвам", tr:"izpolzvam", fr:"utiliser"},
    {bg:"пра́вя", tr:"pravya", fr:"faire"},
    {bg:"да́вам", tr:"davam", fr:"donner"},
    {bg:"взе́мам", tr:"vzemam", fr:"prendre"},
    {bg:"но́ся", tr:"nosya", fr:"porter / apporter"},
    {bg:"сла́гам", tr:"slagam", fr:"mettre"},
    {bg:"ма́хам", tr:"maham", fr:"enlever"},
    {bg:"отва́рям", tr:"otvaryam", fr:"ouvrir"},
    {bg:"затва́рям", tr:"zatvaryam", fr:"fermer"},
    {bg:"вклю́чвам", tr:"vklyuchvam", fr:"allumer / brancher"},
    {bg:"изклю́чвам", tr:"izklyuchvam", fr:"éteindre / débrancher"},
    {bg:"запо́чвам", tr:"zapochvam", fr:"commencer"},
    {bg:"свъ́ршвам", tr:"svarshvam", fr:"finir"},
    {bg:"продължа́вам", tr:"prodalzhavam", fr:"continuer"},
    {bg:"спи́рам", tr:"spiram", fr:"arrêter"},
    {bg:"ча́кам", tr:"chakam", fr:"attendre"},
    {bg:"пома́гам", tr:"pomagam", fr:"aider"},
    {bg:"опи́твам", tr:"opitvam", fr:"essayer / goûter"},
    {bg:"успя́вам", tr:"uspyavam", fr:"réussir"},
    {bg:"реша́вам", tr:"reshavam", fr:"décider / résoudre"},
    {bg:"избирам", tr:"izbiram", fr:"choisir"},
    {bg:"купу́вам", tr:"kupuvam", fr:"acheter"},
    {bg:"прода́вам", tr:"prodavam", fr:"vendre"},
    {bg:"пла́щам", tr:"plashtam", fr:"payer"},
    {bg:"стру́вам", tr:"struvam", fr:"coûter"},
    {bg:"получа́вам", tr:"poluchavam", fr:"recevoir"},
    {bg:"изпра́щам", tr:"izprashtam", fr:"envoyer"},
    {bg:"връ́щам", tr:"vrashtam", fr:"rendre / retourner"},
    {bg:"сме́ням", tr:"smenyam", fr:"changer"},
    {bg:"оста́вям", tr:"ostavyam", fr:"laisser"},
    {bg:"сре́щам", tr:"sreshtam", fr:"rencontrer"},
    {bg:"ка́ня", tr:"kanya", fr:"inviter"},
    {bg:"посеща́вам", tr:"poseshtavam", fr:"visiter"},
    {bg:"пъту́вам", tr:"patuvam", fr:"voyager"},
    {bg:"оти́вам", tr:"otivam", fr:"aller"},
    {bg:"и́двам", tr:"idvam", fr:"venir"},
    {bg:"тръ́гвам", tr:"tragvam", fr:"partir"},
    {bg:"присти́гам", tr:"pristigam", fr:"arriver"},
    {bg:"връ́щам се", tr:"vrashtam se", fr:"revenir"},
    {bg:"вли́зам", tr:"vlizam", fr:"entrer"},
    {bg:"изли́зам", tr:"izlizam", fr:"sortir"},
    {bg:"ка́чвам се", tr:"kachvam se", fr:"monter"},
    {bg:"сли́зам", tr:"slizam", fr:"descendre"},
    {bg:"хо́дя", tr:"hodya", fr:"aller (habituellement) / marcher"},
    {bg:"вървя́", tr:"varvya", fr:"marcher"},
    {bg:"ти́чам", tr:"ticham", fr:"courir"},
    {bg:"ка́рам", tr:"karam", fr:"conduire"},
    {bg:"летя́", tr:"letya", fr:"voler"},
    {bg:"плу́вам", tr:"pluvam", fr:"nager"},
    {bg:"стоя́", tr:"stoya", fr:"rester debout"},
    {bg:"ся́дам", tr:"syadam", fr:"s'asseoir"},
    {bg:"лежа́", tr:"lezha", fr:"être allongé"},
    {bg:"спя", tr:"spya", fr:"dormir"},
    {bg:"събу́ждам се", tr:"sabuzhdam se", fr:"se réveiller"},
    {bg:"ми́я", tr:"miya", fr:"laver"},
    {bg:"къ́пя се", tr:"kapya se", fr:"se doucher / se baigner"},
    {bg:"обли́чам", tr:"oblicham", fr:"habiller"},
    {bg:"събли́чам", tr:"sablicham", fr:"déshabiller"},
    {bg:"бръ́сна се", tr:"brasna se", fr:"se raser"},
    {bg:"усми́хвам се", tr:"usmihvam se", fr:"sourire"}
  ]},
  verbs2: {label:"Verbes essentiels (2)", items:[
    {bg:"сме́я се", tr:"smeya se", fr:"rire"},
    {bg:"пла́ча", tr:"placha", fr:"pleurer"},
    {bg:"чу́вствам", tr:"chuvstvam", fr:"sentir / ressentir"},
    {bg:"чу́вствам се", tr:"chuvstvam se", fr:"se sentir"},
    {bg:"страху́вам се", tr:"strahuvam se", fr:"avoir peur"},
    {bg:"надя́вам се", tr:"nadyavam se", fr:"espérer"},
    {bg:"съглася́вам се", tr:"saglasyavam se", fr:"être d'accord"},
    {bg:"отка́звам", tr:"otkazvam", fr:"refuser"},
    {bg:"обеща́вам", tr:"obeshtavam", fr:"promettre"},
    {bg:"лъжа́", tr:"lazha", fr:"mentir"},
    {bg:"обясня́вам", tr:"obyasnyavam", fr:"expliquer"},
    {bg:"повта́рям", tr:"povtaryam", fr:"répéter"},
    {bg:"преве́ждам", tr:"prevezhdam", fr:"traduire"},
    {bg:"произна́сям", tr:"proiznasyam", fr:"prononcer"},
    {bg:"у́ча се", tr:"ucha se", fr:"apprendre"},
    {bg:"упражня́вам", tr:"uprazhnyavam", fr:"pratiquer / s'exercer"},
    {bg:"забеля́звам", tr:"zabelyazvam", fr:"remarquer"},
    {bg:"забраня́вам", tr:"zabranyavam", fr:"interdire"},
    {bg:"позволя́вам", tr:"pozvolyavam", fr:"permettre"},
    {bg:"па́зя", tr:"pazya", fr:"garder / protéger"},
    {bg:"гу́бя", tr:"gubya", fr:"perdre"},
    {bg:"печеля́", tr:"pechelya", fr:"gagner"},
    {bg:"игра́я", tr:"igraya", fr:"jouer"},
    {bg:"танцу́вам", tr:"tantsuvam", fr:"danser"},
    {bg:"пе́я", tr:"peya", fr:"chanter"},
    {bg:"сви́ря", tr:"svirya", fr:"jouer d'un instrument"},
    {bg:"сни́мам", tr:"snimam", fr:"photographier / filmer"},
    {bg:"чи́стя", tr:"chistya", fr:"nettoyer"},
    {bg:"пера́", tr:"pera", fr:"laver le linge"},
    {bg:"суша́", tr:"susha", fr:"sécher"},
    {bg:"гла́дя", tr:"gladya", fr:"repasser"},
    {bg:"подре́ждам", tr:"podrezhdam", fr:"ranger"},
    {bg:"попра́вям", tr:"popravyam", fr:"réparer / corriger"},
    {bg:"строя́", tr:"stroya", fr:"construire"},
    {bg:"ре́жа", tr:"rezha", fr:"couper"},
    {bg:"чу́пя", tr:"chupya", fr:"casser"},
    {bg:"пека́", tr:"peka", fr:"cuire au four"},
    {bg:"варя́", tr:"varya", fr:"faire bouillir"},
    {bg:"пъ́ржа", tr:"parzha", fr:"frire"},
    {bg:"доба́вям", tr:"dobavyam", fr:"ajouter"},
    {bg:"сме́свам", tr:"smesvam", fr:"mélanger"},
    {bg:"серви́рам", tr:"serviram", fr:"servir"},
    {bg:"поръ́чвам", tr:"porachvam", fr:"commander"},
    {bg:"резерви́рам", tr:"rezerviram", fr:"réserver"},
    {bg:"закъсня́вам", tr:"zakasnyavam", fr:"être en retard"},
    {bg:"бъ́рзам", tr:"barzam", fr:"être pressé"},
    {bg:"почи́вам си", tr:"pochivam si", fr:"se reposer"},
    {bg:"завъ́ршвам", tr:"zavarshvam", fr:"terminer"},
    {bg:"сре́щам се", tr:"sreshtam se", fr:"se rencontrer"},
    {bg:"оба́ждам се", tr:"obazhdam se", fr:"téléphoner"},
    {bg:"звъня́", tr:"zvanya", fr:"sonner / appeler"},
    {bg:"проверя́вам", tr:"proveryavam", fr:"vérifier"},
    {bg:"държа́", tr:"darzha", fr:"tenir"},
    {bg:"хва́щам", tr:"hvashtam", fr:"attraper"},
    {bg:"пу́скам", tr:"puskam", fr:"lâcher / laisser aller"},
    {bg:"хвъ́рлям", tr:"hvarlyam", fr:"jeter"},
    {bg:"броя́", tr:"broya", fr:"compter"},
    {bg:"изме́рвам", tr:"izmervam", fr:"mesurer"},
    {bg:"заклю́чвам", tr:"zaklyuchvam", fr:"verrouiller"},
    {bg:"отклю́чвам", tr:"otklyuchvam", fr:"déverrouiller"},
    {bg:"заре́ждам", tr:"zarezhdam", fr:"charger"},
    {bg:"рабо́ти", tr:"raboti", fr:"ça fonctionne"},
    {bg:"мири́ша", tr:"mirisha", fr:"sentir (une odeur)"},
    {bg:"вку́свам", tr:"vkusvam", fr:"goûter"},
    {bg:"доко́свам", tr:"dokosvam", fr:"toucher"},
    {bg:"усе́щам", tr:"useshtam", fr:"ressentir"},
    {bg:"изгле́ждам", tr:"izglezhdam", fr:"avoir l'air"}
  ]},
  adj: {label:"Adjectifs & qualités", items:[
    {bg:"добъ́р", tr:"dobar", fr:"bon / gentil"},
    {bg:"лош", tr:"losh", fr:"mauvais"},
    {bg:"голя́м", tr:"golyam", fr:"grand"},
    {bg:"ма́лък", tr:"malak", fr:"petit"},
    {bg:"дъ́лъг", tr:"dalag", fr:"long"},
    {bg:"къс", tr:"kas", fr:"court"},
    {bg:"висо́к", tr:"visok", fr:"haut / grand"},
    {bg:"ни́сък", tr:"nisak", fr:"bas / petit"},
    {bg:"широ́к", tr:"shirok", fr:"large"},
    {bg:"те́сен", tr:"tesen", fr:"étroit"},
    {bg:"дебе́л", tr:"debel", fr:"gros / épais"},
    {bg:"слаб", tr:"slab", fr:"mince / faible"},
    {bg:"те́жък", tr:"tezhak", fr:"lourd / difficile"},
    {bg:"лек", tr:"lek", fr:"léger / facile"},
    {bg:"бърз", tr:"barz", fr:"rapide"},
    {bg:"ба́вен", tr:"baven", fr:"lent"},
    {bg:"ле́сен", tr:"lesen", fr:"facile"},
    {bg:"тру́ден", tr:"truden", fr:"difficile"},
    {bg:"нов", tr:"nov", fr:"nouveau"},
    {bg:"стар", tr:"star", fr:"vieux / ancien"},
    {bg:"млад", tr:"mlad", fr:"jeune"},
    {bg:"краси́в", tr:"krasiv", fr:"beau"},
    {bg:"гро́зен", tr:"grozen", fr:"laid"},
    {bg:"ху́бав", tr:"hubav", fr:"joli / bon"},
    {bg:"чист", tr:"chist", fr:"propre"},
    {bg:"мръ́сен", tr:"mrasen", fr:"sale"},
    {bg:"то́пъл", tr:"topal", fr:"chaud"},
    {bg:"студе́н", tr:"studen", fr:"froid"},
    {bg:"горе́щ", tr:"goresht", fr:"très chaud"},
    {bg:"хла́ден", tr:"hladen", fr:"frais"},
    {bg:"сла́дък", tr:"sladak", fr:"sucré / doux"},
    {bg:"соле́н", tr:"solen", fr:"salé"},
    {bg:"ки́сел", tr:"kisel", fr:"acide / aigre"},
    {bg:"горчи́в", tr:"gorchiv", fr:"amer"},
    {bg:"вку́сен", tr:"vkusen", fr:"délicieux"},
    {bg:"пре́сен", tr:"presen", fr:"frais (produit)"},
    {bg:"сух", tr:"suh", fr:"sec"},
    {bg:"мо́кър", tr:"mokar", fr:"mouillé"},
    {bg:"пъ́лен", tr:"palen", fr:"plein"},
    {bg:"пра́зен", tr:"prazen", fr:"vide"},
    {bg:"отво́рен", tr:"otvoren", fr:"ouvert"},
    {bg:"затво́рен", tr:"zatvoren", fr:"fermé"},
    {bg:"свобо́ден", tr:"svoboden", fr:"libre"},
    {bg:"зае́т", tr:"zaet", fr:"occupé"},
    {bg:"гото́в", tr:"gotov", fr:"prêt"},
    {bg:"ва́жен", tr:"vazhen", fr:"important"},
    {bg:"интере́сен", tr:"interesen", fr:"intéressant"},
    {bg:"ску́чен", tr:"skuchen", fr:"ennuyeux"},
    {bg:"разли́чен", tr:"razlichen", fr:"différent"},
    {bg:"съ́щият", tr:"sashtiyat", fr:"le même"},
    {bg:"възмо́жен", tr:"vazmozhen", fr:"possible"},
    {bg:"невъзмо́жен", tr:"nevazmozhen", fr:"impossible"},
    {bg:"необходи́м", tr:"neobhodim", fr:"nécessaire"},
    {bg:"си́гурен", tr:"siguren", fr:"sûr / certain"},
    {bg:"опа́сен", tr:"opasen", fr:"dangereux"},
    {bg:"безопа́сен", tr:"bezopasen", fr:"sans danger"},
    {bg:"пра́вилен", tr:"pravilen", fr:"correct"},
    {bg:"гре́шен", tr:"greshen", fr:"faux / incorrect"},
    {bg:"и́стинен", tr:"istinen", fr:"vrai"},
    {bg:"лъжли́в", tr:"lazhliv", fr:"faux / mensonger"},
    {bg:"здрав", tr:"zdrav", fr:"en bonne santé"},
    {bg:"бо́лен", tr:"bolen", fr:"malade"},
    {bg:"щастли́в", tr:"shtastliv", fr:"heureux"},
    {bg:"тъ́жен", tr:"tazhen", fr:"triste"},
    {bg:"ве́сел", tr:"vesel", fr:"joyeux"},
    {bg:"ядо́сан", tr:"yadosan", fr:"fâché"},
    {bg:"уморе́н", tr:"umoren", fr:"fatigué"},
    {bg:"гла́ден", tr:"gladen", fr:"affamé"},
    {bg:"жа́ден", tr:"zhaden", fr:"assoiffé"},
    {bg:"упла́шен", tr:"uplashen", fr:"effrayé"},
    {bg:"споко́ен", tr:"spokoen", fr:"calme"},
    {bg:"не́рвен", tr:"nerven", fr:"nerveux"},
    {bg:"бога́т", tr:"bogat", fr:"riche"},
    {bg:"бе́ден", tr:"beden", fr:"pauvre"},
    {bg:"скъп", tr:"skap", fr:"cher"},
    {bg:"е́втин", tr:"evtin", fr:"bon marché"},
    {bg:"прекра́сен", tr:"prekrasen", fr:"magnifique"},
    {bg:"ужа́сен", tr:"uzhasen", fr:"horrible"},
    {bg:"норма́лен", tr:"normalen", fr:"normal"},
    {bg:"стра́нен", tr:"stranen", fr:"étrange"},
    {bg:"изве́стен", tr:"izvesten", fr:"célèbre / connu"},
    {bg:"популя́рен", tr:"populyaren", fr:"populaire"},
    {bg:"специа́лен", tr:"spetsialen", fr:"spécial"},
    {bg:"обикнове́н", tr:"obiknoven", fr:"ordinaire"},
    {bg:"подо́бен", tr:"podoben", fr:"similaire"},
    {bg:"пъ́рви", tr:"parvi", fr:"premier"},
    {bg:"после́ден", tr:"posleden", fr:"dernier"},
    {bg:"сле́дващ", tr:"sledvasht", fr:"suivant"},
    {bg:"преди́шен", tr:"predishen", fr:"précédent"},
    {bg:"еди́нствен", tr:"edinstven", fr:"unique / seul"},
    {bg:"цял", tr:"tsyal", fr:"entier"},
    {bg:"полови́н", tr:"polovin", fr:"demi / moitié"},
    {bg:"друг", tr:"drug", fr:"autre"}
  ]},
  numtime: {label:"Nombres, jours & temps", items:[
    {bg:"ну́ла", tr:"nula", fr:"zéro"},
    {bg:"едно́", tr:"edno", fr:"un"},
    {bg:"две", tr:"dve", fr:"deux"},
    {bg:"три", tr:"tri", fr:"trois"},
    {bg:"че́тири", tr:"chetiri", fr:"quatre"},
    {bg:"пет", tr:"pet", fr:"cinq"},
    {bg:"шест", tr:"shest", fr:"six"},
    {bg:"се́дем", tr:"sedem", fr:"sept"},
    {bg:"о́сем", tr:"osem", fr:"huit"},
    {bg:"де́вет", tr:"devet", fr:"neuf"},
    {bg:"де́сет", tr:"deset", fr:"dix"},
    {bg:"единаде́сет", tr:"edinadeset", fr:"onze"},
    {bg:"дванаде́сет", tr:"dvanadeset", fr:"douze"},
    {bg:"тринаде́сет", tr:"trinadeset", fr:"treize"},
    {bg:"четиринаде́сет", tr:"chetirinadeset", fr:"quatorze"},
    {bg:"петнаде́сет", tr:"petnadeset", fr:"quinze"},
    {bg:"шестнаде́сет", tr:"shestnadeset", fr:"seize"},
    {bg:"седемнаде́сет", tr:"sedemnadeset", fr:"dix-sept"},
    {bg:"осемнаде́сет", tr:"osemnadeset", fr:"dix-huit"},
    {bg:"деветнаде́сет", tr:"devetnadeset", fr:"dix-neuf"},
    {bg:"два́десет", tr:"dvadeset", fr:"vingt"},
    {bg:"три́десет", tr:"trideset", fr:"trente"},
    {bg:"четири́десет", tr:"chetirideset", fr:"quarante"},
    {bg:"петдесе́т", tr:"petdeset", fr:"cinquante"},
    {bg:"шестдесе́т", tr:"shestdeset", fr:"soixante"},
    {bg:"седемдесе́т", tr:"sedemdeset", fr:"soixante-dix"},
    {bg:"осемдесе́т", tr:"osemdeset", fr:"quatre-vingts"},
    {bg:"деветдесе́т", tr:"devetdeset", fr:"quatre-vingt-dix"},
    {bg:"сто", tr:"sto", fr:"cent"},
    {bg:"хиля́да", tr:"hilyada", fr:"mille"},
    {bg:"милио́н", tr:"milion", fr:"million"},
    {bg:"понеде́лник", tr:"ponedelnik", fr:"lundi"},
    {bg:"вто́рник", tr:"vtornik", fr:"mardi"},
    {bg:"сря́да", tr:"sryada", fr:"mercredi"},
    {bg:"четвъ́ртък", tr:"chetvartak", fr:"jeudi"},
    {bg:"пе́тък", tr:"petak", fr:"vendredi"},
    {bg:"съ́бота", tr:"sabota", fr:"samedi"},
    {bg:"неде́ля", tr:"nedelya", fr:"dimanche"},
    {bg:"ден", tr:"den", fr:"jour"},
    {bg:"се́дмица", tr:"sedmitsa", fr:"semaine"},
    {bg:"ме́сец", tr:"mesets", fr:"mois"},
    {bg:"годи́на", tr:"godina", fr:"année"},
    {bg:"час", tr:"chas", fr:"heure"},
    {bg:"мину́та", tr:"minuta", fr:"minute"},
    {bg:"секу́нда", tr:"sekunda", fr:"seconde"},
    {bg:"су́трин", tr:"sutrin", fr:"matin"},
    {bg:"о́бед", tr:"obed", fr:"midi"},
    {bg:"следо́бед", tr:"sledobed", fr:"après-midi"},
    {bg:"ве́чер", tr:"vecher", fr:"soir"},
    {bg:"нощ", tr:"nosht", fr:"nuit"},
    {bg:"поня́кога", tr:"ponyakoga", fr:"parfois"},
    {bg:"ви́наги", tr:"vinagi", fr:"toujours"},
    {bg:"ни́кога", tr:"nikoga", fr:"jamais"},
    {bg:"че́сто", tr:"chesto", fr:"souvent"},
    {bg:"ря́дко", tr:"ryadko", fr:"rarement"},
    {bg:"обикнове́но", tr:"obiknoveno", fr:"habituellement"},
    {bg:"днес", tr:"dnes", fr:"aujourd'hui"},
    {bg:"у́тре", tr:"utre", fr:"demain"},
    {bg:"вдруги́ден", tr:"vdrugiden", fr:"après-demain"},
    {bg:"вче́ра", tr:"vchera", fr:"hier"},
    {bg:"завче́ра", tr:"zavchera", fr:"avant-hier"},
    {bg:"ско́ро", tr:"skoro", fr:"bientôt"},
    {bg:"къ́сно", tr:"kasno", fr:"tard"},
    {bg:"ра́но", tr:"rano", fr:"tôt"},
    {bg:"ведна́га", tr:"vednaga", fr:"immédiatement"},
    {bg:"преди́", tr:"predi", fr:"avant"},
    {bg:"отда́вна", tr:"otdavna", fr:"depuis longtemps"},
    {bg:"януа́ри", tr:"yanuari", fr:"janvier"},
    {bg:"февруа́ри", tr:"fevruari", fr:"février"},
    {bg:"март", tr:"mart", fr:"mars"},
    {bg:"апри́л", tr:"april", fr:"avril"},
    {bg:"май", tr:"may", fr:"mai"},
    {bg:"ю́ни", tr:"yuni", fr:"juin"},
    {bg:"ю́ли", tr:"yuli", fr:"juillet"},
    {bg:"а́вгуст", tr:"avgust", fr:"août"},
    {bg:"септе́мври", tr:"septemvri", fr:"septembre"},
    {bg:"окто́мври", tr:"oktomvri", fr:"octobre"},
    {bg:"ное́мври", tr:"noemvri", fr:"novembre"},
    {bg:"деке́мври", tr:"dekemvri", fr:"décembre"},
    {bg:"про́лет", tr:"prolet", fr:"printemps"},
    {bg:"ля́то", tr:"lyato", fr:"été"},
    {bg:"е́сен", tr:"esen", fr:"automne"},
    {bg:"зи́ма", tr:"zima", fr:"hiver"},
    {bg:"да́та", tr:"data", fr:"date"},
    {bg:"рожде́н ден", tr:"rozhden den", fr:"anniversaire"},
    {bg:"пра́зник", tr:"praznik", fr:"fête / jour férié"},
    {bg:"вака́нция", tr:"vakantsiya", fr:"vacances"},
    {bg:"почи́вка", tr:"pochivka", fr:"repos / pause"},
    {bg:"нача́ло", tr:"nachalo", fr:"début"},
    {bg:"край", tr:"kray", fr:"fin"},
    {bg:"ми́нало", tr:"minalo", fr:"passé"},
    {bg:"настоя́ще", tr:"nastoyashte", fr:"présent"},
    {bg:"бъ́деще", tr:"badeshte", fr:"futur"},
    {bg:"моме́нт", tr:"moment", fr:"moment"},
    {bg:"вре́ме", tr:"vreme", fr:"temps"}
  ]},
  city: {label:"Ville, transports & travail", items:[
    {bg:"у́лица", tr:"ulitsa", fr:"rue"},
    {bg:"път", tr:"pat", fr:"route / chemin"},
    {bg:"площа́д", tr:"ploshtad", fr:"place"},
    {bg:"це́нтър", tr:"tsentar", fr:"centre"},
    {bg:"кварта́л", tr:"kvartal", fr:"quartier"},
    {bg:"парк", tr:"park", fr:"parc"},
    {bg:"магази́н", tr:"magazin", fr:"magasin"},
    {bg:"суперма́ркет", tr:"supermarket", fr:"supermarché"},
    {bg:"паза́р", tr:"pazar", fr:"marché"},
    {bg:"апте́ка", tr:"apteka", fr:"pharmacie"},
    {bg:"бо́лница", tr:"bolnitsa", fr:"hôpital"},
    {bg:"ба́нка", tr:"banka", fr:"banque"},
    {bg:"по́ща", tr:"poshta", fr:"poste"},
    {bg:"поли́ция", tr:"politsiya", fr:"police"},
    {bg:"учи́лище", tr:"uchilishte", fr:"école"},
    {bg:"университе́т", tr:"universitet", fr:"université"},
    {bg:"библиоте́ка", tr:"biblioteka", fr:"bibliothèque"},
    {bg:"музе́й", tr:"muzey", fr:"musée"},
    {bg:"ки́но", tr:"kino", fr:"cinéma"},
    {bg:"теа́тър", tr:"teatar", fr:"théâtre"},
    {bg:"цъ́рква", tr:"tsarkva", fr:"église"},
    {bg:"хоте́л", tr:"hotel", fr:"hôtel"},
    {bg:"га́ра", tr:"gara", fr:"gare"},
    {bg:"лети́ще", tr:"letishte", fr:"aéroport"},
    {bg:"спи́рка", tr:"spirka", fr:"arrêt"},
    {bg:"ста́нция", tr:"stantsiya", fr:"station"},
    {bg:"бар", tr:"bar", fr:"bar"},
    {bg:"биле́т", tr:"bilet", fr:"billet"},
    {bg:"ка́рта", tr:"karta", fr:"carte"},
    {bg:"пари́", tr:"pari", fr:"argent"},
    {bg:"портфе́йл", tr:"portfeyl", fr:"portefeuille"},
    {bg:"паспо́рт", tr:"pasport", fr:"passeport"},
    {bg:"докуме́нт", tr:"dokument", fr:"document"},
    {bg:"ку́фар", tr:"kufar", fr:"valise"},
    {bg:"бага́ж", tr:"bagazh", fr:"bagages"},
    {bg:"кола́", tr:"kola", fr:"voiture"},
    {bg:"автомоби́л", tr:"avtomobil", fr:"automobile"},
    {bg:"автобу́с", tr:"avtobus", fr:"bus"},
    {bg:"влак", tr:"vlak", fr:"train"},
    {bg:"метро́", tr:"metro", fr:"métro"},
    {bg:"трамва́й", tr:"tramvay", fr:"tramway"},
    {bg:"троле́йбус", tr:"troleybus", fr:"trolleybus"},
    {bg:"такси́", tr:"taksi", fr:"taxi"},
    {bg:"велосипе́д", tr:"velosiped", fr:"vélo"},
    {bg:"мото́р", tr:"motor", fr:"moto"},
    {bg:"самоле́т", tr:"samolet", fr:"avion"},
    {bg:"ко́раб", tr:"korab", fr:"navire"},
    {bg:"ло́дка", tr:"lodka", fr:"bateau"},
    {bg:"шофьо́р", tr:"shofyor", fr:"conducteur / chauffeur"},
    {bg:"пъ́тник", tr:"patnik", fr:"passager"},
    {bg:"посо́ка", tr:"posoka", fr:"direction"},
    {bg:"ля́во", tr:"lyavo", fr:"gauche"},
    {bg:"дя́сно", tr:"dyasno", fr:"droite"},
    {bg:"напра́во", tr:"napravo", fr:"tout droit"},
    {bg:"бли́зо", tr:"blizo", fr:"près"},
    {bg:"дале́ч", tr:"dalech", fr:"loin"},
    {bg:"рабо́та", tr:"rabota", fr:"travail"},
    {bg:"профе́сия", tr:"profesiya", fr:"profession"},
    {bg:"слу́жба", tr:"sluzhba", fr:"emploi / service"},
    {bg:"о́фис", tr:"ofis", fr:"bureau"},
    {bg:"фи́рма", tr:"firma", fr:"entreprise"},
    {bg:"компа́ния", tr:"kompaniya", fr:"société"},
    {bg:"шеф", tr:"shef", fr:"patron"},
    {bg:"коле́га", tr:"kolega", fr:"collègue"},
    {bg:"нача́лник", tr:"nachalnik", fr:"chef / supérieur"},
    {bg:"служи́тел", tr:"sluzhitel", fr:"employé"},
    {bg:"рабо́тник", tr:"rabotnik", fr:"ouvrier"},
    {bg:"ле́кар", tr:"lekar", fr:"médecin"},
    {bg:"учи́тел", tr:"uchitel", fr:"enseignant"},
    {bg:"студе́нт", tr:"student", fr:"étudiant"},
    {bg:"учени́к", tr:"uchenik", fr:"élève"},
    {bg:"инжене́р", tr:"inzhener", fr:"ingénieur"},
    {bg:"адвока́т", tr:"advokat", fr:"avocat"},
    {bg:"продава́ч", tr:"prodavach", fr:"vendeur"},
    {bg:"готва́ч", tr:"gotvach", fr:"cuisinier"},
    {bg:"профе́сор", tr:"profesor", fr:"professeur"},
    {bg:"дире́ктор", tr:"direktor", fr:"directeur"},
    {bg:"сре́ща", tr:"sreshta", fr:"rendez-vous / réunion"},
    {bg:"запла́та", tr:"zaplata", fr:"salaire"},
    {bg:"до́говор", tr:"dogovor", fr:"contrat"},
    {bg:"зада́ча", tr:"zadacha", fr:"tâche / exercice"},
    {bg:"уро́к", tr:"urok", fr:"leçon"},
    {bg:"клас", tr:"klas", fr:"classe"},
    {bg:"курс", tr:"kurs", fr:"cours"},
    {bg:"и́зпит", tr:"izpit", fr:"examen"},
    {bg:"оце́нка", tr:"otsenka", fr:"note / évaluation"},
    {bg:"гре́шка", tr:"greshka", fr:"erreur"}
  ]},
  body: {label:"Corps, santé & vêtements", items:[
    {bg:"тя́ло", tr:"tyalo", fr:"corps"},
    {bg:"глава́", tr:"glava", fr:"tête"},
    {bg:"лице́", tr:"litse", fr:"visage"},
    {bg:"коса́", tr:"kosa", fr:"cheveux"},
    {bg:"око́", tr:"oko", fr:"œil"},
    {bg:"ухо́", tr:"uho", fr:"oreille"},
    {bg:"нос", tr:"nos", fr:"nez"},
    {bg:"уста́", tr:"usta", fr:"bouche"},
    {bg:"зъб", tr:"zab", fr:"dent"},
    {bg:"врат", tr:"vrat", fr:"cou"},
    {bg:"ра́мо", tr:"ramo", fr:"épaule"},
    {bg:"ръка́", tr:"raka", fr:"main / bras"},
    {bg:"пръст", tr:"prast", fr:"doigt"},
    {bg:"крак", tr:"krak", fr:"jambe / pied"},
    {bg:"коля́но", tr:"kolyano", fr:"genou"},
    {bg:"стъпа́ло", tr:"stapalo", fr:"pied"},
    {bg:"гръб", tr:"grab", fr:"dos"},
    {bg:"коре́м", tr:"korem", fr:"ventre"},
    {bg:"сърце́", tr:"sartse", fr:"cœur"},
    {bg:"кръв", tr:"krav", fr:"sang"},
    {bg:"ко́жа", tr:"kozha", fr:"peau"},
    {bg:"бо́лка", tr:"bolka", fr:"douleur"},
    {bg:"здра́ве", tr:"zdrave", fr:"santé"},
    {bg:"лека́рство", tr:"lekarstvo", fr:"médicament"},
    {bg:"медици́нска сестра́", tr:"meditsinska sestra", fr:"infirmière"},
    {bg:"температу́ра", tr:"temperatura", fr:"température / fièvre"},
    {bg:"ка́шлица", tr:"kashlitsa", fr:"toux"},
    {bg:"насти́нка", tr:"nastinka", fr:"rhume"},
    {bg:"грип", tr:"grip", fr:"grippe"},
    {bg:"бо́лест", tr:"bolest", fr:"maladie"},
    {bg:"ра́на", tr:"rana", fr:"blessure"},
    {bg:"по́мощ", tr:"pomosht", fr:"aide"},
    {bg:"спе́шност", tr:"speshnost", fr:"urgence"},
    {bg:"дре́ха", tr:"dreha", fr:"vêtement"},
    {bg:"ри́за", tr:"riza", fr:"chemise"},
    {bg:"тени́ска", tr:"teniska", fr:"T-shirt"},
    {bg:"пантало́н", tr:"pantalon", fr:"pantalon"},
    {bg:"дъ́нки", tr:"danki", fr:"jean"},
    {bg:"пола́", tr:"pola", fr:"jupe"},
    {bg:"ро́кля", tr:"roklya", fr:"robe"},
    {bg:"яке́", tr:"yake", fr:"veste"},
    {bg:"палто́", tr:"palto", fr:"manteau"},
    {bg:"пуло́вер", tr:"pulover", fr:"pull"},
    {bg:"обу́вка", tr:"obuvka", fr:"chaussure"},
    {bg:"чора́п", tr:"chorap", fr:"chaussette"},
    {bg:"ша́пка", tr:"shapka", fr:"chapeau / bonnet"}
  ]},
  nature: {label:"Nature, animaux & mots de liaison", items:[
    {bg:"слъ́нце", tr:"slantse", fr:"soleil"},
    {bg:"луна́", tr:"luna", fr:"lune"},
    {bg:"звезда́", tr:"zvezda", fr:"étoile"},
    {bg:"небе́", tr:"nebe", fr:"ciel"},
    {bg:"о́блак", tr:"oblak", fr:"nuage"},
    {bg:"дъжд", tr:"dazhd", fr:"pluie"},
    {bg:"сняг", tr:"snyag", fr:"neige"},
    {bg:"вя́тър", tr:"vyatar", fr:"vent"},
    {bg:"бу́ря", tr:"burya", fr:"tempête"},
    {bg:"мъгла́", tr:"magla", fr:"brouillard"},
    {bg:"река́", tr:"reka", fr:"rivière"},
    {bg:"море́", tr:"more", fr:"mer"},
    {bg:"е́зеро", tr:"ezero", fr:"lac"},
    {bg:"планина́", tr:"planina", fr:"montagne"},
    {bg:"гора́", tr:"gora", fr:"forêt"},
    {bg:"дърво́", tr:"darvo", fr:"arbre"},
    {bg:"цве́те", tr:"tsvete", fr:"fleur"},
    {bg:"трева́", tr:"treva", fr:"herbe"},
    {bg:"земя́", tr:"zemya", fr:"terre"},
    {bg:"ка́мък", tr:"kamak", fr:"pierre"},
    {bg:"плаж", tr:"plazh", fr:"plage"},
    {bg:"о́стров", tr:"ostrov", fr:"île"},
    {bg:"приро́да", tr:"priroda", fr:"nature"},
    {bg:"живо́тно", tr:"zhivotno", fr:"animal"},
    {bg:"ку́че", tr:"kuche", fr:"chien"},
    {bg:"ко́тка", tr:"kotka", fr:"chat"},
    {bg:"пти́ца", tr:"ptitsa", fr:"oiseau"},
    {bg:"кон", tr:"kon", fr:"cheval"},
    {bg:"кра́ва", tr:"krava", fr:"vache"},
    {bg:"овца́", tr:"ovtsa", fr:"mouton"},
    {bg:"и", tr:"i", fr:"et"},
    {bg:"и́ли", tr:"ili", fr:"ou"},
    {bg:"но", tr:"no", fr:"mais"},
    {bg:"защо́то", tr:"zashtoto", fr:"parce que"},
    {bg:"а́ко", tr:"ako", fr:"si"},
    {bg:"че", tr:"che", fr:"que"},
    {bg:"кога́то", tr:"kogato", fr:"quand / lorsque"},
    {bg:"след", tr:"sled", fr:"après"},
    {bg:"за", tr:"za", fr:"pour"},
    {bg:"от", tr:"ot", fr:"de / depuis"},
    {bg:"до", tr:"do", fr:"jusqu'à / à côté de"},
    {bg:"с", tr:"s", fr:"avec"},
    {bg:"без", tr:"bez", fr:"sans"},
    {bg:"в", tr:"v", fr:"dans / à"},
    {bg:"на", tr:"na", fr:"de / à / sur"},
    {bg:"при", tr:"pri", fr:"chez / auprès de"},
    {bg:"ме́жду", tr:"mezhdu", fr:"entre"}
  ]},
  difficile: {label:"Mots difficiles ", items:[
    {bg:"съсе́д", tr:"sased", fr:"voisin"},
    {bg:"съсе́дка", tr:"sasedka", fr:"voisine"},
    {bg:"и́ме", tr:"ime", fr:"nom / prénom"},
    {bg:"фами́лия", tr:"familiya", fr:"nom de famille"},
    {bg:"страна́", tr:"strana", fr:"pays"},
    {bg:"държа́ва", tr:"darzhava", fr:"État / pays"},
    {bg:"се́ло", tr:"selo", fr:"village"},
    {bg:"ду́ма", tr:"duma", fr:"mot"},
    {bg:"въпро́с", tr:"vapros", fr:"question"},
    {bg:"отго́вор", tr:"otgovor", fr:"réponse"},
    {bg:"не́що", tr:"neshto", fr:"quelque chose"},
    {bg:"ня́кой", tr:"nyakoy", fr:"quelqu'un"},
    {bg:"ни́кой", tr:"nikoy", fr:"personne (ne… personne)"},
    {bg:"извиня́вай", tr:"izvinyavay", fr:"excuse-moi"},
    {bg:"съжаля́вам", tr:"sazhalyavam", fr:"je suis désolé"},
    {bg:"зле", tr:"zle", fr:"mal"},
    {bg:"разби́ра се", tr:"razbira se", fr:"bien sûr"},
    {bg:"вя́рно", tr:"vyarno", fr:"vrai / correct"},
    {bg:"гре́шно", tr:"greshno", fr:"faux / incorrect"},
    {bg:"как", tr:"kak", fr:"comment"},
    {bg:"какво́", tr:"kakvo", fr:"quoi / que"},
    {bg:"кой", tr:"koy", fr:"qui"},
    {bg:"коя", tr:"koya", fr:"qui (fém.)"},
    {bg:"кое", tr:"koe", fr:"lequel / laquelle (neutre)"},
    {bg:"кои", tr:"koi", fr:"lesquels"},
    {bg:"откъде́", tr:"otkade", fr:"d'où"},
    {bg:"накъде́", tr:"nakade", fr:"vers où"},
    {bg:"кога́", tr:"koga", fr:"quand"},
    {bg:"чий", tr:"chiy", fr:"à qui / de qui"},
    {bg:"чия́", tr:"chiya", fr:"à qui (fém.)"},
    {bg:"то́зи", tr:"tozi", fr:"ce / cet"},
    {bg:"та́зи", tr:"tazi", fr:"cette"},
    {bg:"това́", tr:"tova", fr:"ceci / cela"},
    {bg:"те́зи", tr:"tezi", fr:"ces"},
    {bg:"о́нзи", tr:"onzi", fr:"celui-là"},
    {bg:"она́зи", tr:"onazi", fr:"celle-là"},
    {bg:"оно́ва", tr:"onova", fr:"cela (là-bas)"},
    {bg:"оне́зи", tr:"onezi", fr:"ceux-là"},
    {bg:"мой", tr:"moy", fr:"mon / mien"},
    {bg:"твой", tr:"tvoy", fr:"ton / tien"},
    {bg:"не́гов", tr:"negov", fr:"son / le sien"},
    {bg:"не́ин", tr:"nein", fr:"son / le sien (fém.)"},
    {bg:"наш", tr:"nash", fr:"notre / nôtre"},
    {bg:"ваш", tr:"vash", fr:"votre / vôtre"},
    {bg:"те́хен", tr:"tehen", fr:"leur / le leur"},
    {bg:"се́бе си", tr:"sebe si", fr:"soi-même"},
    {bg:"по́сле", tr:"posle", fr:"après / plus tard"},
    {bg:"ве́че", tr:"veche", fr:"déjà"},
    {bg:"о́ще", tr:"oshte", fr:"encore"},
    {bg:"Спо́мням си", tr:"Spomnyam si", fr:"je m'en rappelle"},
    {bg:"краси́во е", tr:"krasivo e", fr:"c'est beau"},
    {bg:"Така́ ли?", tr:"Taka li?", fr:"Ah bon ? / Vraiment ?"},
    {bg:"така́", tr:"taka", fr:"comme ça / ainsi / de cette manière"},
    {bg:"Вче́ра", tr:"Vchera", fr:"hier"},
    {bg:"преди́", tr:"predi", fr:"Avant"},
    {bg:"след", tr:"sled", fr:"Après"},
    {bg:"сле́дващата се́дмица", tr:"sledvashtata sedmitsa", fr:"la semaine prochaine"},
    {bg:"У́тре", tr:"Utre", fr:"Demain"},
    {bg:"Днес", tr:"Dnes", fr:"Aujourd'hui"},
    {bg:"да", tr:"da", fr:"à, que"},
    {bg:"и́ма", tr:"ima", fr:"il y a"},
    {bg:"за да", tr:"za da", fr:"pour que"},
    {bg:"И́скам да полу́ча бъ́лгарско гражда́нство", tr:"Iskam da polucha balgarsko grazhdanstvo", fr:"Je veux obtenir la nationalité bulgare."},
    {bg:"И́мам ну́жда от по́мощ", tr:"Imam nuzhda ot pomosht", fr:"J'ai besoin d'aide."},
    {bg:"А́ко Бог е за нас, кой мо́же да бъ́де проти́в нас?", tr:"Ako Bog e za nas, koy mozhe da bade protiv nas?", fr:"Si Dieu est pour nous, qui peut être contre nous ?"},
    {bg:"Ба́ща ми", tr:"Bashta mi", fr:"mon père"},
    {bg:"По вре́ме на", tr:"po vreme na", fr:"pendant (la réunion)"},
    {bg:"В продълже́ние на", tr:"v prodalzhenie na", fr:"pendant (3 semaines)"},
    {bg:"единаде́сет", tr:"edinadeset", fr:"onze (11)"},
    {bg:"два́десет", tr:"dvadeset", fr:"vingt (20)"},
    {bg:"два́десет и де́вет", tr:"dvadeset i devet", fr:"vingt-neuf (29)"},
    {bg:"Ще до́йда.", tr:"Shte doyda.", fr:"Je viendrai."},
    {bg:"Ще тръ́гнем.", tr:"Shte tragnem.", fr:"Nous partirons."},
    {bg:"Изо́бщо", tr:"Izobshto", fr:"Pas du tout"},
    {bg:"часа́", tr:"chasa", fr:"l'heure"},
    {bg:"в ко́йто", tr:"v koyto", fr:"à laquelle"},
    {bg:"жа́ден/жа́дна съм", tr:"zhaden/zhadna sam", fr:"j'ai soif"},
    {bg:"и́мам ну́жда от", tr:"imam nuzhda ot", fr:"j'ai besoin de"},
    {bg:"Пома́га", tr:"Pomaga", fr:"Ça aide"},
    {bg:"Пода́рък", tr:"Podarak", fr:"cadeau"},
    {bg:"автога́рата", tr:"avtogarata", fr:"la gare routière"},
    {bg:"лети́щето", tr:"letishteto", fr:"l'aéroport"},
    {bg:"наля́во", tr:"nalyavo", fr:"à gauche"},
    {bg:"надя́сно", tr:"nadyasno", fr:"à droite"},
    {bg:"Мно́го вку́сно!", tr:"Mnogo vkusno!", fr:"Délicieux !"},
    {bg:"Ко́лко стру́ва?", tr:"Kolko struva?", fr:"Combien ça coûte ?"}
  ]}
};

/* ---------------- STORAGE ---------------- */
const STORE_KEY = "bg_a1_progress_v3";
function loadProgress(){
  try{
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {known:{}, quizScores:{}};
  }catch(e){ return {known:{}, quizScores:{}}; }
}
function saveProgress(p){ localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
let progress = loadProgress();

/* ---------------- NAV ---------------- */
const navButtons = document.querySelectorAll("#nav button");
navButtons.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    navButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll("main section").forEach(s=>s.classList.remove("active"));
    document.getElementById("sec-"+btn.dataset.target).classList.add("active");
    if(btn.dataset.target==="progress"){ renderProgressPage(); if(typeof renderCultureProgress==="function") renderCultureProgress(); }
    if(btn.dataset.target==="lucy") renderLucyMiniProgress();
  });
});

/* ---------------- SECTION TOOLBAR (déplier / replier) ---------------- */
document.querySelectorAll(".section-toolbar .mini-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const section = btn.closest("section");
    const open = btn.dataset.expand === "all";
    section.querySelectorAll("details.info-card").forEach(d=>{ d.open = open; });
  });
});

/* ---------------- ALPHABET ---------------- */
const lettersGrid = document.getElementById("letters-grid");
ALPHABET.forEach(a=>{
  const div = document.createElement("div");
  div.className = "letter-card";
  div.innerHTML = `<div class="glyph">${a.l}</div><div class="name">${a.name}</div><div class="sound">${a.sound}</div><div class="ex">${a.ex}</div>`;
  lettersGrid.appendChild(div);
});

/* ---------------- MENU DÉPLIANT DE THÈMES (même style que #lc-sel) ---------------- */
function renderThemeSelect(host, label, entries, current, onPick){
  host.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "cdj-pick cdj-pick-1";
  const lab = document.createElement("label");
  lab.className = "cdj-sel";
  const span = document.createElement("span");
  span.textContent = label;
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", "Choisir un thème");
  entries.forEach(([key, text])=>{
    const o = document.createElement("option");
    o.value = key;
    o.textContent = String(text).trim();
    sel.appendChild(o);
  });
  sel.value = current;
  sel.addEventListener("change", ()=> onPick(sel.value));
  lab.append(span, sel);
  wrap.appendChild(lab);
  host.appendChild(wrap);
}

/* ---------------- VOCAB LISTS ---------------- */
const vocabChips = document.getElementById("vocab-chips");
const vocabList = document.getElementById("vocab-list");
let currentVocabCat = Object.keys(VOCAB)[0];

function renderVocabChips(){
  renderThemeSelect(
    vocabChips, "Thème",
    Object.entries(VOCAB).map(([k, c]) => [k, c.label]),
    currentVocabCat,
    key => { currentVocabCat = key; renderVocabList(); }
  );
}
function renderVocabList(){
  vocabList.innerHTML = "";
  getWordItems(currentVocabCat).forEach(it=>{
    const div = document.createElement("div");
    div.className = "phrase";
    div.innerHTML = `<span class="fr">${it.fr}</span> <span class="bg">${it.bg} <span style="color:var(--muted);font-size:.82rem;">(${it.tr})</span></span>`;
    vocabList.appendChild(div);
  });
}
renderVocabChips();
renderVocabList();

/* ---------------- VERBS SECTION LIST ---------------- */
const verbListEl = document.getElementById("verb-list");
const vsInput = document.getElementById("vs-input");
const vsBar = document.getElementById("vs-bar");
const vsClear = document.getElementById("vs-clear");
const vsCount = document.getElementById("vs-count");
const vsExtra = document.getElementById("vs-extra");

function vsNorm(str){ return (str||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(); }
function vsEsc(str){ return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function vsHl(text, qn){
  text = String(text||"");
  if(!qn) return vsEsc(text);
  let n="", map=[];
  for(let i=0;i<text.length;i++){
    const c = vsNorm(text[i]);
    for(let k=0;k<c.length;k++){ n+=c[k]; map.push(i); }
  }
  const ranges=[]; let from=0, idx;
  while((idx = n.indexOf(qn, from)) !== -1){
    let st = map[idx], en = map[idx+qn.length-1]+1;
    while(en<text.length && /[\u0300-\u036f]/.test(text[en])) en++;
    ranges.push([st,en]); from = idx+qn.length;
  }
  if(!ranges.length) return vsEsc(text);
  let out="", pos=0;
  ranges.forEach(([st,en])=>{
    if(st<pos) st=pos;
    out += vsEsc(text.slice(pos,st)) + '<mark class="vs-mark">' + vsEsc(text.slice(st,en)) + '</mark>';
    pos = en;
  });
  return out + vsEsc(text.slice(pos));
}
function vsMatch(it, qn){
  return vsNorm(it.bg).includes(qn) || vsNorm(it.fr).includes(qn) || vsNorm(it.tr||"").includes(qn);
}
function vsRow(it, qn){
  return `<div class="phrase"><span class="fr">${vsHl(it.fr,qn)}</span> <span class="bg">${vsHl(it.bg,qn)} <span style="color:var(--muted);font-size:.82rem;">(${vsHl(it.tr||"",qn)})</span></span></div>`;
}
function renderVerbSearch(){
  const raw = vsInput.value.trim();
  const qn = vsNorm(raw);
  vsBar.classList.toggle("has-text", raw.length>0);
  const main = VOCAB.verbs.items;

  if(!qn){
    verbListEl.innerHTML = main.map(v=>vsRow(v,"")).join("");
    vsExtra.innerHTML = "";
    vsCount.textContent = "";
    return;
  }

  const mainHits = main.filter(v=>vsMatch(v,qn));
  verbListEl.innerHTML = mainHits.map(v=>vsRow(v,qn)).join("");

  // Autres verbes du vocabulaire (verbes essentiels 1 & 2), sans doublons
  const seen = new Set(main.map(v=>vsNorm(v.bg)));
  const others = [];
  ["verbs1","verbs2"].forEach(k=>{
    if(!VOCAB[k]) return;
    VOCAB[k].items.forEach(v=>{
      if(v.type==="table") return;
      const key = vsNorm(v.bg);
      if(!seen.has(key) && vsMatch(v,qn)){ seen.add(key); others.push(v); }
    });
  });

  // Formes conjuguées (données de l'onglet Conjugaison)
  const forms = [];
  const CJ = window.CJ;
  if(CJ){
    CJ.VERBS.forEach(v=>{
      const nameHit = vsNorm(v.bg).includes(qn) || vsNorm(v.fr).includes(qn);
      if(nameHit) forms.push(`<div class="phrase"><span class="fr">${vsHl(v.fr,qn)} <small style="color:var(--muted)">· ${CJ.GROUPS[v.grp]?CJ.GROUPS[v.grp].label:""}</small></span><span class="vs-form">${vsHl(v.bg,qn)}</span></div>`);
      CJ.T_ORDER.forEach(t=>{
        const arr = v[t]; if(!arr) return;
        const pers = t==="imp" ? CJ.PERS_IMP : CJ.PERS;
        arr.forEach((f,i)=>{
          if(vsNorm(f).includes(qn) && !(nameHit && t==="pres" && i===0 && vsNorm(f)===vsNorm(v.bg))){
            forms.push(`<div class="phrase"><span class="fr">${vsEsc(v.fr)} <small style="color:var(--muted)">· ${CJ.TENSES[t].label} · ${vsEsc(pers[i].fr)}</small></span><span class="vs-form"><small>${vsEsc(pers[i].short)}</small> ${vsHl(f,qn)}</span></div>`);
          }
        });
      });
    });
  }

  let html = "";
  if(!mainHits.length) verbListEl.innerHTML = "";
  if(others.length) html += `<h3 class="vs-h">Autres verbes du vocabulaire (${others.length})</h3><div class="phrase-list">${others.map(v=>vsRow(v,qn)).join("")}</div>`;
  if(forms.length){
    const shown = forms.slice(0,40);
    html += `<h3 class="vs-h">Dans les tableaux de conjugaison (${forms.length})</h3><div class="phrase-list">${shown.join("")}</div>`;
    if(forms.length>shown.length) html += `<p class="vs-count">… ${forms.length-shown.length} autres résultats : précise ta recherche.</p>`;
  }
  const total = mainHits.length + others.length + forms.length;
  if(!total) html = `<div class="vs-empty">Aucun résultat pour « ${vsEsc(raw)} ». Essaie un autre mot, en français, en bulgare ou en lettres latines.</div>`;
  vsExtra.innerHTML = html;
  vsCount.textContent = total ? `${total} résultat${total>1?"s":""}` : "";
}
vsInput.addEventListener("input", renderVerbSearch);
vsInput.addEventListener("keydown", e=>{ if(e.key==="Escape"){ vsInput.value=""; renderVerbSearch(); } });
vsClear.addEventListener("click", ()=>{ vsInput.value=""; renderVerbSearch(); vsInput.focus(); });
renderVerbSearch();

/* ---------------- VOCAB SEARCH (tous les thèmes) ---------------- */
(function(){
  const input=document.getElementById("vc-input"), bar=document.getElementById("vc-bar"),
        clear=document.getElementById("vc-clear"), count=document.getElementById("vc-count");
  const MAX=150;
  function render(){
    const raw=input.value.trim(), qn=vsNorm(raw);
    bar.classList.toggle("has-text", raw.length>0);
    if(!qn){
      vocabChips.style.display="";
      count.textContent="";
      renderVocabChips(); renderVocabList();
      return;
    }
    vocabChips.style.display="none";
    let total=0, shown=0, html="";
    Object.keys(VOCAB).forEach(key=>{
      const hits=getWordItems(key).filter(it=>vsMatch(it,qn));
      if(!hits.length) return;
      total+=hits.length;
      if(shown>=MAX) return;
      const part=hits.slice(0,MAX-shown);
      shown+=part.length;
      html+=`<h3 class="vs-h">${vsEsc(VOCAB[key].label)} (${hits.length})</h3>`+part.map(it=>vsRow(it,qn)).join("");
    });
    if(!total) html=`<div class="vs-empty">Aucun résultat pour « ${vsEsc(raw)} ». Essaie un autre mot, en français, en bulgare ou en lettres latines.</div>`;
    else if(total>shown) html+=`<p class="vs-count">… ${total-shown} autres résultats : précise ta recherche.</p>`;
    vocabList.innerHTML=html;
    count.textContent=total?`${total} résultat${total>1?"s":""} dans tous les thèmes`:"";
  }
  input.addEventListener("input", render);
  input.addEventListener("keydown", e=>{ if(e.key==="Escape"){ input.value=""; render(); } });
  clear.addEventListener("click", ()=>{ input.value=""; render(); input.focus(); });
})();

/* ---------------- LUCY SECTION LIST ---------------- */
const lucyListEl = document.getElementById("lucy-list");
VOCAB.lucy.items.forEach(l=>{
  if(l.type === "table"){
    const wrap = document.createElement("div");
    wrap.className = "mini-table-wrap";
    const rowsHtml = l.rows.map(r=>`<tr><td>${r[0]}</td><td class="bg-cell">${r[1]}</td></tr>`).join("");
    wrap.innerHTML = `
      <div class="mini-table-title">${l.title}</div>
      <table class="mini-table">
        <thead><tr><th>Français</th><th>Bulgare</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>`;
    lucyListEl.appendChild(wrap);
    return;
  }
  const div = document.createElement("div");
  div.className = "phrase";
  div.innerHTML = `<span class="fr">${l.fr}</span> <span class="bg">${l.bg} <span style="color:var(--muted);font-size:.82rem;">(${l.tr})</span></span>`;
  lucyListEl.appendChild(div);
});

/* ---------------- FLASHCARDS (French front, Bulgarian back) ---------------- */
const fcChips = document.getElementById("fc-chips");
let fcCat = Object.keys(VOCAB)[0];
let fcOrder = [];        // indices des cartes du tour en cours
let fcPos = 0;           // position dans le tour
let fcMissed = new Set();// cartes cliquées "Pas encore" pendant ce tour
let fcDone = false;      // tour terminé -> écran de fin
let fcRetry = false;     // tour limité aux cartes "Pas encore"
let fcFlipped = false;
let fcStage = "deck";    // "deck" = paquet à mélanger, "play" = révision en cours
let fcShuffling = false; // animation de mélange en cours

function fcReset(){
  fcStage = "deck";
  fcOrder = getWordItems(fcCat).map((_, i)=>i);
  fcPos = 0;
  fcMissed = new Set();
  fcDone = false;
  fcRetry = false;
}
fcReset();

function renderFcChips(){
  renderThemeSelect(
    fcChips, "Thème",
    Object.entries(VOCAB).map(([k, c]) => [k, c.label]),
    fcCat,
    key => { fcCat = key; fcReset(); renderFlashcard(); }
  );
}

const flashcardEl = document.getElementById("flashcard");
flashcardEl.addEventListener("click", ()=>{
  fcFlipped = !fcFlipped;
  flashcardEl.classList.toggle("flipped", fcFlipped);
});

function knownKey(cat, idx){ return cat + ":" + idx; }

/* Écran de fin de tour (partagé par les flashcards vocabulaire et culture) */
function buildRoundEnd(host, missedCount, totalCount, onMissed, onAll){
  const plural = missedCount > 1;
  host.innerHTML = missedCount > 0
    ? `<div class="re-title">Tour terminé !</div>
       <div class="re-text">Tu as cliqué sur « Pas encore » pour <b>${missedCount}</b> carte${plural?"s":""} sur ${totalCount}.<br>Que veux-tu faire ?</div>
       <div class="re-btns">
         <button class="action primary" data-act="missed"> Refaire uniquement les ${missedCount} carte${plural?"s":""} « Pas encore »</button>
         <button class="action ghost" data-act="all">↺ Recommencer avec toutes les cartes (${totalCount})</button>
       </div>`
    : `<div class="re-title"> Tour terminé !</div>
       <div class="re-text">Aucune carte « Pas encore » sur ce tour. Bravo !</div>
       <div class="re-btns">
         <button class="action primary" data-act="all">↺ Recommencer avec toutes les cartes (${totalCount})</button>
       </div>`;
  const bm = host.querySelector('[data-act="missed"]');
  if(bm) bm.addEventListener("click", onMissed);
  host.querySelector('[data-act="all"]').addEventListener("click", onAll);
}

function fcShowEnd(){
  const total = getWordItems(fcCat).length;
  const host = document.getElementById("fc-end");
  buildRoundEnd(host, fcMissed.size, total,
    ()=>{ // refaire les "Pas encore"
      fcOrder = fcOrder.filter(i=>fcMissed.has(i));
      fcStage = "play";
      fcPos = 0; fcMissed = new Set(); fcDone = false; fcRetry = true;
      renderFlashcard();
    },
    ()=>{ fcReset(); renderFlashcard(); }
  );
  flashcardEl.style.display = "none";
  document.getElementById("fc-controls").style.display = "none";
  document.getElementById("fc-retry-bar").style.display = "none";
  host.style.display = "flex";
  document.getElementById("fc-progress").textContent = "";
}
function fcHideEnd(){
  flashcardEl.style.display = "";
  document.getElementById("fc-controls").style.display = "";
  document.getElementById("fc-retry-bar").style.display = "";
  document.getElementById("fc-end").style.display = "none";
}
function fcUpdateRetry(){
  const b = document.getElementById("fc-retry");
  const n = fcMissed.size;
  b.disabled = n === 0;
  b.textContent = ` Retravailler mes erreurs (${n})`;
}

function renderFlashcard(){
  const items = getWordItems(fcCat);
  if(!fcOrder.length || fcOrder.some(i=>i>=items.length)) fcReset();
  if(fcStage === "deck"){ fcShowDeck(items.length); return; }
  fcHideDeck();
  if(fcDone){ fcShowEnd(); return; }
  fcHideEnd();
  const idx = fcOrder[fcPos];
  const it = items[idx];
  // FRONT = French, BACK = Bulgarian
  document.getElementById("fc-front-word").textContent = it.fr;
  document.getElementById("fc-back-word").textContent = it.bg;
  document.getElementById("fc-back-sub").textContent = it.tr;
  fcFlipped = false;
  flashcardEl.classList.remove("flipped");
  const knownCount = items.filter((_, i)=>progress.known[knownKey(fcCat,i)]).length;
  document.getElementById("fc-progress").textContent =
    `Carte ${fcPos+1} / ${fcOrder.length}${fcRetry ? " (révision des « Pas encore »)" : ""} — ${knownCount}/${items.length} maîtrisées dans ce thème`;
  fcUpdateRetry();
}

/* ---- Paquet + animation « Mélanger » ---- */
const fcDeckEl = document.getElementById("fc-deck");
const fcPileEl = document.getElementById("fc-deck-pile");
const FC_PILE_SIZE = 8;

function fcBuildPile(){
  if(fcPileEl.children.length) return;
  for(let i=0;i<FC_PILE_SIZE;i++){
    const c = document.createElement("div");
    c.className = "fc-deck-card";
    c.textContent = "";
    c.style.zIndex = i;
    c.style.transform = fcPileBase(i);
    fcPileEl.appendChild(c);
  }
}
function fcPileBase(i){
  return `translate(${(i%2 ? 1.5 : -1.5)}px, ${-i*2}px) rotate(0deg)`;
}
function fcShowDeck(total){
  fcBuildPile();
  flashcardEl.style.display = "none";
  document.getElementById("fc-controls").style.display = "none";
  document.getElementById("fc-retry-bar").style.display = "none";
  document.getElementById("fc-end").style.display = "none";
  fcDeckEl.style.display = "flex";
  const known = getWordItems(fcCat).filter((_, i)=>progress.known[knownKey(fcCat,i)]).length;
  document.getElementById("fc-deck-count").textContent =
    fcShuffling ? "Mélange en cours…" : `${total} cartes dans ce thème — ${known} maîtrisées`;
  document.getElementById("fc-progress").textContent = "";
}
function fcHideDeck(){ fcDeckEl.style.display = "none"; }

function fcFisherYates(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

function fcStartPlay(shuffled){
  fcStage = "play";
  fcPos = 0;
  fcShuffling = false;
  document.getElementById("fc-shuffle").disabled = false;
  document.getElementById("fc-skip-shuffle").disabled = false;
  renderFlashcard();
  if(shuffled){
    flashcardEl.classList.remove("fc-reveal");
    void flashcardEl.offsetWidth; // relance l'animation d'apparition
    flashcardEl.classList.add("fc-reveal");
  }
}

function fcShuffleDeck(){
  if(fcShuffling || fcStage !== "deck") return;
  fcShuffling = true;
  document.getElementById("fc-shuffle").disabled = true;
  document.getElementById("fc-skip-shuffle").disabled = true;
  document.getElementById("fc-deck-count").textContent = "Mélange en cours…";

  // Vrai mélange (Fisher-Yates), différent de l'ordre actuel si possible
  const before = fcOrder.join(",");
  fcFisherYates(fcOrder);
  if(fcOrder.length > 1 && fcOrder.join(",") === before) fcFisherYates(fcOrder);

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = Array.from(fcPileEl.children);
  if(reduce || !cards[0].animate){ setTimeout(()=>fcStartPlay(true), 250); return; }

  const n = cards.length;
  let last = null;
  cards.forEach((c, i)=>{
    const dir = i % 2 ? 1 : -1;
    const by = -i*2;
    const base = fcPileBase(i);
    const out  = `translate(${dir*125}px, ${by-8}px) rotate(${dir*9}deg)`;
    const mid  = `translate(${dir*22}px, ${by}px) rotate(${-dir*3}deg)`;
    last = c.animate([
      { transform:base, zIndex:i,       offset:0 },
      { transform:out,  zIndex:i,       offset:.18, easing:"ease-in-out" },
      { transform:mid,  zIndex:n-i,     offset:.36 },
      { transform:out,  zIndex:n-i,     offset:.54, easing:"ease-in-out" },
      { transform:mid,  zIndex:(i*3)%n, offset:.72 },
      { transform:base, zIndex:i,       offset:1 }
    ], { duration:1500, delay:i*45, easing:"ease-in-out" });
  });
  last.onfinish = ()=>{
    // petit « tapotage » final du paquet avant de révéler la 1re carte
    fcPileEl.animate([
      { transform:"translateY(0)" },
      { transform:"translateY(-7px)" },
      { transform:"translateY(0)" }
    ], { duration:220 }).onfinish = ()=>fcStartPlay(true);
  };
}
document.getElementById("fc-shuffle").addEventListener("click", fcShuffleDeck);
document.getElementById("fc-skip-shuffle").addEventListener("click", ()=>{
  if(fcShuffling) return;
  fcStartPlay(false);
});

function fcMove(step){
  const n = fcOrder.length;
  if(step > 0 && fcPos === n-1){ fcDone = true; renderFlashcard(); return; }
  fcPos = (fcPos + step + n) % n;
  renderFlashcard();
}

document.getElementById("fc-retry").addEventListener("click", ()=>{
  if(!fcMissed.size) return;
  fcStage = "play";
  fcOrder = fcOrder.filter(i=>fcMissed.has(i));
  fcPos = 0; fcMissed = new Set(); fcDone = false; fcRetry = true;
  renderFlashcard();
});
document.getElementById("fc-next").addEventListener("click", ()=>fcMove(1));
document.getElementById("fc-prev").addEventListener("click", ()=>fcMove(-1));
document.getElementById("fc-know").addEventListener("click", ()=>{
  const idx = fcOrder[fcPos];
  progress.known[knownKey(fcCat, idx)] = true;
  fcMissed.delete(idx);
  saveProgress(progress);
  renderLucyMiniProgress();
  fcMove(1);
});
document.getElementById("fc-dontknow").addEventListener("click", ()=>{
  const idx = fcOrder[fcPos];
  delete progress.known[knownKey(fcCat, idx)];
  fcMissed.add(idx);
  saveProgress(progress);
  renderLucyMiniProgress();
  fcMove(1);
});

renderFcChips();
renderFlashcard();

/* ---------------- QUIZ ---------------- */
const quizChips = document.getElementById("quiz-chips");
const quizCountChipsEl = document.getElementById("quiz-count-chips");
const quizWeakNoteEl = document.getElementById("quiz-weak-note");
const quizBox = document.getElementById("quiz-box");
const WEAK_KEY = "__weak__";
const QUIZ_COUNTS = [5,10,15,20,"all"];

if(!progress.quizSettings) progress.quizSettings = {count:10};
if(!progress.quizStats) progress.quizStats = {};

let quizCat = Object.keys(VOCAB)[0];
let quizCount = QUIZ_COUNTS.includes(progress.quizSettings.count) ? progress.quizSettings.count : 10;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let lastShownFr = null; // évite qu'une même question ne retombe juste après elle-même

const THEME_WEAK_KEY = "__theme_weak__";
let quizSessionWrong = []; // mots ratés pendant la série de thème en cours (dédupliqués par fr)
let quizTimer = null; // délai avant la question suivante (annulé si on relance une série)
let lastThemeWeakItems = []; // dernière liste utilisée pour une série "points faibles de ce thème"

function quizCatLabel(catKey){
  return catKey===WEAK_KEY ? "Points faibles" : VOCAB[catKey].label;
}

function renderQuizCountChips(){
  quizCountChipsEl.innerHTML = "";
  QUIZ_COUNTS.forEach(c=>{
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "count-chip" + (quizCount===c ? " active":"");
    chip.textContent = c==="all" ? "Toutes" : String(c);
    chip.addEventListener("click", ()=>{
      quizCount = c;
      progress.quizSettings.count = c;
      saveProgress(progress);
      renderQuizCountChips();
      startQuiz();
    });
    quizCountChipsEl.appendChild(chip);
  });
}

function renderQuizChips(){
  const entries = [[WEAK_KEY, "Points faibles"]]
    .concat(Object.entries(VOCAB).map(([k, c]) => [k, c.label]));
  renderThemeSelect(
    quizChips, "Thème",
    entries,
    quizCat,
    key => { quizCat = key; startQuiz(); }
  );
  quizWeakNoteEl.style.display = quizCat===WEAK_KEY ? "block" : "none";
}

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

/* --- Statistiques par mot (pour détecter les points faibles) --- */
function statKey(catKey, item){ return catKey + "||" + item.fr; }

function weakScore(catKey, item){
  const st = progress.quizStats[statKey(catKey, item)];
  if(!st) return 0;
  // plus le score est haut, plus le mot est "faible" (fautes récentes comptent double)
  return (st.wrong||0)*2 - (st.right||0);
}

function recordAnswer(catKey, item, correct){
  const k = statKey(catKey, item);
  const st = progress.quizStats[k] || {right:0, wrong:0};
  if(correct) st.right++; else st.wrong++;
  progress.quizStats[k] = st;
  saveProgress(progress);
}

function getAllVocabItems(){
  return Object.entries(VOCAB).flatMap(([key,cat])=>
    getWordItems(key).map(it=>({...it, __cat:key}))
  );
}

/* Sélectionne les mots les plus faibles, tous thèmes confondus (avec un peu
   d'aléatoire pour départager les mots jamais ratés / jamais vus) */
function buildWeakPool(){
  return getAllVocabItems()
    .map(it=>({ it, score: weakScore(it.__cat, it) + Math.random()*0.5 }))
    .sort((a,b)=> b.score - a.score)
    .map(x=>x.it);
}

/* Réordonne la sélection pour qu'un même mot ne tombe jamais deux fois de
   suite, ni juste après la dernière question du quiz précédent */
function avoidAdjacentRepeats(pool){
  if(pool.length<2) return pool;
  const a = pool.slice();
  if(a[0].fr===lastShownFr){
    const idx = a.findIndex((it,i)=> i>0 && it.fr!==lastShownFr && it.fr!==a[1].fr);
    if(idx>0){ [a[0],a[idx]] = [a[idx],a[0]]; }
  }
  for(let i=1;i<a.length;i++){
    if(a[i].fr===a[i-1].fr){
      let swapped = false;
      for(let j=i+1;j<a.length;j++){
        if(a[j].fr!==a[i-1].fr){
          [a[i],a[j]] = [a[j],a[i]];
          swapped = true;
          break;
        }
      }
      if(!swapped){
        for(let j=i-2;j>=0;j--){
          if(a[j].fr!==a[i-1].fr && a[j].fr!==a[i].fr){
            [a[i],a[j]] = [a[j],a[i]];
            break;
          }
        }
      }
    }
  }
  return a;
}

function makeQuestion(correct){
  const cat = correct.__cat;
  let distractors = shuffle(getWordItems(cat).filter(i=>i.fr!==correct.fr)).slice(0,3);
  if(distractors.length<3){
    const extra = shuffle(
      getAllVocabItems().filter(i=> i.fr!==correct.fr && !distractors.some(d=>d.fr===i.fr))
    ).slice(0, 3-distractors.length);
    distractors = distractors.concat(extra);
  }
  const options = shuffle([correct, ...distractors]);
  return { fr: correct.fr, correctBg: correct.bg, cat, options: options.map(o=>o.bg) };
}

function buildQuestions(catKey, count){
  let selected;
  if(catKey===WEAK_KEY){
    const pool = buildWeakPool();
    const n = count==="all" ? pool.length : Math.min(count, pool.length);
    selected = shuffle(pool.slice(0, n));
  } else {
    const items = getWordItems(catKey).map(it=>({...it, __cat:catKey}));
    const n = count==="all" ? items.length : Math.min(count, items.length);
    selected = shuffle(items).slice(0, n);
  }
  selected = avoidAdjacentRepeats(selected);

  return selected.map(makeQuestion);
}

function startQuiz(){
  clearTimeout(quizTimer);
  quizQuestions = buildQuestions(quizCat, quizCount);
  quizIndex = 0;
  quizScore = 0;
  quizSessionWrong = [];
  renderQuizQuestion();
}

/* Relance une série ciblée sur une liste précise de mots (ex : les erreurs
   de la série de thème qui vient de se terminer) */
function startThemeWeakQuiz(items){
  if(!items || !items.length) return;
  clearTimeout(quizTimer);
  lastThemeWeakItems = items.slice();
  quizCat = THEME_WEAK_KEY;
  const pool = avoidAdjacentRepeats(shuffle(items));
  quizQuestions = pool.map(makeQuestion);
  quizIndex = 0;
  quizScore = 0;
  quizSessionWrong = [];
  renderQuizQuestion();
}

function renderQuizQuestion(){
  if(quizIndex >= quizQuestions.length){
    renderQuizResult();
    return;
  }
  const q = quizQuestions[quizIndex];
  quizBox.innerHTML = `
    <div class="quiz-progress">Question ${quizIndex+1} / ${quizQuestions.length} — ${VOCAB[q.cat].label}${quizCat===THEME_WEAK_KEY ? " (révision des erreurs)" : ""}</div>
    <div class="quiz-question">Quel est le bulgare pour : "${q.fr}" ?</div>
    <div class="quiz-options" id="quiz-options"></div>
    <div class="retry-bar"><button type="button" class="action retry-btn" id="quiz-retry-now"></button></div>
  `;
  const retryNow = document.getElementById("quiz-retry-now");
  const updRetryNow = ()=>{
    retryNow.disabled = quizSessionWrong.length === 0;
    retryNow.textContent = ` Retravailler mes erreurs (${quizSessionWrong.length})`;
  };
  updRetryNow();
  retryNow.addEventListener("click", ()=>{
    if(quizSessionWrong.length) startThemeWeakQuiz(quizSessionWrong.slice());
  });
  const optionsEl = document.getElementById("quiz-options");
  q.options.forEach(opt=>{
    const b = document.createElement("button");
    b.className = "opt-btn";
    b.textContent = opt;
    b.addEventListener("click", ()=>{
      const buttons = optionsEl.querySelectorAll(".opt-btn");
      buttons.forEach(bb=>bb.disabled = true);
      const isCorrect = opt === q.correctBg;
      if(isCorrect){
        b.classList.add("correct");
        quizScore++;
      } else {
        b.classList.add("incorrect");
        buttons.forEach(bb=>{ if(bb.textContent===q.correctBg) bb.classList.add("correct"); });
        if(!quizSessionWrong.some(it=>it.fr===q.fr)){
          quizSessionWrong.push({fr:q.fr, bg:q.correctBg, __cat:q.cat});
          updRetryNow();
        }
      }
      recordAnswer(q.cat, {fr:q.fr, bg:q.correctBg}, isCorrect);
      lastShownFr = q.fr;
      quizTimer = setTimeout(()=>{ quizIndex++; renderQuizQuestion(); }, 700);
    });
    optionsEl.appendChild(b);
  });
}

function renderQuizResult(){
  const total = quizQuestions.length;
  const isThemeWeak = quizCat===THEME_WEAK_KEY;

  let bestLineHtml = "";
  if(!isThemeWeak){
    const best = progress.quizScores[quizCat] || 0;
    if(quizScore > best){
      progress.quizScores[quizCat] = quizScore;
      saveProgress(progress);
    }
    const scopeLabel = quizCat===WEAK_KEY ? "sur cette sélection de points faibles" : "dans ce thème";
    bestLineHtml = `<p>Meilleur score ${scopeLabel} : ${Math.max(quizScore,best)} / ${total}</p>`;
  }
  renderLucyMiniProgress();

  const nbWrong = quizSessionWrong.length;
  let weakBtnHtml = "";
  if(nbWrong>0){
    weakBtnHtml += `<button class="action ghost" id="quiz-weak-theme-btn" style="margin-top:.6rem;margin-left:.5rem;"> Travailler ${nbWrong===1 ? "le mot raté" : "les "+nbWrong+" mots ratés"}${isThemeWeak ? "" : " de ce thème"}</button>`;
  }
  if(isThemeWeak){
    weakBtnHtml += `<button class="action ghost" id="quiz-weak-theme-again-btn" style="margin-top:.6rem;margin-left:.5rem;"> Retenter tous ces mots</button>`;
  }

  quizBox.innerHTML = `
    <div class="quiz-result">
      <div class="score">${quizScore} / ${total}</div>
      ${isThemeWeak ? '<p>Série ciblée sur tes erreurs de ce thème.</p>' : bestLineHtml}
      <button class="action primary" id="quiz-restart">Recommencer</button>
      ${weakBtnHtml}
    </div>
  `;
  document.getElementById("quiz-restart").addEventListener("click", ()=>{
    if(isThemeWeak){ startThemeWeakQuiz(lastThemeWeakItems); }
    else { startQuiz(); }
  });
  const weakBtn = document.getElementById("quiz-weak-theme-btn");
  if(weakBtn){
    weakBtn.addEventListener("click", ()=> startThemeWeakQuiz(quizSessionWrong));
  }
  const weakAgainBtn = document.getElementById("quiz-weak-theme-again-btn");
  if(weakAgainBtn){
    weakAgainBtn.addEventListener("click", ()=> startThemeWeakQuiz(lastThemeWeakItems));
  }
}

renderQuizCountChips();
renderQuizChips();
startQuiz();

/* ---------------- LUCY MINI REVIEW (flashcards / quiz / progress) ---------------- */
function switchNavTo(target){
  const btn = document.querySelector(`#nav button[data-target="${target}"]`);
  if(btn) btn.click();
}

function renderLucyMiniProgress(){
  const items = getWordItems("lucy");
  const total = items.length;
  const knownCount = items.filter((_, i)=>progress.known[knownKey("lucy", i)]).length;
  const pct = total ? Math.round((knownCount/total)*100) : 0;
  const quizTotal = Math.min(10, total);
  const quizBest = progress.quizScores["lucy"] || 0;
  document.getElementById("lucy-progress-label").textContent =
    `Flashcards maîtrisées : ${knownCount}/${total} — Meilleur score au quiz : ${quizBest}/${quizTotal}`;
  document.getElementById("lucy-progress-bar").style.width = pct + "%";
}

document.getElementById("lucy-go-flashcards").addEventListener("click", ()=>{
  fcCat = "lucy";
  fcReset();
  renderFcChips();
  renderFlashcard();
  switchNavTo("flashcards");
});

document.getElementById("lucy-go-quiz").addEventListener("click", ()=>{
  quizCat = "lucy";
  renderQuizChips();
  startQuiz();
  switchNavTo("quiz");
});

renderLucyMiniProgress();

/* ---------------- PROGRESS PAGE ---------------- */
function renderProgressPage(){
  const fcHost = document.getElementById("progress-flashcards");
  fcHost.innerHTML = "";
  Object.entries(VOCAB).forEach(([key, cat])=>{
    const items = getWordItems(key);
    const total = items.length;
    const knownCount = items.filter((_,i)=>progress.known[knownKey(key,i)]).length;
    const pct = total ? Math.round((knownCount/total)*100) : 0;
    const row = document.createElement("div");
    row.className = "prog-row";
    row.innerHTML = `
      <div class="lbl">${cat.label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="num">${knownCount}/${total}</div>
    `;
    fcHost.appendChild(row);
  });

  const quizHost = document.getElementById("progress-quiz");
  quizHost.innerHTML = "";
  Object.entries(VOCAB).forEach(([key, cat])=>{
    const total = Math.min(10, getWordItems(key).length);
    const score = progress.quizScores[key] || 0;
    const pct = total ? Math.round((score/total)*100) : 0;
    const row = document.createElement("div");
    row.className = "prog-row";
    row.innerHTML = `
      <div class="lbl">${cat.label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:var(--gold);"></div></div>
      <div class="num">${score}/${total}</div>
    `;
    quizHost.appendChild(row);
  });
}

document.getElementById("reset-all").addEventListener("click", ()=>{
  if(confirm("Réinitialiser toute la progression ?")){
    progress = {known:{}, quizScores:{}};
    saveProgress(progress);
    renderProgressPage();
    fcReset();
    renderFlashcard();
  }
});


/* ================= CULTURE : HISTOIRE / FÊTES / FIERTÉS ================= */

const CULTURE = {
  hist: { label:"Histoire", items:[
    {q:"En quelle année l'État bulgare danubien est-il reconnu par Byzance ?", a:"681", n:"Après les combats de 680-681 menés par Asparoukh."},
    {q:"Quel khan fonde l'État bulgare danubien ?", a:"Khan Asparoukh", n:"Аспарух, chef proto-bulgare venu des steppes."},
    {q:"Quelle est la première capitale de l'État bulgare ?", a:"Pliska", n:"Capitale du Premier Empire avant Preslav."},
    {q:"Quelle bataille est la victoire fondatrice d'Asparoukh ?", a:"Ongal (680-681)", n:"Victoire contre l'armée byzantine."},
    {q:"Quel khan participe à la défense de Constantinople en 717-718 ?", a:"Khan Tervel", n:"Les forces bulgares aident à repousser les Omeyyades."},
    {q:"Quel khan écrase l'armée de Nicéphore Ier en 811 ?", a:"Khan Krum", n:"Campagne de Pliska : défaite catastrophique pour Byzance."},
    {q:"Quelles sont les dates du règne de Khan Krum ?", a:"803-814", n:"Grand souverain guerrier et législateur."},
    {q:"Quel souverain christianise officiellement la Bulgarie au IXe siècle ?", a:"Boris Ier", n:"Boris-Mikhaïl accueille ensuite les disciples de Cyrille et Méthode."},
    {q:"Quel tsar règne de 893 à 927 ?", a:"Siméon Ier le Grand", n:"Apogée politique, militaire et culturelle du Premier Empire."},
    {q:"Quelle ville devient le grand centre littéraire de l'Âge d'or ?", a:"Preslav", n:"Immense centre de la culture écrite slave."},
    {q:"Quelle grande victoire Siméon remporte-t-il en 917 ?", a:"Acheloos (917)", n:"Victoire majeure contre l'armée byzantine."},
    {q:"Quel tsar mène la résistance contre Byzance à la fin du Xe siècle ?", a:"Tsar Samuel", n:"Samuil, figure centrale de la résistance."},
    {q:"Quelle victoire bulgare a lieu en 986 ?", a:"Porte de Trajan (986)", n:"Victoire de Samuel contre les Byzantins."},
    {q:"Quelle défaite marque la mémoire bulgare en 1014 ?", a:"Kleidion (1014)", n:"Défaite face à Byzance, grand traumatisme historique."},
    {q:"En quelle année Byzance achève-t-elle la conquête de la Bulgarie ?", a:"1018", n:"Fin du Premier Empire bulgare."},
    {q:"Qui déclenche en 1185 la révolte restaurant l'État bulgare ?", a:"Les frères Asen et Petar", n:"Début du Second Empire bulgare."},
    {q:"Quelle victoire Kaloyan remporte-t-il en 1205 ?", a:"Andrinople (1205)", n:"Victoire contre les forces de l'Empire latin."},
    {q:"Quelle victoire décisive Ivan Asen II remporte-t-il en 1230 ?", a:"Klokotnitsa (1230)", n:"La Bulgarie devient la puissance dominante des Balkans."},
    {q:"Quelle est la capitale du Second Empire bulgare ?", a:"Veliko Tarnovo", n:"Cœur politique et spirituel du royaume."},
    {q:"Quelle forteresse symbolise Veliko Tarnovo ?", a:"Tsarevets", n:"Citadelle des tsars du Second Empire."},
    {q:"Qui écrit l'« Histoire slavo-bulgare » en 1762 ?", a:"Paisius de Hilendar", n:"Паисий Хилендарски, texte fondateur de la Renaissance nationale."},
    {q:"Comment appelle-t-on la Renaissance nationale en bulgare ?", a:"Българско възраждане", n:"Langue, éducation, Église et conscience nationale."},
    {q:"Qui est surnommé « l'Apôtre de la liberté » ?", a:"Vasil Levski", n:"Organisateur du mouvement révolutionnaire clandestin."},
    {q:"Quel poète révolutionnaire meurt en 1876 à 28 ans ?", a:"Hristo Botev", n:"Poète national et combattant."},
    {q:"Quel soulèvement éclate en 1876 ?", a:"L'insurrection d'Avril", n:"Réprimée violemment, elle internationalise la question bulgare."},
    {q:"Quelle femme est la figure emblématique de l'insurrection d'Avril ?", a:"Rayna Knyaginya", n:"Symbole de la participation des femmes au mouvement national."},
    {q:"Quelle date correspond à la Libération de la Bulgarie ?", a:"3 mars 1878", n:"Traité préliminaire de San Stefano."},
    {q:"Quel traité est signé le 3 mars 1878 ?", a:"Le traité de San Stefano", n:"Traité préliminaire mettant fin à la guerre russo-turque."},
    {q:"Quelle date correspond à l'Unification ?", a:"6 septembre 1885", n:"Principauté de Bulgarie + Roumélie orientale."},
    {q:"Quelle date correspond à l'Indépendance complète ?", a:"22 septembre 1908", n:"Proclamation de l'indépendance de la Bulgarie."},
    {q:"Quel col symbolise le courage des combats de 1877 ?", a:"Shipka", n:"Symbole du sacrifice des volontaires bulgares et des forces russes."},
    {q:"Quelle date marque la fin du pouvoir de Todor Zhivkov ?", a:"10 novembre 1989", n:"Début de la transition vers le pluralisme."},
    {q:"En quelle année la Bulgarie adopte-t-elle sa nouvelle Constitution ?", a:"1991", n:"Constitution de la Bulgarie démocratique."},
    {q:"En quelle année la Bulgarie rejoint-elle l'OTAN ?", a:"2004", n:"Intégration euro-atlantique."},
    {q:"En quelle année la Bulgarie rejoint-elle l'Union européenne ?", a:"2007", n:"Adhésion à l'UE."},
  ]},

  fetes: { label:"Fêtes & calendrier", items:[
    {q:"Quelle tradition du Nouvel An se fait avec une branche de cornouiller ?", a:"Le survakane (1er janvier)", n:"La survaknitsa symbolise santé, bonheur et prospérité."},
    {q:"Quelle grande fête orthodoxe tombe le 6 janvier ?", a:"Богоявление / Йордановден (Théophanie)", n:"Une croix est jetée dans l'eau et des hommes plongent pour la récupérer."},
    {q:"Quelle fête précède le Grand Carême ?", a:"Сирни Заговезни (Dimanche du Pardon)", n:"On demande pardon, on allume des feux, on pratique le hamkanie."},
    {q:"Quelle fête populaire tombe le 1er mars ?", a:"Баба Марта (Baba Marta)", n:"Fête de l'arrivée du printemps."},
    {q:"Qu'offre-t-on pour Baba Marta ?", a:"Des martenitsi rouges et blanches", n:"Pour souhaiter santé et printemps."},
    {q:"Quelle est la plus grande fête chrétienne en Bulgarie ?", a:"Великден (Pâques orthodoxes)", n:"Œufs rouges, kozunak, veillée pascale."},
    {q:"Quel est le salut pascal traditionnel ?", a:"Христос воскресе! — Воистина воскресе!", n:"Christ est ressuscité ! — En vérité, il est ressuscité !"},
    {q:"Quel pain sucré prépare-t-on pour Pâques ?", a:"Le kozunak", n:"Brioche pascale traditionnelle."},
    {q:"Quelle fête tombe le 6 mai ?", a:"Гергьовден (Saint-Georges)", n:"Aussi Jour de la bravoure et de l'Armée bulgare."},
    {q:"À quels métiers et saisons Saint Georges est-il associé ?", a:"Les soldats, les bergers et le printemps", n:"Fête à la fois religieuse, militaire et pastorale."},
    {q:"Que célèbre-t-on le 24 mai ?", a:"Cyrille, Méthode, l'alphabet et la culture", n:"Une des fêtes culturelles les plus importantes du pays."},
    {q:"Le cyrillique a-t-il été créé directement par Cyrille et Méthode ?", a:"Non, par leurs disciples", n:"Il est associé au travail ultérieur de leurs disciples, notamment en Bulgarie."},
    {q:"Qui honore-t-on le 2 juin ?", a:"Hristo Botev et les morts pour la liberté", n:"Journée de mémoire nationale."},
    {q:"Que se passe-t-il à midi le 2 juin ?", a:"Les sirènes retentissent, minute de silence", n:"Tout le pays s'arrête pour honorer les morts."},
    {q:"Quelle fête du solstice tombe le 24 juin ?", a:"Еньовден (Saint-Jean)", n:"Soleil, herbes médicinales, rosée et cycle annuel."},
    {q:"Quelle grande fête mariale tombe le 15 août ?", a:"Успение Богородично (Dormition)", n:"Liturgies et pèlerinages."},
    {q:"Quelle fête nationale tombe le 6 septembre ?", a:"Съединение (Unification, 1885)", n:"Principauté de Bulgarie et Roumélie orientale."},
    {q:"Quelle fête nationale tombe le 22 septembre ?", a:"Ден на независимостта (1908)", n:"Proclamation de l'indépendance."},
    {q:"Quelle fête populaire tombe le 26 octobre ?", a:"Димитровден (Saint-Démètre)", n:"Fin du cycle agricole et arrivée de l'hiver."},
    {q:"Que célèbre-t-on le 1er novembre ?", a:"Ден на народните будители (Éveilleurs)", n:"Hommage aux écrivains, enseignants et révolutionnaires."},
    {q:"Quelle fête tombe le 6 décembre ?", a:"Никулден (Saint-Nicolas)", n:"Fête des familles et des pêcheurs."},
    {q:"Quel plat est traditionnel à la Saint-Nicolas ?", a:"Le poisson, surtout la carpe", n:"Plat central du repas familial."},
    {q:"Qu'a de particulier le repas du 24 décembre ?", a:"Repas maigre, nombre impair de plats", n:"Бъдни вечер, veille de Noël."},
    {q:"Quelle fête nationale tombe le 3 mars ?", a:"Libération de la Bulgarie (1878)", n:"Traité préliminaire de San Stefano ; Shipka en est le symbole militaire."},
    {q:"Le 10 novembre 1989 est-il une fête nationale officielle ?", a:"Non, une grande date de mémoire", n:"Contrairement au 3 mars, au 6 septembre et au 22 septembre."},
    {q:"Quelle fête de la vigne et du vin tombe le 1er février (ou le 14) ?", a:"Трифон Зарезан (Trifon Zarezan)", n:"On taille symboliquement les ceps et l'on célèbre le vin."},
    {q:"Qui honore-t-on le 19 février ?", a:"Vassil Levski", n:"Héros révolutionnaire exécuté le 19 février 1873 selon la date commémorative actuelle."},
    {q:"Quels rites ont lieu le samedi de Lazare (Лазаровден) ?", a:"Les rites des lazarki, avec les jeunes filles", n:"Le samedi précédant les Rameaux."},
    {q:"Qu'apporte-t-on à l'église le dimanche des Rameaux (Цветница) ?", a:"Des rameaux de saule", n:"Цветница est aussi une fête importante des prénoms."},
    {q:"Que sont les Кукери (Koukeri) ?", a:"Des groupes masqués, avec de grosses cloches", n:"Ils chassent les mauvais esprits et favorisent fertilité et prospérité ; janvier à mars selon les régions."},
    {q:"Quelle fête tombe le 1er mai ?", a:"Ден на труда (fête du Travail)", n:"Jour férié officiel en Bulgarie."},
    {q:"Quelle fête de l'archange tombe le 8 novembre ?", a:"Архангеловден (Saint-Michel-Archange)", n:"Associée aux traditions familiales et aux fêtes de prénom."},
    {q:"Que célèbre-t-on le 8 décembre ?", a:"Студентски празник (fête des étudiants)", n:"Fête nationale étudiante, très populaire."},
    {q:"Que croit-on de la première personne qui entre dans la maison à Игнажден (20 décembre) ?", a:"Qu'elle peut influencer la chance de la famille pour l'année", n:"Date importante du cycle de Noël."},
    {q:"Quelle fête tombe le 7 janvier ?", a:"Ивановден (Saint-Jean)", n:"Fête religieuse et fête des prénoms très répandue."},
    {q:"Quelle fête honore les sages-femmes et les grands-mères le 8 janvier ?", a:"Бабинден", n:"Tradition populaire liée à la maternité."},
    {q:"Quelle grande fête chrétienne tombe le 25 mars ?", a:"Благовещение (Annonciation)", n:"Aussi associée au retour du printemps."},
    {q:"Quelle fête tombe le 29 juin ?", a:"Петровден (Saint-Pierre et Saint-Paul)", n:"Fête religieuse et populaire, liée au calendrier agricole."},
    {q:"Quelle fête tombe le 20 juillet ?", a:"Илинден (Saint-Élie)", n:"Particulièrement importante dans certaines régions."},
    {q:"Quelle fête populaire tombe le 30 novembre ?", a:"Андреевден (Saint-André)", n:"Associée à la croissance des récoltes et à l'approche de l'hiver."},
    {q:"Quelle fête prolonge le cycle de Noël le 27 décembre ?", a:"Стефановден (Saint-Étienne)", n:"Fête religieuse."},
    {q:"Que fait-on lors du Нестинарство (Strandja) ?", a:"Une danse pieds nus sur des braises ardentes", n:"Rituel lié aux saints Constantin et Hélène, inscrit à l'UNESCO (patrimoine immatériel)."},
    {q:"Comment appelle-t-on les danseurs sur les braises ?", a:"Les nestinari", n:"Ils dansent au son de la musique traditionnelle."},
    {q:"Quelle fête des Koukeri a lieu les 13–14 janvier dans la région de Pernik ?", a:"Сурова (Surova)", n:"Les survakari défilent masqués, avec de grosses cloches, pour chasser les mauvais esprits."},
  ]},

  fierte: { label:"Fiertés ", items:[
    {q:"Quel est le grand saint national bulgare ?", a:"Saint Jean de Rila (Ivan Rilski)", n:"Patron spirituel de la Bulgarie."},
    {q:"Quel monastère est le symbole spirituel du pays ?", a:"Le monastère de Rila", n:"Le plus célèbre monument spirituel et culturel bulgare."},
    {q:"Quels autres monastères faut-il connaître ?", a:"Bachkovo et Troyan", n:"Grands monastères orthodoxes bulgares."},
    {q:"Quelle église médiévale est célèbre pour ses fresques ?", a:"L'église de Boyana", n:"Chef-d'œuvre de la peinture médiévale."},
    {q:"Quelles églises rupestres sont emblématiques ?", a:"Les églises d'Ivanovo", n:"Ensemble rupestre du nord-est du pays."},
    {q:"Quel relief rupestre est un emblème du pays ?", a:"Le Cavalier de Madara", n:"Madara Rider, sculpté dans la falaise."},
    {q:"Quelle ville-musée se trouve sur la mer Noire ?", a:"Nessebar", n:"Ville ancienne au patrimoine exceptionnel."},
    {q:"Quels sont les deux tombeaux thraces les plus célèbres ?", a:"Kazanlak et Sveshtari", n:"Joyaux de l'héritage thrace."},
    {q:"Quel est le trésor thrace le plus célèbre ?", a:"Le trésor de Panagyurishte", n:"Orfèvrerie thrace en or."},
    {q:"Quels disciples sont associés à la diffusion du cyrillique ?", a:"Clément d'Ohrid et Naum", n:"Transmetteurs de la culture littéraire slave."},
    {q:"Quels sont les deux grands centres de la littérature slave médiévale ?", a:"Preslav et Ohrid", n:"Foyers de l'Âge d'or bulgare."},
    {q:"Quel sport est le plus associé aux succès bulgares ?", a:"La lutte (борба)", n:"Discipline reine du sport bulgare."},
    {q:"Qui est le premier champion olympique bulgare (1956) ?", a:"Nikola Stanchev", n:"Champion olympique de lutte."},
    {q:"Quelle lutteuse est une grande championne bulgare ?", a:"Stanka Zlateva", n:"Figure majeure de la lutte féminine."},
    {q:"Qui détient le record du saut en hauteur (2,09 m en 1987) ?", a:"Stefka Kostadinova", n:"Record du monde légendaire."},
    {q:"Quelle athlète est célèbre au 100 m haies ?", a:"Yordanka Donkova", n:"Grande sprinteuse bulgare."},
    {q:"Comment appelle-t-on les danses en chaîne traditionnelles ?", a:"Le horo", n:"Danse collective emblématique."},
    {q:"Comment appelle-t-on les masques rituels traditionnels ?", a:"Les kukeri", n:"Rituels de protection et de fertilité."},
    {q:"Quelle région est célèbre pour ses roses ?", a:"La Vallée des Roses", n:"Production d'huile de rose réputée."},
    {q:"Quel animal est le symbole national de la Bulgarie ?", a:"Le lion", n:"Présent sur les armoiries et les monuments."},
    {q:"Quelles sont les couleurs du drapeau bulgare ?", a:"Blanc, vert, rouge", n:"Tricolore horizontal."},
    {q:"Quel idéologue révolutionnaire marque la Renaissance ?", a:"Georgi Rakovski", n:"Penseur du mouvement national."},
    {q:"Quelle figure incarne l'insurrection d'Avril avec Benkovski ?", a:"Todor Kableshkov", n:"Acteur du soulèvement de 1876."},
    {q:"Quel est le triptyque de la Bulgarie moderne ?", a:"1878 · 1885 · 1908", n:"Libération, Unification, Indépendance."},
  ]},

  cuisine: { label:"Cuisine ", items:[
    {q:"Quelle salade est le plat le plus emblématique de Bulgarie ?", a:"La Shopska salata", n:"Tomates, concombres, poivrons, oignon et sirene râpé dessus."},
    {q:"Qu'est-ce que le sirene ?", a:"Un fromage blanc bulgare", n:"Équivalent local de la feta, à base de lait de vache ou de brebis."},
    {q:"Quel feuilleté au sirene et aux œufs est le petit-déjeuner traditionnel bulgare ?", a:"La banitsa", n:"Pâte filo garnie de sirene et d'œufs battus."},
    {q:"Quelle soupe froide est le plat d'été emblématique de Bulgarie ?", a:"Le tarator", n:"Yaourt, concombre, ail, aneth et noix."},
    {q:"Quelle tartinade de poivrons et tomates se prépare en automne pour l'hiver ?", a:"La lyutenitsa", n:"Faite maison dans presque toutes les familles bulgares."},
    {q:"Quelle est l'eau-de-vie nationale bulgare ?", a:"La rakia", n:"À base de prune ou de raisin, apéritif traditionnel."},
    {q:"Quel duo de viande hachée grillée est le plus commandé au restaurant ?", a:"Le kebapche et le kyufte", n:"Rouleau et boulette de viande épicée grillée au charbon."},
    {q:"Quel saucisson sec plat est une spécialité de Panagyurishte et Troyan ?", a:"La lukanka", n:"Saucisson pressé et épicé."},
    {q:"Quelle viande séchée est une très ancienne technique de conservation bulgare ?", a:"La pastarma", n:"Viande de bœuf (parfois porc), séchée et épicée."},
    {q:"Quelle galette de pommes de terre est une spécialité des Rhodopes ?", a:"Le patatnik", n:"Plat paysan traditionnel de la montagne des Rhodopes."},
    {q:"Quelle soupe de tripes très relevée est réputée pour « réveiller » ?", a:"La shkembe chorba", n:"Ail, vinaigre et piment."},
    {q:"Quel ragoût mijoté se cuisine dans un petit plat en terre cuite appelé gyuvече ?", a:"La kavarma", n:"Viande et légumes mijotés lentement."},
    {q:"En quoi la moussaka bulgare diffère-t-elle de la moussaka grecque ?", a:"Elle est nappée d'une sauce yaourt-œuf", n:"Pommes de terre et viande hachée en couches."},
    {q:"Quel gâteau aux noix et au chocolat est né à Ruse ?", a:"La torta Garash", n:"L'un des gâteaux les plus emblématiques du pays."},
    {q:"Quel beignet frit est un petit-déjeuner populaire du week-end ?", a:"La mekitsa", n:"Servie avec confiture, sirene ou miel."},
    {q:"Quelle brioche tressée est la star de la table de Pâques ?", a:"Le kozunak", n:"Brioche pascale sucrée traditionnelle."},
    {q:"Comment appelle-t-on les légumes marinés conservés en bocaux pour l'hiver ?", a:"La tourchia", n:"Chou, poivrons, carottes lacto-fermentés ou marinés."},
    {q:"Quel plat rapide se compose d'œufs brouillés, tomates, poivrons et sirene ?", a:"Le mish-mash", n:"Plat maison très populaire."},
    {q:"Quel fromage jaune se distingue du sirene et se sert souvent pané ?", a:"Le kashkaval", n:"Fromage jaune traditionnel bulgare."},
    {q:"Quel fromage frais bulgare est proche de la ricotta/cottage cheese ?", a:"L'izvara", n:"Fromage frais léger."},
    {q:"Quelle boisson au yaourt dilué avec eau et sel est omniprésente en été ?", a:"L'ayran", n:"Boisson rafraîchissante à base de kiselo mlyako."},
    {q:"Quelle boisson fermentée à base de céréales, peu alcoolisée, est emblématique des Balkans ?", a:"La boza", n:"Boisson épaisse et céréalière typiquement bulgare."},
    {q:"Quel pain rond et festif est important dans les traditions familiales et religieuses ?", a:"La pitka", n:"Pain traditionnel des grandes occasions."},
    {q:"Quel pain/feuilleté levé au fromage est proche de la banitsa ?", a:"Le tutmanik", n:"Pain fourré au fromage."},
    {q:"Comment appelle-t-on les crêpes traditionnelles bulgares ?", a:"Les katmi", n:"Sorte de pancakes traditionnels."},
    {q:"Quelle soupe de haricots est un plat quotidien extrêmement traditionnel ?", a:"La bob chorba", n:"Soupe paysanne de tous les jours."},
    {q:"Quel saucisson sec fermenté est très important dans la charcuterie bulgare ?", a:"Le sudzhuk", n:"Saucisson sec traditionnel."},
    {q:"Quel jambon de porc séché est une spécialité de la région d'Elena ?", a:"L'elenski but", n:"Charcuterie régionale réputée."},
    {q:"Quel plat emblématique de la région de Bansko mijote plusieurs viandes avec du chou ?", a:"La kapama", n:"Plat régional longuement mijoté."},
    {q:"Comment appelle-t-on les viandes et légumes cuits sur une plaque en métal ou en terre cuite ?", a:"Le sach", n:"Servi brûlant, à même le plat de cuisson."},
    {q:"Quel plat rituel d'abats et de riz d'agneau se prépare traditionnellement à Pâques ?", a:"Le drob sarma", n:"Plat pascal traditionnel."},
    {q:"Quelle pâtisserie frite est imbibée de sirop après la friture ?", a:"Les tulumbi", n:"Douceur frite et sirupeuse."},
    {q:"Quel dessert ottoman à base de pâte très fine et de sirop est partagé dans les Balkans ?", a:"Le kadaif", n:"Héritage culinaire ottoman."},
    {q:"Quelle compote de fruits secs cuits est traditionnelle à Noël ?", a:"L'oshav", n:"Dessert/accompagnement des fêtes de fin d'année."},
    {q:"Quels sont les principaux cépages rouges bulgares ?", a:"Mavrud, Melnik, Rubin, Gamza", n:"Cépages locaux pour les vins rouges."},
    {q:"Quels sont les principaux cépages blancs bulgares ?", a:"Dimyat et Misket", n:"Cépages locaux pour les vins blancs."},
    {q:"Quel spiritueux anisé bulgare est souvent associé à la shopska ou au melon ?", a:"La mastika", n:"Souvent accompagnée de menta (liqueur de menthe)."},
    {q:"Quel plat d'agneau rôti est central pour la fête de la Saint-Georges ?", a:"L'agneshko pecheno", n:"Гергьовден, jour de la bravoure et de l'agneau rôti."},
    {q:"Quelle soupe de lentilles est un grand classique domestique bulgare ?", a:"La leshta chorba", n:"Aux côtés de la bob chorba (haricots)."},
    {q:"Comment appelle-t-on les feuilles de chou farcies de riz et de viande ?", a:"Les zelevi sarmi", n:"Particulièrement importantes en hiver et aux fêtes."},
    {q:"Quelle tartinade d'aubergines et de poivrons grillés à l'ail est très classique ?", a:"Le kyopoolu", n:"Servi en entrée avec de l'huile."},
    {q:"Comment appelle-t-on les poivrons simplement grillés, servis à l'ail et au vinaigre ?", a:"Pecheni chushki", n:"Préparation de légumes très répandue."},
    {q:"Quel plat d'aubergines farcies et mijotées est un héritage ottoman partagé dans les Balkans ?", a:"L'imambayaldu", n:"Aubergines farcies, tradition ottomane."},
    {q:"Quel plat mijote des haricots avec de la saucisse ?", a:"Le bob s nadenitsa", n:"Plat familial très populaire."},
    {q:"Quel plat d'œufs pochés sur yaourt à l'ail, beurre chaud et paprika est très représentatif ?", a:"Les yaytsa po panagyurski", n:"Spécialité de Panagyurishte."},
    {q:"Quel repas du réveillon de Noël compte traditionnellement un nombre impair de plats maigres ?", a:"Le Budni vecher", n:"Haricots, sarmi, poivrons farcis, noix, fruits secs..."},
    {q:"Que trouve-t-on cachés dans la banitsa du Nouvel An ?", a:"Des kasmeti (късмети)", n:"Petits messages/prophéties glissés dans la pâte."},
    {q:"Quelle fête traditionnelle est liée à la taille de la vigne et au vin ?", a:"Trifon Zarezan", n:"Fête viticole bulgare."},
    {q:"Quelle galette de pommes de terre et quel pain fourré sont typiques des Rhodopes ?", a:"Le patatnik et le klin", n:"Spécialités paysannes des Rhodopes."},
    {q:"Quel plat rôti à la broche est une spécialité des Rhodopes ?", a:"Le cheverme", n:"Agneau ou cochon de lait rôti à la broche."},
    {q:"Quelle ville est réputée pour la torta Garash ?", a:"Ruse", n:"Ville d'origine de ce célèbre gâteau."},
  ]},

  monuments: { label:"Monuments ", items:[
    {q:"Quelle est la plus grande cathédrale orthodoxe des Balkans ?", a:"La cathédrale Alexandre-Nevski (Sofia)", n:"Construite en hommage aux soldats russes de la Libération."},
    {q:"Quel est le plus grand et le plus célèbre monastère orthodoxe bulgare ?", a:"Le monastère de Rila", n:"Fondé par Saint Jean de Rila, classé à l'UNESCO."},
    {q:"Quelle forteresse fut le siège du pouvoir du Second Empire bulgare ?", a:"Tsarevets (Veliko Tarnovo)", n:"Citadelle royale et patriarcale."},
    {q:"Quel bas-relief rupestre du haut Moyen Âge est classé à l'UNESCO ?", a:"Le Cavalier de Madara", n:"Sculpté à même une falaise."},
    {q:"Quel monument commémore la guerre de libération de 1877-1878 au col de Shipka ?", a:"Le Monument de la Liberté (Shipka)", n:"Accompagné de la Shipka Memorial Church."},
    {q:"Quel monument communiste en forme de soucoupe domine le pic de Buzludzha ?", a:"Le Monument de Buzludzha (1974-1981)", n:"Abandonné depuis les années 1990."},
    {q:"Quelle petite église est célèbre pour ses fresques médiévales du XIIIe siècle ?", a:"L'église de Boyana (Sofia)", n:"Classée à l'UNESCO."},
    {q:"Quelle vieille ville sur une presqu'île de la mer Noire est classée à l'UNESCO ?", a:"Nessebar", n:"Occupée depuis 3000 ans, nombreuses églises médiévales."},
    {q:"Quel tombeau thrace du IVe siècle av. J.-C. est célèbre pour ses fresques ?", a:"Le tombeau thrace de Kazanlak", n:"Avec celui de Sveshtari, classé à l'UNESCO."},
    {q:"Quelle statue de 11 m domine Plovdiv depuis la colline de Bounardjik ?", a:"Le monument Alyosha", n:"Soldat soviétique de la Seconde Guerre mondiale."},
    {q:"Où se trouve le monument marquant le lieu d'exécution de Vasil Levski ?", a:"En plein centre de Sofia (1873)", n:"L'un des lieux de mémoire les plus visités du pays."},
    {q:"Quel ensemble d'églises rupestres du XIVe siècle est classé à l'UNESCO près de Roussé ?", a:"Les églises rupestres d'Ivanovo", n:"Creusées dans les falaises de la vallée du Roussenski Lom."},
    {q:"Quel tombeau thrace du IIIe siècle av. J.-C. est célèbre pour ses cariatides sculptées ?", a:"Le tombeau de Sveshtari", n:"Classé à l'UNESCO depuis 1985."},
    {q:"Quel grand complexe archéologique rupestre se trouve dans les Rhodopes orientales ?", a:"Perperikon", n:"Site thrace majeur."},
    {q:"Quels monuments antiques se trouvent au cœur de la ville actuelle de Plovdiv ?", a:"Le théâtre romain et le stade romain", n:"Vestiges de la Plovdiv antique."},
    {q:"Quelle grande cité romaine fut fondée sous l'empereur Trajan en Bulgarie ?", a:"Nicopolis ad Istrum", n:"Cité romaine antique."},
    {q:"Quel complexe antique romain se trouve sous le centre-ville de Sofia ?", a:"Serdica", n:"Vestiges romains mis au jour à Sofia."},
    {q:"Quelles sont la première et la deuxième capitales du Premier Empire bulgare ?", a:"Pliska puis Preslav", n:"Centres du pouvoir et de l'Âge d'or médiéval."},
    {q:"Quel monastère, avec Rila et Troyan, compte parmi les trois plus importants du pays ?", a:"Le monastère de Bachkovo", n:"Grand monastère historique bulgare."},
    {q:"Quelle église médiévale de Veliko Tarnovo est liée au couronnement des tsars du Second Empire ?", a:"L'église des Quarante-Martyrs", n:"Église commémorative majeure."},
    {q:"Quelle église a donné son nom à la capitale bulgare ?", a:"L'église Sainte-Sophie (Sofia)", n:"L'une des plus anciennes églises de la ville."},
    {q:"Quelle est la forteresse la mieux conservée de Bulgarie, à Vidin ?", a:"Baba Vida", n:"Forteresse médiévale sur le Danube."},
    {q:"Quelle forteresse se trouve sur la côte de la mer Noire, près de Kavarna ?", a:"Kaliakra", n:"Cap et forteresse emblématiques du littoral."},
    {q:"Quelle ville-musée réunit des centaines de monuments de la Renaissance bulgare ?", a:"Koprivshtitsa", n:"Haut lieu de l'architecture du Възраждане."},
    {q:"Quel village est célèbre pour ses maisons de marchands et sa sculpture sur bois ?", a:"Tryavna", n:"Artisanat traditionnel de la Renaissance bulgare."},
    {q:"Quel village près de Veliko Tarnovo est connu pour ses grandes maisons fortifiées ?", a:"Arbanasi", n:"Village historique de la Renaissance bulgare."},
    {q:"Quelle ville est célèbre pour ses maisons historiques et ses pyramides de grès ?", a:"Melnik", n:"Paysage naturel et architecture traditionnelle réunis."},
    {q:"Quel grand palais culturel du XXe siècle se trouve à Sofia ?", a:"Le NDK (Palais national de la culture)", n:"Exemple majeur d'architecture de fin de période socialiste."},
    {q:"Combien de monuments et positions historiques compte le complexe national de Shipka ?", a:"26", n:"Le Monument de la Liberté en est l'élément principal."},
  ]},

  nosiya: { label:"Носии régionales ", items:[
    {q:"Combien de grandes aires folkloriques (носии) compte la Bulgarie ?", a:"7", n:"Добруджанска, Шопска, Тракийска, Родопска, Пиринска, Странджанска, Северняшка."},
    {q:"Quelle région porte la носия rouge très brodée avec une кърпа jaune à franges de soie ?", a:"La Dobroudja (Добруджанска носия)", n:"Sukman rouge brodé, tablier noir, foulard jaune."},
    {q:"Dans quelle région les hommes portent-ils une кърпа blanche à la place du calpak ?", a:"En Dobroudja", n:"Particularité régionale unique du costume masculin."},
    {q:"Quelle носия féminine est du type « сукман » avec une ceinture à grandes boucles (пафти) ?", a:"La Шопска носия (région de Sofia)", n:"Costume de la région du Choplouk."},
    {q:"Comment appelle-t-on le costume masculin « habits blancs » du Choplouk ?", a:"Белодрешна носия", n:"Par opposition aux costumes « noirs » du reste du pays."},
    {q:"Quelle région a un costume masculin « чернодрешен » (habits noirs) avec elek rouge ou vert ?", a:"La Thrace (Тракийска носия)", n:"Potours noirs à galons, elek brodé, chemise blanche."},
    {q:"Quelle носия féminine peut indiquer le statut marital d'une femme selon ses broderies ?", a:"La носия thrace", n:"Jeune fille, fiancée, mariée ou mère se distinguent par l'ornementation."},
    {q:"Quelle région montagnarde du sud a une носия adaptée au climat, avec un elek foncé richement orné ?", a:"Les Rhodopes (Родопска носия)", n:"Chemise sobre, elek très décoré pour le froid."},
    {q:"Quelle région porte une носия proche du style chopsko, avec kochoulya et saya ?", a:"Le Pirin / région macédonienne (Пиринска носия)", n:"Chants héroïques (юнашки песни) similaires au folklore chopsko."},
    {q:"Quelle région est associée au rite du feu Nestinarstvo et à une носия aux couleurs sombres ?", a:"La Strandja (Странджанска носия)", n:"Danse rituelle sur les braises."},
    {q:"Quelle носия du nord se distingue par sa sobriété, avec deux tabliers portés sur la chemise ?", a:"La носия du Nord (Северняшка носия)", n:"Peu de superpositions, esthétique discrète."},
  ]},
};

/* ---- storage helpers (partagés avec le reste de la page) ---- */
function cuKnownStore(){
  if(!progress.cultureKnown) progress.cultureKnown = {};
  return progress.cultureKnown;
}
function cuQuizStore(){
  if(!progress.cultureQuiz) progress.cultureQuiz = {};
  return progress.cultureQuiz;
}
function cuKey(cat, idx){ return cat + "#" + idx; }

/* ---- state ---- */
const cuChipsEl = document.getElementById("cu-chips");
const cuCardsWrap = document.getElementById("cu-cards-wrap");
const cuQuizBox = document.getElementById("cu-quiz-box");
const cuFlashcardEl = document.getElementById("cu-flashcard");
let cuCat = Object.keys(CULTURE)[0];
let cuOrder = null;      // indices des cartes du tour en cours
let cuFullOrder = null;  // ordre complet du thème (mélangé ou non)
let cuPos = 0;
let cuMissed = new Set();// cartes "Pas encore" pendant ce tour
let cuDone = false;
let cuRetry = false;
let cuFlipped = false;
let cuMode = "cards";
let cuQuestions = [];
let cuQIndex = 0;
let cuScore = 0;
let cuWrong = [];       // items ratés pendant la série en cours
let cuQRetry = false;   // série limitée aux erreurs
let cuQTimer = null;

function cuItems(){ return CULTURE[cuCat].items; }

function cuBuildOrder(shuffled){
  const n = cuItems().length;
  const base = Array.from({length:n}, (_,i)=>i);
  cuFullOrder = shuffled ? shuffle(base) : base;
  cuOrder = cuFullOrder.slice();
  cuPos = 0;
  cuMissed = new Set();
  cuDone = false;
  cuRetry = false;
}

function cuShowEnd(){
  const host = document.getElementById("cu-end");
  buildRoundEnd(host, cuMissed.size, cuFullOrder.length,
    ()=>{
      cuOrder = cuFullOrder.filter(i=>cuMissed.has(i));
      cuPos = 0; cuMissed = new Set(); cuDone = false; cuRetry = true;
      cuRenderCard();
    },
    ()=>{
      cuOrder = cuFullOrder.slice();
      cuPos = 0; cuMissed = new Set(); cuDone = false; cuRetry = false;
      cuRenderCard();
    }
  );
  cuFlashcardEl.style.display = "none";
  document.getElementById("cu-controls").style.display = "none";
  document.getElementById("cu-retry-bar").style.display = "none";
  document.getElementById("cu-shuffle-row").style.display = "none";
  host.style.display = "flex";
  document.getElementById("cu-progress").textContent = "";
}
function cuHideEnd(){
  cuFlashcardEl.style.display = "";
  document.getElementById("cu-controls").style.display = "";
  document.getElementById("cu-retry-bar").style.display = "";
  document.getElementById("cu-shuffle-row").style.display = "";
  document.getElementById("cu-end").style.display = "none";
}
function cuUpdateRetry(){
  const b = document.getElementById("cu-retry");
  const n = cuMissed.size;
  b.disabled = n === 0;
  b.textContent = ` Retravailler mes erreurs (${n})`;
}

function cuRenderChips(){
  cuChipsEl.innerHTML = "";
  Object.entries(CULTURE).forEach(([key, cat])=>{
    const chip = document.createElement("button");
    chip.className = "chip" + (key===cuCat ? " active":"");
    chip.textContent = cat.label;
    chip.addEventListener("click", ()=>{
      cuCat = key;
      cuBuildOrder(false);
      cuRenderChips();
      if(cuMode === "cards") cuRenderCard(); else cuStartQuiz();
    });
    cuChipsEl.appendChild(chip);
  });
}

cuFlashcardEl.addEventListener("click", ()=>{
  cuFlipped = !cuFlipped;
  cuFlashcardEl.classList.toggle("flipped", cuFlipped);
});

function cuRenderCard(){
  const items = cuItems();
  if(!cuFullOrder || cuFullOrder.length !== items.length) cuBuildOrder(false);
  if(cuDone){ cuShowEnd(); return; }
  cuHideEnd();
  const idx = cuOrder[cuPos];
  const it = items[idx];
  document.getElementById("cu-front-word").textContent = it.q;
  document.getElementById("cu-back-word").textContent = it.a;
  document.getElementById("cu-back-sub").textContent = it.n || "";
  cuFlipped = false;
  cuFlashcardEl.classList.remove("flipped");
  const known = cuKnownStore();
  const knownCount = items.filter((_, i)=>known[cuKey(cuCat,i)]).length;
  document.getElementById("cu-progress").textContent =
    `Carte ${cuPos+1} / ${cuOrder.length}${cuRetry ? " (révision des « Pas encore »)" : ""} — ${knownCount}/${items.length} maîtrisées dans ce thème`;
  cuUpdateRetry();
}

function cuMove(step){
  const n = cuOrder.length;
  if(step > 0 && cuPos === n-1){ cuDone = true; cuRenderCard(); return; }
  cuPos = (cuPos + step + n) % n;
  cuRenderCard();
}

document.getElementById("cu-retry").addEventListener("click", ()=>{
  if(!cuMissed.size) return;
  cuOrder = cuFullOrder.filter(i=>cuMissed.has(i));
  cuPos = 0; cuMissed = new Set(); cuDone = false; cuRetry = true;
  cuRenderCard();
});
document.getElementById("cu-next").addEventListener("click", ()=>cuMove(1));
document.getElementById("cu-prev").addEventListener("click", ()=>cuMove(-1));
document.getElementById("cu-shuffle").addEventListener("click", ()=>{
  cuBuildOrder(true);
  cuRenderCard();
});
document.getElementById("cu-know").addEventListener("click", ()=>{
  cuKnownStore()[cuKey(cuCat, cuOrder[cuPos])] = true;
  cuMissed.delete(cuOrder[cuPos]);
  saveProgress(progress);
  cuMove(1);
});
document.getElementById("cu-dontknow").addEventListener("click", ()=>{
  delete cuKnownStore()[cuKey(cuCat, cuOrder[cuPos])];
  cuMissed.add(cuOrder[cuPos]);
  saveProgress(progress);
  cuMove(1);
});

/* ---- quiz culture ---- */
function cuMakeQuestion(correct){
  const items = cuItems();
  const distractors = shuffle(items.filter(i=>i!==correct && i.a !== correct.a)).slice(0,3);
  const options = shuffle([correct, ...distractors]);
  return { item: correct, q: correct.q, correct: correct.a, note: correct.n || "", options: options.map(o=>o.a) };
}
function cuBuildQuestions(){
  const items = cuItems();
  const pool = shuffle(items).slice(0, Math.min(10, items.length));
  return pool.map(cuMakeQuestion);
}

function cuStartQuiz(){
  clearTimeout(cuQTimer);
  cuQuestions = cuBuildQuestions();
  cuQIndex = 0;
  cuScore = 0;
  cuWrong = [];
  cuQRetry = false;
  cuRenderQuestion();
}
/* Nouvelle série avec uniquement les questions ratées jusqu'ici */
function cuStartRetryQuiz(){
  if(!cuWrong.length) return;
  clearTimeout(cuQTimer);
  cuQuestions = shuffle(cuWrong).map(cuMakeQuestion);
  cuQIndex = 0;
  cuScore = 0;
  cuWrong = [];
  cuQRetry = true;
  cuRenderQuestion();
}

function cuRenderQuestion(){
  if(cuQIndex >= cuQuestions.length){ cuRenderResult(); return; }
  const q = cuQuestions[cuQIndex];
  cuQuizBox.innerHTML = `
    <div class="quiz-progress">Question ${cuQIndex+1} / ${cuQuestions.length} — ${CULTURE[cuCat].label}${cuQRetry ? " (révision des erreurs)" : ""}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options" id="cu-quiz-options"></div>
    <div class="progress-label" id="cu-quiz-note"></div>
    <div class="retry-bar"><button type="button" class="action retry-btn" id="cu-quiz-retry-now"></button></div>
  `;
  const cuRetryNow = document.getElementById("cu-quiz-retry-now");
  const cuUpdRetryNow = ()=>{
    cuRetryNow.disabled = cuWrong.length === 0;
    cuRetryNow.textContent = ` Retravailler mes erreurs (${cuWrong.length})`;
  };
  cuUpdRetryNow();
  cuRetryNow.addEventListener("click", cuStartRetryQuiz);
  const optionsEl = document.getElementById("cu-quiz-options");
  q.options.forEach(opt=>{
    const b = document.createElement("button");
    b.className = "opt-btn";
    b.textContent = opt;
    b.addEventListener("click", ()=>{
      const buttons = optionsEl.querySelectorAll(".opt-btn");
      buttons.forEach(bb=>bb.disabled = true);
      if(opt === q.correct){
        b.classList.add("correct");
        cuScore++;
      } else {
        b.classList.add("incorrect");
        buttons.forEach(bb=>{ if(bb.textContent===q.correct) bb.classList.add("correct"); });
        if(!cuWrong.includes(q.item)) cuWrong.push(q.item);
        cuUpdRetryNow();
      }
      if(q.note) document.getElementById("cu-quiz-note").textContent = " " + q.note;
      cuQTimer = setTimeout(()=>{ cuQIndex++; cuRenderQuestion(); }, q.note ? 1600 : 800);
    });
    optionsEl.appendChild(b);
  });
}

function cuRenderResult(){
  const total = cuQuestions.length;
  const store = cuQuizStore();
  const best = store[cuCat] || 0;
  if(!cuQRetry && cuScore > best){ store[cuCat] = cuScore; saveProgress(progress); }
  cuQuizBox.innerHTML = `
    <div class="quiz-result">
      <div class="score">${cuScore} / ${total}</div>
      ${cuQRetry ? "<p>Série ciblée sur tes erreurs.</p>" : `<p>Meilleur score dans ce thème : ${Math.max(cuScore,best)} / ${total}</p>`}
      ${cuWrong.length ? `<button class="action retry-btn" id="cu-quiz-retry-end" style="margin-right:.5rem;"> Retravailler mes erreurs (${cuWrong.length})</button>` : ""}
      <button class="action primary" id="cu-quiz-restart">Recommencer ce thème</button>
    </div>
  `;
  document.getElementById("cu-quiz-restart").addEventListener("click", cuStartQuiz);
  const cuRetryEnd = document.getElementById("cu-quiz-retry-end");
  if(cuRetryEnd) cuRetryEnd.addEventListener("click", cuStartRetryQuiz);
}

/* ---- modes ---- */
function cuSetMode(mode){
  cuMode = mode;
  const cardsBtn = document.getElementById("cu-mode-cards");
  const quizBtn = document.getElementById("cu-mode-quiz");
  const isCards = mode === "cards";
  cardsBtn.className = "action " + (isCards ? "primary" : "ghost");
  quizBtn.className = "action " + (isCards ? "ghost" : "primary");
  cuCardsWrap.style.display = isCards ? "flex" : "none";
  cuQuizBox.style.display = isCards ? "none" : "block";
  if(isCards) cuRenderCard(); else cuStartQuiz();
}
document.getElementById("cu-mode-cards").addEventListener("click", ()=>cuSetMode("cards"));
document.getElementById("cu-mode-quiz").addEventListener("click", ()=>cuSetMode("quiz"));

/* ---- raccourcis depuis Histoire / Fêtes / Fiertés ---- */
document.querySelectorAll(".cu-jump").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    cuCat = btn.dataset.cat;
    cuBuildOrder(false);
    cuRenderChips();
    cuSetMode(btn.dataset.mode);
    switchNavTo("culture");
  });
});

cuRenderChips();
cuBuildOrder(false);
cuSetMode("cards");

/* ---- progression culture ---- */
function renderCultureProgress(){
  const host = document.getElementById("progress-culture");
  if(!host) return;
  host.innerHTML = "";
  const known = cuKnownStore();
  const quiz = cuQuizStore();
  Object.entries(CULTURE).forEach(([key, cat])=>{
    const total = cat.items.length;
    const knownCount = cat.items.filter((_,i)=>known[cuKey(key,i)]).length;
    const pct = total ? Math.round((knownCount/total)*100) : 0;
    const qTotal = Math.min(10, total);
    const qScore = quiz[key] || 0;
    const qPct = qTotal ? Math.round((qScore/qTotal)*100) : 0;
    const row = document.createElement("div");
    row.className = "prog-row";
    row.innerHTML = `
      <div class="lbl">${cat.label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="num">${knownCount}/${total}</div>
    `;
    host.appendChild(row);
    const row2 = document.createElement("div");
    row2.className = "prog-row";
    row2.innerHTML = `
      <div class="lbl">${cat.label} — quiz</div>
      <div class="bar-track"><div class="bar-fill" style="width:${qPct}%; background:var(--gold);"></div></div>
      <div class="num">${qScore}/${qTotal}</div>
    `;
    host.appendChild(row2);
  });
}

document.getElementById("reset-all").addEventListener("click", ()=>{
  setTimeout(()=>{ renderCultureProgress(); cuRenderCard(); }, 0);
});


/* ---------------- THÈME SOMBRE ---------------- */
(function(){
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  function apply(t){
    root.setAttribute('data-theme', t);
    btn.setAttribute('aria-label', t === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
    btn.title = t === 'dark' ? 'Thème clair' : 'Thème sombre';
  }
  apply(root.getAttribute('data-theme') || 'light');
  btn.addEventListener('click', function(){
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try{ localStorage.setItem('bg_theme', next); }catch(e){}
  });
})();

/* ---------------- PRONONCIATION : lecture audio ---------------- */
(function(){
  const synth = window.speechSynthesis;
  let bgVoice = null;
  function pickVoice(){
    if(!synth) return;
    bgVoice = synth.getVoices().find(x=>/^bg/i.test(x.lang)) || null;
  }
  if(synth){ pickVoice(); synth.onvoiceschanged = pickVoice; }
  const sec = document.getElementById("sec-pronunciation");
  if(!sec) return;

  let toast = document.createElement("div");
  toast.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#232B3D;color:#fff;padding:.6rem 1rem;border-radius:8px;font-size:.9rem;z-index:9999;display:none;max-width:90%;text-align:center";
  document.body.appendChild(toast);
  let toastT;
  function say(msg){ toast.textContent = msg; toast.style.display="block"; clearTimeout(toastT); toastT=setTimeout(()=>toast.style.display="none",4000); }

  let audio = null;
  function playOnline(text, el){
    // Repli : voix bulgare en ligne (nécessite une connexion internet)
    if(audio){ audio.pause(); }
    audio = new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=bg&q=" + encodeURIComponent(text));
    el.classList.add("playing");
    audio.onended = ()=>el.classList.remove("playing");
    audio.onerror = ()=>{ el.classList.remove("playing"); say("Audio indisponible : installe une voix bulgare dans ton système ou vérifie ta connexion."); };
    audio.play().catch(()=>{ el.classList.remove("playing"); say("Audio bloqué ou indisponible (connexion ?)."); });
  }

  function speak(el){
    const text = el.dataset.say;
    if(!text) return;
    if(!bgVoice) pickVoice();
    if(synth && bgVoice){
      synth.cancel();
      setTimeout(()=>{
        const u = new SpeechSynthesisUtterance(text);
        u.lang = bgVoice.lang; u.voice = bgVoice; u.rate = 0.8;
        u.onstart = ()=>el.classList.add("playing");
        u.onend = u.onerror = ()=>el.classList.remove("playing");
        synth.speak(u);
      }, 60);
    } else {
      playOnline(text, el);
    }
  }
  sec.addEventListener("click", e=>{
    const el = e.target.closest(".say");
    if(el) speak(el);
  });
  sec.addEventListener("keydown", e=>{
    if((e.key==="Enter"||e.key===" ") && e.target.classList.contains("say")){ e.preventDefault(); speak(e.target); }
  });
  sec.querySelectorAll(".say").forEach(el=>{
    el.setAttribute("role","button"); el.setAttribute("tabindex","0");
    el.setAttribute("aria-label","Écouter : "+(el.dataset.say||""));
  });
})();

/* ---------------- FLASHCARDS : bouton « écouter la prononciation » ---------------- */
(function(){
  const btn = document.getElementById("fc-say");
  const wordEl = document.getElementById("fc-back-word");
  if(!btn || !wordEl) return;
  const synth = window.speechSynthesis;
  let bgVoice = null;
  function pickVoice(){
    if(!synth) return;
    bgVoice = synth.getVoices().find(x=>/^bg/i.test(x.lang)) || null;
  }
  if(synth){ pickVoice(); synth.addEventListener("voiceschanged", pickVoice); }

  const toast = document.createElement("div");
  toast.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#232B3D;color:#fff;padding:.6rem 1rem;border-radius:8px;font-size:.9rem;z-index:9999;display:none;max-width:90%;text-align:center";
  document.body.appendChild(toast);
  let toastT;
  function say(msg){ toast.textContent = msg; toast.style.display = "block"; clearTimeout(toastT); toastT = setTimeout(()=>toast.style.display = "none", 4000); }

  /* Texte à lire : mot bulgare sans accents toniques, variantes « / » séparées par une pause */
  function textToSpeak(){
    return (wordEl.textContent || "")
      .replace(/[\u0300\u0301]/g, "")
      .replace(/\s*\/\s*/g, ", ")
      .trim();
  }

  let audio = null;
  function playOnline(text){
    if(audio) audio.pause();
    audio = new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=bg&q=" + encodeURIComponent(text));
    btn.classList.add("playing");
    audio.onended = ()=>btn.classList.remove("playing");
    audio.onerror = ()=>{ btn.classList.remove("playing"); say("Audio indisponible : installe une voix bulgare dans ton système ou vérifie ta connexion."); };
    audio.play().catch(()=>{ btn.classList.remove("playing"); say("Audio bloqué ou indisponible (connexion ?)."); });
  }

  function speak(){
    const text = textToSpeak();
    if(!text || text === "—") return;
    if(!bgVoice) pickVoice();
    if(synth && bgVoice){
      synth.cancel();
      setTimeout(()=>{
        const u = new SpeechSynthesisUtterance(text);
        u.lang = bgVoice.lang; u.voice = bgVoice; u.rate = 0.8;
        u.onstart = ()=>btn.classList.add("playing");
        u.onend = u.onerror = ()=>btn.classList.remove("playing");
        synth.speak(u);
      }, 60);
    } else {
      playOnline(text);
    }
  }

  /* stopPropagation : cliquer sur  ne doit pas retourner la carte */
  btn.addEventListener("click", e=>{ e.stopPropagation(); speak(); });
  btn.addEventListener("keydown", e=>e.stopPropagation());
})();
/* ---------------- NOTRE PÈRE : bouton « écouter la prononciation » ---------------- */
(function(){
  const btn = document.getElementById("np-say");
  const box = document.getElementById("np-text");
  if(!btn || !box) return;
  const synth = window.speechSynthesis;
  let bgVoice = null;
  function pickVoice(){ if(synth) bgVoice = synth.getVoices().find(x=>/^bg/i.test(x.lang)) || null; }
  if(synth){ pickVoice(); synth.addEventListener("voiceschanged", pickVoice); }
  const text = ()=>Array.from(box.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join(" ").replace(/\s+/g," ").trim();
  let audio = null;
  function playOnline(t){
    /* l'API en ligne limite la longueur : lecture par phrases */
    const parts = t.match(/[^.;!]+[.;!]?/g).map(x=>x.trim()).filter(Boolean);
    let i = 0;
    btn.classList.add("playing");
    const next = ()=>{
      if(i >= parts.length){ btn.classList.remove("playing"); return; }
      audio = new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=bg&q=" + encodeURIComponent(parts[i++]));
      audio.onended = next;
      audio.onerror = ()=>btn.classList.remove("playing");
      audio.play().catch(()=>btn.classList.remove("playing"));
    };
    next();
  }
  btn.addEventListener("click", ()=>{
    if(audio) audio.pause();
    const t = text();
    if(!t) return;
    if(!bgVoice) pickVoice();
    if(synth && bgVoice){
      synth.cancel();
      setTimeout(()=>{
        const u = new SpeechSynthesisUtterance(t);
        u.lang = bgVoice.lang; u.voice = bgVoice; u.rate = 0.85;
        u.onstart = ()=>btn.classList.add("playing");
        u.onend = u.onerror = ()=>btn.classList.remove("playing");
        synth.speak(u);
      }, 60);
    } else playOnline(t);
  });
})();

/* ================= CONJUGAISON : données + fiches + entraînement ================= */
(function(){
  "use strict";

  /* ---------- Données ---------- */
  const PERS = [
    {bg:"аз", fr:"je", short:"аз"},
    {bg:"ти", fr:"tu", short:"ти"},
    {bg:"той / тя / то", fr:"il / elle", short:"той/тя/то"},
    {bg:"ние", fr:"nous", short:"ние"},
    {bg:"вие", fr:"vous", short:"вие"},
    {bg:"те", fr:"ils / elles", short:"те"}
  ];
  const PERS_IMP = [
    {bg:"ти", fr:"tu", short:"ти"},
    {bg:"вие", fr:"vous", short:"вие"}
  ];
  const TENSES = {
    pres:{label:"Présent", low:"présent"},
    past:{label:"Passé", low:"passé"},
    fut :{label:"Futur", low:"futur"},
    imp :{label:"Impératif", low:"impératif"}
  };
  const T_ORDER = ["pres","past","fut","imp"];
  const GROUPS = {
    e:{label:"1re conjugaison (-е)"},
    i:{label:"2e conjugaison (-и)"},
    a:{label:"3e conjugaison (-а)"},
    irr:{label:"Irréguliers"}
  };

  const VERBS = [
    {id:"sam", bg:"съм", fr:"être", grp:"irr",
      pres:["съм","си","е","сме","сте","са"],
      past:["бях","беше","беше","бяхме","бяхте","бяха"],
      fut:["ще бъда","ще бъдеш","ще бъде","ще бъдем","ще бъдете","ще бъдат"],
      imp:["бъди","бъдете"],
      pastKind:"imparfait / aoriste (formes identiques)",
      tip:"« съм » ne commence jamais une phrase (Уморен съм). Au futur, on utilise бъда."},
    {id:"imam", bg:"имам", fr:"avoir", grp:"a",
      pres:["имам","имаш","има","имаме","имате","имат"],
      past:["имах","имаше","имаше","имахме","имахте","имаха"],
      imp:["имай","имайте"],
      pastKind:"imparfait",
      tip:"Négation irrégulière : нямам, нямаш, няма, нямаме, нямате, нямат."},
    {id:"cheta", bg:"чета", fr:"lire", grp:"e",
      pres:["чета","четеш","чете","четем","четете","четат"],
      past:["четох","чете","чете","четохме","четохте","четоха"],
      imp:["чети","четете"],
      pastKind:"aoriste",
      tip:"1re conjugaison : radical + -а, -еш, -е, -ем, -ете, -ат. Attention : « чете » = il lit ET tu/il as/a lu."},
    {id:"govorya", bg:"говоря", fr:"parler", grp:"i",
      pres:["говоря","говориш","говори","говорим","говорите","говорят"],
      past:["говорих","говори","говори","говорихме","говорихте","говориха"],
      imp:["говори","говорете"],
      pastKind:"aoriste",
      tip:"2e conjugaison : -я, -иш, -и, -им, -ите, -ят. Impératif pluriel en -ете : говорете."},
    {id:"iskam", bg:"искам", fr:"vouloir", grp:"a",
      pres:["искам","искаш","иска","искаме","искате","искат"],
      past:["исках","искаше","искаше","искахме","искахте","искаха"],
      pastKind:"imparfait",
      tip:"3e conjugaison. Souvent suivi de да + présent : Искам да чета. (L'aoriste иска remplace искаше aux 2e/3e pers. du singulier.)"},
    {id:"rabotya", bg:"работя", fr:"travailler", grp:"i",
      pres:["работя","работиш","работи","работим","работите","работят"],
      past:["работих","работи","работи","работихме","работихте","работиха"],
      imp:["работи","работете"],
      pastKind:"aoriste",
      tip:"Modèle du passé en -их : работих, работи, работи, работихме, работихте, работиха."},
    {id:"zhiveya", bg:"живея", fr:"habiter, vivre", grp:"e",
      pres:["живея","живееш","живее","живеем","живеете","живеят"],
      past:["живях","живя","живя","живяхме","живяхте","живяха"],
      imp:["живей","живейте"],
      pastKind:"aoriste",
      tip:"Le -е- du radical se double : живееш, живее. Au passé, е devient я : живях."},
    {id:"piya", bg:"пия", fr:"boire", grp:"e",
      pres:["пия","пиеш","пие","пием","пиете","пият"],
      past:["пих","пи","пи","пихме","пихте","пиха"],
      imp:["пий","пийте"],
      pastKind:"aoriste",
      tip:"Verbe court : passé très réduit (пих, пи, пи…) et impératif пий / пийте."},
    {id:"yam", bg:"ям", fr:"manger", grp:"irr",
      pres:["ям","ядеш","яде","ядем","ядете","ядат"],
      past:["ядох","яде","яде","ядохме","ядохте","ядоха"],
      imp:["яж","яжте"],
      pastKind:"aoriste",
      tip:"Irrégulier : le radical devient яд- sauf à la 1re personne (ям). Impératif : яж / яжте."},
    {id:"znam", bg:"знам", fr:"savoir, connaître", grp:"irr",
      pres:["знам","знаеш","знае","знаем","знаете","знаят"],
      past:["знаех","знаеше","знаеше","знаехме","знаехте","знаеха"],
      imp:["знай","знайте"],
      pastKind:"imparfait",
      tip:"Seule la 1re personne finit en -ам ; ensuite : знаеш, знае, знаем, знаете, знаят."},
    {id:"moga", bg:"мога", fr:"pouvoir", grp:"irr",
      pres:["мога","можеш","може","можем","можете","могат"],
      past:["можах","можа","можа","можахме","можахте","можаха"],
      pastKind:"aoriste",
      tip:"Alternance г → ж : мога, можеш, може, можем, можете, mais могат. Toujours suivi de да + présent."},
    {id:"otivam", bg:"отивам", fr:"aller", grp:"a",
      pres:["отивам","отиваш","отива","отиваме","отивате","отиват"],
      past:["отидох","отиде","отиде","отидохме","отидохте","отидоха"],
      imp:["отивай","отивайте"],
      pastKind:"aoriste de отида (aller, une fois)",
      tip:"Pour une action terminée, on emploie отида : отидох, отиде… L'habitude se dit ходя."},
    {id:"ucha", bg:"уча", fr:"apprendre, étudier", grp:"i",
      pres:["уча","учиш","учи","учим","учите","учат"],
      past:["учих","учи","учи","учихме","учихте","учиха"],
      imp:["учи","учете"],
      pastKind:"aoriste",
      tip:"« Apprendre à » se dit уча се да : Уча се да говоря български."},
    {id:"pravya", bg:"правя", fr:"faire", grp:"i",
      pres:["правя","правиш","прави","правим","правите","правят"],
      past:["правих","прави","прави","правихме","правихте","правиха"],
      imp:["прави","правете"],
      pastKind:"aoriste",
      tip:"Question de base : Какво правиш ? (Que fais-tu ?) / Какво правите ? (vous)."}
  ];
  VERBS.forEach(v=>{
    if(!v.fut) v.fut = v.pres.map(f=>"ще "+f);
  });
  const VBY = {}; VERBS.forEach(v=>VBY[v.id]=v);

  /* Phrases à trous : [verbe, temps, index personne, phrase avec ___, traduction] */
  const SENT = [
    ["govorya","pres",0,"Аз ___ български.","Je parle bulgare."],
    ["govorya","pres",4,"Вие ___ френски.","Vous parlez français."],
    ["govorya","imp",0,"___ по-бавно!","Parle plus lentement !"],
    ["rabotya","pres",3,"Ние ___ в Париж.","Nous travaillons à Paris."],
    ["rabotya","past",0,"Вчера аз ___ цял ден.","Hier, j'ai travaillé toute la journée."],
    ["rabotya","fut",2,"Утре той ___ в офиса.","Demain, il travaillera au bureau."],
    ["cheta","pres",1,"Ти ___ книга.","Tu lis un livre."],
    ["cheta","past",0,"Вчера аз ___ книга.","Hier, j'ai lu un livre."],
    ["cheta","fut",5,"Утре те ___ вестник.","Demain, ils liront le journal."],
    ["cheta","imp",1,"___ внимателно!","Lisez attentivement !"],
    ["iskam","pres",0,"Аз ___ кафе.","Je veux un café."],
    ["iskam","pres",5,"Те ___ вода.","Ils veulent de l'eau."],
    ["iskam","past",0,"Вчера аз ___ да говоря с теб.","Hier, je voulais te parler."],
    ["piya","pres",3,"Ние ___ чай.","Nous buvons du thé."],
    ["piya","past",0,"Вчера аз ___ кафе.","Hier, j'ai bu un café."],
    ["piya","fut",4,"Утре вие ___ вино.","Demain, vous boirez du vin."],
    ["piya","imp",0,"___ вода!","Bois de l'eau !"],
    ["yam","pres",2,"Той ___ хляб.","Il mange du pain."],
    ["yam","past",0,"Вчера аз ___ пица.","Hier, j'ai mangé une pizza."],
    ["yam","fut",3,"Довечера ние ___ у дома.","Ce soir, nous mangerons à la maison."],
    ["sam","pres",2,"Той ___ французин.","Il est français."],
    ["sam","pres",3,"Ние ___ приятели.","Nous sommes amis."],
    ["sam","pres",4,"Вие ___ от Франция.","Vous êtes de France."],
    ["sam","past",0,"Вчера аз ___ на работа.","Hier, j'étais au travail."],
    ["sam","past",5,"Те ___ в София миналата седмица.","Ils étaient à Sofia la semaine dernière."],
    ["sam","fut",0,"Утре аз ___ в Пловдив.","Demain, je serai à Plovdiv."],
    ["imam","pres",0,"Аз ___ брат.","J'ai un frère."],
    ["imam","pres",1,"Ти ___ кола.","Tu as une voiture."],
    ["imam","past",3,"Миналата година ние ___ куче.","L'année dernière, nous avions un chien."],
    ["znam","pres",0,"Аз ___ отговора.","Je connais la réponse."],
    ["znam","pres",5,"Те ___ български.","Ils savent le bulgare."],
    ["moga","pres",0,"Аз ___ да плувам.","Je sais nager."],
    ["moga","pres",3,"Ние ___ да дойдем утре.","Nous pouvons venir demain."],
    ["zhiveya","pres",0,"Аз ___ във Франция.","J'habite en France."],
    ["zhiveya","pres",5,"Те ___ в София.","Ils habitent à Sofia."],
    ["zhiveya","past",0,"Преди аз ___ в Лион.","Avant, j'habitais à Lyon."],
    ["otivam","pres",0,"Аз ___ на работа.","Je vais au travail."],
    ["otivam","pres",3,"Ние ___ на пазар.","Nous allons au marché."],
    ["otivam","past",0,"Вчера аз ___ на кино.","Hier, je suis allé au cinéma."],
    ["ucha","pres",0,"Аз ___ български.","J'apprends le bulgare."],
    ["ucha","past",0,"Вчера аз ___ цял час.","Hier, j'ai étudié une heure entière."],
    ["pravya","pres",4,"Какво ___ вие?","Que faites-vous ?"],
    ["pravya","pres",1,"Какво ___ ти?","Que fais-tu ?"],
    ["pravya","past",0,"Вчера аз ___ торта.","Hier, j'ai fait un gâteau."]
  ].map(s=>({v:s[0], t:s[1], pi:s[2], text:s[3], fr:s[4]}));

  const MODES = {
    choice:{icon:"", name:"Choisir la forme", desc:"Une personne, un temps : trouve la bonne forme parmi 4."},
    type  :{icon:"", name:"Écrire la forme", desc:"Tape la forme conjuguée (clavier cyrillique fourni)."},
    id    :{icon:"", name:"Reconnaître", desc:"On te donne une forme : retrouve le verbe, le temps et la personne."},
    gap   :{icon:"", name:"Phrases à trous", desc:"Complète des phrases en contexte, avec la traduction."},
    table :{icon:"", name:"Tableau à remplir", desc:"Conjugue toutes les personnes d'un verbe d'un coup."},
    mix   :{icon:"", name:"Défi mixte", desc:"Un mélange de tous les exercices (hors tableaux)."}
  };
  const MODE_ORDER = ["choice","type","id","gap","table","mix"];

  /* ---------- Utilitaires ---------- */
  const $ = id => document.getElementById(id);
  const rnd = n => Math.floor(Math.random()*n);
  function sh(a){ const b=a.slice(); for(let i=b.length-1;i>0;i--){ const j=rnd(i+1); [b[i],b[j]]=[b[j],b[i]]; } return b; }
  function uniq(a){ return Array.from(new Set(a)); }
  const TR = {а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sht",ъ:"a",ь:"y",ю:"yu",я:"ya"};
  function tr(s){ return s.toLowerCase().split("").map(c=>TR[c]!==undefined?TR[c]:c).join(""); }
  function norm(s){
    return String(s||"").normalize("NFD").replace(/[\u0300\u0301]/g,"").normalize("NFC")
      .toLowerCase().replace(/[.,!?;:«»"]/g,"").replace(/\s+/g," ").trim();
  }
  function persOf(tense){ return tense==="imp" ? PERS_IMP : PERS; }
  function forms(v,t){ return v[t]; }
  function hasT(v,t){ return !!v[t]; }
  function esc(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

  function store(){
    if(!progress.conj) progress.conj = {};
    const c = progress.conj;
    if(!c.best) c.best = {};
    if(!c.tense) c.tense = {};
    if(!c.verb) c.verb = {};
    return c;
  }
  function record(vid, tense, ok, ko){
    const c = store();
    (c.tense[tense] = c.tense[tense] || {ok:0,ko:0});
    (c.verb[vid] = c.verb[vid] || {ok:0,ko:0});
    c.tense[tense].ok += ok; c.tense[tense].ko += ko;
    c.verb[vid].ok += ok; c.verb[vid].ko += ko;
  }
  function weakVerbs(){
    const c = store();
    return VERBS.filter(v=>{
      const s = c.verb[v.id];
      if(!s || (s.ok+s.ko)<1) return false;
      return s.ko>0 && s.ok/(s.ok+s.ko) < 0.8;
    }).map(v=>v.id);
  }

  /* ---------- Onglets ---------- */
  const paneF = $("cj-pane-fiches"), paneT = $("cj-pane-train"), paneA = $("cj-pane-aspect");
  function showTab(name){
    document.querySelectorAll(".cj-tab").forEach(b=>b.classList.toggle("active", b.dataset.cj===name));
    paneF.style.display = name==="fiches" ? "block" : "none";
    paneT.style.display = name==="train" ? "block" : "none";
    paneA.style.display = name==="aspect" ? "block" : "none";
    if(name==="train" && !sess) renderSetup();
  }
  document.querySelectorAll(".cj-tab").forEach(b=>b.addEventListener("click", ()=>showTab(b.dataset.cj)));

  /* ---------- Fiches ---------- */
  let ficheId = VERBS[3].id;
  const vchips = $("cj-vchips");
  function renderVChips(){
    let html = "";
    Object.keys(GROUPS).forEach(g=>{
      const list = VERBS.filter(v=>v.grp===g);
      if(!list.length) return;
      html += `<div class="cj-group-title">${GROUPS[g].label}</div><div class="cj-chipline">` +
        list.map(v=>`<button type="button" class="chip${v.id===ficheId?" active":""}" data-v="${v.id}">${v.bg} <small style="opacity:.75">· ${v.fr.split(",")[0]}</small></button>`).join("") + `</div>`;
    });
    vchips.innerHTML = html;
    vchips.querySelectorAll("[data-v]").forEach(b=>b.addEventListener("click", ()=>{ ficheId=b.dataset.v; renderVChips(); renderFiche(); }));
  }
  function cell(f){ return `${f}<span class="cj-tr">${tr(f)}</span>`; }
  function renderFiche(){
    const v = VBY[ficheId];
    let rows = "";
    for(let i=0;i<6;i++){
      rows += `<tr><td class="p">${PERS[i].bg} <small>${PERS[i].fr}</small></td><td class="f">${cell(v.pres[i])}</td><td class="f">${cell(v.past[i])}</td><td class="f">${cell(v.fut[i])}</td></tr>`;
    }
    const imp = v.imp ? `<div class="tip"><b>Impératif</b> — ти : <span class="bg-cell">${v.imp[0]}</span> <span class="cj-tr" style="display:inline">(${tr(v.imp[0])})</span> · вие : <span class="bg-cell">${v.imp[1]}</span> <span class="cj-tr" style="display:inline">(${tr(v.imp[1])})</span></div>` : "";
    $("cj-fiche").innerHTML = `
      <div class="cj-head">
        <span class="big">${v.bg}</span><span class="fr">${v.fr}</span>
        <span class="cj-badge">${GROUPS[v.grp].label}</span>
        <span class="cj-badge gold">passé : ${v.pastKind}</span>
      </div>
      <div class="tbl-scroll"><table class="gtable cj-table">
        <tr><th></th><th>Présent</th><th>Passé</th><th>Futur</th></tr>${rows}
      </table></div>
      ${imp}
      <div class="tip"> ${v.tip}</div>
      <div class="cj-cta">
        <button type="button" class="action primary" id="cj-train-this"> S'entraîner sur ce verbe</button>
      </div>`;
    $("cj-train-this").addEventListener("click", ()=>{
      cfg.verbs = new Set([v.id]);
      showTab("train"); sess = null; renderSetup();
    });
  }
  $("cj-tr-toggle").addEventListener("change", e=>{
    $("sec-conjugation").classList.toggle("cj-noTr", !e.target.checked);
  });

  /* ---------- Réglages d'entraînement ---------- */
  const cfg = { mode:"choice", tenses:new Set(["pres","past"]), verbs:new Set(VERBS.map(v=>v.id)), len:12, weak:false };
  let sess = null;   // session en cours
  let lastInput = null;
  const stage = $("cj-stage");

  function setupPoolCount(){
    const ids = cfg.weak ? weakVerbs() : Array.from(cfg.verbs);
    return VERBS.filter(v=>ids.includes(v.id) && Array.from(cfg.tenses).some(t=>hasT(v,t))).length;
  }

  function renderSetup(){
    sess = null;
    const weak = weakVerbs();
    const vchipHTML = VERBS.map(v=>`<button type="button" class="chip${cfg.verbs.has(v.id)?" active":""}" data-vsel="${v.id}">${v.bg}</button>`).join("");
    stage.innerHTML = `
      <div class="cj-card">
        <div class="cj-label">1 · Type d'exercice</div>
        <div class="cj-modes">${MODE_ORDER.map(m=>`<button type="button" class="cj-mode${cfg.mode===m?" active":""}" data-mode="${m}"><b>${MODES[m].icon} ${MODES[m].name}</b><span>${MODES[m].desc}</span></button>`).join("")}</div>

        <div class="cj-label">2 · Temps</div>
        <div class="cj-chipline" id="cj-tsel">${T_ORDER.map(t=>`<button type="button" class="chip${cfg.tenses.has(t)?" active":""}" data-tsel="${t}">${TENSES[t].label}</button>`).join("")}</div>

        <div class="cj-label">3 · Verbes</div>
        <div class="cj-chipline" style="margin-bottom:.5rem;">
          <button type="button" class="chip q" data-quick="all">Tous</button>
          <button type="button" class="chip q" data-quick="e">1re conj.</button>
          <button type="button" class="chip q" data-quick="i">2e conj.</button>
          <button type="button" class="chip q" data-quick="a">3e conj.</button>
          <button type="button" class="chip q" data-quick="irr">Irréguliers</button>
        </div>
        <div class="cj-chipline" id="cj-vsel">${vchipHTML}</div>
        <label class="cj-check" style="margin-top:.7rem;${weak.length?"":"opacity:.55;"}">
          <input type="checkbox" id="cj-weak" ${cfg.weak?"checked":""} ${weak.length?"":"disabled"}>
           Cibler mes points faibles ${weak.length?`(${weak.map(id=>VBY[id].bg).join(", ")})`:"(disponible après quelques exercices)"}
        </label>

        <div class="cj-label">4 · Nombre de questions</div>
        <div class="cj-seg" id="cj-len">${[8,12,20].map(n=>`<button type="button" class="${cfg.len===n?"active":""}" data-len="${n}">${n}</button>`).join("")}</div>

        <div class="cj-start">
          <button type="button" class="action primary" id="cj-go"> Commencer</button>
          <span class="cj-hint" id="cj-hint"></span>
        </div>
      </div>`;

    stage.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click", ()=>{ cfg.mode=b.dataset.mode; renderSetup(); }));
    stage.querySelectorAll("[data-tsel]").forEach(b=>b.addEventListener("click", ()=>{
      const t=b.dataset.tsel;
      if(cfg.tenses.has(t)){ if(cfg.tenses.size>1) cfg.tenses.delete(t); } else cfg.tenses.add(t);
      renderSetup();
    }));
    stage.querySelectorAll("[data-vsel]").forEach(b=>b.addEventListener("click", ()=>{
      const id=b.dataset.vsel;
      if(cfg.verbs.has(id)){ if(cfg.verbs.size>1) cfg.verbs.delete(id); } else cfg.verbs.add(id);
      cfg.weak=false; renderSetup();
    }));
    stage.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click", ()=>{
      const q=b.dataset.quick;
      cfg.verbs = new Set(VERBS.filter(v=>q==="all"||v.grp===q).map(v=>v.id));
      cfg.weak=false; renderSetup();
    }));
    stage.querySelectorAll("[data-len]").forEach(b=>b.addEventListener("click", ()=>{ cfg.len=+b.dataset.len; renderSetup(); }));
    const w = $("cj-weak"); if(w) w.addEventListener("change", e=>{ cfg.weak=e.target.checked; renderSetup(); });
    $("cj-go").addEventListener("click", startFromSetup);
    const hint = $("cj-hint");
    const n = setupPoolCount();
    hint.textContent = n ? `${n} verbe${n>1?"s":""} · ${cfg.tenses.size} temps` : "Aucun verbe ne correspond à ce temps.";
    if(!n) $("cj-go").disabled = true;
  }

  /* ---------- Fabrication des questions ---------- */
  function candidates(){
    const ids = cfg.weak ? weakVerbs() : Array.from(cfg.verbs);
    const out = [];
    VERBS.forEach(v=>{
      if(!ids.includes(v.id)) return;
      cfg.tenses.forEach(t=>{
        if(!hasT(v,t)) return;
        v[t].forEach((f,pi)=>out.push({v,t,pi,f}));
      });
    });
    return out;
  }
  function ambiguous(v, f){
    let c = 0;
    T_ORDER.forEach(t=>{ if(v[t]) v[t].forEach(x=>{ if(x===f) c++; }); });
    return c>1;
  }
  function formOptions(v,t,pi,correct){
    const same = uniq(v[t].filter((f,i)=>i!==pi && f!==correct));
    const other = uniq(T_ORDER.filter(x=>x!==t && v[x] && !(x==="imp")).map(x=>v[x][Math.min(pi, v[x].length-1)]).filter(f=>f!==correct && !same.includes(f)));
    const otherAll = uniq(T_ORDER.filter(x=>x!==t && x!=="imp" && v[x]).flatMap(x=>v[x]).filter(f=>f!==correct && !same.includes(f)));
    let picks = sh(same).slice(0,2);
    sh(other).forEach(f=>{ if(picks.length<3 && !picks.includes(f)) picks.push(f); });
    sh(same).forEach(f=>{ if(picks.length<3 && !picks.includes(f)) picks.push(f); });
    sh(otherAll).forEach(f=>{ if(picks.length<3 && !picks.includes(f)) picks.push(f); });
    if(picks.length<3){
      sh(VERBS.filter(x=>x!==v && x[t])).forEach(x=>{ const f=x[t][Math.min(pi,x[t].length-1)]; if(picks.length<3 && f!==correct && !picks.includes(f)) picks.push(f); });
    }
    return sh([correct, ...picks]);
  }
  function idLabel(v,t,pi){ return `${v.bg} · ${TENSES[t].low} · ${persOf(t)[pi].short}`; }
  function idOptions(v,t,pi,f){
    const correct = idLabel(v,t,pi);
    const set = new Set([correct]);
    const pick = [];
    function add(lbl){ if(!set.has(lbl) && pick.length<3){ set.add(lbl); pick.push(lbl); } }
    // même verbe, même temps, autre personne
    sh(persOf(t).map((_,i)=>i).filter(i=>i!==pi && v[t][i]!==f)).slice(0,1).forEach(i=>add(idLabel(v,t,i)));
    // même verbe, autre temps, même personne
    sh(T_ORDER.filter(x=>x!==t && v[x] && x!=="imp")).forEach(x=>{ const i=Math.min(pi,v[x].length-1); if(v[x][i]!==f) add(idLabel(v,x,i)); });
    // autre verbe, même temps/personne
    sh(VERBS.filter(x=>x!==v && x[t])).forEach(x=>{ if(x[t][Math.min(pi,x[t].length-1)]!==f) add(idLabel(x,t,Math.min(pi,x[t].length-1))); });
    return sh([correct, ...pick]);
  }

  function makeQuestion(type, c){
    if(type==="choice" || type==="type"){
      return {type, v:c.v, t:c.t, pi:c.pi, answer:c.f, options: type==="choice" ? formOptions(c.v,c.t,c.pi,c.f) : null};
    }
    if(type==="id"){
      return {type, v:c.v, t:c.t, pi:c.pi, form:c.f, answer:idLabel(c.v,c.t,c.pi), options:idOptions(c.v,c.t,c.pi,c.f)};
    }
    return null;
  }
  function makeGap(s){
    const v=VBY[s.v], ans=v[s.t][s.pi];
    return {type:"gap", v, t:s.t, pi:s.pi, s, answer:ans, options:formOptions(v,s.t,s.pi,ans)};
  }
  function gapPool(){
    const ids = cfg.weak ? weakVerbs() : Array.from(cfg.verbs);
    return SENT.filter(s=>ids.includes(s.v) && cfg.tenses.has(s.t));
  }

  function buildQuestions(){
    const cands = candidates();
    const N = cfg.len;
    let qs = [];
    const m = cfg.mode;
    if(m==="choice" || m==="type"){
      qs = sh(cands).slice(0,N).map(c=>makeQuestion(m,c));
    } else if(m==="id"){
      const ok = cands.filter(c=>!ambiguous(c.v,c.f));
      qs = sh(ok).slice(0,N).map(c=>makeQuestion("id",c));
    } else if(m==="gap"){
      qs = sh(gapPool()).slice(0,N).map(makeGap);
    } else if(m==="table"){
      const combos = [];
      VERBS.forEach(v=>{
        const ids = cfg.weak ? weakVerbs() : Array.from(cfg.verbs);
        if(!ids.includes(v.id)) return;
        cfg.tenses.forEach(t=>{ if(hasT(v,t)) combos.push({type:"table", v, t}); });
      });
      qs = sh(combos).slice(0, Math.max(3, Math.ceil(N/3)));
    } else if(m==="mix"){
      const gaps = sh(gapPool());
      const idc = sh(cands.filter(c=>!ambiguous(c.v,c.f)));
      const pool = sh(cands);
      const kinds = ["choice","type","id","gap"];
      let gi=0, ii=0, pi=0;
      for(let k=0;k<N;k++){
        const kind = kinds[k%kinds.length];
        if(kind==="gap" && gi<gaps.length) qs.push(makeGap(gaps[gi++]));
        else if(kind==="id" && ii<idc.length) qs.push(makeQuestion("id", idc[ii++]));
        else if(pi<pool.length) qs.push(makeQuestion(kind==="type"?"type":"choice", pool[pi++]));
      }
      qs = sh(qs);
    }
    return qs.filter(Boolean);
  }

  function startFromSetup(){
    const qs = buildQuestions();
    if(!qs.length){
      $("cj-hint").textContent = "Pas assez de contenu pour cette sélection : ajoute des verbes ou des temps.";
      return;
    }
    beginSession(qs);
  }
  function cjFailedQs(){
    return sess.qs.filter((q,i)=>sess.res[i] && sess.res[i].pts<sess.res[i].max).map(q=>{
      if(q.type==="choice") return {...q, options:formOptions(q.v,q.t,q.pi,q.answer)};
      if(q.type==="gap") return {...q, options:formOptions(q.v,q.t,q.pi,q.answer)};
      return q;
    });
  }
  function updErrBtn(){
    const b = $("cj-err-now"); if(!b || !sess) return;
    const n = cjFailedQs().length;
    b.disabled = n===0;
    b.textContent = ` Retravailler mes erreurs (${n})`;
  }
  function retryErrors(){
    const failed = cjFailedQs();
    if(failed.length) beginSession(sh(failed));
  }
  function beginSession(qs){
    sess = { qs, i:0, res:[], streak:0, bestStreak:0, answered:false };
    renderQuestion();
  }

  /* ---------- Affichage d'une question ---------- */
  const KIND = {choice:"Choisis la forme", type:"Écris la forme", id:"Reconnais la forme", gap:"Complète la phrase", table:"Remplis le tableau"};
  function promptHTML(q){
    const P = persOf(q.t)[q.pi];
    if(q.type==="choice" || q.type==="type"){
      return `Conjugue <span class="v">${q.v.bg}</span> <small style="font-family:'PT Sans';color:var(--muted2)">(${q.v.fr})</small><br>
        <span class="pill t">${TENSES[q.t].label}</span> <span class="pill p">${P.bg}</span> <small style="font-family:'PT Sans';color:var(--muted2)">${P.fr}</small>`;
    }
    if(q.type==="id"){
      return `Quelle est cette forme ?<span class="cj-form">${q.form}</span><span class="cj-tr" style="display:block;font-size:.78rem;color:var(--muted2);font-style:italic;font-family:'PT Sans'">${tr(q.form)}</span>`;
    }
    if(q.type==="gap"){
      const parts = q.s.text.split("___");
      return `${esc(parts[0])}<span class="cj-blank" id="cj-blank">&nbsp;</span>${esc(parts[1]||"")}
        <div class="cj-sent-fr">${esc(q.s.fr)}</div>
        <div style="margin-top:.5rem"><span class="pill">${q.v.bg}</span> <span class="pill t">${TENSES[q.t].label}</span></div>`;
    }
    if(q.type==="table"){
      return `Conjugue <span class="v">${q.v.bg}</span> <small style="font-family:'PT Sans';color:var(--muted2)">(${q.v.fr})</small> au <span class="pill t">${TENSES[q.t].low}</span>`;
    }
    return "";
  }
  function keyboardHTML(){
    const L = "абвгдежзийклмнопрстуфхцчшщъьюя".split("");
    return `<details class="cj-kbd" open><summary> Clavier cyrillique</summary><div class="cj-keys">${
      L.map(c=>`<button type="button" class="cj-key" data-k="${c}">${c}</button>`).join("")
    }<button type="button" class="cj-key wide" data-k=" ">espace</button><button type="button" class="cj-key wide" data-k="⌫">⌫ effacer</button></div></details>`;
  }
  function bindKeyboard(){
    stage.querySelectorAll(".cj-key").forEach(b=>{
      b.addEventListener("mousedown", e=>e.preventDefault());
      b.addEventListener("click", ()=>{
        const inp = (lastInput && document.body.contains(lastInput) && !lastInput.disabled) ? lastInput : stage.querySelector(".cj-input:not([disabled])");
        if(!inp) return;
        const k = b.dataset.k;
        const s = inp.selectionStart==null ? inp.value.length : inp.selectionStart;
        const e = inp.selectionEnd==null ? s : inp.selectionEnd;
        if(k==="⌫"){
          if(s!==e){ inp.value = inp.value.slice(0,s)+inp.value.slice(e); inp.setSelectionRange(s,s); }
          else if(s>0){ inp.value = inp.value.slice(0,s-1)+inp.value.slice(s); inp.setSelectionRange(s-1,s-1); }
        } else {
          inp.value = inp.value.slice(0,s)+k+inp.value.slice(e);
          inp.setSelectionRange(s+1,s+1);
        }
        inp.focus();
      });
    });
  }
  stage.addEventListener("focusin", e=>{ if(e.target.classList && e.target.classList.contains("cj-input")) lastInput = e.target; });

  function topBar(){
    const n = sess.qs.length;
    const pct = Math.round((sess.i/n)*100);
    return `<div class="cj-top">
      <span>${Math.min(sess.i+1,n)} / ${n}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <span class="cj-streak">${sess.streak>=3?" "+sess.streak:(sess.streak>0?" "+sess.streak:"")}</span>
      <button type="button" class="cj-quit" id="cj-quit">Quitter</button>
    </div>`;
  }

  function renderQuestion(){
    if(sess.i >= sess.qs.length){ renderResult(); return; }
    const q = sess.qs[sess.i];
    sess.answered = false;
    let body = "";
    if(q.type==="choice" || q.type==="id" || q.type==="gap"){
      body = `<div class="cj-opts">${q.options.map((o,k)=>`<button type="button" class="opt-btn" data-opt="${esc(o)}"><span class="n">${k+1}</span>${esc(o)}</button>`).join("")}</div>`;
    } else if(q.type==="type"){
      body = `<input class="cj-input" id="cj-in" type="text" lang="bg" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris ta réponse…">
        ${keyboardHTML()}
        <div class="cj-actions"><button type="button" class="action primary" id="cj-submit">Valider</button></div>`;
    } else if(q.type==="table"){
      const P = persOf(q.t);
      body = `<div class="cj-fill">${P.map((p,i)=>`<label for="cj-c${i}">${p.bg} <small style="color:var(--muted2)">${p.fr}</small></label><input class="cj-input" id="cj-c${i}" type="text" lang="bg" autocomplete="off" autocapitalize="off" spellcheck="false">`).join("")}</div>
        ${keyboardHTML()}
        <div class="cj-actions"><button type="button" class="action primary" id="cj-submit">Vérifier</button></div>`;
    }
    stage.innerHTML = topBar() + `<div class="cj-qbox"><div class="cj-kind">${KIND[q.type]}</div><div class="cj-q">${promptHTML(q)}</div>${body}<div id="cj-fb"></div></div>
      <div class="retry-bar"><button type="button" class="action retry-btn" id="cj-err-now"></button></div>`;
    updErrBtn();
    $("cj-err-now").addEventListener("click", retryErrors);
    $("cj-quit").addEventListener("click", ()=>{ if(confirm("Quitter cet exercice ?")) renderSetup(); });

    if(q.type==="choice" || q.type==="id" || q.type==="gap"){
      stage.querySelectorAll(".opt-btn").forEach(b=>b.addEventListener("click", ()=>answerChoice(b)));
    } else {
      bindKeyboard();
      const first = stage.querySelector(".cj-input"); if(first){ lastInput = first; first.focus(); }
      $("cj-submit").addEventListener("click", ()=> q.type==="table" ? answerTable() : answerType());
    }
  }

  /* ---------- Correction ---------- */
  function paraHTML(v,t,hi){
    const P = persOf(t);
    return `<div class="cj-para">${v[t].map((f,i)=>`<div class="${i===hi?"hi":""}"><small>${P[i].short}</small>${f}</div>`).join("")}</div>`;
  }
  function feedback(q, ok, given){
    const fbEl = $("cj-fb");
    let ansTxt = q.type==="id" ? q.answer : q.answer;
    const trLine = (q.type==="id") ? "" : `<span class="cj-tr" style="display:block;font-size:.8rem;color:var(--muted2);font-style:italic;font-family:'PT Sans'">${tr(q.answer)}</span>`;
    const notes = [];
    if(q.t==="past") notes.push(`Passé de <b>${q.v.bg}</b> : ${q.v.pastKind}.`);
    if(!ok && q.type!=="id") notes.push(q.v.tip);
    fbEl.innerHTML = `<div class="cj-fb ${ok?"":"ko"}">
        <div class="verdict">${ok?" Correct !":" Pas tout à fait"}</div>
        ${ok && q.type!=="id" ? "" : `<div>Réponse : <span class="ans">${esc(ansTxt)}</span>${trLine}</div>`}
        ${ (!ok && given) ? `<div class="why">Ta réponse : <s>${esc(given)}</s></div>` : ""}
        ${q.type==="id" ? "" : paraHTML(q.v,q.t,q.pi)}
        ${notes.length?`<div class="why"> ${notes.join(" ")}</div>`:""}
      </div>
      <div class="cj-actions"><button type="button" class="action primary" id="cj-next">${sess.i+1>=sess.qs.length?"Voir le résultat":"Question suivante"} →</button></div>`;
    $("cj-next").addEventListener("click", nextQ);
    $("cj-next").focus();
  }
  function finishAnswer(q, ok, given, pts, max){
    sess.answered = true;
    sess.res[sess.i] = {ok, given, pts, max};
    sess.streak = ok ? sess.streak+1 : 0;
    sess.bestStreak = Math.max(sess.bestStreak, sess.streak);
    if(q.type!=="table") record(q.v.id, q.t, ok?1:0, ok?0:1);
    saveProgress(progress);
    // met à jour le compteur de série
    const st = stage.querySelector(".cj-streak");
    if(st) st.textContent = sess.streak>=3 ? " "+sess.streak : (sess.streak>0 ? " "+sess.streak : "");
    updErrBtn();
  }
  function answerChoice(btn){
    if(sess.answered) return;
    const q = sess.qs[sess.i];
    const val = btn.dataset.opt;
    const ok = val===q.answer;
    stage.querySelectorAll(".opt-btn").forEach(b=>{
      b.disabled = true;
      if(b.dataset.opt===q.answer) b.classList.add("correct");
    });
    if(!ok) btn.classList.add("incorrect");
    if(q.type==="gap"){ const bl=$("cj-blank"); if(bl) bl.textContent = q.answer; }
    finishAnswer(q, ok, val, ok?1:0, 1);
    feedback(q, ok, ok?"":val);
  }
  function answerType(){
    if(sess.answered) return;
    const q = sess.qs[sess.i];
    const inp = $("cj-in");
    const given = inp.value.trim();
    if(!given){ inp.focus(); return; }
    const ok = norm(given)===norm(q.answer);
    inp.disabled = true; inp.classList.add(ok?"correct":"incorrect");
    const kb = stage.querySelector(".cj-kbd"); if(kb) kb.style.display="none";
    $("cj-submit").style.display="none";
    finishAnswer(q, ok, given, ok?1:0, 1);
    feedback(q, ok, ok?"":given);
  }
  function answerTable(){
    if(sess.answered) return;
    const q = sess.qs[sess.i];
    const P = persOf(q.t);
    let good = 0; const bad = [];
    P.forEach((p,i)=>{
      const inp = $("cj-c"+i);
      const okc = norm(inp.value)===norm(q.v[q.t][i]);
      inp.disabled = true; inp.classList.add(okc?"correct":"incorrect");
      if(okc) good++; else {
        bad.push({p:p.short, given:inp.value.trim(), ans:q.v[q.t][i]});
        const fb = document.createElement("div"); fb.className="cell-fb"; fb.textContent = "→ "+q.v[q.t][i];
        inp.insertAdjacentElement("afterend", fb);
      }
    });
    const kb = stage.querySelector(".cj-kbd"); if(kb) kb.style.display="none";
    $("cj-submit").style.display="none";
    const all = good===P.length;
    record(q.v.id, q.t, good, P.length-good);
    finishAnswer(q, all, "", good, P.length);
    sess.res[sess.i].bad = bad;
    const fbEl = $("cj-fb");
    fbEl.innerHTML = `<div class="cj-fb ${all?"":"ko"}"><div class="verdict">${all?" Tableau parfait !":`${good} / ${P.length} formes justes`}</div>${all?"":`<div class="why"> ${q.v.tip}</div>`}</div>
      <div class="cj-actions"><button type="button" class="action primary" id="cj-next">${sess.i+1>=sess.qs.length?"Voir le résultat":"Question suivante"} →</button></div>`;
    $("cj-next").addEventListener("click", nextQ);
    $("cj-next").focus();
  }
  function nextQ(){ sess.i++; renderQuestion(); }

  /* Raccourcis clavier : 1-4 pour les choix, Entrée pour valider / continuer */
  document.addEventListener("keydown", e=>{
    if(!sess || !$("sec-conjugation").classList.contains("active") || paneT.style.display==="none") return;
    const q = sess.qs[sess.i]; if(!q) return;
    if(e.key==="Enter"){
      if(e.target && e.target.id==="cj-err-now") return;
      const next = $("cj-next");
      if(next){ if(document.activeElement!==next){ e.preventDefault(); nextQ(); } return; }
      if(!sess.answered && (q.type==="type" || q.type==="table")){
        if(q.type==="table"){
          const inputs = Array.from(stage.querySelectorAll(".cj-input"));
          const idx = inputs.indexOf(document.activeElement);
          if(idx>=0 && idx<inputs.length-1){ e.preventDefault(); inputs[idx+1].focus(); return; }
          e.preventDefault(); answerTable();
        } else { e.preventDefault(); answerType(); }
      }
    } else if(!sess.answered && /^[1-4]$/.test(e.key) && (q.type==="choice"||q.type==="id"||q.type==="gap")){
      const b = stage.querySelectorAll(".opt-btn")[+e.key-1]; if(b) b.click();
    }
  });

  /* ---------- Résultats ---------- */
  function renderResult(){
    const pts = sess.res.reduce((a,r)=>a+r.pts,0);
    const max = sess.res.reduce((a,r)=>a+r.max,0);
    const pct = max ? Math.round(pts/max*100) : 0;
    const c = store();
    const prev = c.best[cfg.mode];
    const isNew = !prev || pct>prev.pct;
    if(isNew) c.best[cfg.mode] = {pct, pts, max};
    c.sessions = (c.sessions||0)+1;
    saveProgress(progress);

    const msg = pct>=90 ? "Отлично ! Excellent !" : pct>=70 ? "Много добре ! Très bien !" : pct>=50 ? "Добре ! Pas mal, continue." : "Не се отчайвай — relis la fiche et retente !";

    // détail par temps
    const by = {};
    sess.qs.forEach((q,i)=>{ const r=sess.res[i]; if(!r) return; const t=q.t; by[t]=by[t]||{p:0,m:0}; by[t].p+=r.pts; by[t].m+=r.max; });
    const brk = T_ORDER.filter(t=>by[t]).map(t=>{
      const p = Math.round(by[t].p/by[t].m*100);
      return `<div class="prog-row"><div class="lbl">${TENSES[t].label}</div><div class="bar-track"><div class="bar-fill" style="width:${p}%;background:${p>=70?"var(--sage)":"var(--gold)"}"></div></div><div class="num">${by[t].p}/${by[t].m}</div></div>`;
    }).join("");

    // erreurs
    const errs = [];
    sess.qs.forEach((q,i)=>{
      const r = sess.res[i]; if(!r || r.pts===r.max) return;
      if(q.type==="table"){
        errs.push(`<div class="cj-err"><span class="bgf">${q.v.bg}</span> · ${TENSES[q.t].low} — ${(r.bad||[]).map(b=>`${b.p} : ${b.given?`<span class="was">${esc(b.given)}</span> → `:""}<span class="bgf">${b.ans}</span>`).join(" · ")}</div>`);
      } else if(q.type==="id"){
        errs.push(`<div class="cj-err"><span class="bgf">${q.form}</span> = <span class="bgf">${q.answer}</span> ${r.given?`<br><span class="was">${esc(r.given)}</span>`:""}</div>`);
      } else if(q.type==="gap"){
        errs.push(`<div class="cj-err">${esc(q.s.text.replace("___", "…"))} → <span class="bgf">${q.answer}</span> ${r.given?`<span class="was">${esc(r.given)}</span>`:""}</div>`);
      } else {
        errs.push(`<div class="cj-err"><span class="bgf">${q.v.bg}</span> · ${TENSES[q.t].low} · ${persOf(q.t)[q.pi].short} → <span class="bgf">${q.answer}</span> ${r.given?`<span class="was">${esc(r.given)}</span>`:""}</div>`);
      }
    });

    stage.innerHTML = `<div class="cj-result">
        <div class="score">${pts} / ${max}</div>
        <div class="pct">${pct} %${isNew ? ' <span class="new">Nouveau record</span>' : ` · record : ${prev.pct} %`}</div>
        <div class="msg">${msg}</div>
        <div class="pct">Meilleure série : ${sess.bestStreak} </div>
        <div class="cj-brk">${brk}</div>
        <div class="cj-cta" style="justify-content:center">
          ${errs.length?`<button type="button" class="action primary" id="cj-retry"> Rejouer mes erreurs (${errs.length})</button>`:""}
          <button type="button" class="action ${errs.length?"ghost":"primary"}" id="cj-again">↻ Nouvelle série</button>
          <button type="button" class="action ghost" id="cj-settings"> Réglages</button>
        </div>
        ${errs.length?`<div class="cj-errs"><div class="cj-label">À retenir</div>${errs.join("")}</div>`:`<p style="margin-top:1rem">Aucune erreur, bravo ! </p>`}
      </div>`;
    $("cj-again").addEventListener("click", ()=>{ const qs=buildQuestions(); if(qs.length) beginSession(qs); else renderSetup(); });
    $("cj-settings").addEventListener("click", renderSetup);
    const rt = $("cj-retry");
    if(rt) rt.addEventListener("click", retryErrors);
    if(typeof renderConjProgress==="function") renderConjProgress();
  }

  /* ---------- Page Progression ---------- */
  function renderConjProgress(){
    const host = $("progress-conj"); if(!host) return;
    const c = store();
    let html = "";
    html += `<div class="cj-label" style="margin-top:.2rem">Meilleur score par exercice</div>`;
    html += MODE_ORDER.map(m=>{
      const b = c.best[m]; const p = b ? b.pct : 0;
      return `<div class="prog-row"><div class="lbl">${MODES[m].icon} ${MODES[m].name}</div><div class="bar-track"><div class="bar-fill" style="width:${p}%;background:var(--gold)"></div></div><div class="num">${b?p+" %":"—"}</div></div>`;
    }).join("");
    html += `<div class="cj-label">Réussite par temps</div>`;
    html += T_ORDER.map(t=>{
      const s = c.tense[t]; const tot = s ? s.ok+s.ko : 0; const p = tot ? Math.round(s.ok/tot*100) : 0;
      return `<div class="prog-row"><div class="lbl">${TENSES[t].label}</div><div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div><div class="num">${tot?p+" %":"—"}</div></div>`;
    }).join("");
    const weak = weakVerbs();
    html += `<div class="cj-label">Verbes à retravailler</div><p class="cj-hint">${weak.length ? weak.map(id=>`<b class="bg-cell" style="font-family:'PT Serif';color:var(--madder-dark)">${VBY[id].bg}</b>`).join(" · ") : "Rien à signaler pour l'instant."}</p>`;
    host.innerHTML = html;
  }
  window.renderConjProgress = renderConjProgress;
  window.CJ = {VERBS, PERS, PERS_IMP, TENSES, T_ORDER, GROUPS};
  const progBtn = document.querySelector('#nav button[data-target="progress"]');
  if(progBtn) progBtn.addEventListener("click", renderConjProgress);

  /* ---------- Liens depuis les autres onglets ---------- */
  document.querySelectorAll("[data-go-conj]").forEach(b=>b.addEventListener("click", ()=>{
    switchNavTo("conjugation");
    showTab(b.dataset.goConj);
  }));
  document.querySelectorAll("[data-go]").forEach(b => {
  b.addEventListener("click", () => {
    switchNavTo(b.dataset.go);
  });
});

  /* ---------- Init ---------- */
  renderVChips();
  renderFiche();
})();

/* ---------- Carte interactive des monuments ---------- */
(function(){
  const MON_CATS = {
    national:    { label:" Icônes nationales",                 color:"#C08A2E" },
    thrace:      { label:" Thrace et antique",                 color:"#A22C3B" },
    medieval:    { label:" Médiévale et orthodoxe",            color:"#5F7052" },
    fortress:    { label:" Forteresses",                       color:"#3A5A8C" },
    fortother:   { label:" Autres forteresses et ruines médiévales", color:"#6A8CB8" },
    romanfort:   { label:" Forteresses romaines et forts ottomans",  color:"#8A7A3A" },
    renaissance: { label:" Renaissance : villes-musées",       color:"#8B5E3C" },
    sofia:       { label:" Sofia (autres sites)",              color:"#6B4C9A" },
    xxe:         { label:" XXe siècle et mémoire nationale",   color:"#4a4a4a" },
    palaces:     { label:" Palais royaux et résidences d'apparat",   color:"#C2692E" },
    chateaux:    { label:" Châteaux modernes et domaines viticoles", color:"#B0457A" },
    monasteries: { label:" Autres monastères de Bulgarie",     color:"#2F7A6B" }
  };

  const MONUMENTS = [
    // Icônes nationales
    { n:"Cathédrale Alexandre-Nevski", bg:"Храм-паметник „Свети Александър Невски”", cat:"national", lat:42.6954, lng:23.3327, d:"La plus grande cathédrale orthodoxe des Balkans, à Sofia." },
    { n:"Monastère de Rila", bg:"Рилски манастир", cat:"national", lat:42.1334, lng:23.3400, d:"Fondé au Xe siècle, le plus grand monastère orthodoxe bulgare (UNESCO)." },
    { n:"Forteresse de Tsarevets", bg:"Царевец", cat:"national", lat:43.0757, lng:25.6415, d:"Siège du pouvoir royal et patriarcal du Second Empire bulgare, à Veliko Tarnovo. Remparts crénelés en partie restaurés." },
    { n:"Cavalier de Madara", bg:"Мадарски конник", cat:"national", lat:43.2685, lng:27.1264, d:"Bas-relief rupestre du haut Moyen Âge (UNESCO)." },
    { n:"Monument de la Liberté (Shipka)", bg:"Паметник на Свободата", cat:"national", lat:42.7415, lng:25.3298, d:"Mémoire des combattants de la guerre de libération de 1877-1878." },
    { n:"Église de Boyana", bg:"Боянска църква", cat:"national", lat:42.6386, lng:23.2864, d:"Petite église médiévale, fresques du XIIIe siècle (UNESCO), à Sofia." },
    { n:"Vieille ville de Nessebar", bg:"Старинен град Несебър", cat:"national", lat:42.6592, lng:27.7358, d:"Cité antique sur une presqu'île de la mer Noire (UNESCO)." },
    { n:"Monument de Buzludzha", bg:"Паметник на Бузлуджа", cat:"national", lat:42.7383, lng:25.3831, d:"Édifice communiste en forme de soucoupe (1974-1981)." },
    // Thrace et antique
    { n:"Tombeau thrace de Kazanlak", bg:"Тракийска гробница в Казанлък", cat:"thrace", lat:42.6238, lng:25.3970, d:"IVe siècle av. J.-C., fresques exceptionnellement conservées." },
    { n:"Tombeau thrace de Sveshtari", bg:"Свещарска гробница", cat:"thrace", lat:43.6284, lng:26.7180, d:"IIIe siècle av. J.-C., célèbre pour ses cariatides (UNESCO)." },
    { n:"Perperikon", bg:"Перперикон", cat:"thrace", lat:41.5810, lng:25.4363, d:"Grand complexe archéologique rupestre des Rhodopes orientales : complexe mégalithique thrace, sanctuaire antique et forteresse médiévale taillée dans la roche (près de Kardjali)." },
    { n:"Plovdiv antique", bg:"Старият Пловдив (антична част)", cat:"thrace", lat:42.1494, lng:24.7535, d:"Théâtre romain, stade romain et forum au cœur de Plovdiv." },
    { n:"Nicopolis ad Istrum", bg:"Никополис ад Иструм", cat:"thrace", lat:43.2306, lng:25.6265, d:"Grande cité romaine fondée sous l'empereur Trajan." },
    { n:"Serdica", bg:"Сердика", cat:"thrace", lat:42.6975, lng:23.3219, d:"Complexe antique romain mis au jour sous le centre-ville de Sofia." },
    { n:"Hisarya (Diocletianopolis)", bg:"Хисаря", cat:"thrace", lat:42.5083, lng:24.7033, d:"Station thermale romaine entourée de remparts des IIIe-IVe siècles, parmi les mieux conservés du pays (porte monumentale « Les Chameaux »)." },
    { n:"Pliska", bg:"Плиска", cat:"thrace", lat:43.3808, lng:27.1258, d:"Première capitale du Premier Empire bulgare." },
    { n:"Preslav", bg:"Преслав", cat:"thrace", lat:43.1667, lng:26.8167, d:"Deuxième capitale du Premier Empire, centre de l'Âge d'or culturel." },
    // Médiévale et orthodoxe
    { n:"Églises rupestres d'Ivanovo", bg:"Ивановски скални църкви", cat:"medieval", lat:43.5892, lng:25.9520, d:"Églises creusées dans la falaise, fresques du XIVe siècle (UNESCO)." },
    { n:"Monastère de Bachkovo", bg:"Бачковски манастир", cat:"medieval", lat:41.9308, lng:24.8377, d:"L'un des trois grands monastères historiques du pays." },
    { n:"Monastère de Troyan", bg:"Троянски манастир", cat:"medieval", lat:42.8898, lng:24.7167, d:"Troisième grand monastère national." },
    { n:"Monastère de Rozhen", bg:"Роженски манастир", cat:"medieval", lat:41.5333, lng:23.3833, d:"Près de Melnik, architecture en bois et pierre." },
    { n:"Église des Quarante-Martyrs", bg:"Църква Св. 40 мъченици", cat:"medieval", lat:43.0793, lng:25.6329, d:"Église liée au couronnement des tsars, à Veliko Tarnovo." },
    { n:"Église Sainte-Sophie", bg:"Църква Света София", cat:"medieval", lat:42.6952, lng:23.3243, d:"L'une des plus anciennes églises de Sofia, qui a donné son nom à la ville." },
    { n:"Rotonde Saint-Georges", bg:"Ротонда Свети Георги", cat:"medieval", lat:42.6967, lng:23.3219, d:"L'un des plus vieux édifices de Sofia, encore en activité." },
    // Forteresses
    { n:"Baba Vida", bg:"Крепост Баба Вида", cat:"fortress", lat:43.9973, lng:22.8770, d:"La forteresse la mieux conservée du pays, à Vidin : le seul château médiéval entièrement préservé, doté de douves et de tours massives." },
    { n:"Ovech", bg:"Крепост Овеч", cat:"fortress", lat:43.1814, lng:27.4361, d:"Forteresse près de Provadia, construite sur un plateau rocheux accessible par un long pont de bois (accès restauré)." },
    { n:"Shumen", bg:"Крепост Шумен", cat:"fortress", lat:43.2712, lng:26.9515, d:"Forteresse médiévale surplombant la ville de Shumen ; vaste complexe archéologique fortifié, des Thraces à l'époque ottomane." },
    { n:"Cherven", bg:"Крепост Червен", cat:"fortress", lat:43.6725, lng:25.9436, d:"Forteresse de la région de Ruse : importante cité médiévale fortifiée du Second Empire bulgare, perchée sur une crête rocheuse." },
    { n:"Peristera", bg:"Крепост Перистера", cat:"fortress", lat:41.9975, lng:24.2967, d:"Forteresse antique et médiévale restaurée sur la colline Sainte-Petka, près de Peshtera." },
    { n:"Cap et forteresse de Kaliakra", bg:"Нос Калиакра", cat:"fortress", lat:43.3711, lng:28.4653, d:"Promontoire fortifié sur la côte de la mer Noire : citadelle côtière sur une étroite presqu'île aux falaises rouges." },
    { n:"Forteresse de Lovech (Hisar)", bg:"Ловешка крепост", cat:"fortress", lat:43.1306, lng:24.7170, d:"Citadelle médiévale sur la colline de Hisar, au-dessus de la ville et de la rivière Osam ; Congrès révolutionnaire de Levski (1872) et mausolée." },
    { n:"Forteresse et remparts de Nessebar", bg:"Несебърска крепостна стена", cat:"fortress", lat:42.6598, lng:27.7338, d:"Fortifications thraco-helléniques et byzantines de la vieille ville, avec la porte ouest (UNESCO)." },
    { n:"Forteresse de Belogradchik", bg:"Белоградчишка крепост", cat:"fortress", lat:43.6240, lng:22.6770, d:"Forteresse romaine puis ottomane bâtie parmi les falaises de grès rouge des rochers de Belogradchik (Kaleto)." },
    { n:"Porte de Trajan", bg:"Траянови врата", cat:"fortress", lat:42.2167, lng:23.9833, d:"Col fortifié entre Sofia et Plovdiv." },
    { n:"Forteresse de Trapezitsa", bg:"Крепост Трапезица", cat:"fortress", lat:43.0836, lng:25.6504, d:"Deuxième colline fortifiée de l'ancienne capitale médiévale, face à Tsarevets (Veliko Tarnovo) ; remparts restaurés." },
    { n:"Forteresse d'Assen (Asenova Krepost)", bg:"Асенова крепост", cat:"fortress", lat:41.9833, lng:24.8667, d:"Forteresse perchée sur un piton rocheux, abritant une célèbre église médiévale fortifiée, près d'Assénovgrad (Rhodopes)." },
    { n:"Forteresse de Mezek (Neutzikon)", bg:"Мезек (Неутцикон)", cat:"fortress", lat:41.8400, lng:26.2300, d:"L'une des forteresses byzantines les mieux conservées des Balkans, dotée de neuf tours (près de Svilengrad)." },
    { n:"Forteresse de Tsepina", bg:"Цепина", cat:"fortress", lat:41.9900, lng:24.3500, d:"Ancienne capitale du despote Alexius Slav au XIIIe siècle, près de Dorkovo (Rhodopes)." },
    { n:"Forteresse d'Ustra", bg:"Крепост Устра", cat:"fortress", lat:41.4900, lng:25.3300, d:"Ruines d'une forteresse byzantine du Xe siècle, nichée à plus de 1 000 m d'altitude (Rhodopes orientaux, près de Djebel)." },
    { n:"Forteresse de Lyutitsa (« Cité de marbre »)", bg:"Крепост Лютица", cat:"fortress", lat:41.4800, lng:26.1000, d:"Grande forteresse médiévale aux remparts construits en marbre blanc, près d'Ivaylovgrad (Rhodopes orientaux)." },
    // Autres forteresses médiévales et ruines notables
    { n:"Forteresse d'Anevo (Kopsis)", bg:"Анево (Копсис)", cat:"fortother", lat:42.7000, lng:24.8500, d:"Ruines d'une forteresse médiévale perchée sur un versant escarpé du Grand Balkan, près de Sopot." },
    { n:"Forteresse de Bozhenishki Urvich", bg:"Боженишки Урвич", cat:"fortother", lat:42.8500, lng:23.8000, d:"Vestiges d'une forteresse médiévale célèbre pour son inscription rupestre du XIVe siècle, près de Botevgrad." },
    { n:"Forteresse de Byalgrad (« Ville blanche »)", bg:"Бялград", cat:"fortother", lat:41.9800, lng:25.7000, d:"Forteresse du XIIe siècle réputée pour son donjon bien conservé en calcaire clair (près de Gugutka, province de Haskovo)." },
    { n:"Forteresse de Krakra", bg:"Крепост Кракра", cat:"fortother", lat:42.6000, lng:23.0450, d:"Citadelle médiévale restaurée à Pernik, célèbre pour sa résistance face aux armées byzantines au XIe siècle." },
    { n:"Forteresse de Hotalich", bg:"Хоталич", cat:"fortother", lat:43.0167, lng:25.1500, d:"Cité médiévale fortifiée restaurée : citadelle haute et quartiers résidentiels, près de Sevlievo." },
    { n:"Forteresse de Markeli", bg:"Маркели", cat:"fortother", lat:42.6667, lng:26.9700, d:"Importante forteresse frontalière byzantine et bulgare du Moyen Âge, près de Karnobat." },
    { n:"Forteresse de Bukelon", bg:"Букелон", cat:"fortother", lat:41.7700, lng:26.1600, d:"Forteresse frontalière célèbre pour son haut donjon du XIIe siècle, à Matochina (près de Svilengrad)." },
    { n:"Forteresse de Matochina", bg:"Крепост Маточина", cat:"fortother", lat:41.7650, lng:26.1950, d:"Vestiges fortifiés à proximité immédiate de la frontière turque." },
    { n:"Forteresse de Moniak", bg:"Крепост Мъниак", cat:"fortother", lat:41.6200, lng:25.3500, d:"L'une des plus hautes et des plus vastes forteresses médiévales des Rhodopes, près de Kardjali." },
    { n:"Forteresse de Vishegrad", bg:"Вишеград", cat:"fortother", lat:41.5700, lng:25.3000, d:"Petite forteresse médiévale surplombant la rivière Arda, près de Kardjali." },
    { n:"Forteresse de Momina Krepost", bg:"Момина крепост", cat:"fortother", lat:43.0750, lng:25.6000, d:"Troisième colline fortifiée de l'ancienne capitale médiévale, à Veliko Tarnovo." },
    { n:"Forteresse de Devingrad", bg:"Девингград", cat:"fortother", lat:43.0800, lng:25.5800, d:"Ancienne zone fortifiée rattachée au système défensif de Tarnovo." },
    { n:"Forteresse d'Asara", bg:"Асара", cat:"fortother", lat:41.4700, lng:25.6700, d:"Vestiges d'une forteresse médiévale isolée, près de Zvezdel (Rhodopes)." },
    { n:"Forteresse de Rusokastro", bg:"Русокастро", cat:"fortother", lat:42.6167, lng:27.3333, d:"Grande forteresse médiévale, théâtre d'une célèbre bataille en 1332, près de Bourgas." },
    { n:"Forteresse du cap Saint-Athanase", bg:"Нос Свети Атанас", cat:"fortother", lat:42.8700, lng:27.9000, d:"Forteresse antique et paléochrétienne surplombant la mer, à Byala (côte de la mer Noire)." },
    { n:"Forteresse de Yailata", bg:"Яйлата", cat:"fortother", lat:43.4300, lng:28.4700, d:"Site archéologique côtier combinant habitats troglodytes et petite forteresse byzantine (porte et remparts restaurés), à Kamen Bryag." },
    { n:"Forteresse d'Urvich (Pancharevo)", bg:"Урвич (Панчарево)", cat:"fortother", lat:42.5800, lng:23.4100, d:"Ruines d'une forteresse médiévale dans les gorges de la rivière Iskar, près de Sofia." },
    { n:"Forteresse de Samuil", bg:"Самуилова крепост", cat:"fortother", lat:41.4000, lng:23.2200, d:"Place forte historique liée à la bataille de la passe de Kleidion (1014), près de Petrich." },
    // Forteresses romaines, byzantines et forts ottomans
    { n:"Castra Martis", bg:"Кастра Мартис", cat:"romanfort", lat:43.8900, lng:22.5200, d:"Camp fortifié romain possédant les murs antiques les mieux conservés de Bulgarie (jusqu'à 17 m de haut), à Kula." },
    { n:"Forteresse de Tsar Mali Grad", bg:"Цари Мали град", cat:"romanfort", lat:42.2900, lng:23.5700, d:"Forteresse romaine tardive entièrement reconstruite, avec tours et remparts, accessible par funiculaire (Belchin, près de Samokov)." },
    { n:"Forteresse de Sostra", bg:"Состра", cat:"romanfort", lat:42.9000, lng:24.6700, d:"Ancien camp militaire romain restauré sur la route reliant le Danube à la Thrace (Lomets, près de Troyan)." },
    { n:"Storgosia", bg:"Сторгозия", cat:"romanfort", lat:43.3900, lng:24.6400, d:"Vestiges d'une forteresse romaine tardive et paléochrétienne dans le parc Kaylaka, à Pleven." },
    { n:"Castra ad Montanesium", bg:"Кастра ад Монтанезиум", cat:"romanfort", lat:43.4150, lng:23.2250, d:"Forteresse romaine et protobyzantine surplombant la ville moderne de Montana." },
    { n:"Abritus", bg:"Абритус", cat:"romanfort", lat:43.5320, lng:26.5230, d:"Vaste cité romaine fortifiée à Razgrad, célèbre pour la bataille de 251 où périt l'empereur Dèce." },
    { n:"Fort Medjidi Tabia", bg:"Меджиди табия", cat:"romanfort", lat:44.1190, lng:27.2630, d:"Fort militaire polygonal ottoman du XIXe siècle, parfaitement conservé, sur les rives du Danube (Silistra)." },
    // Renaissance : villes-musées
    { n:"Koprivshtitsa", bg:"Копривщица", cat:"renaissance", lat:42.6167, lng:24.3500, d:"Ville-musée aux centaines de monuments de la Renaissance bulgare." },
    { n:"Vieille ville de Plovdiv", bg:"Възрожденски квартал", cat:"renaissance", lat:42.1505, lng:24.7550, d:"Maisons de la Renaissance bulgare et porte Hisar Kapia." },
    { n:"Tryavna", bg:"Трявна", cat:"renaissance", lat:42.8628, lng:25.4986, d:"Maisons de marchands, artisanat et sculpture sur bois." },
    { n:"Zheravna", bg:"Жеравна", cat:"renaissance", lat:42.8333, lng:26.5500, d:"Village historique aux maisons traditionnelles en bois." },
    { n:"Arbanasi", bg:"Арбанаси", cat:"renaissance", lat:43.0967, lng:25.6672, d:"Grandes maisons fortifiées et églises, près de Veliko Tarnovo." },
    { n:"Bozhentsi", bg:"Боженци", cat:"renaissance", lat:42.8306, lng:25.3153, d:"Village de montagne exceptionnellement bien conservé." },
    { n:"Melnik", bg:"Мелник", cat:"renaissance", lat:41.5230, lng:23.3890, d:"Maisons historiques et célèbres pyramides de grès." },
    { n:"Lovech et pont couvert", bg:"Ловеч — Покрития мост", cat:"renaissance", lat:43.1367, lng:24.7139, d:"Quartier Varosha et pont couvert de Kolyo Ficheto (1872, reconstruit en 1931)." },
    { n:"Shiroka Laka", bg:"Широка Лъка", cat:"renaissance", lat:41.6083, lng:24.7364, d:"Architecture traditionnelle des Rhodopes." },
    { n:"Agushevi Konatsi", bg:"Агушеви конаци", cat:"palaces", lat:41.6000, lng:24.5000, d:"Le plus grand complexe féodal et résidentiel de style Renaissance bulgare des Balkans (XIXe siècle), à Mogilitsa (Rhodopes)." },
    // Sofia (autres sites)
    { n:"Théâtre national Ivan Vazov", bg:"Народен театър „Иван Вазов”", cat:"sofia", lat:42.6939, lng:23.3286, d:"Grand théâtre national de Sofia." },
    { n:"Assemblée nationale", bg:"Народно събрание", cat:"sofia", lat:42.6939, lng:23.3325, d:"Siège du parlement bulgare." },
    { n:"Palais royal", bg:"Царски дворец", cat:"sofia", lat:42.6941, lng:23.3288, d:"Ancienne résidence royale de style néo-baroque, au centre de Sofia (aujourd'hui Galerie nationale des beaux-arts)." },
    { n:"Bains minéraux centraux", bg:"Централна минерална баня", cat:"sofia", lat:42.6971, lng:23.3219, d:"Bâtiment emblématique du centre de Sofia." },
    { n:"Pont aux Lions", bg:"Лъвов мост", cat:"sofia", lat:42.7047, lng:23.3193, d:"Pont historique de Sofia." },
    { n:"Pont aux Aigles", bg:"Орлов мост", cat:"sofia", lat:42.6789, lng:23.3411, d:"Pont historique de Sofia." },
    // XXe siècle et mémoire nationale
    { n:"Monument Alyosha", bg:"Паметник на Альоша", cat:"xxe", lat:42.1547, lng:24.7361, d:"Statue de 11 m d'un soldat soviétique dominant Plovdiv." },
    { n:"NDK — Palais national de la culture", bg:"Национален дворец на културата", cat:"xxe", lat:42.6829, lng:23.3186, d:"Grand palais national de la culture, à Sofia." },
    { n:"Monument Vasil Levski", bg:"Паметник на Васил Левски", cat:"xxe", lat:42.6944, lng:23.3244, d:"Élevé sur le lieu de l'exécution du héros national en 1873, à Sofia." },
    { n:"Palais de Balchik", bg:"Дворецът в Балчик", cat:"xxe", lat:43.4083, lng:28.1519, d:"Palais et jardin botanique construits pour la reine Marie de Roumanie (« Le Nid Tranquille »), résidence d'été éclectique." },
    // Palais royaux et résidences d'apparat
    { n:"Palais d'Euxinograd", bg:"Евксиноград", cat:"palaces", lat:43.2000, lng:27.9600, d:"Résidence d'été royale de style néo-Renaissance française, avec jardins à la française, près de Varna." },
    { n:"Palais de Vrana", bg:"Дворец Врана", cat:"palaces", lat:42.6500, lng:23.4150, d:"Ancienne résidence principale de la famille royale bulgare, mêlant style Renaissance bulgare et Art nouveau (périphérie de Sofia)." },
    { n:"Palais de Tsarska Bistritsa", bg:"Царска Бистрица", cat:"palaces", lat:42.2500, lng:23.5700, d:"Ancien pavillon de chasse royal en bois et pierre, de style romantique et traditionnel, près de Borovets (Rila)." },
    { n:"Palais de Banya", bg:"Дворец Баня", cat:"palaces", lat:42.6100, lng:24.8100, d:"Résidence thermale construite en 1929 pour le tsar Boris III, près de Karlovo." },
    { n:"Palais de Krichim", bg:"Дворец Кричим", cat:"palaces", lat:42.0300, lng:24.4650, d:"Ancien pavillon de chasse et domaine royal entouré d'un grand parc, près de Plovdiv." },
    // Châteaux modernes et domaines viticoles
    { n:"Château de Ravadinovo (« Amoureux du vent »)", bg:"Замъкът в Равадиново", cat:"chateaux", lat:42.3400, lng:27.7000, d:"Château moderne fantaisiste, construit à partir des années 1990, avec tours pointues, lac et jardins sculptés (près de Sozopol)." },
    { n:"Château viticole Chateau Copsa", bg:"Шато Копса", cat:"chateaux", lat:42.7050, lng:24.8350, d:"Domaine viticole construit sous la forme d'un château fort en pierre entouré de vignes, à Anevo (Vallée des Roses, près de Karlovo)." },
    { n:"Château viticole Queen's Winery House", bg:"Queen's Winery House", cat:"chateaux", lat:42.0170, lng:24.6500, d:"Domaine viticole à l'architecture inspirée des manoirs et châteaux historiques, à Brestovitsa (près de Plovdiv)." },
    // Autres monastères de Bulgarie
    { n:"Monastère de Shipka (Saint-Nicolas)", bg:"Шипченски манастир „Свети Николай”", cat:"monasteries", lat:42.7000, lng:25.3800, d:"Petit monastère dans les contreforts du Balkan, près de Kazanlak." },
    { n:"Monastère de Meglizh", bg:"Мъглижки манастир", cat:"monasteries", lat:42.6500, lng:25.4300, d:"Monastère médiéval de la région de Stara Zagora." },
    { n:"Monastère d'Arapovo (Sainte-Nedelya)", bg:"Араповски манастир „Света Неделя”", cat:"monasteries", lat:42.0200, lng:24.9500, d:"À l'est d'Assénovgrad, sur la route de Parvomay." },
    { n:"Monastère Saint-Jean-Baptiste", bg:"Манастир „Свети Йоан Предтеча”", cat:"monasteries", lat:41.9200, lng:24.8500, d:"Monastère rhodopéen dédié à saint Jean-Baptiste, près d'Assénovgrad." },
    { n:"Monastère rupestre de Basarbovo", bg:"Басарбовски скален манастир", cat:"monasteries", lat:43.7670, lng:25.9830, d:"Seul monastère rupestre encore habité de Bulgarie, près de Roussé." },
    { n:"Monastère patriarcal de la Sainte-Trinité", bg:"Патриаршески манастир „Света Троица”", cat:"monasteries", lat:43.0850, lng:25.6500, d:"Ancien siège du patriarcat bulgare, près de Veliko Tarnovo." },
    { n:"Monastère Saint-Nicolas (Gorna Oryahovitsa)", bg:"Горнооряховски манастир „Свети Никола”", cat:"monasteries", lat:43.1300, lng:25.7000, d:"Monastère proche de Gorna Oryahovitsa, région de Veliko Tarnovo." },
    { n:"Monastère de la Transfiguration", bg:"Преображенски манастир", cat:"monasteries", lat:43.1172, lng:25.6072, d:"L'un des cinq monastères stavropégiques de Bulgarie, près de Veliko Tarnovo." },
    { n:"Monastère des Saints-Pierre-et-Paul", bg:"Петропавловски манастир", cat:"monasteries", lat:43.1000, lng:25.7200, d:"Près de Lyaskovets, région de Veliko Tarnovo." },
    { n:"Monastère de Merdan", bg:"Мердански манастир", cat:"monasteries", lat:43.0000, lng:25.7500, d:"Petit monastère de la région de Veliko Tarnovo." },
    { n:"Monastère de Kilifarevo", bg:"Килифаревски манастир", cat:"monasteries", lat:42.9830, lng:25.5830, d:"Grand centre spirituel médiéval fondé par saint Théodose de Tarnovo." },
    { n:"Monastère de Kapinovo", bg:"Капиновски манастир", cat:"monasteries", lat:43.0330, lng:25.7170, d:"Monastère forestier près de Veliko Tarnovo." },
    { n:"Monastère de Plakovo", bg:"Плаковски манастир", cat:"monasteries", lat:43.0170, lng:25.6330, d:"Petit monastère de la région de Veliko Tarnovo." },
    { n:"Monastère de Dryanovo", bg:"Дряновски манастир „Свети Архангел Михаил”", cat:"monasteries", lat:42.9975, lng:25.4739, d:"Dans les gorges de Dryanovo, haut lieu de la lutte pour l'indépendance." },
    { n:"Monastère de Sokolski", bg:"Соколски манастир", cat:"monasteries", lat:42.9500, lng:25.2800, d:"Près de Gabrovo, connu pour sa cour pavée de galets blancs et noirs." },
    { n:"Monastère de Glojene", bg:"Гложенски манастир „Свети Георги”", cat:"monasteries", lat:43.0330, lng:24.2670, d:"Perché sur une colline près de Teteven." },
    { n:"Monastère de Klisura", bg:"Клисурски манастир „Св. Кирил и Методий”", cat:"monasteries", lat:43.1822, lng:23.2044, d:"Quatrième plus grand monastère du pays, dans le nord-ouest." },
    { n:"Monastère Sainte-Mina", bg:"Манастир „Света Мина”", cat:"monasteries", lat:42.5500, lng:23.2500, d:"Petit monastère au pied du Vitocha, près de Sofia." },
    { n:"Monastère de Kremikovtsi", bg:"Кремиковски манастир", cat:"monasteries", lat:42.7670, lng:23.4830, d:"Aux portes de Sofia, célèbre pour ses fresques du XVe siècle." },
    { n:"Monastère de German", bg:"Германски манастир", cat:"monasteries", lat:42.6500, lng:23.4500, d:"Près du village de German, à l'est de Sofia." },
    { n:"Monastère de Kokalyane", bg:"Кокалянски манастир", cat:"monasteries", lat:42.6170, lng:23.4170, d:"Dans la vallée de l'Iskar, au sud-est de Sofia." },
    { n:"Monastère de Dragalevtsi", bg:"Драгалевски манастир", cat:"monasteries", lat:42.6394, lng:23.3167, d:"Sur les pentes du Vitocha, aux portes de Sofia." },
    { n:"Église Saint-Étienne (région de Sofia)", bg:"Църква „Свети Стефан”", cat:"monasteries", lat:42.7000, lng:23.3200, d:"Petit sanctuaire des environs de Sofia." },
    { n:"Couvent Pokrov Bogorodichen", bg:"Манастир „Покров Богородичен”", cat:"monasteries", lat:42.6880, lng:23.3270, d:"Couvent orthodoxe situé en plein cœur de Sofia." },
    { n:"Monastère d'Etropole", bg:"Етрополски манастир „Света Троица”", cat:"monasteries", lat:42.8600, lng:23.9800, d:"Ancien centre culturel de l'école d'Etropole, dans le Balkan." },
    { n:"Monastère Sainte-Marina", bg:"Манастир „Света Марина”", cat:"monasteries", lat:43.4000, lng:27.7500, d:"Entre Dobrich et Varna, dans le nord-est du pays." },
    { n:"Monastère d'Aladja", bg:"Аладжа манастир", cat:"monasteries", lat:43.2780, lng:28.0151, d:"Monastère rupestre médiéval près de Varna, dans le parc des Sables d'or." },
    { n:"Église Saints-Constantin-et-Hélène", bg:"Църква „Св. св. Константин и Елена”", cat:"monasteries", lat:43.1670, lng:27.9670, d:"Dans la station balnéaire du même nom, au sud de Varna." },
    { n:"Monastère Saint-Panteleimon", bg:"Манастир „Свети Пантелеймон”", cat:"monasteries", lat:43.2500, lng:26.9500, d:"Au pied du plateau de Choumen." },
    { n:"Monastère de Golyam Bukovets", bg:"Голямобуковски манастир", cat:"monasteries", lat:43.1500, lng:26.8200, d:"Petit monastère de la région de Choumen." },
    { n:"Monastère de Gorno Ezerovo", bg:"Горноезеровски манастир", cat:"monasteries", lat:42.5330, lng:27.4000, d:"Près de Bourgas, sur la côte de la mer Noire." },
    { n:"Monastère de Lopushna", bg:"Лопушански манастир „Свети Иван Предтеча”", cat:"monasteries", lat:43.2830, lng:22.9670, d:"Dans les monts Berkovska, au nord-ouest du pays." },
    { n:"Monastère de Cherepish", bg:"Черепишки манастир", cat:"monasteries", lat:43.1700, lng:23.6200, d:"Dans les gorges de l'Iskar, près de Mezdra." },
    { n:"Monastère des Sept-Trônes", bg:"Манастир „Седемте престола”", cat:"monasteries", lat:43.0500, lng:23.5500, d:"Non loin de Cherepish, dans les gorges de l'Iskar." },
];

  let map = null, initedOnce = false;
  const catLayers = {};
  const catVisible = {};

  function buildLegend(){
    const host = document.getElementById("mon-legend");
    if(!host || host.childElementCount) return;
    Object.keys(MON_CATS).forEach(key=>{
      catVisible[key] = true;
      const c = MON_CATS[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mon-chip";
      btn.dataset.cat = key;
      btn.innerHTML = `<span class="dot" style="background:${c.color}"></span>${c.label}`;
      btn.addEventListener("click", ()=>{
        catVisible[key] = !catVisible[key];
        btn.classList.toggle("off", !catVisible[key]);
        if(!map || !catLayers[key]) return;
        if(catVisible[key]) map.addLayer(catLayers[key]);
        else map.removeLayer(catLayers[key]);
      });
      host.appendChild(btn);
    });
  }

  function initMonumentsMap(){
    buildLegend();
    if(initedOnce){
      setTimeout(()=>{ if(map) map.invalidateSize(); }, 50);
      return;
    }
    if(typeof L === "undefined") return; // Leaflet non chargé (pas de réseau)
    initedOnce = true;
    map = L.map("monuments-map", { scrollWheelZoom:false }).setView([42.4, 23.0], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);

    Object.keys(MON_CATS).forEach(key=>{ catLayers[key] = L.layerGroup().addTo(map); });

    MONUMENTS.forEach(m=>{
      const color = MON_CATS[m.cat].color;
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: 7, color: "#fff", weight: 1.5, fillColor: color, fillOpacity: .95
      });
      marker.bindPopup(`<div class="mon-pop"><b>${m.n}</b><br><span style="font-family:'PT Serif',Georgia,serif">${m.bg}</span><p>${m.d}</p></div>`);
      marker.addTo(catLayers[m.cat]);
    });

    setTimeout(()=>{ map.invalidateSize(); }, 60);
  }

  window.initMonumentsMap = initMonumentsMap;
  if(typeof navButtons !== "undefined"){
    navButtons.forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(btn.dataset.target === "monuments") initMonumentsMap();
      });
    });
  }
  // Si l'onglet Monuments est déjà actif au chargement de la page
  const monSection = document.getElementById("sec-monuments");
  if(monSection && monSection.classList.contains("active")) initMonumentsMap();
})();

/* ================= MACÉDOINE DU NORD ================= */
(function(){
  const root=document.getElementById('sec-macedonia');
  if(!root) return;
  const tabs=[...root.querySelectorAll('.mk-tab')];
  const panes=[...root.querySelectorAll('.mk-pane')];
  function showTab(name){
    tabs.forEach(b=>b.classList.toggle('active',b.dataset.mkTab===name));
    panes.forEach(p=>p.classList.toggle('active',p.id==='mk-'+name));
    if(name==='quiz') renderMkQuiz();
  }
  tabs.forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.mkTab)));
  root.querySelectorAll('[data-mk-jump]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.mkJump)));

  const QS=[
    {q:'Quelle est la capitale de la Macédoine du Nord ?',a:'Skopje',o:['Ohrid','Skopje','Bitola','Kruševo']},
    {q:'Quelle ville est située au bord du lac d’Ohrid ?',a:'Ohrid',o:['Ohrid','Štip','Veles','Kumanovo']},
    {q:'Que signifie « Благодарам » ?',a:'Merci',o:['Bonjour','Merci','Au revoir','Pardon']},
    {q:'Quel plat est composé principalement de haricots cuits au four ?',a:'Tavče gravče',o:['Pastrmajlija','Tavče gravče','Zelnik','Ajvar']},
    {q:'Quel alphabet utilise le macédonien standard ?',a:'Cyrillique',o:['Grec','Latin uniquement','Cyrillique','Géorgien']},
    {q:'En quelle année la Macédoine du Nord a-t-elle proclamé son indépendance ?',a:'1991',o:['1944','1974','1991','2001']},
    {q:'Quel site est inscrit au patrimoine mondial de l’UNESCO ?',a:'La région d’Ohrid',o:['Vodno','La région d’Ohrid','Štip','Kruševo']},
    {q:'« Носии » désigne principalement...',a:'les costumes traditionnels',o:['les danses','les costumes traditionnels','les plats de fête','les instruments']}
  ];
  let cur=QS.slice(), wrong=[], isRetry=false, qi=0, score=0, answered=false;
  const qEl=root.querySelector('#mk-quiz-question'), oEl=root.querySelector('#mk-quiz-options'), fEl=root.querySelector('#mk-quiz-feedback'), pEl=root.querySelector('#mk-quiz-progress'), next=root.querySelector('#mk-quiz-next'), retryBtn=root.querySelector('#mk-quiz-retry');
  function updRetry(){ retryBtn.disabled=!wrong.length; retryBtn.textContent=' Retravailler mes erreurs ('+wrong.length+')'; }
  function renderMkQuiz(){
    if(!qEl) return;
    updRetry();
    if(qi>=cur.length){
      const r=score/cur.length;
      pEl.textContent='Résultat'; qEl.textContent=`${score} / ${cur.length} — ${r>=.85?'Отлично ! Excellent !':r>=.6?'Многу добро ! Très bien !':'Продолжи ! Continue !'}`;
      oEl.innerHTML=''; fEl.textContent=wrong.length?'Clique sur « Retravailler mes erreurs » pour revoir uniquement les questions ratées.':'Tu peux recommencer pour consolider le vocabulaire.'; next.disabled=true; return;
    }
    const x=cur[qi]; answered=false; pEl.textContent=`Question ${qi+1} / ${cur.length}${isRetry?' (révision des erreurs)':''}`; qEl.textContent=x.q; fEl.textContent=''; next.disabled=true;
    oEl.innerHTML=x.o.map(v=>`<button type="button" class="mk-qopt" data-answer="${v.replace(/"/g,'&quot;')}">${v}</button>`).join('');
    oEl.querySelectorAll('.mk-qopt').forEach(btn=>btn.addEventListener('click',()=>{
      if(answered) return; answered=true; const ok=btn.dataset.answer===x.a; if(ok) score++; btn.classList.add(ok?'correct':'wrong');
      if(!ok && !wrong.includes(x)) wrong.push(x);
      oEl.querySelectorAll('.mk-qopt').forEach(b=>{if(b.dataset.answer===x.a)b.classList.add('correct');});
      fEl.textContent=ok?'✓ Bonne réponse !':'→ Bonne réponse : '+x.a; next.disabled=false; updRetry();
    }));
  }
  next.addEventListener('click',()=>{if(!answered)return;qi++;renderMkQuiz();});
  root.querySelector('#mk-quiz-restart').addEventListener('click',()=>{cur=QS.slice();wrong=[];isRetry=false;qi=0;score=0;renderMkQuiz();});
  retryBtn.addEventListener('click',()=>{
    if(!wrong.length) return;
    cur=shuffle(wrong).map(x=>({...x,o:shuffle(x.o)})); wrong=[]; isRetry=true; qi=0; score=0; renderMkQuiz();
  });
  renderMkQuiz();
})();

/* ================= MACÉDOINE DU NORD : VOCABULAIRE A1 + FLASHCARDS ================= */
const MK_A1={"cats":["Salutations, politesse, expressions essentielles","Présentations et informations personnelles","Questions et mots interrogatifs","Nombres","Temps : jours, mois, saisons","Famille et personnes","Corps et santé de base","Maison","Vêtements et objets personnels","Nourriture et boissons","Ville et services","Transport et voyage","Achats et argent","École, études, langues","Travail et professions","Loisirs et vie quotidienne","Animaux","Nature et météo","Couleurs","Adjectifs et descriptions","Adverbes et petits mots","Prépositions","Conjonctions et connecteurs","Verbes essentiels A1","Actions de communication","Formules A1 à savoir produire","Vocabulaire fonctionnel à reconnaître","Vocabulaire pour la routine quotidienne","Vocabulaire A1 supplémentaire utile","Mini-liste de mots à maîtriser automatiquement"],"e":[[0,"здраво","zdravo","salut / bonjour"],[0,"добро утро","dobro utro","bonjour (matin)"],[0,"добар ден","dobar den","bonjour"],[0,"добра вечер","dobra večer","bonsoir"],[0,"добра ноќ","dobra noḱ","bonne nuit"],[0,"довидување","doviduvanje","au revoir"],[0,"пријатно","prijatno","au revoir / bonne continuation"],[0,"чао","čao","salut / bye"],[0,"благодарам","blagodaram","merci"],[0,"многу благодарам","mnogu blagodaram","merci beaucoup"],[0,"молам","molam","s’il vous plaît / je vous en prie"],[0,"ве молам","ve molam","s’il vous plaît"],[0,"извини","izvini","pardon / désolé (tu)"],[0,"извинете","izvinete","pardon / excusez-moi"],[0,"нема проблем","nema problem","pas de problème"],[0,"нема на што","nema na što","de rien"],[0,"да","da","oui"],[0,"не","ne","non"],[0,"можеби","možebi","peut-être"],[0,"добро","dobro","bien / d’accord"],[0,"во ред","vo red","d’accord"],[0,"се разбира","se razbira","bien sûr"],[0,"помош!","pomoš!","au secours / à l’aide"],[0,"помогнете!","pomognete!","aidez-moi !"],[0,"честитки","čestitki","félicitations"],[0,"среќно","sreḱno","bonne chance"],[0,"наздравје","nazdravje","santé / à vos souhaits"],[0,"добредојдовте","dobredojdovte","bienvenue"],[1,"јас","jas","je / moi"],[1,"ти","ti","tu"],[1,"тој","toj","il"],[1,"таа","taa","elle"],[1,"тоа","toa","cela / il-elle neutre"],[1,"ние","nie","nous"],[1,"вие","vie","vous"],[1,"тие","tie","ils / elles"],[1,"мој","moj","mon"],[1,"моја","moja","ma"],[1,"мое","moe","mon/ma (neutre)"],[1,"мои","moi","mes"],[1,"твој","tvoj","ton"],[1,"твоја","tvoja","ta"],[1,"твое","tvoe","ton/ta (neutre)"],[1,"негов","negov","son / sa (à lui)"],[1,"нејзин","nejzin","son / sa (à elle)"],[1,"наш","naš","notre"],[1,"ваш","vaš","votre"],[1,"нивни","nivni","leur"],[1,"име","ime","prénom / nom"],[1,"презиме","prezime","nom de famille"],[1,"адреса","adresa","adresse"],[1,"телефон","telefon","téléphone"],[1,"број","broj","numéro"],[1,"електронска пошта","elektronska pošta","e-mail"],[1,"е-пошта","e-pošta","e-mail"],[1,"држава","država","pays / État"],[1,"град","grad","ville"],[1,"село","selo","village"],[1,"земја","zemja","pays / terre"],[1,"националност","nacionalnost","nationalité"],[1,"јазик","jazik","langue"],[1,"македонски","makedonski","macédonien"],[1,"француски","francuski","français"],[1,"англиски","angliski","anglais"],[1,"странец","stranec","étranger"],[1,"страна","strana","côté / étrangère (selon contexte)"],[1,"возраст","vozrast","âge"],[1,"година","godina","année"],[1,"роденден","rodenden","anniversaire"],[1,"роден","roden","né"],[1,"родена","rodena","née"],[1,"студент","student","étudiant"],[1,"студентка","studentka","étudiante"],[1,"ученик","učenik","élève"],[1,"ученичка","učenička","élève (f.)"],[1,"работник","rabotnik","travailleur"],[1,"работа","rabota","travail"],[1,"професија","profesija","profession"],[2,"што","što","quoi / que"],[2,"кој","koj","qui / lequel"],[2,"која","koja","laquelle"],[2,"кое","koe","lequel (neutre)"],[2,"кои","koi","lesquels"],[2,"кого","kogo","qui (objet)"],[2,"каде","kade","où"],[2,"од каде","od kade","d’où"],[2,"камо","kamo","vers où"],[2,"кога","koga","quand"],[2,"зошто","zošto","pourquoi"],[2,"како","kako","comment"],[2,"колку","kolku","combien"],[2,"дали","dali","est-ce que"],[2,"чиј","čij","à qui / de qui"],[2,"чија","čija","de qui"],[2,"чие","čie","de qui (neutre)"],[2,"чии","čii","de qui (pluriel)"],[2,"кој/која","koj/koja","quel / quelle"],[2,"каков","kakov","quel genre de"],[2,"каква","kakva","quelle sorte de"],[2,"таков","takov","tel / pareil"],[2,"нешто","nešto","quelque chose"],[2,"некој","nekoj","quelqu’un"],[2,"некогаш","nekogaš","parfois / autrefois"],[2,"никаде","nikade","nulle part"],[2,"ништо","ništo","rien"],[2,"никој","nikoj","personne"],[3,"нула","nula","zéro"],[3,"еден","eden","un"],[3,"два","dva","deux"],[3,"три","tri","trois"],[3,"четири","četiri","quatre"],[3,"пет","pet","cinq"],[3,"шест","šest","six"],[3,"седум","sedum","sept"],[3,"осум","osum","huit"],[3,"девет","devet","neuf"],[3,"десет","deset","dix"],[3,"единаесет","edinaeset","onze"],[3,"дванаесет","dvanaeset","douze"],[3,"тринаесет","trinaeset","treize"],[3,"четиринаесет","četirinaeset","quatorze"],[3,"петнаесет","petnaeset","quinze"],[3,"шеснаесет","šesnaeset","seize"],[3,"седумнаесет","sedumnaeset","dix-sept"],[3,"осумнаесет","osumnaeset","dix-huit"],[3,"деветнаесет","devetnaeset","dix-neuf"],[3,"дваесет","dvaeset","vingt"],[3,"триесет","trieset","trente"],[3,"четириесет","četirieset","quarante"],[3,"педесет","pedeset","cinquante"],[3,"шеесет","šeeset","soixante"],[3,"седумдесет","sedumdeset","soixante-dix"],[3,"осумдесет","osumdeset","quatre-vingts"],[3,"деведесет","devedeset","quatre-vingt-dix"],[3,"сто","sto","cent"],[3,"илјада","iljada","mille"],[3,"милион","milion","million"],[3,"прв","prv","premier"],[3,"прва","prva","première"],[3,"втор","vtor","deuxième"],[3,"втора","vtora","deuxième (f.)"],[3,"трет","tret","troisième"],[3,"третa","treta","troisième (f.)"],[3,"половина","polovina","moitié"],[3,"четвртина","četvrtina","quart"],[3,"пар","par","paire"],[3,"многу","mnogu","beaucoup"],[3,"малку","malku","peu / un peu"],[3,"повеќе","poveḱe","plus"],[3,"помалку","pomalku","moins"],[3,"сите","site","tous"],[3,"сè","sè","tout"],[3,"неколку","nekolku","quelques"],[3,"доволно","dovolno","assez"],[4,"ден","den","jour"],[4,"ноќ","noḱ","nuit"],[4,"утро","utro","matin"],[4,"пладне","pladne","midi"],[4,"попладне","popladne","après-midi"],[4,"вечер","večer","soir"],[4,"полноќ","polnoḱ","minuit"],[4,"час","čas","heure"],[4,"минута","minuta","minute"],[4,"секунда","sekunda","seconde"],[4,"недела","nedela","semaine / dimanche"],[4,"месец","mesec","mois"],[4,"година","godina","année"],[4,"денес","denes","aujourd’hui"],[4,"вчера","včera","hier"],[4,"утре","utre","demain"],[4,"завчера","zavčera","avant-hier"],[4,"задутре","zadutre","après-demain"],[4,"сега","sega","maintenant"],[4,"потоа","potoa","ensuite"],[4,"пред","pred","avant"],[4,"после","posle","après"],[4,"рано","rano","tôt"],[4,"доцна","docna","tard"],[4,"секогаш","sekogaš","toujours"],[4,"често","često","souvent"],[4,"понекогаш","ponekogaš","parfois"],[4,"ретко","retko","rarement"],[4,"никогаш","nikogaš","jamais"],[4,"понеделник","ponedelnik","lundi"],[4,"вторник","vtornik","mardi"],[4,"среда","sreda","mercredi"],[4,"четврток","četvrtok","jeudi"],[4,"петок","petok","vendredi"],[4,"сабота","sabota","samedi"],[4,"недела","nedela","dimanche"],[4,"јануари","januari","janvier"],[4,"февруари","fevruari","février"],[4,"март","mart","mars"],[4,"април","april","avril"],[4,"мај","maj","mai"],[4,"јуни","juni","juin"],[4,"јули","juli","juillet"],[4,"август","avgust","août"],[4,"септември","septemvri","septembre"],[4,"октомври","oktomvri","octobre"],[4,"ноември","noemvri","novembre"],[4,"декември","dekemvri","décembre"],[4,"пролет","prolet","printemps"],[4,"лето","leto","été"],[4,"есен","esen","automne"],[4,"зима","zima","hiver"],[4,"датум","datum","date"],[4,"календар","kalendar","calendrier"],[4,"часовник","časovnik","horloge / montre"],[5,"семејство","semejstvo","famille"],[5,"родител","roditel","parent"],[5,"татко","tatko","père"],[5,"мајка","majka","mère"],[5,"родители","roditeli","parents"],[5,"син","sin","fils"],[5,"ќерка","ḱerka","fille"],[5,"брат","brat","frère"],[5,"сестра","sestra","sœur"],[5,"баба","baba","grand-mère"],[5,"дедо","dedo","grand-père"],[5,"внук","vnuk","petit-fils"],[5,"внука","vnuka","petite-fille"],[5,"сопруг","soprug","mari"],[5,"сопруга","sopruga","épouse"],[5,"маж","maž","homme / mari"],[5,"жена","žena","femme"],[5,"дете","dete","enfant"],[5,"деца","deca","enfants"],[5,"момче","momče","garçon"],[5,"девојче","devojče","petite fille"],[5,"девојка","devojka","fille / jeune femme"],[5,"пријател","prijatel","ami"],[5,"пријателка","prijatelka","amie"],[5,"колега","kolega","collègue"],[5,"колешка","koleška","collègue (f.)"],[5,"сосед","sosed","voisin"],[5,"сосетка","sosetka","voisine"],[5,"луѓе","luǵe","gens"],[5,"човек","čovek","personne / homme"],[5,"господин","gospodin","monsieur"],[5,"госпоѓа","gospoǵa","madame"],[5,"госпоѓица","gospoǵica","mademoiselle"],[5,"бебе","bebe","bébé"],[6,"тело","telo","corps"],[6,"глава","glava","tête"],[6,"лице","lice","visage"],[6,"око","oko","œil"],[6,"очи","oči","yeux"],[6,"уво","uvo","oreille"],[6,"нос","nos","nez"],[6,"уста","usta","bouche"],[6,"заб","zab","dent"],[6,"јазик","jazik","langue"],[6,"врат","vrat","cou"],[6,"рамо","ramo","épaule"],[6,"рака","raka","bras / main"],[6,"дланка","dlanka","paume"],[6,"прст","prst","doigt"],[6,"нога","noga","jambe / pied"],[6,"стапало","stapalo","pied"],[6,"колено","koleno","genou"],[6,"стомак","stomak","ventre"],[6,"грб","grb","dos"],[6,"коса","kosa","cheveux"],[6,"кожа","koža","peau"],[6,"крв","krv","sang"],[6,"срце","srce","cœur"],[6,"здравје","zdravje","santé"],[6,"здрав","zdrav","sain"],[6,"болен","bolen","malade"],[6,"болка","bolka","douleur"],[6,"болест","bolest","maladie"],[6,"настинка","nastinka","rhume"],[6,"треска","treska","fièvre"],[6,"кашлица","kašlica","toux"],[6,"лекар","lekar","médecin"],[6,"доктор","doktor","docteur"],[6,"медицинска сестра","medicinska sestra","infirmière"],[6,"болница","bolnica","hôpital"],[6,"аптека","apteka","pharmacie"],[6,"лек","lek","médicament"],[6,"помош","pomoš","aide"],[6,"итно","itno","urgent"],[6,"боли","boli","faire mal"],[6,"чувствувам","čuvstvuvam","sentir / ressentir"],[7,"куќа","kuḱa","maison"],[7,"дом","dom","maison / foyer"],[7,"стан","stan","appartement"],[7,"зграда","zgrada","immeuble"],[7,"соба","soba","pièce / chambre"],[7,"дневна соба","dnevna soba","salon"],[7,"спална соба","spalna soba","chambre"],[7,"кујна","kujna","cuisine"],[7,"бања","banja","salle de bain"],[7,"тоалет","toalet","toilettes"],[7,"ходник","hodnik","couloir"],[7,"балкон","balkon","balcon"],[7,"градина","gradina","jardin"],[7,"двор","dvor","cour"],[7,"врата","vrata","porte"],[7,"прозорец","prozorec","fenêtre"],[7,"ѕид","dzid","mur"],[7,"под","pod","sol"],[7,"таван","tavan","plafond / grenier"],[7,"маса","masa","table"],[7,"стол","stol","chaise"],[7,"кревет","krevet","lit"],[7,"шкаф","škaf","armoire"],[7,"кауч","kauč","canapé"],[7,"софа","sofa","canapé"],[7,"ламба","lamba","lampe"],[7,"светло","svetlo","lumière"],[7,"клуч","kluč","clé"],[7,"телевизор","televizor","télévision"],[7,"радио","radio","radio"],[7,"фрижидер","frižider","réfrigérateur"],[7,"шпорет","šporet","cuisinière"],[7,"машина за перење","mašina za perenje","machine à laver"],[7,"чист","čist","propre"],[7,"валкан","valkan","sale"],[7,"отворен","otvoren","ouvert"],[7,"затворен","zatvoren","fermé"],[7,"внатре","vnatre","à l’intérieur"],[7,"надвор","nadvor","dehors"],[8,"облека","obleka","vêtements"],[8,"кошулa","košula","chemise"],[8,"маица","maica","T-shirt"],[8,"блуза","bluza","blouse / haut"],[8,"панталони","pantaloni","pantalon"],[8,"фармерки","farmerki","jean"],[8,"здолниште","zdolnište","jupe"],[8,"фустан","fustan","robe"],[8,"јакна","jakna","veste"],[8,"капут","kaput","manteau"],[8,"палто","palto","manteau"],[8,"џемпер","džemper","pull"],[8,"чевли","čevli","chaussures"],[8,"чевел","čevel","chaussure"],[8,"чорапи","čorapi","chaussettes"],[8,"шапка","šapka","bonnet / chapeau"],[8,"шешир","šešir","chapeau"],[8,"ракавици","rakavici","gants"],[8,"шал","šal","écharpe"],[8,"појас","pojas","ceinture"],[8,"чанта","čanta","sac"],[8,"ранец","ranec","sac à dos"],[8,"очила","očila","lunettes"],[8,"чадор","čador","parapluie"],[8,"џеб","džeb","poche"],[8,"боја","boja","couleur"],[8,"голем","golem","grand"],[8,"мал","mal","petit"],[9,"храна","hrana","nourriture"],[9,"пијалак","pijalak","boisson"],[9,"вода","voda","eau"],[9,"кафе","kafe","café"],[9,"чај","čaj","thé"],[9,"млеко","mleko","lait"],[9,"сок","sok","jus"],[9,"пиво","pivo","bière"],[9,"вино","vino","vin"],[9,"леб","leb","pain"],[9,"путер","puter","beurre"],[9,"сирење","sirenje","fromage"],[9,"јогурт","jogurt","yaourt"],[9,"јајце","jajce","œuf"],[9,"месо","meso","viande"],[9,"пилешко","pileško","poulet"],[9,"риба","riba","poisson"],[9,"колбас","kolbas","saucisse"],[9,"шунка","šunka","jambon"],[9,"ориз","oriz","riz"],[9,"тестенини","testenini","pâtes"],[9,"супа","supa","soupe"],[9,"салата","salata","salade"],[9,"сендвич","sendvič","sandwich"],[9,"пицa","pica","pizza"],[9,"торта","torta","gâteau"],[9,"колач","kolač","pâtisserie / gâteau"],[9,"чоколадо","čokolado","chocolat"],[9,"шеќер","šeḱer","sucre"],[9,"сол","sol","sel"],[9,"бибер","biber","poivre"],[9,"масло","maslo","huile"],[9,"овошје","ovošje","fruits"],[9,"јаболко","jabolko","pomme"],[9,"круша","kruša","poire"],[9,"банана","banana","banane"],[9,"портокал","portokal","orange"],[9,"лимон","limon","citron"],[9,"грозје","grozje","raisin"],[9,"лубеница","lubenica","pastèque"],[9,"зеленчук","zelenčuk","légumes"],[9,"домат","domat","tomate"],[9,"краставица","krastavica","concombre"],[9,"компир","kompir","pomme de terre"],[9,"морков","morkov","carotte"],[9,"кромид","kromid","oignon"],[9,"лук","luk","ail"],[9,"ресторан","restoran","restaurant"],[9,"кафеана","kafeana","café / taverne"],[9,"мени","meni","menu"],[9,"сметка","smetka","addition"],[9,"порција","porcija","portion"],[9,"чаша","čaša","verre / tasse"],[9,"шолја","šolja","tasse"],[9,"шише","šiše","bouteille"],[9,"чинија","činija","assiette / bol"],[9,"лажица","lažica","cuillère"],[9,"виљушка","viljuška","fourchette"],[9,"нож","nož","couteau"],[9,"вкусен","vkusen","délicieux / savoureux"],[9,"слатко","slatko","sucré"],[9,"солено","soleno","salé"],[9,"жешко","žeško","chaud / épicé selon contexte"],[9,"ладно","ladno","froid"],[10,"град","grad","ville"],[10,"село","selo","village"],[10,"улица","ulica","rue"],[10,"пат","pat","route / chemin"],[10,"плоштад","ploštad","place"],[10,"парк","park","parc"],[10,"центар","centar","centre"],[10,"продавница","prodavnica","magasin"],[10,"супермаркет","supermarket","supermarché"],[10,"пазар","pazar","marché"],[10,"банка","banka","banque"],[10,"пошта","pošta","poste"],[10,"полиција","policija","police"],[10,"полициска станица","policiska stanica","commissariat"],[10,"болница","bolnica","hôpital"],[10,"аптека","apteka","pharmacie"],[10,"училиште","učilište","école"],[10,"универзитет","univerzitet","université"],[10,"библиотека","biblioteka","bibliothèque"],[10,"музеј","muzej","musée"],[10,"кино","kino","cinéma"],[10,"театар","teatar","théâtre"],[10,"хотел","hotel","hôtel"],[10,"станица","stanica","gare / station"],[10,"автобуска станица","avtobuska stanica","gare routière"],[10,"железничка станица","železnička stanica","gare ferroviaire"],[10,"аеродром","aerodrom","aéroport"],[10,"црква","crkva","église"],[10,"џамија","džamija","mosquée"],[10,"тоалет","toalet","toilettes"],[10,"банкомат","bankomat","distributeur"],[10,"адреса","adresa","adresse"],[10,"влез","vlez","entrée"],[10,"излез","izlez","sortie"],[11,"автомобил","avtomobil","voiture"],[11,"кола","kola","voiture"],[11,"автобус","avtobus","bus"],[11,"воз","voz","train"],[11,"авион","avion","avion"],[11,"такси","taksi","taxi"],[11,"велосипед","velosiped","vélo"],[11,"мотор","motor","moto"],[11,"брод","brod","bateau"],[11,"карта","karta","billet / carte"],[11,"билет","bilet","billet"],[11,"пасош","pasoš","passeport"],[11,"багаж","bagaž","bagage"],[11,"куфер","kufer","valise"],[11,"седиште","sedište","siège"],[11,"перон","peron","quai"],[11,"станица","stanica","station / gare"],[11,"патување","patuvanje","voyage"],[11,"пат","pat","route"],[11,"пристигнување","pristignuvanje","arrivée"],[11,"поаѓање","poaǵanje","départ"],[11,"доаѓа","doaǵa","arrive / vient"],[11,"оди","odi","va"],[11,"лево","levo","gauche"],[11,"десно","desno","droite"],[11,"право","pravo","tout droit"],[11,"близу","blizu","près"],[11,"далеку","daleku","loin"],[11,"назад","nazad","en arrière / retour"],[11,"напред","napred","en avant"],[11,"овде","ovde","ici"],[11,"тука","tuka","ici"],[11,"таму","tamu","là-bas"],[11,"каде","kade","où"],[11,"извинете, каде е...?","izvinete, kade e...?","excusez-moi, où est... ?"],[11,"колку чини...?","kolku čini...?","combien coûte... ?"],[12,"купувам","kupuvam","acheter"],[12,"продавам","prodavam","vendre"],[12,"цена","cena","prix"],[12,"евтин","evtin","bon marché"],[12,"скап","skap","cher"],[12,"пари","pari","argent"],[12,"денар","denar","denar"],[12,"евро","evro","euro"],[12,"кредитна картичка","kreditna kartička","carte bancaire"],[12,"готовина","gotovina","espèces"],[12,"сметка","smetka","addition / facture"],[12,"касa","kasa","caisse"],[12,"касир","kasir","caissier"],[12,"продавач","prodavač","vendeur"],[12,"големина","golemina","taille"],[12,"килограм","kilogram","kilogramme"],[12,"грам","gram","gramme"],[12,"литар","litar","litre"],[12,"половина","polovina","moitié"],[12,"куп","kup","tas / pile"],[12,"парче","parče","morceau"],[12,"само","samo","seulement"],[12,"уште","ušte","encore"],[12,"повторно","povtorno","de nouveau"],[12,"сакам","sakam","vouloir / aimer"],[12,"не сакам","ne sakam","ne pas vouloir / aimer"],[12,"ми се допаѓа","mi se dopaga","ça me plaît"],[12,"не ми се допаѓа","ne mi se dopaga","ça ne me plaît pas"],[12,"може ли...?","može li...?","est-ce possible... ?"],[12,"имате ли...?","imate li...?","avez-vous... ?"],[13,"училиште","učilište","école"],[13,"ученик","učenik","élève"],[13,"наставник","nastavnik","enseignant"],[13,"наставничка","nastavnička","enseignante"],[13,"професор","profesor","professeur"],[13,"студент","student","étudiant"],[13,"универзитет","univerzitet","université"],[13,"час","čas","cours / heure"],[13,"лекција","lekcija","leçon"],[13,"домашна задача","domašna zadača","devoir"],[13,"книга","kniga","livre"],[13,"тетратка","tetratka","cahier"],[13,"страница","stranica","page"],[13,"збор","zbor","mot"],[13,"реченица","rečenica","phrase"],[13,"прашање","prašanje","question"],[13,"одговор","odgovor","réponse"],[13,"пример","primer","exemple"],[13,"тест","test","test"],[13,"испит","ispit","examen"],[13,"писмо","pismo","lettre"],[13,"пенкало","penkalo","stylo"],[13,"молив","moliv","crayon"],[13,"гума","guma","gomme"],[13,"хартија","hartija","papier"],[13,"табла","tabla","tableau"],[13,"чита","čita","lire"],[13,"пишува","pišuva","écrire"],[13,"слуша","sluša","écouter"],[13,"зборува","zboruva","parler"],[13,"разбира","razbira","comprendre"],[13,"преведува","preveduva","traduire"],[13,"учи","uči","apprendre / étudier"],[13,"знае","znae","savoir"],[13,"повторува","povtoruva","répéter"],[14,"работа","rabota","travail"],[14,"работи","raboti","travailler"],[14,"канцеларија","kancelarija","bureau"],[14,"фирма","firma","entreprise"],[14,"компанија","kompanija","société"],[14,"шеф","šef","chef / patron"],[14,"колега","kolega","collègue"],[14,"состанок","sostanok","réunion"],[14,"пауза","pauza","pause"],[14,"плата","plata","salaire"],[14,"професија","profesija","profession"],[14,"лекар","lekar","médecin"],[14,"наставник","nastavnik","enseignant"],[14,"професор","profesor","professeur"],[14,"инженер","inžener","ingénieur"],[14,"адвокат","advokat","avocat"],[14,"полицаец","policaec","policier"],[14,"продавач","prodavač","vendeur"],[14,"келнер","kelner","serveur"],[14,"готвач","gotvač","cuisinier"],[14,"возач","vozač","conducteur"],[14,"земјоделец","zemjodelec","agriculteur"],[14,"уметник","umetnik","artiste"],[14,"музичар","muzičar","musicien"],[15,"слободно време","slobodno vreme","temps libre"],[15,"музика","muzika","musique"],[15,"филм","film","film"],[15,"телевизија","televizija","télévision"],[15,"книга","kniga","livre"],[15,"спорт","sport","sport"],[15,"фудбал","fudbal","football"],[15,"кошарка","košarka","basket"],[15,"тенис","tenis","tennis"],[15,"пливање","plivanje","natation"],[15,"трчање","trčanje","course"],[15,"прошетка","prošetka","promenade"],[15,"игра","igra","jeu"],[15,"играчка","igračka","jouet"],[15,"фотографија","fotografija","photo"],[15,"песна","pesna","chanson"],[15,"концерт","koncert","concert"],[15,"празник","praznik","fête / jour férié"],[15,"одмор","odmor","vacances / repos"],[15,"викенд","vikend","week-end"],[15,"среќен","sreḱen","heureux"],[15,"тажен","tažen","triste"],[15,"уморен","umoren","fatigué"],[15,"досаден","dosaden","ennuyeux"],[15,"интересен","interesen","intéressant"],[16,"животно","životno","animal"],[16,"куче","kuče","chien"],[16,"мачка","mačka","chat"],[16,"птица","ptica","oiseau"],[16,"риба","riba","poisson"],[16,"коњ","konj","cheval"],[16,"крава","krava","vache"],[16,"свиња","svinja","cochon"],[16,"овца","ovca","mouton"],[16,"коза","koza","chèvre"],[16,"кокошка","kokoška","poule"],[16,"зајак","zajak","lapin"],[16,"глушец","glušec","souris"],[16,"мече","meče","ourson / petit ours"],[16,"лав","lav","lion"],[16,"тигар","tigar","tigre"],[16,"слон","slon","éléphant"],[16,"мајмун","majmun","singe"],[17,"природа","priroda","nature"],[17,"сонце","sonce","soleil"],[17,"месечина","mesečina","clair de lune"],[17,"ѕвезда","dzvezda","étoile"],[17,"небо","nebo","ciel"],[17,"облак","oblak","nuage"],[17,"дожд","dožd","pluie"],[17,"снег","sneg","neige"],[17,"ветер","veter","vent"],[17,"магла","magla","brouillard"],[17,"време","vreme","temps / météo"],[17,"топло","toplo","chaud"],[17,"ладно","ladno","froid"],[17,"свежо","svežo","frais"],[17,"врне","vrne","il pleut"],[17,"врне снег","vrne sneg","il neige"],[17,"сончево","sončevo","ensoleillé"],[17,"облачно","oblačno","nuageux"],[17,"дрво","drvo","arbre / bois"],[17,"цвет","cvet","fleur"],[17,"трева","treva","herbe"],[17,"шума","šuma","forêt"],[17,"планина","planina","montagne"],[17,"река","reka","rivière"],[17,"езеро","ezero","lac"],[17,"море","more","mer"],[17,"плажа","plaža","plage"],[17,"остров","ostrov","île"],[17,"земја","zemja","terre / sol"],[17,"камeн","kamen","pierre"],[18,"боја","boja","couleur"],[18,"црвен","crven","rouge"],[18,"црвена","crvena","rouge (f.)"],[18,"црно","crno","noir / noir neutre"],[18,"црн","crn","noir"],[18,"бел","bel","blanc"],[18,"бела","bela","blanche"],[18,"жолт","žolt","jaune"],[18,"зелен","zelen","vert"],[18,"син","sin","bleu"],[18,"светло син","svetlo sin","bleu clair"],[18,"темно син","temno sin","bleu foncé"],[18,"кафеав","kafeav","marron"],[18,"сив","siv","gris"],[18,"розов","rozov","rose"],[18,"портокалов","portokalov","orange"],[18,"виолетов","violetov","violet"],[19,"голем","golem","grand"],[19,"мал","mal","petit"],[19,"долг","dolg","long"],[19,"краток","kratok","court"],[19,"висок","visok","haut / grand"],[19,"низок","nizok","bas / petit"],[19,"млад","mlad","jeune"],[19,"стар","star","vieux / ancien"],[19,"нов","nov","nouveau"],[19,"добар","dobar","bon"],[19,"лош","loš","mauvais"],[19,"убав","ubav","beau"],[19,"грд","grd","laid"],[19,"лесен","lesen","facile"],[19,"тежок","težok","difficile / lourd"],[19,"брз","brz","rapide"],[19,"бавен","baven","lent"],[19,"топол","topol","chaud"],[19,"ладен","laden","froid"],[19,"чист","čist","propre"],[19,"валкан","valkan","sale"],[19,"отворен","otvoren","ouvert"],[19,"затворен","zatvoren","fermé"],[19,"полн","poln","plein"],[19,"празен","prazen","vide"],[19,"нов","nov","neuf / nouveau"],[19,"стар","star","vieux"],[19,"силен","silen","fort"],[19,"слаб","slab","faible / mince"],[19,"убав","ubav","joli / beau"],[19,"важен","važen","important"],[19,"готов","gotov","prêt"],[19,"зафатен","zafaten","occupé"],[19,"слободен","sloboden","libre"],[19,"среќен","sreḱen","heureux"],[19,"тажен","tažen","triste"],[19,"лут","lut","en colère"],[19,"исплашен","isplašen","effrayé"],[19,"изненаден","iznenaden","surpris"],[19,"уморен","umoren","fatigué"],[19,"гладен","gladen","affamé"],[19,"жеден","žeden","assoiffé"],[19,"болен","bolen","malade"],[19,"здрав","zdrav","en bonne santé"],[19,"богат","bogat","riche"],[19,"сиромашен","siromašen","pauvre"],[19,"скап","skap","cher"],[19,"евтин","evtin","bon marché"],[19,"интересен","interesen","intéressant"],[19,"досаден","dosaden","ennuyeux"],[19,"прав","prav","correct / droit"],[19,"погрешен","pogrešen","faux / incorrect"],[20,"многу","mnogu","beaucoup / très"],[20,"малку","malku","peu"],[20,"многу добро","mnogu dobro","très bien"],[20,"добро","dobro","bien"],[20,"лошо","lošo","mal"],[20,"тука","tuka","ici"],[20,"таму","tamu","là-bas"],[20,"овде","ovde","ici"],[20,"надвор","nadvor","dehors"],[20,"внатре","vnatre","dedans"],[20,"горе","gore","en haut"],[20,"долу","dolu","en bas"],[20,"лево","levo","à gauche"],[20,"десно","desno","à droite"],[20,"право","pravo","tout droit"],[20,"заедно","zaedno","ensemble"],[20,"сам","sam","seul"],[20,"веќе","veḱe","déjà"],[20,"сè уште","sè ušte","encore / toujours"],[20,"уште","ušte","encore"],[20,"само","samo","seulement"],[20,"можеби","možebi","peut-être"],[20,"навистина","navistina","vraiment"],[20,"секогаш","sekogaš","toujours"],[20,"често","često","souvent"],[20,"понекогаш","ponekogaš","parfois"],[20,"ретко","retko","rarement"],[20,"никогаш","nikogaš","jamais"],[20,"повторно","povtorno","de nouveau"],[20,"веднаш","vednaš","immédiatement"],[20,"речиси","rečisi","presque"],[20,"многу","mnogu","beaucoup"],[20,"доволно","dovolno","assez"],[20,"скоро","skoro","bientôt / presque"],[20,"далеку","daleku","loin"],[20,"близу","blizu","près"],[21,"во","vo","dans / en / à"],[21,"на","na","à / sur / de"],[21,"од","od","de / depuis"],[21,"до","do","jusqu’à / chez"],[21,"за","za","pour"],[21,"со","so","avec"],[21,"без","bez","sans"],[21,"кај","kaj","chez / auprès de"],[21,"пред","pred","devant / avant"],[21,"зад","zad","derrière / après"],[21,"над","nad","au-dessus de"],[21,"под","pod","sous"],[21,"меѓу","meǵu","entre"],[21,"покрај","pokraj","à côté de"],[21,"околу","okolu","autour de"],[21,"низ","niz","à travers"],[21,"преку","preku","à travers / par-dessus"],[21,"кон","kon","vers"],[21,"по","po","après / par / selon contexte"],[21,"наспроти","nasproti","en face de"],[22,"и","i","et"],[22,"а","a","et / tandis que / mais"],[22,"но","no","mais"],[22,"или","ili","ou"],[22,"затоа што","zatoa što","parce que"],[22,"бидејќи","bidejḱi","puisque / parce que"],[22,"ако","ako","si"],[22,"дека","deka","que"],[22,"кога","koga","quand"],[22,"додека","dodeka","pendant que"],[22,"па","pa","puis / alors"],[22,"затоа","zatoa","donc / c’est pourquoi"],[22,"значи","znači","donc / cela signifie"],[22,"исто така","isto taka","aussi"],[22,"само што","samo što","à peine / seulement"],[22,"прво","prvo","d’abord"],[22,"потоа","potoa","ensuite"],[22,"на крај","na kraj","à la fin"],[23,"сум","sum","être"],[23,"бидам","bidam","être / devenir"],[23,"имам","imam","avoir"],[23,"немам","nemam","ne pas avoir"],[23,"можам","možam","pouvoir"],[23,"сакам","sakam","vouloir / aimer"],[23,"треба","treba","devoir / falloir"],[23,"морам","moram","devoir / être obligé"],[23,"знам","znam","savoir"],[23,"разбирам","razbiram","comprendre"],[23,"зборувам","zboruvam","parler"],[23,"кажувам","kažuvam","dire / raconter"],[23,"прашувам","prašuvam","demander"],[23,"одговарам","odgovaram","répondre"],[23,"викам","vikam","appeler / dire"],[23,"се викам","se vikam","s’appeler"],[23,"живеам","živeam","habiter / vivre"],[23,"доаѓам","doaǵam","venir"],[23,"одам","odam","aller"],[23,"влегувам","vleguvam","entrer"],[23,"излегувам","izleguvam","sortir"],[23,"се враќам","se vraḱam","revenir"],[23,"останувам","ostanuvam","rester"],[23,"седам","sedam","être assis / rester"],[23,"станувам","stanuvam","se lever / devenir"],[23,"чекам","čekam","attendre"],[23,"барам","baram","chercher / demander"],[23,"наоѓам","naoǵam","trouver"],[23,"гледам","gledam","voir / regarder"],[23,"слушам","slušam","écouter"],[23,"читам","čitam","lire"],[23,"пишувам","pišuvam","écrire"],[23,"учам","učam","apprendre / étudier"],[23,"работам","rabotam","travailler"],[23,"правам","pravam","faire"],[23,"користам","koristam","utiliser"],[23,"купувам","kupuvam","acheter"],[23,"плаќам","plaḱam","payer"],[23,"продавам","prodavam","vendre"],[23,"јадам","jadam","manger"],[23,"пијам","pijam","boire"],[23,"готвам","gotvam","cuisiner"],[23,"сакам","sakam","aimer / vouloir"],[23,"спијам","spijam","dormir"],[23,"живеам","živeam","vivre / habiter"],[23,"се будам","se budam","se réveiller"],[23,"се туширам","se tuširam","se doucher"],[23,"се мијам","se mijam","se laver"],[23,"облекувам","oblekuvam","habiller / mettre"],[23,"носи","nosi","porter"],[23,"отворам","otvoram","ouvrir"],[23,"затворам","zatvoram","fermer"],[23,"вклучувам","vklučuvam","allumer / mettre en marche"],[23,"исклучувам","isklučuvam","éteindre"],[23,"почнувам","počnuvam","commencer"],[23,"завршувам","završuvam","finir"],[23,"помагам","pomagam","aider"],[23,"потребно е","potrebno e","il faut"],[23,"чувствувам","čuvstvuvam","sentir"],[23,"мислам","mislam","penser"],[23,"верувам","veruvam","croire"],[23,"заборавам","zaboravam","oublier"],[23,"се сеќавам","se seḱavam","se souvenir"],[23,"заборави","zaboravi","oublier / oublie"],[23,"зборува","zboruva","parler"],[23,"играм","igram","jouer"],[23,"пливам","plivam","nager"],[23,"трчам","trčam","courir"],[23,"патувам","patuvam","voyager"],[23,"возам","vozam","conduire"],[23,"летам","letam","voler"],[23,"шетам","šetam","se promener"],[23,"се среќавам","se sreḱavam","rencontrer"],[23,"запознавам","zapoznavam","faire connaissance"],[23,"сакам да","sakam da","je veux"],[23,"можам да","možam da","je peux"],[23,"треба да","treba da","je dois / il faut que"],[23,"морам да","moram da","je dois"],[24,"кажи","kaži","dis"],[24,"кажете","kažete","dites"],[24,"повтори","povtori","répète"],[24,"повторете","povtorete","répétez"],[24,"зборувајте побавно","zboruvajte pobavno","parlez plus lentement"],[24,"не разбирам","ne razbiram","je ne comprends pas"],[24,"разбирам","razbiram","je comprends"],[24,"не знам","ne znam","je ne sais pas"],[24,"не зборувам добро македонски","ne zboruvam dobro makedonski","je ne parle pas bien macédonien"],[24,"зборувате ли англиски?","zboruvate li angliski?","parlez-vous anglais ?"],[24,"што значи...?","što znači...?","que signifie... ?"],[24,"како се вели...?","kako se veli...?","comment dit-on... ?"],[24,"како се пишува...?","kako se pišuva...?","comment cela s’écrit-il ?"],[24,"може ли да повторите?","može li da povtorite?","pouvez-vous répéter ?"],[24,"може ли побавно?","može li pobavno?","plus lentement, s’il vous plaît ?"],[24,"што е ова?","što e ova?","qu’est-ce que c’est ?"],[24,"кој е тој?","koj e toj?","qui est-il ?"],[24,"каде е...?","kade e...?","où est... ?"],[24,"колку чини...?","kolku čini...?","combien coûte... ?"],[24,"имате ли...?","imate li...?","avez-vous... ?"],[24,"како се викаш?","kako se vikaš?","comment t’appelles-tu ?"],[24,"како се викате?","kako se vikate?","comment vous appelez-vous ?"],[24,"од каде си?","od kade si?","d’où viens-tu ?"],[24,"од каде сте?","od kade ste?","d’où êtes-vous ?"],[24,"каде живееш?","kade živeeš?","où habites-tu ?"],[24,"што работиш?","što rabotiš?","que fais-tu comme travail ?"],[24,"колку години имаш?","kolku godini imaš?","quel âge as-tu ?"],[24,"што правиш?","što praviš?","qu’est-ce que tu fais ?"],[24,"што сакаш?","što sakaš?","qu’est-ce que tu veux / aimes ?"],[25,"Јас сум од Франција.","Jas sum od Francija.","Je viens de France."],[25,"Живеам во ...","Živeam vo ...","J’habite à ..."],[25,"Се викам ...","Se vikam ...","Je m’appelle ..."],[25,"Имам ... години.","Imam ... godini.","J’ai ... ans."],[25,"Зборувам француски.","Zboruvam francuski.","Je parle français."],[25,"Малку зборувам македонски.","Malku zboruvam makedonski.","Je parle un peu macédonien."],[25,"Не разбирам.","Ne razbiram.","Je ne comprends pas."],[25,"Може ли да помогнете?","Može li da pomognete?","Pouvez-vous aider ?"],[25,"Каде е тоалетот?","Kade e toaletot?","Où sont les toilettes ?"],[25,"Каде е станицата?","Kade e stanicata?","Où est la gare ?"],[25,"Колку чини ова?","Kolku čini ova?","Combien coûte ceci ?"],[25,"Сакам вода.","Sakam voda.","Je veux de l’eau."],[25,"Ќе земам кафе.","Ḱe zemam kafe.","Je vais prendre un café."],[25,"Имам резервација.","Imam rezervacija.","J’ai une réservation."],[25,"Сметката, ве молам.","Smetkata, ve molam.","L’addition, s’il vous plaît."],[25,"Помош!","Pomoš!","À l’aide !"],[25,"Не знам.","Ne znam.","Je ne sais pas."],[25,"Не можам.","Ne možam.","Je ne peux pas."],[25,"Можам.","Možam.","Je peux."],[25,"Сакам да ...","Sakam da ...","Je veux ..."],[25,"Треба да ...","Treba da ...","Je dois / il faut que ..."],[25,"Утре ќе одам ...","Utre ḱe odam ...","Demain, j’irai ..."],[25,"Вчера бев ...","Včera bev ...","Hier, j’étais ..."],[25,"Ми се допаѓа.","Mi se dopaga.","Ça me plaît."],[25,"Не ми се допаѓа.","Ne mi se dopaga.","Ça ne me plaît pas."],[25,"Ова е ...","Ova e ...","C’est ..."],[25,"Тоа е ...","Toa e ...","C’est cela / ça, c’est ..."],[25,"Ова не е ...","Ova ne e ...","Ce n’est pas ..."],[25,"Има ...","Ima ...","Il y a ..."],[25,"Нема ...","Nema ...","Il n’y a pas ..."],[25,"Каде има ...?","Kade ima ...?","Où y a-t-il ... ?"],[25,"Имам проблем.","Imam problem.","J’ai un problème."],[25,"Ми треба помош.","Mi treba pomoš.","J’ai besoin d’aide."],[25,"Добро сум.","Dobro sum.","Je vais bien."],[25,"Не се чувствувам добро.","Ne se čuvstvuvam dobro.","Je ne me sens pas bien."],[26,"ова","ova","ceci / cette chose"],[26,"тоа","toa","cela"],[26,"овој","ovoj","ce/cet"],[26,"оваа","ovaa","cette"],[26,"овие","ovie","ces"],[26,"тој","toj","ce / cet homme"],[26,"таа","taa","cette femme / elle"],[26,"тие","tie","ceux / celles / ils"],[26,"еден","eden","un"],[26,"некој","nekoj","quelqu’un"],[26,"нешто","nešto","quelque chose"],[26,"сите","site","tous"],[26,"секој","sekoj","chaque"],[26,"друг","drug","autre"],[26,"ист","ist","même"],[26,"свој","svoj","son propre"],[26,"цел","cel","entier"],[26,"следен","sleden","suivant"],[26,"последен","posleden","dernier"],[26,"прв","prv","premier"],[27,"будење","budenje","réveil / fait de se réveiller"],[27,"утро","utro","matin"],[27,"станувам","stanuvam","se lever"],[27,"се мијам","se mijam","se laver"],[27,"се туширам","se tuširam","se doucher"],[27,"се облекувам","se oblekuvam","s’habiller"],[27,"појадок","pojadok","petit-déjeuner"],[27,"ручек","ruček","déjeuner"],[27,"вечера","večera","dîner"],[27,"спијам","spijam","dormir"],[27,"работа","rabota","travail"],[27,"училиште","učilište","école"],[27,"пауза","pauza","pause"],[27,"враќање","vraḱanje","retour"],[27,"дома","doma","à la maison"],[27,"денес","denes","aujourd’hui"],[27,"утре","utre","demain"],[27,"вчера","včera","hier"],[28,"работа","rabota","chose / affaire (selon contexte)"],[28,"проблем","problem","problème"],[28,"идеја","ideja","idée"],[28,"прашање","prašanje","question"],[28,"одговор","odgovor","réponse"],[28,"име","ime","nom / prénom"],[28,"збор","zbor","mot"],[28,"јазик","jazik","langue"],[28,"приказна","prikazna","histoire / récit"],[28,"фотографија","fotografija","photo"],[28,"адреса","adresa","adresse"],[28,"порака","poraka","message"],[28,"писмо","pismo","lettre"],[28,"подарок","podarok","cadeau"],[28,"пари","pari","argent"],[28,"среќа","sreḱa","chance / bonheur"],[28,"време","vreme","temps"],[28,"место","mesto","place / endroit"],[28,"место","mesto","endroit"],[28,"пат","pat","chemin"],[28,"дел","del","partie"],[28,"пат","pat","fois"],[28,"потреба","potreba","besoin"],[28,"причина","pričina","raison"],[28,"почеток","početok","début"],[28,"крај","kraj","fin"],[28,"сега","sega","maintenant"],[28,"наскоро","naskoro","bientôt"],[28,"заедно","zaedno","ensemble"],[28,"сам","sam","seul"],[29,"да","da","oui"],[29,"не","ne","non"],[29,"и","i","et"],[29,"но","no","mais"],[29,"или","ili","ou"],[29,"ако","ako","si"],[29,"што","što","quoi"],[29,"кој","koj","qui"],[29,"каде","kade","où"],[29,"кога","koga","quand"],[29,"зошто","zošto","pourquoi"],[29,"како","kako","comment"],[29,"колку","kolku","combien"],[29,"ова","ova","ceci"],[29,"тоа","toa","cela"],[29,"тука","tuka","ici"],[29,"таму","tamu","là"],[29,"сега","sega","maintenant"],[29,"денес","denes","aujourd’hui"],[29,"утре","utre","demain"],[29,"вчера","včera","hier"],[29,"многу","mnogu","beaucoup"],[29,"малку","malku","peu"],[29,"добро","dobro","bien"],[29,"лошо","lošo","mal"],[29,"може","može","pouvoir / il est possible"],[29,"има","ima","il y a / avoir"],[29,"нема","nema","il n’y a pas / ne pas avoir"],[29,"сакам","sakam","je veux / j’aime"],[29,"не сакам","ne sakam","je ne veux pas / je n’aime pas"],[29,"имам","imam","j’ai"],[29,"немам","nemam","je n’ai pas"],[29,"сум","sum","je suis"],[29,"не сум","ne sum","je ne suis pas"],[29,"можам","možam","je peux"],[29,"не можам","ne možam","je ne peux pas"],[29,"знам","znam","je sais"],[29,"не знам","ne znam","je ne sais pas"],[29,"разбирам","razbiram","je comprends"],[29,"не разбирам","ne razbiram","je ne comprends pas"],[29,"благодарам","blagodaram","merci"],[29,"молам","molam","s’il vous plaît / de rien"],[29,"извинете","izvinete","excusez-moi"],[29,"здраво","zdravo","bonjour / salut"],[29,"довидување","doviduvanje","au revoir"]]};
(function(){
  const root=document.getElementById('sec-macedonia');
  if(!root) return;
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

  /* ---- Liste complète (onglet Vocabulaire) ---- */
  const list=root.querySelector('#mk-vlist'), search=root.querySelector('#mk-vsearch'), count=root.querySelector('#mk-vcount'), total=root.querySelector('#mk-vtotal');
  if(list){
    total.textContent='('+MK_A1.e.length+' mots)';
    list.innerHTML=MK_A1.cats.map((name,ci)=>{
      const rows=MK_A1.e.filter(x=>x[0]===ci);
      return `<details class="info-card" data-ci="${ci}"><summary>${ci+1}. ${esc(name)} <span style="font-weight:400;font-size:.85rem;color:var(--muted2);">${rows.length}</span></summary><div class="mk-vtab-wrap"><table class="mk-vtab"><tbody>${rows.map(r=>`<tr data-k="${esc(norm(r[1]+' '+r[2]+' '+r[3]))}"><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table></div></details>`;
    }).join('');
    function filter(){
      const q=norm(search.value.trim()); let n=0;
      list.querySelectorAll('details').forEach(d=>{
        let shown=0;
        d.querySelectorAll('tr').forEach(tr=>{const ok=!q||tr.dataset.k.includes(q); tr.style.display=ok?'':'none'; if(ok)shown++;});
        d.style.display=shown?'':'none';
        if(q) d.open=true; else d.open=false;
        n+=shown;
      });
      count.textContent=q?`${n} résultat${n>1?'s':''}`:'';
    }
    search.addEventListener('input',filter);
  }

  /* ---- Flashcards ---- */
  if(!root.querySelector('#mk-flashcards')) return;
  const CATS={
    all:{label:' Tout'},
    a1:{label:' Vocabulaire A1'},
    places:{label:' Lieux'},
    food:{label:' Cuisine'},
    hist:{label:' Histoire & langue'},
    nosiya:{label:' Носии'}
  };
  const CU=[
    ['places','Capitale du pays','Скопје','Skopje — vieux bazar, forteresse de Kale, mont Vodno'],
    ['places',"Ville historique au bord du lac (UNESCO)",'Охрид','Ohrid'],
    ['places','Ville du sud-ouest, rue Širok Sokak, site d’Heraclea Lyncestis','Битола','Bitola'],
    ['places','Canyon spectaculaire près de Skopje','Кањон Матка','Matka'],
    ['places','Parc national de montagne avec un lac','Маврово','Mavrovo'],
    ['places','Ville de montagne liée à l’insurrection d’Ilinden (1903)','Крушево','Kruševo'],
    ['places','Site archéo-astronomique préhistorique du nord-est','Кокино','Kokino'],
    ['places','Village de montagne des Mijaks, fête du mariage','Галичник','Galičnik'],
    ['food','Haricots cuits au four dans un plat en terre cuite','Тавче гравче','Tavče gravče'],
    ['food','Préparation de poivrons rouges grillés (conserve d’hiver)','Ајвар','Ajvar — très répandu dans les Balkans'],
    ['food','Préparation de légumes (poivrons, tomates)','Пинџур','Pindžur'],
    ['food','Grande pâte ovale garnie de viande (Štip, Veles)','Пастрмајлија','Pastrmajlija'],
    ['food','Tourte de pâte fine (fromage, poireaux, épinards…)','Зелник','Zelnik'],
    ['food',"Truite du lac d’Ohrid",'Охридска пастрмка','Ohridska pastrmka'],
    ['food','Salade tomates, concombre, poivron, fromage blanc','Шопска салата','Šopska salata — commune à plusieurs pays des Balkans'],
    ['food','Café préparé dans un petit récipient','Турско кафе','Tursko kafe — héritage ottoman partagé'],
    ['hist','Langue du pays','Македонски','makedonski — langue slave méridionale, alphabet cyrillique'],
    ['hist','Deux lettres spécifiques du macédonien standard','Ѓ ѓ et Ќ ќ','gj et kj (translittération indicative)'],
    ['hist','Année de l’indépendance','1991','Référendum, sortie progressive de la Yougoslavie'],
    ['hist','Année d’entrée à l’ONU','1993','Sous une appellation provisoire'],
    ['hist','Nom constitutionnel depuis l’accord de Prespa (2018–2019)','Република Северна Македонија','Republika Severna Makedonija'],
    ['hist','Centre religieux et littéraire slave médiéval au bord du lac','Охрид','Ohrid — tradition de Clément d’Ohrid'],
    ['nosiya','Costumes traditionnels','Носии','nosii'],
    ['nosiya','Broderie','Вез','vez'],
    ['nosiya','Laine','Волна','volna'],
    ['nosiya','Tablier','Прегача','pregača']
  ].map(x=>({cat:x[0],fr:x[1],mk:x[2],sub:x[3],tag:CATS[x[0]].label}));
  const A1=MK_A1.e.map(x=>({cat:'a1',theme:x[0],fr:x[3],mk:x[1],sub:x[2],tag:' '+MK_A1.cats[x[0]]}));
  const D=CU.concat(A1).map((c,i)=>(c.id=i,c));

  const card=root.querySelector('#mk-fc-card'), front=root.querySelector('#mk-fc-front'), back=root.querySelector('#mk-fc-back'), sub=root.querySelector('#mk-fc-sub');
  const tagF=root.querySelector('#mk-fc-tag-front'), tagB=root.querySelector('#mk-fc-tag-back');
  const endEl=root.querySelector('#mk-fc-end'), ctrl=root.querySelector('#mk-fc-controls'), prog=root.querySelector('#mk-fc-progress'), chipsEl=root.querySelector('#mk-fc-chips');
  const themeSel=root.querySelector('#mk-fc-theme');
  let cat='all', theme='all', deck=[], pos=0, flipped=false, done=false;
  const known=new Set();
  const missed=new Set();
  const retryBar=root.querySelector('#mk-fc-retry-bar'), retryBtn=root.querySelector('#mk-fc-retry');
  function updRetry(){ retryBtn.disabled=missed.size===0; retryBtn.textContent=' Retravailler mes erreurs ('+missed.size+')'; }

  themeSel.innerHTML='<option value="all">Tous les thèmes ('+A1.length+' mots)</option>'+MK_A1.cats.map((n,i)=>`<option value="${i}">${i+1}. ${esc(n)} (${A1.filter(c=>c.theme===i).length})</option>`).join('');
  themeSel.addEventListener('change',()=>{theme=themeSel.value;build();render();});

  function build(){
    deck=D.filter(c=>(cat==='all'||c.cat===cat)&&(cat!=='a1'||theme==='all'||c.theme===+theme));
    pos=0; done=false; missed.clear(); setFlip(false);
  }
  function setFlip(v){ flipped=v; card.classList.toggle('flipped',v); }
  function renderChips(){
    chipsEl.innerHTML=Object.keys(CATS).map(k=>{
      const n=D.filter(c=>k==='all'||c.cat===k).length;
      return `<button type="button" class="mk-tab${k===cat?' active':''}" data-fc="${k}">${CATS[k].label} (${n})</button>`;
    }).join('');
    themeSel.style.display=cat==='a1'?'':'none';
    chipsEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.fc;build();renderChips();render();}));
  }
  function render(){
    retryBar.style.display=(deck.length&&!done)?'':'none';
    if(!deck.length){ card.style.display='none'; ctrl.style.display='none'; endEl.style.display=''; endEl.textContent='Aucune carte dans cette sélection.'; prog.textContent=''; return; }
    if(done){
      const n=deck.filter(c=>known.has(c.id)).length;
      card.style.display='none'; ctrl.style.display='none'; endEl.style.display='';
      endEl.innerHTML=`<strong>Tour terminé !</strong><p>${n} / ${deck.length} cartes maîtrisées.</p><div class="card-controls" style="justify-content:center;"><button type="button" class="action primary" id="mk-fc-again">↻ Recommencer</button>${n<deck.length?'<button type="button" class="action ghost" id="mk-fc-weak"> Revoir les cartes à revoir</button>':''}</div>`;
      endEl.querySelector('#mk-fc-again').addEventListener('click',()=>{build();render();});
      const w=endEl.querySelector('#mk-fc-weak');
      if(w) w.addEventListener('click',()=>{deck=deck.filter(c=>!known.has(c.id));pos=0;done=false;setFlip(false);render();});
      prog.textContent='';
      return;
    }
    card.style.display=''; ctrl.style.display=''; endEl.style.display='none';
    const c=deck[pos];
    setFlip(false);
    front.textContent=c.fr; back.textContent=c.mk; sub.textContent=c.sub||'';
    tagF.textContent=c.tag; tagB.textContent=c.tag;
    const n=deck.filter(x=>known.has(x.id)).length;
    prog.textContent=`Carte ${pos+1} / ${deck.length} — maîtrisées : ${n}`;
    updRetry();
  }
  function step(d){
    if(!deck.length) return;
    const np=pos+d;
    if(np<0) return;
    if(np>=deck.length){ done=true; render(); return; }
    pos=np; render();
  }
  card.addEventListener('click',()=>setFlip(!flipped));
  root.querySelector('#mk-fc-prev').addEventListener('click',()=>step(-1));
  root.querySelector('#mk-fc-next').addEventListener('click',()=>step(1));
  root.querySelector('#mk-fc-know').addEventListener('click',()=>{if(deck.length){known.add(deck[pos].id);missed.delete(deck[pos].id);step(1);}});
  root.querySelector('#mk-fc-dontknow').addEventListener('click',()=>{if(deck.length){known.delete(deck[pos].id);missed.add(deck[pos].id);step(1);}});
  retryBtn.addEventListener('click',()=>{
    if(!missed.size) return;
    deck=deck.filter(c=>missed.has(c.id)); missed.clear(); pos=0; done=false; setFlip(false); render();
  });
  root.querySelector('#mk-fc-shuffle').addEventListener('click',()=>{
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    pos=0; done=false; render();
  });
  build(); renderChips(); render();
})();

/* ---- Macédoine : histoire détaillée (tout ouvrir / replier) ---- */
(function(){
  const o=document.getElementById('mk-h-open'), c=document.getElementById('mk-h-close'), l=document.getElementById('mk-hlist');
  if(!o||!c||!l) return;
  o.addEventListener('click',()=>l.querySelectorAll('details').forEach(d=>d.open=true));
  c.addEventListener('click',()=>l.querySelectorAll('details').forEach(d=>d.open=false));
})();

/* ---------------- RÉGIONS ---------------- */
(function(){
  const sec = document.getElementById("sec-regions");
  if(!sec) return;
  sec.querySelectorAll(".rg-chip").forEach(ch=>{
    ch.addEventListener("click", ()=>{
      const d = document.getElementById("rg-"+ch.dataset.rg);
      if(!d) return;
      d.open = true;
      d.scrollIntoView({behavior:"smooth", block:"start"});
    });
  });
  const lb = document.createElement("div");
  lb.id = "rg-lightbox";
  lb.innerHTML = '<img alt="Carte culturelle de la Bulgarie (agrandie)">';
  document.body.appendChild(lb);
  const small = document.getElementById("rg-map-img");
  small.addEventListener("click", ()=>{ lb.querySelector("img").src = small.src; lb.classList.add("open"); });
  lb.addEventListener("click", ()=> lb.classList.remove("open"));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") lb.classList.remove("open"); });
})();

(function(){
  const l=document.getElementById('mk-ilist'), o=document.getElementById('mk-i-open'), c=document.getElementById('mk-i-close');
  if(!l||!o||!c) return;
  o.addEventListener('click',()=>l.querySelectorAll('details').forEach(d=>d.open=true));
  c.addEventListener('click',()=>l.querySelectorAll('details').forEach(d=>d.open=false));
})();

(function(){
  const img=document.getElementById('mk-map-img'), lb=document.getElementById('rg-lightbox');
  if(!img||!lb) return;
  img.addEventListener('click',()=>{ lb.querySelector('img').src=img.src; lb.classList.add('open'); });
})();

/* ================= SAINTS : saint(s) du jour ================= */
(function(){
  const body=document.getElementById('saints-today-body');
  if(!body) return;
  const now=new Date(), d=now.getDate(), m=now.getMonth()+1;
  const mois=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  const rows=[...document.querySelectorAll('#sec-saints .saints-month[data-month="'+m+'"] .saint-row')]
    .filter(r=>parseInt(r.querySelector('.saint-date').textContent,10)===d);
  const h=document.createElement('p'); h.className='saints-today-date';
  h.textContent=d+(d===1?'er ':' ')+mois[m-1];
  body.appendChild(h);
  if(!rows.length){
    const p=document.createElement('p');
    p.textContent="Aucun saint bulgare n'est indiqué pour aujourd'hui dans ce calendrier.";
    body.appendChild(p); return;
  }
  rows.forEach(r=>body.appendChild(r.cloneNode(true)));
})();

/* ================= SAINTS : recherche ================= */
(function(){
  const root=document.getElementById('sec-saints'); if(!root) return;
  const input=document.getElementById('saintsSearch'), empty=document.getElementById('saintsEmpty');
  const months=[...root.querySelectorAll('.saints-month')];
  const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  input.addEventListener('input',()=>{
    const q=norm(input.value.trim()); let any=false;
    months.forEach(d=>{
      let n=0;
      d.querySelectorAll('.saint-row').forEach(r=>{
        const ok=!q||norm(r.textContent).includes(q);
        r.style.display=ok?'':'none'; if(ok) n++;
      });
      d.style.display=n?'':'none';
      if(q&&n) d.open=true;
      if(!q) d.open=false;
      d.querySelector('.saints-count').textContent=n;
      if(n) any=true;
    });
    empty.style.display=any?'none':'block';
  });
})();

/* Frises Histoire et Fêtes */
(function(){
  const PERIODS=[["VIIe–IXe siècles","Fondation de l’État et puissance militaire","Les Proto-Bulgares, cavaliers des steppes, s’allient aux Slaves des Balkans : après les combats de 680-681, Byzance reconnaît le nouvel État, dont Pliska est la première capitale. Sous Krum (803-814), il devient une puissance militaire."],["IXe–XIe siècles","Christianisation, Âge d’or et résistance à Byzance","Boris Ier christianise la Bulgarie ; sous Siméon Ier le Grand (893-927), le Premier Empire connaît son Âge d’or. Puis le tsar Samuel résiste à Byzance jusqu’à la conquête byzantine de 1018."],["XIIe–XIVe siècles","Le Second Empire bulgare","En 1185, Asen et Petar restaurent l’État bulgare. Kaloyan puis Ivan Asen II (Klokotnitsa, 1230) font de la Bulgarie la puissance dominante des Balkans ; Tarnovo en est la capitale."],["Fin XIVe–XVIe siècle","Chute de Tarnovo et domination ottomane","Tarnovo tombe en 1393 ; à la fin du XIVe siècle, les États bulgares passent sous domination ottomane. Princes, prêtres et martyrs entretiennent pourtant la mémoire de la Bulgarie indépendante."],["XVIIe–XVIIIe siècles","Soulèvements et martyrs de la période ottomane","À la faveur des guerres entre l’Empire ottoman et les puissances chrétiennes, des soulèvements éclatent (Chiprovtsi en 1688, Karposh en 1689) ; l’Église conserve la mémoire de ses martyrs."],["XVIIIe–XIXe siècles","Renaissance nationale","La langue, l’éducation, la culture, l’Église et la conscience nationale passent au premier plan : Paisius de Hilendar, Rakovski, Vasil Levski (exécuté en 1873), Hristo Botev, Benkovski et l’insurrection d’Avril (1876), suivie des massacres de Batak et de Novo Selo dont les victimes sont canonisées en 2011."],["1877–1908","Libération, Unification, Indépendance","La guerre russo-ottomane (1877–1878 : Plevna, Chipka, prise de Sofia) libère une grande partie des terres bulgares. Traité préliminaire de San Stefano (3 mars 1878), traité de Berlin (13 juillet 1878), Unification (1885), indépendance complète (1908) : la Bulgarie moderne prend forme."],["XXe siècle","XXe siècle et fin du communisme","Après la Seconde Guerre mondiale, la Bulgarie devient un État communiste ; le 10 novembre 1989 ouvre la transition vers la démocratie, puis viennent l’OTAN (2004) et l’Union européenne (2007)."]];
  const sc=(el,block)=>el&&el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:block||"center"});
  const frh=document.getElementById("bg-frh"), fhp=document.getElementById("bg-fhp");
  if(frh&&fhp){
    const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
    frh.innerHTML=PERIODS.map((p,i)=>'<button type="button" class="fh'+(i===0?" on":"")+'" data-p="'+i+'" aria-pressed="'+(i===0)+'"><small>'+esc(p[0])+'</small><b>'+esc(p[1])+'</b></button>').join("");
    const pick=i=>{ const p=PERIODS[i];
      frh.querySelectorAll(".fh").forEach((b,k)=>{ b.classList.toggle("on",k===i); b.setAttribute("aria-pressed",k===i); });
      fhp.innerHTML='<span class="tl-date">'+esc(p[0])+'</span><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p>'; };
    pick(0);
    frh.addEventListener("click",e=>{ const b=e.target.closest(".fh"); if(b) pick(+b.dataset.p); });
  }
  const hera=document.getElementById("bg-hera");
  if(hera) hera.addEventListener("click",e=>{ const b=e.target.closest(".chip"); if(b) sc(document.getElementById("bg-hera-"+b.dataset.e),"start"); });
  const flash=el=>{ if(!el) return; sc(el); el.classList.add("hl"); setTimeout(()=>el.classList.remove("hl"),1600); };
  const yr=document.getElementById("bg-yr");
  if(yr) yr.addEventListener("click",e=>{ const b=e.target.closest("[data-m]"); if(!b||b.disabled) return; flash(document.querySelector('#bg-holtl .tl-item[data-m="'+b.dataset.m+'"]')); });
  const mob=document.getElementById("bg-holmob");
  if(mob) mob.addEventListener("click",e=>{ const b=e.target.closest("[data-id]"); if(b) flash(document.getElementById(b.dataset.id)); });
})();

/* ================= CHAPITRE DU JOUR ================= */
(function(){
  const sec=document.getElementById('sec-chapitre'); if(!sec) return;
  const card=document.getElementById('cdj-card');
  const navBtn=document.querySelector('#nav button[data-target="chapitre"]');
  let flat=null, randPool=null, cur=-1, ready=false, starts=[], books=[];
  const bookSel=document.getElementById('cdj-book'), chapSel=document.getElementById('cdj-chap-sel');

  function load(){
    if(flat) return true;
    try{
      const data=JSON.parse(document.getElementById('bible-data').textContent);
      flat=[]; randPool=[]; starts=[]; books=data;
      data.forEach((b,bi)=>{ starts[bi]=flat.length; b.c.forEach(ch=>{
        flat.push({bi:bi, book:b.n, nt:b.nt, num:ch[0], text:ch[1], bad:!!ch[2], single:b.s});
        if(!ch[2]) randPool.push(flat.length-1);
      }); });
      starts.push(flat.length);
      const GOSP=['Matthieu','Marc','Luc','Jean'];
      const og=[['★ Évangiles',b=>GOSP.indexOf(b.n)>-1],['Ancien Testament',b=>!b.nt],['Reste du Nouveau Testament',b=>b.nt&&GOSP.indexOf(b.n)<0]];
      og.forEach(g=>{ const o=document.createElement('optgroup'); o.label=g[0]; if(g[0].charAt(0)==='★') o.className='cdj-gosp';
        data.forEach((b,bi)=>{ if(g[1](b)){ const op=document.createElement('option'); op.value=bi; op.textContent=b.n; o.appendChild(op); } });
        bookSel.appendChild(o); });
      return true;
    }catch(e){ card.innerHTML='<div class="cdj-loading">Impossible de charger le texte.</div>'; return false; }
  }
  const label=c=>c.book+' '+c.num;

  function show(i,scroll){
    const c=flat[i]; cur=i;
    card.textContent='';
    const head=document.createElement('div'); head.className='cdj-head';
    const t=document.createElement('span'); t.className='cdj-testament'; t.textContent=c.nt?'Nouveau Testament':'Ancien Testament';
    const b=document.createElement('p'); b.className='cdj-book'; b.textContent=c.book;
    const h=document.createElement('h3'); h.className='cdj-chap'; h.textContent=(c.single?'Psaume ':'Chapitre ')+c.num;
    head.append(t,b,h); card.appendChild(head);
    if(c.bad){
      const w=document.createElement('div'); w.className='cdj-warn';
      w.textContent='Ce chapitre est mal reconnu dans le texte source (versets mélangés ou incomplets) : la lecture peut être confuse.';
      card.appendChild(w);
    }
    const box=document.createElement('div'); box.className='cdj-text';
    c.text.split('\n').forEach(line=>{
      line=line.trim(); if(!line) return;
      const p=document.createElement('p');
      const m=!c.bad && line.match(/^(\d+)\.\s*(.*)$/);
      if(m){ const v=document.createElement('span'); v.className='cdj-v'; v.textContent=m[1]; p.append(v,document.createTextNode(m[2])); }
      else p.textContent=line;
      box.appendChild(p);
    });
    card.appendChild(box);
    bookSel.value=c.bi;
    if(chapSel.dataset.bi!==String(c.bi)){
      chapSel.textContent='';
      for(let k=starts[c.bi];k<starts[c.bi+1];k++){ const op=document.createElement('option'); op.value=k; op.textContent=(flat[k].single?'Psaume ':'')+flat[k].num; chapSel.appendChild(op); }
      chapSel.dataset.bi=c.bi;
    }
    chapSel.value=i;
    sec.querySelectorAll('.cdj-prev').forEach(x=>{ x.disabled=i<=0; x.querySelector('small').textContent=i>0?label(flat[i-1]):''; });
    sec.querySelectorAll('.cdj-next').forEach(x=>{ x.disabled=i>=flat.length-1; x.querySelector('small').textContent=i<flat.length-1?label(flat[i+1]):''; });
    if(scroll){
      const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
      card.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});
    }
  }
  function random(scroll){
    let i; do{ i=randPool[Math.floor(Math.random()*randPool.length)]; }while(randPool.length>1 && i===cur);
    show(i,scroll);
  }
  function init(){ if(ready) return; if(!load()) return; ready=true; random(false); }

  sec.querySelectorAll('.cdj-prev').forEach(x=>x.addEventListener('click',()=>{ if(cur>0) show(cur-1,true); }));
  sec.querySelectorAll('.cdj-next').forEach(x=>x.addEventListener('click',()=>{ if(cur<flat.length-1) show(cur+1,true); }));
  sec.querySelectorAll('.cdj-rand').forEach(x=>x.addEventListener('click',()=>{ if(ready) random(true); }));
  bookSel.addEventListener('change',()=>{ if(ready) show(starts[+bookSel.value],true); });
  chapSel.addEventListener('change',()=>{ if(ready) show(+chapSel.value,true); });
  if(navBtn) navBtn.addEventListener('click',init);
  if(sec.classList.contains('active')) init();

  /* Flèches du clavier */
  document.addEventListener('keydown',e=>{
    if(!sec.classList.contains('active')||!ready) return;
    if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))) return;
    if(e.key==='ArrowLeft'&&cur>0) show(cur-1,true);
    if(e.key==='ArrowRight'&&cur<flat.length-1) show(cur+1,true);
  });

  /* Taille du texte */
  const KEY='cdj-fs'; let fs=1.1;
  try{ const s=parseFloat(localStorage.getItem(KEY)); if(s>=0.9&&s<=1.7) fs=s; }catch(e){}
  const applyFs=()=>{ sec.style.setProperty('--cdj-fs',fs.toFixed(2)+'rem'); try{ localStorage.setItem(KEY,fs); }catch(e){} };
  applyFs();
  document.getElementById('cdj-fs-down').addEventListener('click',()=>{ fs=Math.max(0.9,fs-0.1); applyFs(); });
  document.getElementById('cdj-fs-up').addEventListener('click',()=>{ fs=Math.min(1.7,fs+0.1); applyFs(); });
})();


/* ---------------- FÊTES : page Noël / Pâques ---------------- */
(function(){
  const page = document.getElementById("fete-page");
  const wrap = document.getElementById("bg-fetes");
  if(!page || !wrap) return;
  const arts = page.querySelectorAll(".fp-article");
  let savedY = 0, built = {};
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  function buildToc(art){
    if(built[art.id]) return; built[art.id] = true;
    const toc = art.querySelector(".fp-toc");
    art.querySelectorAll(".fp-sec").forEach((sec,i)=>{
      const h = sec.querySelector("h3"); if(!h) return;
      sec.id = art.id + "-s" + (i+1);
      const clone = h.cloneNode(true);
      clone.querySelectorAll(".fp-bg").forEach(n=>n.remove());
      const a = document.createElement("a");
      a.href = "#" + sec.id; a.textContent = clone.textContent.replace(/\s*:\s*$/,"").trim();
      a.addEventListener("click", e=>{ e.preventDefault(); sec.scrollIntoView({behavior:"smooth"}); });
      toc.appendChild(a);
    });
  }
  function openFete(id, push){
    const art = document.getElementById("fete-"+id); if(!art) return;
    if(!document.body.classList.contains("fete-open")) savedY = window.scrollY;
    arts.forEach(a=>{ a.hidden = a !== art; });
    buildToc(art);
    page.hidden = false;
    document.body.classList.add("fete-open");
    window.scrollTo(0,0);
    if(push) try{ history.pushState({fete:id}, "", "#fete-"+id); }catch(e){}
  }
  function closeFete(){
    if(!document.body.classList.contains("fete-open")) return;
    document.body.classList.remove("fete-open");
    page.hidden = true;
    window.scrollTo(0, savedY);
  }
  wrap.querySelectorAll(".fete-btn").forEach(btn=>{
    btn.addEventListener("click", ()=> openFete(btn.dataset.fete, true));
  });
  page.querySelectorAll(".fp-back").forEach(b=>{
    b.addEventListener("click", ()=>{
      if(history.state && history.state.fete){ history.back(); } else { closeFete(); }
    });
  });
  window.addEventListener("popstate", e=>{
    if(e.state && e.state.fete) openFete(e.state.fete, false); else closeFete();
  });
})();


/* ---------------- CUISINE : sommaire des catégories ---------------- */
/* ---------------- CUISINE : sommaire des catégories (menu déroulant) ---------------- */
(function(){
  const toc = document.querySelector("#sec-cuisine .cu-toc");
  if(!toc) return;
  const links = Array.from(toc.querySelectorAll("a[href^='#cu-']"));
  if(!links.length) return;

  const wrap = document.createElement("div");
  wrap.className = "cdj-pick cdj-pick-1 cu-toc-sel";
  const lab = document.createElement("label");
  lab.className = "cdj-sel";
  const span = document.createElement("span");
  span.textContent = "Catégorie";
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", "Aller à une catégorie");

  const ph = document.createElement("option");
  ph.value = ""; ph.textContent = "Aller à une catégorie…"; ph.disabled = true; ph.selected = true;
  sel.appendChild(ph);
  links.forEach(a=>{
    const o = document.createElement("option");
    o.value = a.getAttribute("href").slice(1);
    o.textContent = a.textContent.trim();
    sel.appendChild(o);
  });

  sel.addEventListener("change", ()=>{
    const t = document.getElementById(sel.value);
    if(t) t.scrollIntoView({behavior:"smooth", block:"start"});
  });

  lab.append(span, sel);
  wrap.appendChild(lab);
  toc.replaceWith(wrap);
})();


/* Prières : un bouton = une prière affichée */
(function(){
  var sec = document.getElementById("sec-prayers");
  var bar = document.getElementById("pr-frh");
  if(!sec || !bar) return;
  var KEY = "prayer_pick";
  var btns = Array.prototype.slice.call(bar.querySelectorAll(".fh"));
  var cards = Array.prototype.slice.call(sec.querySelectorAll(":scope > .info-card"));
  if(!btns.length || cards.length !== btns.length) return;
  function pick(i, scroll){
    btns.forEach(function(b,k){ b.classList.toggle("on", k===i); b.setAttribute("aria-pressed", k===i ? "true" : "false"); });
    cards.forEach(function(c,k){ c.hidden = k!==i; });
    try{ localStorage.setItem(KEY, i); }catch(e){}
    if(scroll){ try{ bar.scrollIntoView({behavior:"smooth", block:"start"}); }catch(e){} }
  }
  bar.addEventListener("click", function(e){
    var b = e.target.closest(".fh"); if(!b) return;
    pick(+b.dataset.p, true);
  });
  var start = 0;
  try{ var s = parseInt(localStorage.getItem(KEY), 10); if(s>=0 && s<cards.length) start = s; }catch(e){}
  pick(start, false);
})();

/* ================= CONTES & LÉGENDES + CONTE DU JOUR + HISTOIRE ================= */
/* Source des contes : « Contes et Légendes de Bulgarie » (Bajdaev, A.) */
(function(){
  const secList=document.getElementById('sec-contes');
  const secDay=document.getElementById('ct-pane-day');
  const secHistory=document.getElementById('ct-pane-histoire');
  const paneList=document.getElementById('ct-pane-list');
  const tabs=document.getElementById('ct-frh');
  if(!secList||!secDay||!secHistory||!paneList||!tabs) return;

  const SOURCE='Contes et Légendes de Bulgarie (Bajdaev, A.)';
  const CATS=['Contes de fées','Contes de la vie réelle','Contes sur les animaux','Cycle de Pierre le Rusé'];
  const navList=document.querySelector('#nav button[data-target="contes"]');
  let tales=null, readyList=false, readyDay=false, readyHistory=false;
  let curList=-1, curDay=-1, curHistory=0, tab=0;

  function load(){
    if(tales) return true;
    try{
      tales=JSON.parse(document.getElementById('contes-data').textContent);
      tales.forEach(t=>{ t.w=t.p.join(' ').split(/\s+/).length; });
      return true;
    }catch(e){ return false; }
  }
  const minutes=t=>Math.max(1,Math.round(t.w/200));
  const behavior=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
  const el=(tag,cls,txt)=>{
    const e=document.createElement(tag);
    if(cls) e.className=cls;
    if(txt!=null) e.textContent=txt;
    return e;
  };

  /* Même rendu de carte pour les contes et les récits historiques. */
  function renderTale(card,i){
    const t=tales[i];
    card.textContent='';
    const head=el('div','cdj-head');
    head.append(
      el('span','cdj-testament',t.c),
      el('p','cdj-book','Conte '+(i+1)+' sur '+tales.length+' · env. '+minutes(t)+' min de lecture'),
      el('h3','cdj-chap ct-title',t.t)
    );
    card.appendChild(head);
    const box=el('div','cdj-text');
    t.p.forEach(par=>box.appendChild(el('p',null,par)));
    card.appendChild(box);
    const cr=el('p','ct-credit');
    cr.append('Source : ',el('em',null,SOURCE));
    card.appendChild(cr);
  }

  function setTaleNav(sec,prefix,index){
    const prev=sec.querySelector('.'+prefix+'prev');
    const next=sec.querySelector('.'+prefix+'next');
    if(!prev||!next) return;
    prev.disabled=index<=0;
    next.disabled=index>=tales.length-1;
    const prevSmall=prev.querySelector('small');
    const nextSmall=next.querySelector('small');
    if(prevSmall) prevSmall.textContent=index>0?tales[index-1].t:'';
    if(nextSmall) nextSmall.textContent=index<tales.length-1?tales[index+1].t:'';
  }

  /* Taille du texte partagée par les trois panneaux. */
  const KEY='ct-fs';
  let fs=1.1;
  try{
    const saved=parseFloat(localStorage.getItem(KEY));
    if(saved>=0.9&&saved<=1.7) fs=saved;
  }catch(e){}
  const applyFs=()=>{
    [secList,secDay,secHistory].forEach(s=>s.style.setProperty('--cdj-fs',fs.toFixed(2)+'rem'));
    try{ localStorage.setItem(KEY,fs); }catch(e){}
  };
  applyFs();
  document.querySelectorAll('#sec-contes .ct-fs-down').forEach(b=>b.addEventListener('click',()=>{
    fs=Math.max(0.9,fs-0.1); applyFs();
  }));
  document.querySelectorAll('#sec-contes .ct-fs-up').forEach(b=>b.addEventListener('click',()=>{
    fs=Math.min(1.7,fs+0.1); applyFs();
  }));

  /* ---------------- Liste « Contes & Légendes » ---------------- */
  const listView=document.getElementById('ct-list-view');
  const reader=document.getElementById('ct-reader');
  const listHost=document.getElementById('ct-list');
  const cardL=document.getElementById('ct-card');

  function buildList(){
    listHost.textContent='';
    const cats=CATS.filter(c=>tales.some(t=>t.c===c))
      .concat(tales.map(t=>t.c).filter((c,k,a)=>CATS.indexOf(c)<0&&a.indexOf(c)===k));
    listHost.appendChild(el('p','ct-total',tales.length+' contes et légendes répertoriés'));
    cats.forEach(cat=>{
      const group=tales.map((t,i)=>({t:t,i:i})).filter(x=>x.t.c===cat);
      const h=el('h3','ct-cat');
      h.append(cat,el('span','ct-count',group.length+(group.length>1?' contes':' conte')));
      listHost.appendChild(h);
      const ul=el('ul','ct-items');
      group.forEach(x=>{
        const li=document.createElement('li');
        const b=el('button','ct-item');
        b.type='button'; b.dataset.i=x.i;
        b.append(el('span','ct-num',String(x.i+1)),el('span','ct-name',x.t.t),el('span','ct-min',minutes(x.t)+' min'));
        li.appendChild(b); ul.appendChild(li);
      });
      listHost.appendChild(ul);
    });
  }
  function openTale(i,scroll){
    if(!tales||i<0||i>=tales.length) return;
    curList=i; renderTale(cardL,i); setTaleNav(paneList,'ct-',i);
    listView.hidden=true; reader.hidden=false;
    if(scroll) secList.scrollIntoView({behavior:behavior(),block:'start'});
  }
  function backToList(){
    reader.hidden=true; listView.hidden=false;
    const b=listHost.querySelector('.ct-item[data-i="'+curList+'"]');
    if(b){ b.scrollIntoView({behavior:behavior(),block:'center'}); try{ b.focus({preventScroll:true}); }catch(e){} }
    else secList.scrollIntoView({behavior:behavior(),block:'start'});
  }
  function initList(){
    if(readyList) return;
    if(!load()){ listHost.textContent='Impossible de charger les contes.'; return; }
    readyList=true; buildList();
  }
  listHost.addEventListener('click',e=>{
    const b=e.target.closest('.ct-item');
    if(b) openTale(+b.dataset.i,true);
  });
  document.getElementById('ct-back-top').addEventListener('click',backToList);
  paneList.querySelector('.ct-tolist').addEventListener('click',backToList);
  paneList.querySelector('.ct-prev').addEventListener('click',()=>{ if(curList>0) openTale(curList-1,true); });
  paneList.querySelector('.ct-next').addEventListener('click',()=>{ if(tales&&curList<tales.length-1) openTale(curList+1,true); });
  if(navList) navList.addEventListener('click',initList);
  if(secList.classList.contains('active')) initList();

  /* ---------------- « Conte du jour » ---------------- */
  const cardD=document.getElementById('ctj-card');
  const selD=document.getElementById('ctj-sel');
  function showDay(i,scroll){
    if(!tales||i<0||i>=tales.length) return;
    curDay=i; renderTale(cardD,i); selD.value=String(i); setTaleNav(secDay,'ctj-',i);
    if(scroll) cardD.scrollIntoView({behavior:behavior(),block:'start'});
  }
  function randomDay(scroll){
    let i;
    do{ i=Math.floor(Math.random()*tales.length); }while(tales.length>1&&i===curDay);
    showDay(i,scroll);
  }
  function todayIndex(){
    const d=new Date();
    const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
    return day%tales.length;
  }
  function initDay(){
    if(readyDay) return;
    if(!load()){
      cardD.innerHTML='<div class="cdj-loading">Impossible de charger les contes.</div>';
      return;
    }
    readyDay=true;
    const cats=CATS.concat(tales.map(t=>t.c).filter((c,k,a)=>CATS.indexOf(c)<0&&a.indexOf(c)===k));
    cats.forEach(cat=>{
      const og=document.createElement('optgroup'); og.label=cat;
      tales.forEach((t,i)=>{
        if(t.c===cat){
          const op=document.createElement('option');
          op.value=i; op.textContent=t.t; og.appendChild(op);
        }
      });
      if(og.children.length) selD.appendChild(og);
    });
    showDay(todayIndex(),false);
  }
  selD.addEventListener('change',()=>{ if(readyDay) showDay(+selD.value,true); });
  secDay.querySelector('.ctj-prev').addEventListener('click',()=>{ if(readyDay&&curDay>0) showDay(curDay-1,true); });
  secDay.querySelector('.ctj-next').addEventListener('click',()=>{ if(readyDay&&curDay<tales.length-1) showDay(curDay+1,true); });
  secDay.querySelector('.ctj-rand').addEventListener('click',()=>{ if(readyDay) randomDay(true); });
  

  /* ---------------- « Histoire médiévale » ---------------- */
  const histoireData = [
    {
      id: "hist-001",
      t: "1. Khan Tervel",
      c: "717–718 • Siège de Constantinople",
      p: [
        "<b>Contexte historique :</b> Au début du VIIIe siècle, l'Empire omeyyade est à son apogée stratégique et cherche à porter le coup de grâce à l'Empire byzantin. En 717, le prince omeyyade Maslama déploie une flotte immense et une armée de terre considérable pour faire le siège de Constantinople. L'Empereur Léon III l'Isaurien parvient à repousser plusieurs assauts grâce au feu grégeois, mais la capitale de l'Empire d'Orient étouffe sous un blocus terrestre et maritime particulièrement rigoureux.",
        "<b>Le personnage :</b> Fils et successeur d'Asparoukh (le fondateur du Premier Empire bulgare en 681), Khan Tervel (700–721) est à la fois un stratège militaire d'exception et un fin diplomate. Il s'était déjà illustré en 705 en prêtant main-forte à l'empereur déchu Justinien II pour lui faire reconquérir son trône à Constantinople, obtenant en échange le titre de « César » (ou Patricien) et l'annexion de territoires stratégiques en Thrace au sud de la Stara Planina.",
        "<b>La bataille & l'anecdote :</b> Invoqué à la rescousse par la cour byzantine, Tervel mobilise toute la cavalerie bulgare. Franchissant la Propontide, il s'abat par surprise sur les arrières de l'armée musulmane. Lors d'un choc frontal dévastateur, la cavalerie de Tervel taille en pièces l'armée arabe, tuant environ 22 000 Sarrasins. Décimée par l'épée bulgare, affamée par un hiver rigoureux et frappée par des épidémies, l'armée de Maslama est contrainte de lever le siège. Constantinople et toute la chrétienté célébrèrent Tervel comme leur libérateur, le comparant aux plus grands héros romains pour avoir brisé la poussée arabo-musulmane sur le flanc oriental de l'Europe."
      ]
    },
    {
      id: "hist-002",
      t: "2. Khan Krum",
      c: "802–815 • La coupe en crâne doré",
      p: [
        "<b>Contexte historique :</b> Au IXe siècle, l'Europe est dominée par l'Empire carolingien de Charlemagne à l'Ouest et l'Empire byzantin à l'Est. Entre les deux, le khanat bulgare est menacé par l'anarchie féodale et la pression des chefs tribaux (les boyards).",
        "<b>Le personnage :</b> Originaire des Bulgares de Pannonie, Khan Krum (802–815) prend le pouvoir après avoir soumis les restes du Khaganat avare. Brutal et méthodique, Krum dépouille l'aristocratie des boyards de ses prérogatives électives et édicte le premier code de lois écrites du pays, instaurant une discipline draconienne contre la trahison, le vol et la mendicité.",
        "<b>La bataille des défilés du Balkan (811) :</b> L'empereur byzantin Nicéphore Ier envahit la Bulgarie en 811 et brûle la capitale Pliska. Krum piège l'armée impériale dans les défilés escarpés du Balkan (Varbitsa) en bloquant les issues par de géantes palissades. Se voyant pris dans une cage, Nicéphore s'écrie affolé : <i>« Nous sommes perdus ; il nous faudrait des ailes pour sortir d'ici ! »</i>. Les Bulgares attaquent et Nicéphore Ier est tué au milieu de sa garde.",
        "<b>L'anecdote du crâne d'or & de l'ingénieur :</b> Krum fait trancher la tête de Nicéphore, la pique sur une lance, puis fait vider et dorer son crâne pour en faire une coupe à vin cérémonielle lors des banquets avec ses boyards. Il engagea aussi Euthyme, un ingénieur arabe déserteur fustigé par Nicéphore pour une histoire de solde, qui enseigna aux Bulgares la fabrication de catapultes et béliers de siège ultra-modernes."
      ]
    },
    {
      id: "hist-003",
      t: "3. Tsar Siméon le Grand",
      c: "893–927 • L'Âge d'Or & Anchialos",
      p: [
        "<b>Contexte historique & Personnage :</b> Formé à la prestigieuse université impériale de la Magnaure à Constantinople, Siméon Ier lisait Démosthène et Aristote dans le texte et fut surnommé « Hemi-greco » (le demi-Grec). Sous son règne, la Bulgarie connaît son « Siècle d'or » culturel et territorial depuis la nouvelle capitale Veliki Preslav, et Siméon se fait proclamer <i>Autocrator</i> (Tsar / Empereur des Bulgares et des Byzantins).",
        "<b>La bataille d'Anchialos (917) :</b> L'armée byzantine du général Léon Phocas enfonce le centre bulgare. Mais accablé de soif, le général byzantin descend de cheval ; sa monture effrayée s'enfuit à travers les rangs, déclenchant la panique chez ses soldats qui le croient mort. Siméon aperçoit le désarroi ennemi, lance sa cavalerie de réserve et anéantit l'armée impériale.",
        "<b>L'anecdote :</b> Recevant au palais des Blaquernes le Patriarche de Constantinople qui affirmait prier constamment pour sa santé, Siméon lui répliqua sèchement devant la cour : <i>« Si j'ai eu un cheval tué sous moi à la bataille d'Anchialos, c'est sans doute grâce à l'efficacité de tes prières ! »</i>."
      ]
    },
    {
      id: "hist-004",
      t: "4. Tsar Boris Ier",
      c: "852–889 • Le roi moine & le drame familial",
      p: [
        "<b>Contexte historique & Personnage :</b> Boris Ier convertit la Bulgarie au christianisme en 865 (baptisé Michel) et accueille les disciples de saint Cyrille et saint Méthode pour promouvoir le slavon. Souverain calculateur, on disait de lui que <i>« son christianisme sentait davantage le steppe que l'Évangile »</i>. Il fait exécuter 52 boyards païens révoltés et leurs familles pour sceller l'unité du pays.",
        "<b>L'anecdote de la fresque :</b> Hésitant à se convertir, Boris sauta le pas après avoir été glacé d'effroi par une immense fresque du Jugement Dernier peinte par le moine Méthode dans son palais.",
        "<b>Le drame familial :</b> Après son abdication en 888 pour se faire moine, son fils aîné Vladimir tenta de rétablir le paganisme en buvant dans le crâne évidé d'un ennemi. Le vieux moine Boris sortit de sa cellule, fit arrêter son fils, lui fit crever les yeux, installa son cadet Siméon sur le trône, puis retourna prier dans sa cellule jusqu'à sa mort en 907."
      ]
    },
    {
      id: "hist-005",
      t: "5. Le Bogomilisme",
      c: "1211 • Concile du roi Boril",
      p: [
        "<b>Le mouvement & la doctrine :</b> Née au Xe siècle sous l'impulsion du pope Bogomil (« aimé de Dieu »), cette doctrine dualiste rejetait le monde matériel (création de Lucifer), le clergé, la Croix, les taxes et l'autorité des seigneurs féodaux. Mouvement de contestation sociale, elle s'est diffusée en Europe jusqu'à donner naissance au catharisme français (les Cathares étant appelés « Bougres » en référence directe aux Bulgares).",
        "<b>Le concile de Tarnovo (1211) :</b> Tout comme la monarchie française traqua les Albigeois, le tsar Boril réunit un grand concile ecclésiastique à Veliko Tarnovo en 1211 pour condamner, excommunier et traquer les Bogomiles."
      ]
    },
    {
      id: "hist-006",
      t: "6.Croisades : Bataille d'Andrinople",
      c: "1205 • Tsar Kaloyan & les Croisés",
      p: [
        "<b>Les rivaux charismatiques :</b> L'Empire Byzantin et les Chevaliers de la IVe Croisade.",
        "<b>Les capitaines de guerre :</b> Tsar Kaloyan (« Jean le Bon ») et les frères Asen.",
        "<b>La bataille d'Andrinople (1205) :</b> Après la prise de Constantinople par les Croisés en 1204, Kaloyan se dresse contre l'Empire Latin. Le 14 avril 1205, attirés dans les marécages par les feintes de cavaliers coumans, les chevaliers francs sont encerclés. Le comte Louis de Blois est tué et l'Empereur Latin Baudouin Ier de Flandre est capturé vivant.",
        "<b>L'anecdote du crâne d'or :</b> Enfermé dans la citadelle de Tarnovo, Baudouin Ier subit un sort tragique : Kaloyan fit trancher ses membres avant de le jeter dans une fosse, puis fit enchâsser son crâne dans une monture d'or pour servir de coupe à vin. Kaloyan adopta le surnom de <i>Romaioctonos</i> (« le tueur de Grecs »)."
      ]
    },
    {
      id: "hist-007",
      t: "7. Khan Asparoukh",
      c: "681 • Bataille d'Ongal & Fondation",
      p: [
        "<b>La figure emblématique :</b> Khan Asparoukh (681–701).",
        "<b>La bataille d'Ongal (680) :</b> Conduisant son peuple du Danube vers le Sud, Asparoukh se retranche à Ongal face à l'armée de l'empereur byzantin Constantin IV. Quand l'empereur souffrant d'une crise de goutte s'éloigne pour des bains thermaux, la panique gagne les rangs grecs.",
        "<b>L'anecdote :</b> Asparoukh fait ouvrir les portes du camp fortifié et déchaîne sa cavalerie lourde sur les Byzantins en déroute. En 681, Byzance est contrainte de signer la paix et de payer un tribut annuel, marquant la naissance officielle du Premier Empire bulgare."
      ]
    },
    {
      id: "hist-008",
      t: "8. Tsar Samuil",
      c: "1014 • Le drame des 15 000 Aveugles",
      p: [
        "<b>La figure emblématique :</b> Tsar Samuil (997–1014).",
        "<b>La bataille de Kleidion (1014) :</b> Après 40 ans de guerre totale contre l'empereur byzantin Basile II, l'armée de Samuil est piégée dans les gorges de la montagne Bélacitsa par une manœuvre de contournement nocturne du général Nicéphore Xiphias.",
        "<b>L'anecdote macabre :</b> Basile II gagna le surnom de <i>Bulgaroctonos</i> (Tueur de Bulgares) en faisant crever les yeux aux 15 000 captifs bulgares, ne laissant qu'un borgne par centaine pour guider leurs camarades. En voyant arriver cette interminable colonne d'aveugles, le Tsar Samuil s'effondra foudroyé par une crise cardiaque et mourut deux jours plus tard."
      ]
    },
    {
      id: "hist-009",
      t: "9. Tsar Ivan Asen II",
      c: "1230 • Bataille de Klokotnitsa",
      p: [
        "<b>La figure emblématique :</b> Tsar Ivan Asen II (1218–1241).",
        "<b>La bataille de Klokotnitsa (1230) :</b> Attaqué par surprise par le despote d'Épire Théodore Comnène qui venait de violer leur traité de paix, Ivan Asen II fait clouer le parchemin du traité trahi au bout d'une lance en guise d'étendard et écrase l'armée ennemie.",
        "<b>L'anecdote de la magnanimité :</b> Contrairement aux coutumes sanglantes de l'époque, Ivan Asen II fit preuve d'une noblesse d'âme exemplaire en libérant immédiatement tous les soldats capturés sans aucune rançon, incitant de nombreuses cités grecques à lui ouvrir pacifiquement leurs portes."
      ]
    },
    {
      id: "hist-010",
      t: "10. La Jacquerie couronnée : Ivaïlo le Porcher",
      c: "1277–1280 • Le Berger devenu Tsar",
      p: [
        "<b>La figure emblématique :</b> Ivaïlo le Porcher (surnommé Lacanas).",
        "<b>L'épopée de la révolte paysanne :</b> Face aux ravages des bandes mongoles et à l'impuissance de la noblesse, le simple berger Ivaïlo arme les paysans, taille en pièces la Horde d'Or et tue le Tsar Constantin Assen sur le champ de bataille.",
        "<b>L'anecdote :</b> Ivaïlo marche sur la capitale Veliko Tarnovo. Pour éviter le sac de la ville, la tsarine veuve Marie accepte d'épouser le gardeur de porcs, qui est sacré Tsar dans la cathédrale impériale. C'est le seul cas de l'histoire européenne où une révolte paysanne a porté son chef roturier directement sur le trône impérial."
      ]
    }
  ];

  const cardH=document.getElementById('hist-card');
  const selH=document.getElementById('hist-sel');
  function renderHistory(index,scroll){
    if(index<0||index>=histoireData.length) return;
    curHistory=index;
    const item=histoireData[index];
    cardH.textContent='';
    const head=el('div','cdj-head');
    head.append(
      el('span','cdj-testament',item.c),
      el('p','cdj-book','Récit historique '+(index+1)+' sur '+histoireData.length),
      el('h3','cdj-chap ct-title',item.t)
    );
    cardH.appendChild(head);
    const body=el('div','cdj-text');
    item.p.forEach(par=>{
      const p=document.createElement('p');
      /* Les paragraphes contiennent uniquement le balisage éditorial <b> fourni dans les données. */
      p.innerHTML=par;
      body.appendChild(p);
    });
    cardH.appendChild(body);
    if(scroll) cardH.scrollIntoView({behavior:behavior(),block:'start'});
    selH.value=String(index);
    const prev=secHistory.querySelector('.hist-prev');
    const next=secHistory.querySelector('.hist-next');
    prev.disabled=index<=0;
    next.disabled=index>=histoireData.length-1;
    const ps=prev.querySelector('small'), ns=next.querySelector('small');
    if(ps) ps.textContent=index>0?histoireData[index-1].t:'';
    if(ns) ns.textContent=index<histoireData.length-1?histoireData[index+1].t:'';
  }
  function initHistory(){
    if(readyHistory) return;
    readyHistory=true;
    selH.innerHTML='';
    histoireData.forEach((item,index)=>{
      const option=document.createElement('option');
      option.value=index; option.textContent=item.t;
      selH.appendChild(option);
    });
    renderHistory(0,false);
  }
  selH.addEventListener('change',()=>{ if(readyHistory) renderHistory(+selH.value,true); });
  secHistory.querySelector('.hist-prev').addEventListener('click',()=>{ if(readyHistory&&curHistory>0) renderHistory(curHistory-1,true); });
  secHistory.querySelector('.hist-next').addEventListener('click',()=>{ if(readyHistory&&curHistory<histoireData.length-1) renderHistory(curHistory+1,true); });
  secHistory.querySelector('.hist-rand').addEventListener('click',()=>{
    if(!readyHistory) return;
    let index;
    do{ index=Math.floor(Math.random()*histoireData.length); }
    while(histoireData.length>1&&index===curHistory);
    renderHistory(index,true);
  });

  /* ---------------- Onglets : les trois panneaux ---------------- */
  function setTab(index){
    if(index<0||index>2) return;
    tab=index;
    paneList.hidden=index!==0;
    secDay.hidden=index!==1;
    secHistory.hidden=index!==2;
    tabs.querySelectorAll('.fh').forEach((button,i)=>{
      button.classList.toggle('on',i===index);
      button.setAttribute('aria-pressed',i===index?'true':'false');
    });
    if(index===0) initList();
    else if(index===1) initDay();
    else initHistory();
  }
  tabs.addEventListener('click',e=>{
    const button=e.target.closest('.fh');
    if(button&&tabs.contains(button)) setTab(Number(button.dataset.p));
  });

  /* Navigation clavier dans le panneau actif. */
  document.addEventListener('keydown',e=>{
    if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName||'')) return;
    if(!secList.classList.contains('active')) return;
    if(tab===1&&readyDay){
      if(e.key==='ArrowLeft'&&curDay>0) showDay(curDay-1,true);
      if(e.key==='ArrowRight'&&curDay<tales.length-1) showDay(curDay+1,true);
    }else if(tab===2&&readyHistory){
      if(e.key==='ArrowLeft'&&curHistory>0) renderHistory(curHistory-1,true);
      if(e.key==='ArrowRight'&&curHistory<histoireData.length-1) renderHistory(curHistory+1,true);
    }else if(tab===0&&readyList&&!reader.hidden){
      if(e.key==='ArrowLeft'&&curList>0) openTale(curList-1,true);
      if(e.key==='ArrowRight'&&curList<tales.length-1) openTale(curList+1,true);
      if(e.key==='Escape') backToList();
    }
  });
})();

/* ================= CALENDRIER : raccourcis vers les blocs ================= */
(function(){
  const chips = document.getElementById("cal-chips");
  if(!chips) return;
  chips.addEventListener("click", e=>{
    const b = e.target.closest("[data-t]"); if(!b) return;
    const el = document.getElementById(b.dataset.t); if(!el) return;
    el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start"});
  });
})();

/* Données des leçons, générées à partir de manuel.md (HTML pré-rendu). */
window.LECONS_DATA = [{"id":"intro","n":0,"bg":"","t":"Alphabet cyrillique et Prononciation","k":"Introduction : Alphabet cyrillique et Prononciation","html":"<h3>L'alphabet cyrillique bulgare (Българската азбука)</h3>\n<p>L'alphabet cyrillique bulgare compte 30 lettres. Chaque lettre correspond de manière très régulière à un son précis.</p>\n<div class=\"tbl-scroll\"><table class=\"gtable\">\n<thead>\n<tr>\n<th style=\"text-align:left\">Majuscule</th>\n<th style=\"text-align:left\">Minuscule</th>\n<th style=\"text-align:left\">Prononciation / Valeur</th>\n<th style=\"text-align:left\">Exemple du manuel</th>\n<th style=\"text-align:left\">Transcription</th>\n<th style=\"text-align:left\">Traduction</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\"><strong>А</strong></td>\n<td style=\"text-align:left\"><strong>а</strong></td>\n<td style=\"text-align:left\">[a] comme dans <em>papa</em></td>\n<td style=\"text-align:left\">Аз</td>\n<td style=\"text-align:left\"><em>as</em></td>\n<td style=\"text-align:left\">je</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Б</strong></td>\n<td style=\"text-align:left\"><strong>б</strong></td>\n<td style=\"text-align:left\">[b] comme dans <em>bébé</em></td>\n<td style=\"text-align:left\">Баба</td>\n<td style=\"text-align:left\"><em>baba</em></td>\n<td style=\"text-align:left\">grand-mère</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>В</strong></td>\n<td style=\"text-align:left\"><strong>в</strong></td>\n<td style=\"text-align:left\">[v] comme dans <em>vélo</em></td>\n<td style=\"text-align:left\">Вода</td>\n<td style=\"text-align:left\"><em>voda</em></td>\n<td style=\"text-align:left\">eau</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Г</strong></td>\n<td style=\"text-align:left\"><strong>г</strong></td>\n<td style=\"text-align:left\">[g] dur comme dans <em>gare</em></td>\n<td style=\"text-align:left\">Град</td>\n<td style=\"text-align:left\"><em>grat</em></td>\n<td style=\"text-align:left\">ville</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Д</strong></td>\n<td style=\"text-align:left\"><strong>д</strong></td>\n<td style=\"text-align:left\">[d] comme dans <em>date</em></td>\n<td style=\"text-align:left\">Ден</td>\n<td style=\"text-align:left\"><em>dèn</em></td>\n<td style=\"text-align:left\">jour</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Е</strong></td>\n<td style=\"text-align:left\"><strong>е</strong></td>\n<td style=\"text-align:left\">[è] ouvert comme dans <em>belle</em></td>\n<td style=\"text-align:left\">Език</td>\n<td style=\"text-align:left\"><em>èzik</em></td>\n<td style=\"text-align:left\">langue</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ж</strong></td>\n<td style=\"text-align:left\"><strong>ж</strong></td>\n<td style=\"text-align:left\">[j] comme dans <em>journal</em></td>\n<td style=\"text-align:left\">Жена</td>\n<td style=\"text-align:left\"><em>jèna</em></td>\n<td style=\"text-align:left\">femme</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>З</strong></td>\n<td style=\"text-align:left\"><strong>з</strong></td>\n<td style=\"text-align:left\">[z] comme dans <em>zéro</em></td>\n<td style=\"text-align:left\">Зима</td>\n<td style=\"text-align:left\"><em>zima</em></td>\n<td style=\"text-align:left\">hiver</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>И</strong></td>\n<td style=\"text-align:left\"><strong>и</strong></td>\n<td style=\"text-align:left\">[i] comme dans <em>midi</em></td>\n<td style=\"text-align:left\">Име</td>\n<td style=\"text-align:left\"><em>imè</em></td>\n<td style=\"text-align:left\">nom / prénom</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Й</strong></td>\n<td style=\"text-align:left\"><strong>й</strong></td>\n<td style=\"text-align:left\">[y] semi-voyelle comme dans <em>yoga</em></td>\n<td style=\"text-align:left\">Майка</td>\n<td style=\"text-align:left\"><em>mayka</em></td>\n<td style=\"text-align:left\">mère</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>К</strong></td>\n<td style=\"text-align:left\"><strong>к</strong></td>\n<td style=\"text-align:left\">[k] comme dans <em>kilo</em></td>\n<td style=\"text-align:left\">Книга</td>\n<td style=\"text-align:left\"><em>kniga</em></td>\n<td style=\"text-align:left\">livre</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Л</strong></td>\n<td style=\"text-align:left\"><strong>л</strong></td>\n<td style=\"text-align:left\">[l] dur (devant а, о, у, ъ) ou mou (devant е, и, ю, я)</td>\n<td style=\"text-align:left\">Лампа / Любов</td>\n<td style=\"text-align:left\"><em>lampa / lyoubof</em></td>\n<td style=\"text-align:left\">lampe / amour</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>М</strong></td>\n<td style=\"text-align:left\"><strong>м</strong></td>\n<td style=\"text-align:left\">[m] comme dans <em>mer</em></td>\n<td style=\"text-align:left\">Море</td>\n<td style=\"text-align:left\"><em>morè</em></td>\n<td style=\"text-align:left\">mer</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Н</strong></td>\n<td style=\"text-align:left\"><strong>н</strong></td>\n<td style=\"text-align:left\">[n] comme dans <em>nord</em></td>\n<td style=\"text-align:left\">Нощ</td>\n<td style=\"text-align:left\"><em>nocht</em></td>\n<td style=\"text-align:left\">nuit</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>О</strong></td>\n<td style=\"text-align:left\"><strong>о</strong></td>\n<td style=\"text-align:left\">[o] ouvert comme dans <em>porte</em></td>\n<td style=\"text-align:left\">Око</td>\n<td style=\"text-align:left\"><em>oko</em></td>\n<td style=\"text-align:left\">œil</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>П</strong></td>\n<td style=\"text-align:left\"><strong>п</strong></td>\n<td style=\"text-align:left\">[p] comme dans <em>père</em></td>\n<td style=\"text-align:left\">Път</td>\n<td style=\"text-align:left\"><em>peut</em></td>\n<td style=\"text-align:left\">route / chemin</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Р</strong></td>\n<td style=\"text-align:left\"><strong>р</strong></td>\n<td style=\"text-align:left\">[r] roulé avec la pointe de la langue</td>\n<td style=\"text-align:left\">Рамо</td>\n<td style=\"text-align:left\"><em>ramo</em></td>\n<td style=\"text-align:left\">épaule</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>С</strong></td>\n<td style=\"text-align:left\"><strong>с</strong></td>\n<td style=\"text-align:left\">[s] dur comme dans <em>soleil</em></td>\n<td style=\"text-align:left\">Сирене</td>\n<td style=\"text-align:left\"><em>sirènè</em></td>\n<td style=\"text-align:left\">fromage (féta)</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Т</strong></td>\n<td style=\"text-align:left\"><strong>т</strong></td>\n<td style=\"text-align:left\">[t] comme dans <em>table</em></td>\n<td style=\"text-align:left\">Тук</td>\n<td style=\"text-align:left\"><em>touk</em></td>\n<td style=\"text-align:left\">ici</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>У</strong></td>\n<td style=\"text-align:left\"><strong>у</strong></td>\n<td style=\"text-align:left\">[ou] comme dans <em>loup</em></td>\n<td style=\"text-align:left\">Умен</td>\n<td style=\"text-align:left\"><em>oumèn</em></td>\n<td style=\"text-align:left\">intelligent</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ф</strong></td>\n<td style=\"text-align:left\"><strong>ф</strong></td>\n<td style=\"text-align:left\">[f] comme dans <em>fleur</em></td>\n<td style=\"text-align:left\">Франция</td>\n<td style=\"text-align:left\"><em>Frantsia</em></td>\n<td style=\"text-align:left\">France</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Х</strong></td>\n<td style=\"text-align:left\"><strong>х</strong></td>\n<td style=\"text-align:left\">[kh] aspiré guttural (comme la <em>jota</em> espagnole)</td>\n<td style=\"text-align:left\">Хляб</td>\n<td style=\"text-align:left\"><em>khliap</em></td>\n<td style=\"text-align:left\">pain</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ц</strong></td>\n<td style=\"text-align:left\"><strong>ц</strong></td>\n<td style=\"text-align:left\">[ts] comme dans <em>tsar</em></td>\n<td style=\"text-align:left\">Цар</td>\n<td style=\"text-align:left\"><em>tsar</em></td>\n<td style=\"text-align:left\">tsar</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ч</strong></td>\n<td style=\"text-align:left\"><strong>ч</strong></td>\n<td style=\"text-align:left\">[tch] comme dans <em>tchèque</em></td>\n<td style=\"text-align:left\">Четка</td>\n<td style=\"text-align:left\"><em>tchètka</em></td>\n<td style=\"text-align:left\">brosse</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ш</strong></td>\n<td style=\"text-align:left\"><strong>ш</strong></td>\n<td style=\"text-align:left\">[ch] comme dans <em>chat</em></td>\n<td style=\"text-align:left\">Шест</td>\n<td style=\"text-align:left\"><em>chèst</em></td>\n<td style=\"text-align:left\">six</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Щ</strong></td>\n<td style=\"text-align:left\"><strong>щ</strong></td>\n<td style=\"text-align:left\">[cht] (combinaison de ш + т)</td>\n<td style=\"text-align:left\">Щастие</td>\n<td style=\"text-align:left\"><em>chtastiè</em></td>\n<td style=\"text-align:left\">bonheur</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ъ</strong></td>\n<td style=\"text-align:left\"><strong>ъ</strong></td>\n<td style=\"text-align:left\">[eu] voyelle neutre centrale (proche de <em>beurre</em>)</td>\n<td style=\"text-align:left\">Ъгъл</td>\n<td style=\"text-align:left\"><em>eugueul</em></td>\n<td style=\"text-align:left\">angle</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ь</strong></td>\n<td style=\"text-align:left\"><strong>ь</strong></td>\n<td style=\"text-align:left\">signe mou (mouille la consonne devant <em>о</em>)</td>\n<td style=\"text-align:left\">Актьор</td>\n<td style=\"text-align:left\"><em>aktyor</em></td>\n<td style=\"text-align:left\">acteur</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ю</strong></td>\n<td style=\"text-align:left\"><strong>ю</strong></td>\n<td style=\"text-align:left\">[you] comme dans <em>yaourt</em></td>\n<td style=\"text-align:left\">Юг</td>\n<td style=\"text-align:left\"><em>youk</em></td>\n<td style=\"text-align:left\">sud (point cardinal)</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Я</strong></td>\n<td style=\"text-align:left\"><strong>я</strong></td>\n<td style=\"text-align:left\">[ya] comme dans <em>yak</em></td>\n<td style=\"text-align:left\">Ябълка</td>\n<td style=\"text-align:left\"><em>yabeulka</em></td>\n<td style=\"text-align:left\">pomme</td>\n</tr>\n</tbody>\n</table></div>\n<h3>Règles de prononciation et d'accentuation</h3>\n<ol>\n<li><strong>L'accent tonique :</strong> L'accent tonique en bulgare est mobile et très marqué. Il peut se placer sur n'importe quelle syllabe du mot.</li>\n<li><strong>L'atténuation des voyelles hors accent :</strong> Lorsqu'elles ne sont pas accentuées, les voyelles <strong>а</strong>, <strong>о</strong>, <strong>е</strong> s'affaiblissent :\n<ul>\n<li><strong>а</strong> hors accent tend vers un son proche du « eu » de <em>beurre</em> (<strong>ъ</strong>) : <em>книга</em> (<em>kniga</em> - livre), <em>хората</em> (<em>khorata</em> - les gens), <em>хубава</em> (<em>khoubava</em> - belle).</li>\n<li><strong>о</strong> hors accent tend vers [ou] (<strong>у</strong>) : <em>отивам</em> (<em>ötivam</em> - aller), <em>добре</em> (<em>döbrè</em> - bien).</li>\n</ul>\n</li>\n<li><strong>Les consonnes difficiles :</strong>\n<ul>\n<li><strong>л dur</strong> : <em>лампа</em> (<em>lampa</em> - lampe), <em>луна</em> (<em>louna</em> - lune), <em>село</em> (<em>sèlö</em> - village).</li>\n<li><strong>л mou</strong> (devant <em>е, и, ю, я</em>) : <em>воля</em> (<em>volia</em> - volonté), <em>любов</em> (<em>lyoubof</em> - amour), <em>ливада</em> (<em>livada</em> - prairie).</li>\n<li><strong>х</strong> : <em>характер</em> (<em>kharaktèr</em> - caractère), <em>хотел</em> (<em>khötèl</em> - hôtel), <em>хубав</em> (<em>khoubaf</em> - beau), <em>хиляда</em> (<em>khiliada</em> - mille).</li>\n<li><strong>ъ</strong> : <em>гълъб</em> (<em>gueuleup</em> - pigeon), <em>въпрос</em> (<em>veupros</em> - question), <em>остър</em> (<em>osteur</em> - aigu).</li>\n</ul>\n</li>\n<li><strong>L'assourdissement des consonnes sonores :</strong> En fin de mot ou devant une consonne sourde, les consonnes sonores (<strong>б, в, г, д, ж, з</strong>) se prononcent comme leurs correspondantes sourdes (<strong>п, ф, к, т, ш, с</strong>) : <em>град</em> [grat], <em>хляб</em> [khliap], <em>аз</em> [as].</li>\n</ol>\n"},{"id":"lecon-01","n":1,"bg":"ПЪРВИ УРОК","t":"Rencontre","html":"<h3>Диалог : Среща (<em>Srèchta</em> — Rencontre)</h3>\n<p><em>Rappel : Les parenthèses <code>( )</code> dans le texte français donnent la traduction mot à mot du bulgare.</em></p>\n<p>1 — <strong>Добър ден. (1)</strong> (<em>Dobeur dèn.</em>)\n— Bonjour (Bon jour).</p>\n<p>2 — <strong>Добър ден.</strong> (<em>Dobeur dèn.</em>)\n— Bonjour (Bon jour).</p>\n<p>3 — <strong>Как сте? (2)</strong> (<em>Kak stè?</em>)\n— Comment allez-vous (Comment êtes) ?</p>\n<p>4 — <strong>Добре съм. Благодаря. А Вие? (3)</strong> (<em>Döbrè seum. Blagödaria. A Viè?</em>)\n— Je vais bien (Bien suis). Merci (Remercie). Et vous ?</p>\n<p>5 — <strong>И аз съм добре. (4)</strong> (<em>I as seum döbrè.</em>)\n— Moi aussi, ça va bien (et je suis bien).</p>\n<h3>Произношение (Prononciation)</h3>\n<ul>\n<li>Le « r » bulgare (<strong>р</strong>) est toujours roulé.</li>\n<li>Lorsqu'il est accentué, <strong>ъ</strong> se prononce à peu près comme « eu » de <em>beurre</em> ; inaccentué, il est plus relâché : <em>добър ден!</em> (<em>dobeur dèn</em>), <em>аз съм</em> (<em>as seum</em>).</li>\n<li>Appliquez-vous à prononcer toutes les lettres, notamment le <strong>н</strong> : <em>ден</em> (<em>dènne</em>).</li>\n<li>Le <strong>-я</strong> des verbes terminés par <strong>-я</strong>, comme <em>благодаря</em> (remercier), se prononce <em>-ieu</em> sous accent et <em>-ia</em> hors accent.</li>\n</ul>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Добър ден</strong>, bonjour, est la formule employée pour saluer quelqu'un dans la journée. D'autres expressions sont utilisées pour le matin (<em>добро утро</em>) et le soir (<em>добър вечер</em>).</li>\n<li><strong>(2) Как сте?</strong> Comment allez-vous ? Littéralement : « Comment êtes ? ». Dans la langue courante, les pronoms personnels sujets sont habituellement omis. Cependant, dans une conversation plus soutenue, vous pourriez tout à fait dire : <em>Как сте Вие?</em> (<em>kak stè Viè?</em>).</li>\n<li><strong>(3) Добре съм</strong>, je vais bien : ici encore, le pronom (je) est omis. Les formes du verbe « être » au présent ne sont pas accentuées et ne peuvent se trouver en première position dans la phrase. Retenez l'accent de <em>добре́</em>, bien, adverbe qui correspond à l'adjectif <em>добъ́р</em>, bon. Dans l'expression <em>до́бър ден</em>, bonjour, c'est exceptionnellement la première syllabe de cet adjectif qui porte l'accent.\n<ul>\n<li><em>Благодаря</em>, merci : c'est le verbe employé pour remercier sur un registre plus soutenu. Dans la conversation courante, les Bulgares disent souvent <em>мерси</em>, emprunté au français depuis longtemps.</li>\n<li><em>А Вие?</em> Et vous ? Vous connaissez déjà deux pronoms personnels sujets : <strong>аз</strong> (« je », « moi ») et <strong>Вие</strong> (« vous »). En bulgare, la seconde personne du pluriel, <strong>Вие</strong>, sert aussi de formule de politesse (avec une majuscule, tandis que le « vrai » pluriel prend une minuscule <strong>вие</strong>). <strong>А</strong> peut se traduire par « mais » ou « et » selon le contexte, introduisant une opposition très légère.</li>\n</ul>\n</li>\n<li><strong>(4) И аз съм добре</strong>, Moi aussi, je vais bien (litt. « Et je suis bien »). Il n'y a pas de différence entre « je » et « moi », tous deux exprimés en bulgare par le pronom <strong>аз</strong>. De même, <strong>и</strong> exprime aussi bien « et » que « aussi ». Deux constructions sont possibles pour dire « je vais bien » : <em>добре съм</em> (litt. « bien suis ») ou <em>аз съм добре</em>, je suis bien.</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Comme le disent nos amis bulgares, <em>« капка по капка вир става »</em> (<em>kapka pö kapka vir stava</em>) : littéralement « goutte par goutte devient un trou d'eau », équivalent de « les petits ruisseaux font les grandes rivières ».</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>1. Четете и преведете! (<em>Tchètètè i prèvèdètè!</em> — Lisez et traduisez)</strong></p>\n<ol>\n<li>Как сте? 2. Благодаря, добре съм. 3. А Вие, как сте? 4. И аз съм добре.</li>\n</ol>\n<p><strong>2. Заменете тиретата с липсващите букви! (<em>Zamènètè tirètata slipsvachtitè boukvi</em> — Remplacez les tirets)</strong></p>\n<ol>\n<li>Bonjour ! → Д–б–р д–н!</li>\n<li>Comment allez-vous ? → К–к ст–?</li>\n<li>Bien. → До–ре с–м.</li>\n<li>Merci. → Бл–го–ар–.</li>\n</ol>\n<p><strong>3. Пишете на български! (<em>Pichètè na beulgarski</em> — Écrivez en bulgare)</strong></p>\n<ol>\n<li>ден 2. добре 3. съм 4. аз 5. среща</li>\n</ol>\n<p><strong>Corrigés :</strong>\n<em>Ex. 1 :</em> 1. Comment allez-vous ? 2. Je vais bien, merci. 3. Et vous, comment allez-vous ? 4. Moi aussi, je vais bien.\n<em>Ex. 2 :</em> 1. Добър ден! 2. Как сте? 3. Добре съм. 4. Благодаря.</p>\n"},{"id":"lecon-02","n":2,"bg":"ВТОРИ УРОК","t":"Je suis de Sofia","html":"<h3>Диалог : Аз съм от София (<em>As seum ot Sofia</em> — Je suis de Sofia)</h3>\n<p>1 — <strong>Откъде сте? (1)</strong> (<em>Otkadè stè?</em>)\n— D'où êtes[-vous] ?</p>\n<p>2 — <strong>От София. А Вие?</strong> (<em>Ot Sofia. A Viè?</em>)\n— De Sofia. Et vous ?</p>\n<p>3 — <strong>Аз съм от Варна.</strong> (<em>As seum ot Varna.</em>)\n— Moi, [je] suis de Varna.</p>\n<p>4 — <strong>Как се казвате? (2)</strong> (<em>Kak sè kazvatè?</em>)\n— Comment [vous] appelez-vous (se dites) ?</p>\n<p>5 — <strong>Казвам се Ана. (3)</strong> (<em>Kazvam sè Ana.</em>)\n— Je m'appelle Ana (Dis se Ana).</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Откъде сте?</strong> D'où êtes-vous ? Vous connaissiez déjà un mot interrogatif, <strong>как</strong>, comment ; en voici un autre, <strong>откъде</strong> (composé de la préposition <strong>от</strong> indiquant la provenance et de l'interrogatif simple <strong>къде</strong>, où). Le pronom personnel sujet <em>вие</em>, vous, est omis.</li>\n<li><strong>(2) et (3) Как се казвате? — Казвам се Ана</strong> : Comment vous appelez-vous ? – Je m'appelle Ana. C'est le premier verbe pronominal que vous rencontrez en bulgare. Contrairement au français qui différencie « me », « te », « se », etc., en bulgare on n'emploie qu'une seule forme, <strong>се</strong> (<em>sè</em>), pour toutes les personnes, au singulier comme au pluriel : <em>казвам се, казвате се</em> (« je me dis, vous vous dites »). Cette forme pronominale étant dépourvue d'accent, elle ne peut se placer en première position dans la phrase. Ainsi, on pourra aussi bien dire <em>аз се казвам</em>, je m'appelle, que <em>казвам се</em>, litt. « appelle-se ». Vous savez conjuguer à la première personne du singulier et à la seconde du pluriel les verbes du troisième groupe, reconnaissables par la terminaison <strong>-м</strong> de la première personne du singulier : je dis = <em>казвам</em>, vous dites = <em>казвате</em>.</li>\n</ul>\n<h3>Културни бележки (Notes culturelles)</h3>\n<ul>\n<li><strong>* София (Sofia) :</strong> Si Sofia (qui doit son nom à l'église Sainte-Sophie, construite à la fin du IVe siècle) n'est la capitale de la Bulgarie que depuis la fin du XIXe siècle, c'est en revanche l'une des plus anciennes villes de la péninsule Balkanique, voire de l'Europe, un carrefour entre l'Europe et l'Asie. Les Romains l'appelaient <em>Serdica</em>. Dominée par le mont Vitocha, Sofia est une ville aux nombreux espaces verts.</li>\n<li><strong>** Варна (Varna) :</strong> Varna, qui est le plus grand port de la mer Noire, est bien connu des touristes, avec son centre à l'architecture traditionnelle et les nombreux complexes modernes du bord de mer situés aux alentours : <em>Златни Пясъци</em> (<em>Zlatni Piassatsi</em>, « Les Sables d'or »), <em>Дружба</em> (<em>Droujba</em>), et autres.</li>\n</ul>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>1. Пишете на български! (Écrivez en bulgare)</strong></p>\n<ol>\n<li>Вие 2. Варна 3. сте 4. откъде 5. казва</li>\n</ol>\n<p><strong>2. Четете и преведете! (Lisez et traduisez)</strong></p>\n<ol>\n<li>Как се казвате? 2. Аз се казвам Васил. 3. Откъде сте? 4. От Варна. А Вие? 5. Аз съм от София.</li>\n</ol>\n<p><strong>3. Заменете тиретата с липсващите букви! (Remplacez les tirets)</strong></p>\n<ol>\n<li>D'où êtes-vous ? → Отк–д– с–е?</li>\n<li>De Sofia. → От С–ф–я.</li>\n<li>Comment vous appelez-vous ? → К–к се к–з–а–е?</li>\n<li>Je m'appelle Ana. → К–зв–м се –н–.</li>\n</ol>\n<p><strong>4. Попълнете липсващите думи! (<em>Popelnitè lipsvachtitè doumi</em> — Retrouvez le bon mot)</strong></p>\n<ol>\n<li>Bonjour ! → Добър . . . !</li>\n<li>D'où êtes-vous ? → Откъде . . . ?</li>\n<li>Comment vous appelez-vous ? → Как . . казвате?</li>\n<li>Je m'appelle Ana. → . . . . . . се Ана.</li>\n</ol>\n<p><strong>Corrigés :</strong>\n<em>Ex. 2 :</em> 1. Comment vous appelez-vous ? 2. Je m'appelle Vassil. 3. D'où êtes-vous ? 4. De Varna. Et vous ? 5. Je suis de Sofia.\n<em>Ex. 3 :</em> 1. Откъде сте? 2. От София. 3. Как се казвате? 4. Казвам се Ана.\n<em>Ex. 4 :</em> 1. – ден 2. – сте 3. – се 4. Казвам –</p>\n"},{"id":"lecon-03","n":3,"bg":"ТРЕТИ УРОК","t":"Bienvenue","html":"<h3>Диалог : Добре дошли (<em>Dobrè dochli</em> — Bienvenue)</h3>\n<p>1 — <strong>Добре дошли в България! (1)</strong> (<em>Dobrè dochli vBeulgaria!</em>)\n— Bienvenue en Bulgarie (Bien venus dans Bulgarie).</p>\n<p>2 — <strong>Благодаря.</strong> (<em>Blagödaria.</em>)\n— Merci (Remercie).</p>\n<p>3 — <strong>Коя е столицата на България? (2)</strong> (<em>Kôia è stolitsata na Beulgaria?</em>)\n— Quelle est la capitale de [la] Bulgarie (Qui est capitale-la de Bulgarie) ?</p>\n<p>4 — <strong>София.</strong> (<em>Sofia.</em>)\n— Sofia.</p>\n<p>5 — <strong>“София” е красиво име, нали? (3)</strong> (<em>Sofia è krassivô imè, nali?</em>)\n— Sofia est [un] joli nom, n'est-ce pas ?</p>\n<p>6 — <strong>Да, наистина. (4)</strong> (<em>Da, naïstina.</em>)\n— Oui, vraiment (en-vérité).</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) В България</strong>, en Bulgarie : la préposition <strong>в</strong> (<em>v</em>) est liée dans la prononciation avec le mot qui la suit. On prononce donc <em>в България</em> (<em>vBeulgaria</em>) d'une seule émission de voix. Les noms propres en bulgare ne prennent pas l'article défini ; c'est ici le cas de <em>България</em> (<em>Beulgaria</em>), « la Bulgarie ».</li>\n<li><strong>(2) Коя е столицата на България?</strong> Quelle est la capitale de la Bulgarie ? Le bulgare possède trois genres : le masculin, le féminin et le neutre. Les noms féminins sont reconnaissables, en général, à leur terminaison en <strong>-а</strong> ou <strong>-я</strong> : c'est le cas, ici, avec <em>столица</em>, capitale, et <em>България</em>, Bulgarie.\n<ul>\n<li>Voici <strong>кой</strong>, « qui », « quel », adjectif et pronom interrogatif employé lorsqu'on interroge sur l'identité de quelqu'un, de quelque chose. <strong>Коя</strong> est la forme féminine de ce mot (« qui », « quelle ») : comme en français, les adjectifs s'accordent en genre et en nombre avec le mot qu'ils déterminent, dans ce cas précis <em>столица</em> (<em>stolitsa</em>), capitale.</li>\n<li>En bulgare, <strong>l'article défini se colle immédiatement après le mot qu'il définit</strong>. Ainsi, dans l'exemple <em>столица<strong>та</strong></em>, « la capitale », la forme d'article féminin <strong>-та</strong> (<em>-ta</em>) se place tout de suite après le mot <em>столица</em>.</li>\n</ul>\n</li>\n<li><strong>(3) Le mot <em>име</em>, nom</strong>, fait partie des mots neutres, comme le montre sa terminaison en <strong>-е</strong>.</li>\n<li><strong>(4) В <em>наистина</em> (<em>naïstina</em>), vraiment</strong>, on doit entendre indépendamment le « a » et le « ï » (et non pas le son « è » comme dans « maison »).</li>\n</ul>\n<h3>Културни бележки (Notes culturelles)</h3>\n<ul>\n<li><strong>* L'État bulgare :</strong> Né de l'union entre les Slaves et les Protobulgares (tribu d'origine asiatique) qui se liguèrent contre leur ennemi commun, l'Empire byzantin, il a été officiellement créé en 681. C'est sous le règne du prince Boris I qu'il a adopté le christianisme (865).</li>\n<li><strong>** « Oui » et « non » :</strong> Les Bulgares vous réservent bien des surprises avec le « oui » et le « non » ! Si vous hochez la tête affirmativement, cela veut dire « non » ! À l'inverse, si vous dodelinez de la tête, c'est que vous acquiescez !</li>\n</ul>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>1. Четете и преведете! (Lisez et traduisez)</strong></p>\n<ol>\n<li>Казвам се София. 2. Добре дошли в България. 3. София е столицата на България, нали? 4. Вие сте от Варна, нали?</li>\n</ol>\n<p><strong>2. Заменете тиретата с липсващите букви! (Remplacez les tirets)</strong></p>\n<ol>\n<li>Sofia est la capitale de la Bulgarie. → С–ф–я е с–оли–а–а на Б–л–ари–.</li>\n<li>Bienvenue en Bulgarie. → До–р– до–л– в Б–лг–ри–.</li>\n<li>Ana est un joli nom. → Ан– е кр–с–во и–е.</li>\n</ol>\n<p><strong>3. Попълнете липсващите думи! (Retrouvez le bon mot)</strong></p>\n<ol>\n<li>Bienvenue en Bulgarie ! → Добре дошли в . . . . . . . . !</li>\n<li>La capitale de la Bulgarie est Sofia. → . . . . . . . . на България е София.</li>\n<li>Sofia est un joli nom. → София е . . . . . . . име.</li>\n</ol>\n<p><strong>4. Пишете на български! (Écrivez en bulgare)</strong></p>\n<ol>\n<li>София 2. България 3. благодаря 4. коя 5. име</li>\n</ol>\n<p><strong>Corrigés :</strong>\n<em>Ex. 1 :</em> 1. Je m'appelle Sophie. 2. Bienvenue en Bulgarie. 3. Sofia est la capitale de la Bulgarie, n'est-ce pas ? 4. Vous êtes de Varna, n'est-ce pas ?\n<em>Ex. 2 :</em> 1. София е столицата на България. 2. Добре дошли в България. 3. Ана е красиво име.\n<em>Ex. 3 :</em> 1. – България 2. Столицата – 3. – красиво –</p>\n"},{"id":"lecon-04","n":4,"bg":"ЧЕТВЪРТИ УРОК","t":"Au bureau","html":"<h3>Диалог : В офиса (<em>Vofissa</em> — Au bureau)</h3>\n<p>1 — <strong>Здравейте! (1)</strong> (<em>Zdravèytè!</em>)\n— Salut !</p>\n<p>2 — <strong>Здравейте! Къде отивате? (2)</strong> (<em>Zdravèytè! Kadè ötivatè?</em>)\n— Salut ! Où allez[-vous] ?</p>\n<p>3 — <strong>На работа. (3)</strong> (<em>Na raböta.</em>)\n— Au (à) travail.</p>\n<p>4 — <strong>Къде е офисът Ви? (4)</strong> (<em>Kadè è ofisseut Vi?</em>)\n— Où se trouve votre bureau (Où est bureau-le à vous) ?</p>\n<p>5 — <strong>В центъра, на булевард “Витоша” № 2. (5)</strong> (<em>Vtsèntara, na boulèvart Vitocha nomèr dvè.</em>)\n— Dans le centre, au 2, boulevard Vitocha (Dans centre-le, à boulevard Vitocha numéro 2).</p>\n<h3>Произношение (Prononciation)</h3>\n<ul>\n<li>La préposition <strong>в</strong> « dans » se prononce d'une même émission de voix avec le mot qui la suit. Les consonnes sonores se prononcent sourdes devant une consonne sourde ; l'exemple <em>в центъра</em> combine ces deux règles, aussi prononce-t-on <em>ftsèntara</em>.</li>\n<li>La préposition <strong>в</strong> se prononce également <em>f</em> devant un mot commençant par une voyelle : <em>в офиса</em>, « au bureau », est prononcé <em>fofissa</em>.</li>\n</ul>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Здравейте!</strong> Cette expression, construite sur la racine du mot <em>здраве</em> (<em>zdravè</em>) qui veut dire « santé », s'emploie dans la conversation courante pour saluer quelqu'un, comme en français « salut ». Réservez-la donc à des amis et des proches ; avec des personnes que vous ne connaissez pas très bien, évitez-la pour ne pas risquer de passer pour trop familier ! Notez que <em>здравейте</em> est une forme de pluriel (deuxième personne), le singulier correspondant étant <em>здравей</em> (<em>zdravèy</em>) !</li>\n<li><strong>(2) Къде отивате?</strong> Où allez-vous ? Avec le verbe <em>отивам</em> (<em>ötivam</em>), aller, vous avez encore un exemple de verbe du troisième groupe : <em>отивам</em>, je vais, <em>отивате</em>, vous allez.</li>\n<li><strong>(3) На работа</strong>, au travail : en bulgare, deux prépositions se font concurrence pour exprimer aussi bien un rapport de temps que d'espace : <strong>на</strong> et <strong>в</strong>. La préposition <strong>на</strong> est employée lorsqu'au lieu se rallie un sens de visite, de but, par exemple dans <em>на работа</em> (<em>na raböta</em>), « au travail », où le travail se représente pas vraiment un lieu mais une visite : on va pour travailler. Le mot introduit par <em>на</em> ne porte pas l'article défini.</li>\n<li><strong>(4) Къде е офисът Ви?</strong> Où est votre bureau ? Pour indiquer la possession, on peut employer, comme ici, la forme courte du pronom personnel, invariable, qui se place après le nom articulé : littéralement, cela veut dire « bureau-le à-vous ».</li>\n<li><strong>(5) В центъра</strong>, dans le centre : <strong>в</strong> marque l'intérieur d'un lieu, d'un espace (« dans » ou « en »).\n<ul>\n<li>Voici deux mots masculins <em>център</em>, centre, <em>офис</em>, bureau ; ce qui les caractérise, c'est qu'ils sont pour la plupart terminés par une consonne.</li>\n<li>Avec les noms masculins, l'article défini a deux formes différentes, selon que le mot déterminé est sujet ou non sujet ; dans le premier cas (sujet), l'article a ce qu'on appelle la forme longue, dans le second cas (non sujet), il prend la forme courte. Ainsi, dans la phrase <em>Къде е офис<strong>ът</strong> Ви?</em>, le mot <em>офис</em>, bureau, est le sujet de la phrase et l'article est long : <strong>-ът</strong> (<em>-eut</em>) ; en revanche, dans la réponse <em>В център<strong>а</strong></em>, le mot <em>център</em>, centre, n'est pas sujet et son article est court : <strong>-а</strong> (<em>-a</em>), prononcé comme <em>-ъ</em> (<em>-eu</em>).</li>\n<li>Notez au passage que les noms communs introduits par la préposition <em>в</em> prennent l'article défini.</li>\n<li><em>На булевард “Витоша”</em>, boulevard Vitocha : <em>булевард</em> est toujours précédé de la préposition <em>на</em> et le numéro est indiqué à la fin. Les mots « rue », « boulevard », etc., ne portent pas l'article défini en bulgare lorsqu'ils sont suivis du nom propre de la rue ou du boulevard.</li>\n</ul>\n</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>* Le boulevard Vitocha</strong>, qui tire son nom de la montagne dominant Sofia, est l'une des artères principales et les plus animées du centre-ville, avec des magasins, des cinémas et des bureaux.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>1. Пишете на български! (Écrivez en bulgare)</strong></p>\n<ol>\n<li>офис 2. работа 3. къде 4. център 5. булевард</li>\n</ol>\n<p><strong>2. Четете и преведете! (Lisez et traduisez)</strong></p>\n<ol>\n<li>Къде отивате? 2. На работа. 3. В центъра. 4. На булевард Витоша.</li>\n</ol>\n<p><strong>3. Заменете тиретата с липсващите букви! (Remplacez les tirets)</strong></p>\n<ol>\n<li>Salut ! → З–р–ве–те!</li>\n<li>Où allez-vous ? → К–де о–и–ат–?</li>\n<li>Dans le centre. → В –е–т–ра.</li>\n<li>Boulevard Vitocha. → На б–л–в–р– “В–то–а”.</li>\n</ol>\n<p><strong>4. Попълнете липсващите думи! (Retrouvez le bon mot)</strong></p>\n<ol>\n<li>Où allez-vous ? → Къде . . . . . . . ?</li>\n<li>Au bureau. → . офиса.</li>\n<li>Où est votre bureau ? → Къде е офисът . . ?</li>\n<li>Dans le centre. → В . . . . . . . .</li>\n</ol>\n<p><strong>Corrigés :</strong>\n<em>Ex. 2 :</em> 1. Où allez-vous ? 2. Au travail. 3. Dans le centre. 4. Boulevard Vitocha.\n<em>Ex. 3 :</em> 1. Здравейте! 2. Къде отивате? 3. В центъра. 4. На булевард “Витоша”.\n<em>Ex. 4 :</em> 1. – отивате 2. В – 3. – Ви 4. – центъра</p>\n"},{"id":"lecon-05","n":5,"bg":"ПЕТИ УРОК","t":"Quelle heure est-il ?","html":"<h3>Диалог : Колко е часът? (<em>Kolkô è tchasseut?</em> — Quelle heure est-il ?)</h3>\n<p>1 — <strong>Колко е часът? (1)</strong> (<em>Kolkô è tchasseut?</em>)\n— Quelle heure est-il (Combien est heure-la) ?</p>\n<p>2 — <strong>Два без пет. (2)</strong> (<em>Dva bès pèt.</em>)\n— Deux [heures] moins cinq.</p>\n<p>3 — <strong>Ти бързаш ли? (3)</strong> (<em>Ti beurzach li?</em>)\n— Tu es pressé (Tu se-dépêches est-ce-que) ?</p>\n<p>4 — <strong>Да. Тръгвам за Бургас. (4)</strong> (<em>Da. Treugvam za Bourgas.</em>)\n— Oui. [Je] pars pour Bourgas.</p>\n<p>5 — <strong>Кога тръгва влакът? (5)</strong> (<em>Köga treugva vlakeut?</em>)\n— Quand part le train (Quand part train-le) ?</p>\n<p>6 — <strong>В два часа и половина. (6)</strong> (<em>V dva tchassa i pölövina.</em>)\n— À deux heures et demie (Dans deux heures et demie).</p>\n<p>7 — <strong>Добър път! (7)</strong> (<em>Dobeur peut!</em>)\n— Bon voyage (Bonne route) !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Колко е часът?</strong> Quelle heure est-il ? Littéralement, <em>колко</em> signifie « combien ». Faites attention au déplacement de l'accent qui se produit avec un certain nombre de mots masculins monosyllabiques lorsqu'ils sont accompagnés d'un article : c'est ce dernier qui prend l'accent, comme c'est le cas ici (<em>час</em> → <em>часъ́т</em>). L'heure (<em>час</em>) étant sujet, c'est la forme longue de l'article <strong>-ът</strong> qui s'applique.</li>\n<li><strong>(2) Два без пет</strong>, deux heures moins cinq. En bulgare, comme en français, on peut répondre directement sans répéter <em>часът е...</em>, il est... (litt. « l'heure est »). La préposition <strong>без</strong>, moins, s'emploie aussi bien pour l'heure que pour l'expression de la soustraction. Pour la partie « positive » du cadran on utilise <strong>и</strong> : <em>à trois heures cinq = в три и пет</em>. La forme <strong>два</strong> s'emploie avec les noms masculins désignant des objets (et non pas des personnes) ; quant à <strong>две</strong>, on l'utilise pour les noms neutres et féminins.</li>\n<li><strong>(3) Ти бързаш ли?</strong> Tu te dépêches ? Voici la seconde personne du singulier : <strong>ти</strong> = toi, tu. Avec le verbe <em>бързам</em> (<em>beurzam</em>), se dépêcher, non pronominal en bulgare : <em>(аз) бързам</em>, je me dépêche, <em>(ти) бързаш</em>, tu te dépêches, <em>(вие) бързате</em>, vous vous dépêchez.\n<ul>\n<li>En bulgare, l'infinitif est tombé en désuétude ; on donne donc toujours la première personne du singulier au présent.</li>\n<li>Pour transformer une phrase affirmative en phrase interrogative, on utilise la particule <strong>ли</strong> (inaccentuée) qui se place après le verbe (avec le verbe « être » au présent, elle se place devant).</li>\n</ul>\n</li>\n<li><strong>(4) Тръгвам за Бургас</strong>, je pars pour Bourgas. La préposition <strong>за</strong>, pour, indique la destination, aussi bien lorsqu'il s'agit d'un lieu (<em>тръгвам за</em> – je pars pour) que lorsqu'on destine quelque chose à quelqu'un.</li>\n<li><strong>(5) Кога тръгва влакът?</strong> Quand part le train ? Voici un autre mot interrogatif : <strong>кога</strong>, quand. Notez la troisième personne du singulier d'un verbe du troisième groupe, <em>тръгвам</em>, je pars → <em>тръгва</em>, il part.</li>\n<li><strong>(6) В два часа и половина</strong>, à deux heures et demie : après la préposition <strong>в</strong> (à) et un chiffre supérieur à 1, le nom masculin <em>час</em> prend une forme spéciale dite <strong>forme numérale</strong> en <strong>-а</strong> (<em>два часа</em>).</li>\n<li><strong>(7) Добър път!</strong> Bon voyage ! (Littéralement « Bon chemin ! »).</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>* Бургас (Bourgas)</strong> est, après Varna, le deuxième plus grand port bulgare de la mer Noire, situé dans le golfe du même nom, à proximité de stations balnéaires historiques comme <em>Созопол</em> (Sozopol) et <em>Несебър</em> (Nessebar).</p>\n"},{"id":"lecon-06","n":6,"bg":"ШЕСТИ УРОК","t":"Quel jour sommes-nous ?","html":"<h3>Диалог : Кой ден сме днес? (<em>Koy dèn smè dnès?</em> — Quel jour sommes-nous aujourd'hui ?)</h3>\n<p>1 — <strong>Кой ден сме днес? (1)</strong> (<em>Koy dèn smè dnès?</em>)\n— Quel jour sommes-nous aujourd'hui ?</p>\n<p>2 — <strong>Сряда. (2)</strong> (<em>Sriada.</em>)\n— Mercredi.</p>\n<p>3 — <strong>Утре е четвъртък, нали? (3)</strong> (<em>Outrè è tchètveurteuk, nali?</em>)\n— Demain c'est jeudi, n'est-ce pas ?</p>\n<p>4 — <strong>Да, а в петък заминаваме за Пловдив. (4)</strong> (<em>Da, a v pèteuk zaminavamè za Plovdif.</em>)\n— Oui, et vendredi nous partons pour Plovdiv.</p>\n<p>5 — <strong>Колко дни ще останете там? (5)</strong> (<em>Kolkô dni chtè ostanètè tam?</em>)\n— Combien de jours resterez-vous là-bas ?</p>\n<p>6 — <strong>Три дни — петък, събота и неделя. (6)</strong> (<em>Tri dni — pèteuk, seuböta i nèdèlia.</em>)\n— Trois jours — vendredi, samedi et dimanche.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Кой ден сме днес?</strong> Quel jour sommes-nous aujourd'hui ? Le pronom/adjectif interrogatif masculin <strong>кой</strong> s'accorde avec <em>ден</em> (jour, masculin). Notez la 1re personne du pluriel du verbe <em>съм</em> : <em>(ние) сме</em>, nous sommes.</li>\n<li><strong>(2) Les jours de la semaine (<em>дните на седмицата</em>) :</strong> <em>понеделник</em> (lundi), <em>вторник</em> (mardi), <em>сряда</em> (mercredi), <em>четвъртък</em> (jeudi), <em>петък</em> (vendredi), <em>събота</em> (samedi), <em>неделя</em> (dimanche). Ils ne prennent jamais de majuscule en bulgare.</li>\n<li><strong>(3) Утре е четвъртък</strong>, demain c'est jeudi. Adverbes de temps : <em>днес</em> (aujourd'hui), <em>утре</em> (demain), <em>вчера</em> (hier).</li>\n<li><strong>(4) В петък заминаваме за Пловдив.</strong> Pour dire « le vendredi » (un vendredi précis), on utilise la préposition <strong>в</strong> (<em>в петък</em>, <em>в събота</em>). Notez la 1re personne du pluriel des verbes du 3e groupe : <em>заминаваме</em>, nous partons.</li>\n<li><strong>(5) Колко дни ще останете там?</strong> Combien de jours resterez-vous là-bas ? Le mot <em>ден</em> (jour) a un pluriel irrégulier : <strong>дни</strong> (<em>dni</em>). Pour former le futur en bulgare, on place la particule invariable <strong>ще</strong> (<em>chtè</em>) devant le verbe conjugué au présent (<em>ще останете</em> — vous resterez).</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>* Пловдив (Plovdiv)</strong> est la deuxième ville de Bulgarie par sa population et l'une des plus anciennes villes d'Europe habitée sans interruption (connue dans l'Antiquité sous le nom de <em>Philippopolis</em>, fondée par Philippe II de Macédoine). Elle est célèbre pour ses collines, son théâtre antique romain et les maisons colorées de sa Vieille Ville.</p>\n"},{"id":"lecon-07","n":7,"bg":"СЕДМИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Здравейте! Казвам се Петър. От София съм, но сега живея във Варна.</strong>\n— Bonjour ! Je m'appelle Petar. Je suis de Sofia, mais maintenant j'habite à Varna.</p>\n<p>2 — <strong>Как сте, Петър? Къде отивате толкова рано?</strong>\n— Comment allez-vous, Petar ? Où allez-vous si tôt ?</p>\n<p>3 — <strong>Добре съм, благодаря. Бързам за гарата. В осем часа тръгва влакът за Пловдив.</strong>\n— Je vais bien, merci. Je me dépêche pour la gare. À huit heures part le train pour Plovdiv.</p>\n<p>4 — <strong>Кога ще се върнете във Варна?</strong>\n— Quand reviendrez-vous à Varna ?</p>\n<p>5 — <strong>В неделя вечер. Днес е петък, така че ще остана там само три дни. Довиждане!</strong>\n— Dimanche soir. Aujourd'hui c'est vendredi, de sorte que je resterai là-bas seulement trois jours. Au revoir !</p>\n<h3>Граматичен преговор (Révision grammaticale des leçons 1 à 6)</h3>\n<ol>\n<li><strong>Le verbe <em>съм</em> (être) au présent :</strong> <em>аз съм, ти си, той/тя/то е, ние сме, вие сте, те са</em>. (Enclitique : ne se place jamais en début de phrase).</li>\n<li><strong>Les pronoms personnels sujets :</strong> <em>аз, ти, той, тя, то, ние, вие (Вие), те</em>.</li>\n<li><strong>Les verbes du 3e groupe au présent (en <em>-ам / -ям</em>) :</strong> <em>казвам (се), отивам, бързам, тръгвам, заминавам</em> → terminaisons <em>-м, -ш, -Ø, -ме, -те, -т</em>.</li>\n<li><strong>L'article défini postposé (singulier) :</strong>\n<ul>\n<li>Masculin : <strong>-ът</strong> (sujet : <em>офисът, влакът, часът</em>) / <strong>-а</strong> (non-sujet : <em>в центъра, в офиса</em>).</li>\n<li>Féminin : <strong>-та</strong> (<em>столицата, гарата</em>).</li>\n<li>Neutre : <strong>-то</strong> (<em>името, киното</em>).</li>\n</ul>\n</li>\n<li><strong>Le futur simple :</strong> particule <strong>ще</strong> + verbe conjugué au présent (<em>ще останете, ще се върнете</em>).</li>\n</ol>\n"},{"id":"lecon-08","n":8,"bg":"ОСМИ УРОК","t":"Une rencontre agréable","html":"<h3>Диалог : Приятна среща (<em>Priatna srèchta</em> — Une rencontre agréable)</h3>\n<p>1 — <strong>Извинете, Вие българин ли сте? (1)</strong> (<em>Izvinètè, Viè beulgarin li stè?</em>)\n— Excusez-moi, êtes-vous bulgare ?</p>\n<p>2 — <strong>Не, не съм българин. Французин съм. А Вие? (2)</strong> (<em>Nè, nè seum beulgarin. Frantsouzin seum. A Viè?</em>)\n— Non, je ne suis pas bulgare. Je suis français. Et vous ?</p>\n<p>3 — <strong>Аз съм българка. Казвам се Мария. (3)</strong> (<em>As seum beulgarka. Kazvam sè Maria.</em>)\n— Je suis bulgare (fém.). Je m'appelle Maria.</p>\n<p>4 — <strong>Приятно ми е, Мария! Аз съм Жан. Говорите ли френски? (4)</strong> (<em>Priatnô mi è, Maria! As seum Jan. Govoritè li frènski?</em>)\n— Enchanté, Maria ! Je suis Jean. Parlez-vous français ?</p>\n<p>5 — <strong>Да, говоря малко френски, но Вие говорите много добре български! (5)</strong> (<em>Da, govoria malkô frènski, nö Viè govoritè mnögô döbrè beulgarski!</em>)\n— Oui, je parle un peu français, mais vous parlez très bien bulgare !</p>\n<p>6 — <strong>Благодаря, уча български от шест месеца. (6)</strong> (<em>Blagödaria, outcha beulgarski ot chèst mèssètsa.</em>)\n— Merci, j'apprends le bulgare depuis six mois.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Вие българин ли сте?</strong> Êtes-vous bulgare ? Avec le verbe <em>съм</em> au présent, la particule interrogative <strong>ли</strong> se place <strong>devant</strong> le verbe (et juste après le mot sur lequel porte la question : <em>българин ли сте?</em>).</li>\n<li><strong>(2) Не, не съм българин.</strong> Pour former la négation, on place <strong>не</strong> devant le verbe. La particule <em>не</em> attire l'accent du verbe <em>съм</em> (<em>не́ съм</em>).</li>\n<li><strong>(3) Nationalités :</strong> <em>българин</em> (Bulgare masc.) / <em>българка</em> (Bulgare fém.) ; <em>французин</em> (Français) / <em>французойка</em> (Française).</li>\n<li><strong>(4) et (5) Говорите ли френски? — Да, говоря малко френски.</strong> Voici le 2e groupe verbal (caractérisé par la voyelle thématique <strong>-и-</strong> au présent) : <em>аз говоря, ти говориш, той/тя/то говори, ние говорим, вие говорите, те говорят</em>. Les noms de langues (<em>български, френски</em>) s'écrivent sans majuscule.</li>\n<li><strong>(6) От шест месеца</strong>, depuis six mois : la préposition <strong>от</strong> exprime aussi bien le point de départ dans l'espace (« de ») que le point de départ dans le temps (« depuis »). Notez la forme numérale <em>месеца</em> après le chiffre <em>шест</em> (de <em>месец</em>, mois, masc.).</li>\n</ul>\n"},{"id":"lecon-09","n":9,"bg":"ДЕВЕТИ УРОК","t":"Quel temps fait-il ?","html":"<h3>Диалог : Какво е времето? (<em>Kakvô è vrèmètô?</em> — Quel temps fait-il ?)</h3>\n<p>1 — <strong>Добро утро! Какво е времето днес? (1)</strong> (<em>Döbrö outrö! Kakvô è vrèmètô dnès?</em>)\n— Bonjour (le matin) ! Quel temps fait-il aujourd'hui ?</p>\n<p>2 — <strong>Слънчево и топло е, но духа лек вятър. (2)</strong> (<em>Sleuntchèvô i toplô è, nö doukha lèk viateur.</em>)\n— Il fait soleil et chaud, mais un vent léger souffle.</p>\n<p>3 — <strong>Колко градуса е температурата? (3)</strong> (<em>Kolkô gradoussa è tèmpèratourata?</em>)\n— De combien de degrés est la température ?</p>\n<p>4 — <strong>Двайсет и пет градуса. (4)</strong> (<em>Dvayssèt i pèt gradoussa.</em>)\n— Vingt-cinq degrés.</p>\n<p>5 — <strong>Чудесно! Вчера валя дъжд и беше много студено. (5)</strong> (<em>Tchoudèsnô! Vtchèra valia deujt i bèchè mnögô stoudènô.</em>)\n— Merveilleux ! Hier il a plu et il faisait très froid.</p>\n<p>6 — <strong>Да, но днес времето е хубаво за разходка в парка. (6)</strong> (<em>Da, nö dnès vrèmètô è khoubavô za raskhotka v parka.</em>)\n— Oui, mais aujourd'hui le temps est beau pour une promenade dans le parc.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Какво е времето днес?</strong> Quel temps fait-il aujourd'hui ? Le mot <em>време</em> (temps, météo) est neutre (terminaison <em>-е</em>) ; son article défini est donc <strong>-то</strong> (<em>времето</em>). L'interrogatif <em>какъв</em> (quel) s'accorde au neutre : <strong>какво</strong>.</li>\n<li><strong>(2) Слънчево и топло е.</strong> Il fait soleil et chaud. En bulgare, les tournures météorologiques impersonnelles n'ont pas de pronom sujet « il » : on utilise l'adjectif au neutre (<em>слънчево, топло, студено</em>) suivi de <em>е</em>.</li>\n<li><strong>(3) Колко градуса...</strong> Forme numérale de <em>градус</em> (degré, masc.) après <em>колко</em> et après les chiffres (<em>двайсет и пет градуса</em>).</li>\n<li><strong>(4) Les dizaines :</strong> <em>двайсет</em> (20), <em>трийсет</em> (30), <em>четирийсет</em> (40), <em>петдесет</em> (50), <em>шейсет</em> (60), <em>седемдесет</em> (70), <em>осемдесет</em> (80), <em>деветдесет</em> (90), <em>сто</em> (100).</li>\n<li><strong>(5) Вчера валя дъжд и беше много студено.</strong> Première approche du passé : <em>беше</em> (il était / il faisait — passé de <em>съм</em> à la 3e pers. sing.) et <em>валя</em> (il a plu / il pleuvait — de <em>вали дъжд</em>, il pleut).</li>\n</ul>\n"},{"id":"lecon-10","n":10,"bg":"ДЕСЕТИ УРОК","t":"Au café","html":"<h3>Диалог : В кафенето (<em>V kafènètô</em> — Au café)</h3>\n<p>1 — <strong>Добър ден! Заповядайте, какво ще поръчате? (1)</strong> (<em>Dobeur dèn! Zapöviadaytè, kakvô chtè pöreutchatè?</em>)\n— Bonjour ! Je vous en prie, que commanderez-vous ?</p>\n<p>2 — <strong>Едно кафе със захар и една минерална вода, моля. (2)</strong> (<em>Èdnô kafè seus zakhar i èdna minèralna vöda, molia.</em>)\n— Un café avec du sucre et une eau minérale, s'il vous plaît.</p>\n<p>3 — <strong>Добре. А за Вас, госпожо? (3)</strong> (<em>Döbrè. A za Vas, göspöjö?</em>)\n— Très bien. Et pour vous, madame ?</p>\n<p>4 — <strong>За мен един билков чай с лимон и една торта, ако обичате. (4)</strong> (<em>Za mèn èdin bilkôf tchay s limon i èdna torta, akô öbitchatè.</em>)\n— Pour moi une tisane (thé aux herbes) au citron et un gâteau (tarte), s'il vous plaît (si vous aimez).</p>\n<p>5 — <strong>Веднага! Ето кафето, чая и водата. (5)</strong> (<em>Vèdnaga! Ètô kafètô, tchaya i vödata.</em>)\n— Tout de suite ! Voici le café, le thé et l'eau.</p>\n<p>6 — <strong>Благодаря много! Колко струва всичко? (6)</strong> (<em>Blagödaria mnögô! Kolkô strouva vsitchkô?</em>)\n— Merci beaucoup ! Combien coûte le tout ?</p>\n<p>7 — <strong>Осем лева и петдесет стотинки.</strong> (<em>Ossèm lèva i pètdèssèt stötinki.</em>)\n— Huit leva et cinquante stotinki.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li><strong>(1) Заповядайте!</strong> Expression de politesse incontournable (« Je vous en prie », « Entrez », « Voilà »).</li>\n<li><strong>(2) Едно кафе... една минерална вода... един билков чай.</strong> L'article indéfini / numéral « un » s'accorde en genre avec le nom : <strong>един</strong> (masc. : <em>един чай</em>), <strong>една</strong> (fém. : <em>една вода</em>, <em>една торта</em>), <strong>едно</strong> (neutre : <em>едно кафе</em>). Notez que <em>захар</em> (sucre) est un nom féminin terminé par une consonne.</li>\n<li><strong>(3) Госпожо</strong> (madame) et <strong>господине</strong> (monsieur) sont des formes du <strong>vocatif</strong>, utilisées lorsqu'on s'adresse directement à quelqu'un (de <em>госпожа</em> et <em>господин</em>).</li>\n<li><strong>(4) Ако обичате</strong>, littéralement « si vous aimez », est une formule de politesse très courante équivalente à « s'il vous plaît » (<em>моля</em>).</li>\n<li><strong>(5) Ето кафето, чая и водата.</strong> Voici le café, le thé et l'eau. Les noms masculins terminés par <strong>-й</strong> (<em>чай</em>) prennent l'article défini <strong>-ят</strong> (sujet) ou <strong>-я</strong> (non-sujet : <em>чая</em>).</li>\n<li><strong>(6) Осем лева и петдесет стотинки.</strong> La monnaie bulgare est le <strong>лев</strong> (<em>lèv</em>, pl. <em>левове</em>, forme numérale <em>лева</em>), divisé en 100 <strong>стотинки</strong> (sg. <em>стотинка</em>).</li>\n</ul>\n"},{"id":"lecon-11","n":11,"bg":"ЕДИНАДЕСЕТИ УРОК","t":"Au téléphone","html":"<h3>Диалог : По телефона (<em>Pö tèlèfona</em> — Au téléphone)</h3>\n<p>1 — <strong>Ало, добър ден! Може ли да разговарям с господин Димитров? (1)</strong> (<em>Alö, döbeur dèn! Möjè li da razgövariam s göspödin Dimitrof?</em>)\n— Allô, bonjour ! Puis-je parler avec monsieur Dimitrov ?</p>\n<p>2 — <strong>Съжалявам, в момента не е тук. Кой се обажда? (2)</strong> (<em>Seujaliavam, f momènta nè è touk. Koy sè öbajda?</em>)\n— Je suis désolé, en ce moment il n'est pas ici. Qui appelle ?</p>\n<p>3 — <strong>Обажда се Иван Петров. Бихте ли му предали, че ще се обадя пак утре? (3)</strong> (<em>Öbajda sè Ivan Pètröf. Bikhtè li mou prèdali, tchè chtè sè öbadia pak outrè?</em>)\n— C'est Ivan Petrov qui appelle. Voudriez-vous lui transmettre que je rappellerai demain ?</p>\n<p>4 — <strong>Разбира се, ще му предам. Искате ли да оставите съобщение? (4)</strong> (<em>Razbira sè, chtè mou prèdam. Iskatè li da östavité seuebchtèniè?</em>)\n— Bien sûr, je lui transmettrai. Voulez-vous laisser un message ?</p>\n<p>5 — <strong>Не, благодаря. Само му кажете, че ще пристигна в пет часа. (5)</strong> (<em>Nè, blagödaria. Samô mou kajètè, tchè chtè pristigna f pèt tchassa.</em>)\n— Non, merci. Dites-lui seulement que j'arriverai à cinq heures.</p>\n<p>6 — <strong>Добре, записах си. Хубав ден! (6)</strong> (<em>Döbrè, zapissakh si. Khoubaf dèn!</em>)\n— Bien, j'ai noté. Bonne journée !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Може ли да разговарям с...?</strong> Puis-je parler avec... ? En bulgare, la construction « pouvoir + infinitif » s'exprime par <strong>мога да</strong> + verbe conjugué au présent (<em>мога, можеш, може, можем, можете, могат</em>).</p>\n</li>\n<li>\n<p><strong>(2) Кой се обажда?</strong> Qui appelle ? <em>Обаждам се</em> (imperfectif) / <em>обадя се</em> (perfectif) signifie « appeler / se manifester ». La particule pronominale <strong>се</strong> se place ici devant le verbe.</p>\n</li>\n<li>\n<p><strong>(3) Бихте ли му предали...?</strong> Voudriez-vous lui transmettre... ? Voici une forme polie du conditionnel (<em>бихте... предали</em>) accompagnée du pronom COI court <strong>му</strong> (« lui », masculin/neutre), placé avant le verbe conjugué. <em>Ще се обадя</em> (perfectif) exprime l'action ponctuelle de rappeler demain.</p>\n</li>\n<li>\n<p><strong>(4) et (5) Оставям / оставя</strong> (laisser) et <strong>казвам / кажа</strong> (dire). À l'impératif : <em>кажете</em> (dites, 2e pers. pl. / politesse).</p>\n</li>\n<li>\n<p><strong>(6) Записах си</strong>, j'ai noté : le pronom réfléchi datif <strong>си</strong> indique que l'action est faite pour soi-même (aoriste <em>записах</em> de <em>запиша</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-12","n":12,"bg":"ДВАНАДЕСЕТИ УРОК","t":"À la banque","html":"<h3>Диалог : В банката (<em>V bankata</em> — À la banque)</h3>\n<p>1 — <strong>Добър ден! Искам да сменя сто евро в левове. (1)</strong> (<em>Dobeur dèn! Iskam da smènia stô èvrö f lèvövè.</em>)\n— Bonjour ! Je veux changer cent euros en leva.</p>\n<p>2 — <strong>Добър ден! Какъв е курсът днес? — Курсът е един лев и деветдесет и пет стотинки. (2)</strong> (<em>Dobeur dèn! Kakveuf è kourseut dnès? — Kourseut è èdin lèf i dèvètdèssèt i pèt stötinki.</em>)\n— Bonjour ! Quel est le taux aujourd'hui ? — Le taux est de un lev et quatre-vingt-quinze stotinki.</p>\n<p>3 — <strong>Взимате ли комисиона? — Не, няма комисиона. (3)</strong> (<em>Vzimatè li kömissiöna? — Nè, niama kömissiöna.</em>)\n— Prenez-vous une commission ? — Non, il n'y a pas de commission.</p>\n<p>4 — <strong>Ето паспорта ми. Моля, подпишете тук. (4)</strong> (<em>Ètô passpörta mi. Molia, pödpichètè touk.</em>)\n— Voici mon passeport. S'il vous plaît, signez ici.</p>\n<p>5 — <strong>Благодаря. Мога ли да платя с карта? — Да, разбира се. (5)</strong> (<em>Blagödaria. Möga li da platia s karta? — Da, razbira sè.</em>)\n— Merci. Puis-je payer par carte ? — Oui, bien sûr.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Искам да сменя...</strong> Je veux changer... Après <em>искам</em> (je veux), on utilise <strong>да</strong> + présent (<em>да сменя</em>, aspect perfectif pour l'action ponctuelle de changer ces 100 euros).</p>\n</li>\n<li>\n<p><strong>(2) Какъв е курсът?</strong> Quel est le taux ? L'interrogatif <em>какъв</em> (quel) s'accorde en genre : <em>какъв</em> (masc.), <em>каква</em> (fém.), <em>какво</em> (neutre), <em>какви</em> (pluriel).</p>\n</li>\n<li>\n<p><strong>(3) Няма комисиона</strong>, il n'y a pas de commission : <strong>няма</strong> est l'impersonnel négatif de <em>има</em> (il y a / avoir).</p>\n</li>\n<li>\n<p><strong>(4) Паспорта ми</strong>, mon passeport : <em>паспорт</em> est un nom masculin non-sujet après <em>ето</em> (voici), il prend donc l'article court <strong>-а</strong> (<em>паспорта</em>), suivi du possessif court <strong>ми</strong> (« mon »).</p>\n</li>\n<li>\n<p><strong>(5) Да платя с карта</strong> (payer par carte) : <em>платя</em> (perfectif) / <em>плащам</em> (imperfectif).</p>\n</li>\n</ul>\n"},{"id":"lecon-13","n":13,"bg":"ТРИНАДЕСЕТИ УРОК","t":"Dans la ville","html":"<h3>Диалог : В града (<em>V grada</em> — Dans la ville)</h3>\n<p>1 — <strong>Извинете, къде е трамвайната спирка? (1)</strong> (<em>Izvinètè, kadè è tramvayNata spirkа?</em>)\n— Excusez-moi, où est l'arrêt de tramway ?</p>\n<p>2 — <strong>Спирката е много близо. Вървете направо по улицата до светофара. (2)</strong> (<em>Spirkata è mnögô blizo. Veurvètè naprafô pö oulitsata dö svètofara.</em>)\n— L'arrêt est très proche. Allez tout droit dans la rue jusqu'au feu tricolore.</p>\n<p>3 — <strong>След това завийте наляво и ще видите площада. (3)</strong> (<em>Slèd töva zaviytè naliavô i chtè viditè plochtada.</em>)\n— Ensuite tournez à gauche et vous verrez la place.</p>\n<p>4 — <strong>А банката надясно ли е? — Не, срещу музея е. (4)</strong> (<em>A bankata nadiasnô li è? — Nè, srèchtou mouzèia è.</em>)\n— Et la banque est-elle à droite ? — Non, elle est en face du musée.</p>\n<p>5 — <strong>Много ви благодаря! — Моля, няма защо! (5)</strong> (<em>Mnögô vi blagödaria! — Molia, niama zachtô!</em>)\n— Merci beaucoup ! — Je vous en prie, il n'y a pas de quoi !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Трамвайната спирка</strong>, l'arrêt de tramway : l'adjectif <em>трамвайна</em> porte l'article défini <strong>-та</strong> devant le nom <em>спирка</em>.</p>\n</li>\n<li>\n<p><strong>(2) Вървете направо</strong>, allez tout droit : impératif pluriel / de politesse de <em>вървя</em> (marcher / aller). <em>Улицата</em> (la rue, fém. en <em>-та</em>).</p>\n</li>\n<li>\n<p><strong>(3) Завийте наляво</strong>, tournez à gauche : impératif perfectif de <em>завия</em> (tourner). <em>Ще видите</em> (vous verrez, futur de <em>видя</em>).</p>\n</li>\n<li>\n<p><strong>(4) Срещу музея</strong>, en face du musée : <em>музей</em> (masc. en <em>-й</em>) prend l'article défini court <strong>-я</strong> après la préposition <em>срещу</em>.</p>\n</li>\n<li>\n<p><strong>(5) Няма защо</strong>, il n'y a pas de quoi (litt. « il n'y a pas pourquoi »).</p>\n</li>\n</ul>\n"},{"id":"lecon-14","n":14,"bg":"ЧЕТИРИНАДЕСЕТИ УРОК","t":"À la gare","html":"<h3>Диалог : На гарата (<em>Na garata</em> — À la gare)</h3>\n<p>1 — <strong>Добър ден! Един билет за Пловдив, моля. (1)</strong> (<em>Dobeur dèn! Èdin bilèt za Plovdif, molia.</em>)\n— Bonjour ! Un billet pour Plovdiv, s'il vous plaît.</p>\n<p>2 — <strong>Отиване и връщане или само отиване? (2)</strong> (<em>Ötivanè i vreuchtannè ili samô ötivanè?</em>)\n— Aller-retour ou aller simple ?</p>\n<p>3 — <strong>Отиване и връщане. В колко часа тръгва следващият влак? (3)</strong> (<em>Ötivanè i vreuchtannè. F kolkô tchassa treugva slèdvächtiiat vlak?</em>)\n— Aller-retour. À quelle heure part le prochain train ?</p>\n<p>4 — <strong>В четиринайсет и петнайсет от втори коловоз. (4)</strong> (<em>V tchètirinayssèt i pètnayssèt ot ftöri kölövös.</em>)\n— À quatorze heures quinze de la voie deux.</p>\n<p>5 — <strong>Колко струва билетът? — Четиринайсет лева. Приятно пътуване! (5)</strong> (<em>Kolkô strouva bilèteut? — Tchètirinayssèt lèva. Priatnô pètouvanè!</em>)\n— Combien coûte le billet ? — Quatorze leva. Bon voyage !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Един билет</strong>, un billet (<em>билет</em> est masculin).</p>\n</li>\n<li>\n<p><strong>(2) Отиване и връщане</strong> (aller et retour, litt. « aller et revenir ») / <strong>само отиване</strong> (aller simple).</p>\n</li>\n<li>\n<p><strong>(3) Следващият влак</strong>, le prochain train : <em>следващ</em> (prochain / suivant) est sujet de la phrase et porte donc l'article masculin long <strong>-ият</strong> (<em>следващият</em>).</p>\n</li>\n<li>\n<p><strong>(4) От втори коловоз</strong>, de la voie deux : <em>втори</em> (deuxième, ordinal).</p>\n</li>\n<li>\n<p><strong>(5) Билетът</strong> (sujet, article long <strong>-ът</strong>) ; <em>четиринайсет лева</em> (forme numérale après un nombre).</p>\n</li>\n</ul>\n"},{"id":"lecon-15","n":15,"bg":"ПЕТНАДЕСЕТИ УРОК","t":"Le temps et les saisons","html":"<h3>Диалог : Времето и сезоните (<em>Vrèmètô i sèzönitè</em> — Le temps et les saisons)</h3>\n<p>1 — <strong>Кой сезон обичаш най-много, Елена? (1)</strong> (<em>Koy sèzön öbitchach nay-mnögô, Èlèna?</em>)\n— Quelle saison aimes-tu le plus, Elena ?</p>\n<p>2 — <strong>Обичам пролетта и лятото, защото е топло и слънчево. (2)</strong> (<em>Öbitcham prölètta i liatötô, zachtô è toplô i sleuntchèvô.</em>)\n— J'aime le printemps et l'été, parce qu'il fait chaud et ensoleillé.</p>\n<p>3 — <strong>А зимата харесваш ли я? — Не, през зимата е студено и често вали сняг. (3)</strong> (<em>A zimata kharèsvach li ia? — Nè, prèz zimata è stoudènô i tchèstô vali sniag.</em>)\n— Et l'hiver, tu l'aimes ? — Non, en hiver il fait froid et il neige souvent.</p>\n<p>4 — <strong>Аз пък обичам есента. Времето е меко и красиво. (4)</strong> (<em>As peuk öbitcham èsènta. Vrèmètô è mèkô i krassivô.</em>)\n— Moi par contre j'aime l'automne. Le temps est doux et beau.</p>\n<p>5 — <strong>Често ли ходиш на планина? — Да, през лятото и през есента. (5)</strong> (<em>Tchèstô li khodich na planina? — Da, prèz liatötô i prèz èsènta.</em>)\n— Vas-tu souvent à la montagne ? — Oui, en été et en automne.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Най-много</strong>, le plus : le préfixe <strong>най-</strong> forme le superlatif (<em>най-много</em> = le plus, davantage).</p>\n</li>\n<li>\n<p><strong>(2) Пролетта</strong> (le printemps, fém. terminé par une consonne → article <strong>-та</strong> collé directement) ; <strong>лятото</strong> (l'été, neutre en <em>-о</em> → <strong>-то</strong>).</p>\n</li>\n<li>\n<p><strong>(3) Харесваш ли я?</strong> Tu l'aimes ? Le pronom COD court féminin <strong>я</strong> (« la », renvoyant à <em>зимата</em>) se place après le verbe interrogatif suivi de <em>ли</em>. <em>През зимата</em> (en hiver / pendant l'hiver).</p>\n</li>\n<li>\n<p><strong>(4) Есента</strong> (l'automne, fém. terminé par consonne → <strong>-та</strong>). <em>Пък</em> marque une opposition ou un contraste léger (« quant à moi / par contre »).</p>\n</li>\n<li>\n<p><strong>(5) Ходиш</strong> (tu vas, 2e pers. sing. du 2e groupe de <em>ходя</em>, aller).</p>\n</li>\n</ul>\n"},{"id":"lecon-16","n":16,"bg":"ШЕСТНАДЕСЕТИ УРОК","t":"Les vacances et les voyages","html":"<h3>Диалог : Ваканция и пътувания (<em>Vakantsia i pètouvanija</em> — Vacances et voyages)</h3>\n<p>1 — <strong>Къде ще прекараш лятната си ваканция тази година? (1)</strong> (<em>Kadè chtè prèkarach liatnata si vakantsia tazi gödina?</em>)\n— Où passeras-tu tes vacances d'été cette année ?</p>\n<p>2 — <strong>Ще отида на море във Варна за две седмици. (2)</strong> (<em>Chtè ötida na mörè feuf Varna za dvè sèdmitzi.</em>)\n— J'irai à la mer à Varna pour deux semaines.</p>\n<p>3 — <strong>С кой ще пътуваш? — С приятелите ми. (3)</strong> (<em>S koy chtè pètouvach? — S priatèlitè mi.</em>)\n— Avec qui voyageras-tu ? — Avec mes amis.</p>\n<p>4 — <strong>Как ще пътувате — с влак или със самолет? (4)</strong> (<em>Kak chtè pètouvatè — s vlak ili seus samölèt?</em>)\n— Comment voyagerez-vous — en train ou en avion ?</p>\n<p>5 — <strong>Със самолет. Пътуването е по-бързо и по-удобно. (5)</strong> (<em>Seus samölèt. Pètouvanètô è pö-beurzô i pö-oudöbnô.</em>)\n— En avion. Le voyage est plus rapide et plus confortable.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Лятната си ваканция</strong>, tes vacances d'été : le possessif réfléchi <strong>си</strong> renvoie au sujet de la phrase (« tes propres vacances »). <em>Тази година</em> (cette année, <em>година</em> est féminin → démonstratif <em>тази</em>).</p>\n</li>\n<li>\n<p><strong>(2) Ще отида</strong> (j'irai, futur perfectif de <em>отида</em>). <em>Две седмици</em> (deux semaines, <em>две</em> s'emploie avec les noms féminins <em>седмици</em>).</p>\n</li>\n<li>\n<p><strong>(3) С приятелите ми</strong>, avec mes amis : <em>приятелите</em> (les amis, pluriel défini en <strong>-те</strong>) + <em>ми</em> (mes).</p>\n</li>\n<li>\n<p><strong>(4) Със самолет</strong> (en avion) : devant un mot commençant par <em>с</em> ou <em>з</em>, la préposition <em>с</em> devient <strong>със</strong>.</p>\n</li>\n<li>\n<p><strong>(5) По-бързо и по-удобно</strong>, plus rapide et plus confortable : le préfixe <strong>по-</strong> forme le comparatif de supériorité des adjectifs et adverbes.</p>\n</li>\n</ul>\n"},{"id":"lecon-17","n":17,"bg":"СЕДЕМНАДЕСЕТИ УРОК","t":"La santé et le médecin","html":"<h3>Диалог : Здраве и лекар (<em>Zdravè i lèkar</em> — Santé et médecin)</h3>\n<p>1 — <strong>Добър ден, докторе! Не се чувствам добре днес. (1)</strong> (<em>Dobeur dèn, döktörè! Nè sè tchöustvam döbrè dnès.</em>)\n— Bonjour, docteur ! Je ne me sens pas bien aujourd'hui.</p>\n<p>2 — <strong>Какво Ви боли? — Много ме боли главата и имам кашлица. (2)</strong> (<em>Kakvô Vi böli? — Mnögô mè böli glavata i imam kachlitsa.</em>)\n— Qu'est-ce qui vous fait mal ? — J'ai très mal à la tête et j'ai de la toux.</p>\n<p>3 — <strong>Имате ли температура? — Да, лека температура и хрема. (3)</strong> (<em>Imatè li tèmpèratoura? — Da, lèka tèmpèratoura i khrèma.</em>)\n— Avez-vous de la fièvre ? — Oui, une légère fièvre et un rhume.</p>\n<p>4 — <strong>Не е нищо сериозно. Трябва да почивате и да пиете чай. (4)</strong> (<em>Nè è nichtô sèriöznô. Triabva da pötchivatè i da piètè tchay.</em>)\n— Ce n'est rien de grave. Vous devez vous reposer et boire du thé.</p>\n<p>5 — <strong>Ще Ви изпиша лекарства. Благодаря Ви, докторе! (5)</strong> (<em>Chtè Vi izpicha lèkarstva. Blagödaria Vi, döktörè!</em>)\n— Je vais vous prescrire des médicaments. Merci à vous, docteur !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Не се чувствам добре</strong>, je ne me sens pas bien : verbe pronominal <em>чувствам се</em> (se sentir) à la forme négative.</p>\n</li>\n<li>\n<p><strong>(2) Боли ме главата</strong>, j'ai mal à la tête : le verbe <em>боли</em> (fait mal, 3e pers. sing.) s'accorde avec le nom sujet <em>главата</em> (la tête, fém. sing.), tandis que la personne qui souffre est indiquée par le pronom COD court <strong>ме</strong> (« me »).</p>\n</li>\n<li>\n<p><strong>(3) Лека температура</strong>, une légère fièvre : <em>лек</em> (léger) → <em>лека</em> (féminin).</p>\n</li>\n<li>\n<p><strong>(4) Трябва да почивате...</strong> Il faut que vous vous reposiez / vous devez vous reposer : <em>трябва</em> est invariable et suivi de <strong>да</strong> + présent.</p>\n</li>\n<li>\n<p><strong>(5) Ще Ви изпиша</strong> (je vous prescrirai, <em>Ви</em> pronom COI « vous »).</p>\n</li>\n</ul>\n"},{"id":"lecon-18","n":18,"bg":"ОСЕМНАДЕСЕТИ УРОК","t":"Les loisirs et les sorties","html":"<h3>Диалог : Свободно време и развлечения (<em>Svöbödnô vrèmè i razvlètchènija</em> — Temps libre et divertissements)</h3>\n<p>1 — <strong>Какво обичаш да правиш през уикенда, Петър? (1)</strong> (<em>Kakvô öbitchach da pravich prèz ouikènda, Pètar?</em>)\n— Qu'aimes-tu faire pendant le week-end, Petar ?</p>\n<p>2 — <strong>Обичам да чета книги, да слушам музика и да ходя на кино. (2)</strong> (<em>Öbitcham da tchèta knigi, da sloucham mouzika i da khodia na kinô.</em>)\n— J'aime lire des livres, écouter de la musique et aller au cinéma.</p>\n<p>3 — <strong>Искаш ли да отидем на театър тази вечер? (3)</strong> (<em>Iskach li da ötidèm na tèatear tazi vètchèr?</em>)\n— Veux-tu que nous allions au théâtre ce soir ?</p>\n<p>4 — <strong>С удоволствие! Кога започва представлението? (4)</strong> (<em>S oudövölstviè! Köga zapötchva prèdstavlèniètô?</em>)\n— Avec plaisir ! Quand commence la représentation (le spectacle) ?</p>\n<p>5 — <strong>В седем и половина. Да се срещнем в седем пред театъра. (5)</strong> (<em>V sèdèm i pölövina. Da sè srèchtnèm f sèdèm prèd tèateara.</em>)\n— À sept heures et demie. Retrouvons-nous à sept heures devant le théâtre.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) et (2) Обичаш да правиш... Обичам да чета...</strong> En bulgare, il n'y a pas d'infinitif : on utilise <strong>да</strong> + verbe conjugué au présent (<em>чета, слушам, ходя</em>).</p>\n</li>\n<li>\n<p><strong>(3) Да отидем</strong>, que nous allions (1re pers. pluriel de <em>отида</em>).</p>\n</li>\n<li>\n<p><strong>(4) Представлението</strong>, la représentation / le spectacle (neutre en <em>-е</em> → <strong>-то</strong>).</p>\n</li>\n<li>\n<p><strong>(5) Да се срещнем</strong>, retrouvons-nous : <em>срещна се</em> (se rencontrer / se retrouver, 1re pers. pl. <em>срещнем</em>). <em>Пред театъра</em> (devant le théâtre, <em>театър</em> masculin non-sujet après préposition → article court <strong>-а</strong>).</p>\n</li>\n</ul>\n"},{"id":"lecon-19","n":19,"bg":"ДЕВЕТНАДЕСЕТИ УРОК","t":"Le travail et les métiers","html":"<h3>Диалог : Работа и професии (<em>Raböta i pröfèssii</em> — Travail et professions)</h3>\n<p>1 — <strong>Къде работите, госпожо Иванова? (1)</strong> (<em>Kadè rabötitè, göspöjö Ivanöva?</em>)\n— Où travaillez-vous, madame Ivanova ?</p>\n<p>2 — <strong>Работя като учителка в едно училище в центъра. (2)</strong> (<em>Rabötia katô outchitèlka f èdnô outchilichtè f tsèntara.</em>)\n— Je travaille comme enseignante dans une école dans le centre.</p>\n<p>3 — <strong>Колко езици говорите? — Говоря български, френски и английски. (3)</strong> (<em>Kolkô èzitzi govoritè? — Govoria beulgarski, frènski i angliyski.</em>)\n— Combien de langues parlez-vous ? — Je parle bulgare, français et anglais.</p>\n<p>4 — <strong>Много хубаво! Доволна ли сте от работата си? (4)</strong> (<em>Mnögô khoubavô! Devölna li stè ot rabötata si?</em>)\n— Très bien ! Êtes-vous satisfaite de votre travail ?</p>\n<p>5 — <strong>Да, много съм доволна. Колегите ми са чудесни. (5)</strong> (<em>Da, mnögô seum devölna. Kölègitè mi sa tchoudèsni.</em>)\n— Oui, je suis très satisfaite. Mes collègues sont merveilleux.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Иванова</strong> : les noms de famille féminins bulgares prennent généralement la terminaison <strong>-а</strong> (<em>Иванов</em> → <em>Иванова</em>).</p>\n</li>\n<li>\n<p><strong>(2) Като учителка</strong>, comme enseignante : après <strong>като</strong> (en tant que / comme), le nom de profession s'emploie sans article indéfini. <em>Учител</em> (masc.) → <em>учителка</em> (fém.).</p>\n</li>\n<li>\n<p><strong>(3) Колко езици...</strong> Notez que <em>език</em> désigne une personne/langue : au pluriel on dit <em>езици</em> (le <em>к</em> passe à <em>ц</em> devant <em>-и</em>).</p>\n</li>\n<li>\n<p><strong>(4) et (5) Доволна ли сте... Много съм доволна.</strong> L'adjectif <em>доволен</em> (satisfait) s'accorde en genre avec le locuteur : <em>доволен</em> (masc.), <em>доволна</em> (fém.), <em>доволни</em> (pl.). <em>Колегите ми</em> (mes collègues, pluriel défini en <strong>-те</strong> + <em>ми</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-20","n":20,"bg":"ДВАДЕСЕТИ УРОК","t":"Hier et aujourd'hui","html":"<h3>Диалог : Вчера и днес (<em>Vtchèra i dnès</em> — Hier et aujourd'hui)</h3>\n<p>1 — <strong>Къде беше вчера, Мартин? Не те видях в офиса. (1)</strong> (<em>Kadè bèchè vtchèra, Martin? Nè tè vidias f ofissa.</em>)\n— Où étais-tu hier, Martin ? Je ne t'ai pas vu au bureau.</p>\n<p>2 — <strong>Вчера бях в Пловдив по работа. Тръгнах рано сутринта. (2)</strong> (<em>Vtchèra bias f Plovdif pö raböta. Treugnakh ranô soutrinta.</em>)\n— Hier j'étais à Plovdiv pour le travail. Je suis parti tôt le matin.</p>\n<p>3 — <strong>С влак ли пътува? — Да, пътувах два часа. (3)</strong> (<em>S vlak li pètouva? — Da, pètouvakh dva tchassa.</em>)\n— As-tu voyagé en train ? — Oui, j'ai voyagé deux heures.</p>\n<p>4 — <strong>Как мина срещата? — Много добре, подписахме договора. (4)</strong> (<em>Kak mina srèchtata? — Mnögô döbrè, pödpissakhmè dögövöra.</em>)\n— Comment s'est passée la réunion ? — Très bien, nous avons signé le contrat.</p>\n<p>5 — <strong>Кога се върна в София? — Снощи, около девет часа. (5)</strong> (<em>Köga sè veurna f Sofia? — Snöchti, ökölu dèvèt tchassa.</em>)\n— Quand es-tu rentré à Sofia ? — Hier soir, vers neuf heures.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Беше</strong> (étais / était, passé de <em>съм</em>) ; <strong>видях</strong> (j'ai vu, aoriste perfectif de <em>видя</em>). <em>Не те видях</em> : le pronom COD court <strong>те</strong> (« te ») se place entre <em>не</em> et le verbe.</p>\n</li>\n<li>\n<p><strong>(2) Бях</strong> (j'étais) ; <strong>тръгнах</strong> (je suis parti, aoriste perfectif de <em>тръгна</em>). <em>Сутринта</em> (le matin, fém. en <em>-та</em>).</p>\n</li>\n<li>\n<p><strong>(3) Пътува / пътувах</strong> (aoriste imperfectif de <em>пътувам</em> : 2e/3e pers. sing. <em>пътува</em>, 1re pers. sing. <em>пътувах</em>).</p>\n</li>\n<li>\n<p><strong>(4) Мина</strong> (s'est passée, aoriste perfectif de <em>мина</em>) ; <strong>подписахме</strong> (nous avons signé, aoriste perfectif de <em>подпиша</em>).</p>\n</li>\n<li>\n<p><strong>(5) Снощи</strong> (hier soir) ; <strong>върна се</strong> (est rentré, aoriste perfectif de <em>върна се</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-21","n":21,"bg":"ДВАДЕСЕТ И ПЪРВИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Ало, Лили? Ела при мен! (1)</strong> (<em>Alö, Lili? Èla pri mèn!</em>)\n— Allô, Lili ? Viens chez moi (près de moi) !</p>\n<p>2 — <strong>Какво има? (2)</strong> (<em>Kakvô ima?</em>)\n— Qu'est-ce qu'il y a ?</p>\n<p>3 — <strong>Къде си?</strong> (<em>Kadè si?</em>)\n— Où es-tu ?</p>\n<p>4 — <strong>Вкъщи.</strong> (<em>Fkeuchti.</em>)\n— À la maison.</p>\n<p>5 — <strong>Времето хубаво ли е?</strong> (<em>Vrèmètô khoubavô li è?</em>)\n— Le temps est-il beau ?</p>\n<p>6 — <strong>Не. Сега вали дъжд, студено е. Но моята стая е топла и уютна. (3)</strong> (<em>Nè. Sèga vali deujt, stoudènô è. Nö möiata staia è topla i ouyoutna.</em>)\n— Non. Maintenant il pleut, il fait froid. Mais ma chambre est chaude et confortable.</p>\n<p>7 — <strong>Моята е студена и нямам топло палто. (4)</strong> (<em>Möiata è stoudèna i niamam toplô paltô.</em>)\n— La mienne est froide et je n'ai pas de manteau chaud.</p>\n<p>8 — <strong>Докога си там? (5)</strong> (<em>Dököga si tam?</em>)\n— Jusqu'à quand es-tu là-bas ?</p>\n<p>9 — <strong>До края на септември. А ти какви планове имаш в София? (6)</strong> (<em>Dö kraia na sèptèmvri. A ti kakvi planövè imach f Sofia?</em>)\n— Jusqu'à la fin de septembre. Et toi, quels projets as-tu à Sofia ?</p>\n<p>10 — <strong>Всяка вечер излизам. Ходя често на опера, на театър и на кино. (7)</strong> (<em>Vsiaka vètchèr izlizam. Khodia tchèstô na öpèra, na tèatear i na kinô.</em>)\n— Chaque soir je sors. Je vais souvent à l'opéra, au théâtre et au cinéma.</p>\n<p>11 — <strong>Уча български. Пиша и чета на български. (8)</strong> (<em>Outcha beulgarski. Picha i tchèta na beulgarski.</em>)\n— J'apprends le bulgare. J'écris et je lis en bulgare.</p>\n<p>12 — <strong>Да пием по едно кафе! (9)</strong> (<em>Da pièm pö èdnô kafè!</em>)\n— Buvons chacun un café !</p>\n<p>13 — <strong>Нямам нищо против. (10)</strong> (<em>Niamam nichtô prötif.</em>)\n— Je n'ai rien contre (Je veux bien).</p>\n<h3>Граматичен преговор (Notes de révision)</h3>\n<ul>\n<li>\n<p><strong>(1) Ела при мен!</strong> Viens chez moi : <em>ела</em> est l'impératif irrégulier (2e pers. sing.) de <em>идвам / дойда</em> (venir) ; pluriel / politesse : <em>елате</em>.</p>\n</li>\n<li>\n<p><strong>(2) Какво има?</strong> Qu'est-ce qu'il y a ? (Expression usuelle pour demander ce qui se passe).</p>\n</li>\n<li>\n<p><strong>(3) Моята стая</strong> (ma chambre) ; <strong>(4) Моята е студена</strong> (la mienne est froide) : les adjectifs et pronoms possessifs longs (<em>мой, моя, мое, мои</em>) prennent l'article défini lorsqu'ils sont employés seuls ou en tête de groupe (<em>моят, моята, моето, моите</em>).</p>\n</li>\n<li>\n<p><strong>(5) Докога?</strong> Jusqu'à quand ? (Composé de <em>до</em> + <em>кога</em>).</p>\n</li>\n<li>\n<p><strong>(6) До края на септември</strong>, jusqu'à la fin de septembre. Les noms de mois (<em>януари, февруари, март, април, май, юни, юли, август, септември, октомври, ноември, декември</em>) ne prennent pas d'article défini et s'écrivent sans majuscule.</p>\n</li>\n<li>\n<p><strong>(7) Всяка вечер излизам</strong>, chaque soir je sors (<em>излизам</em> imperfectif / <em>изляза</em> perfectif).</p>\n</li>\n<li>\n<p><strong>(9) По едно кафе</strong> : la préposition distributif <strong>по</strong> indique ici « un café chacun ».</p>\n</li>\n<li>\n<p><strong>(10) Нямам нищо против</strong>, je n'ai rien contre (tournure idiomatique très courante).</p>\n</li>\n</ul>\n"},{"id":"lecon-22","n":22,"bg":"ДВАДЕСЕТ И ВТОРИ УРОК","t":"Je meurs de faim !","html":"<h3>Диалог : Умирам от глад! (<em>Oumiram ot glat!</em> — Je meurs de faim !)</h3>\n<p>1 — <strong>Часът е 1. Време е за обяд. (1)</strong> (<em>Tchasseut è èdin. Vrèmè è za öbiat.</em>)\n— Il est 1 heure. Il est l'heure de déjeuner (Temps est pour déjeuner).</p>\n<p>2 — <strong>Гладен ли си? (2)</strong> (<em>Gladèn li si?</em>)\n— As-tu faim (Affamé est-ce-que es) ?</p>\n<p>3 — <strong>Да, закусвах много малко. (3)</strong> (<em>Da, zakousvakh mnögô malkô.</em>)\n— Oui, j'ai très peu petit-déjeuné.</p>\n<p>4 — <strong>А аз сутрин ям най-много. (4)</strong> (<em>A as soutrin iam nay-mnögô.</em>)\n— Et moi le matin je mange le plus.</p>\n<p>5 — <strong>Винаги закусвам с топъл сандвич с кашкавал или сирене. (5)</strong> (<em>Vinagi zakousvam s topeul sandvitch s kachkaval ili sirènè.</em>)\n— Je prends toujours au petit-déjeuner un sandwich chaud au kachkaval ou au fromage blanc.</p>\n<p>6 — <strong>Пия и чаша кафе. Затова не съм много гладна. (6)</strong> (<em>Pia i tchacha kafè. Zatöva nè seum mnögô gladna.</em>)\n— Je bois aussi une tasse de café. C'est pourquoi je n'ai pas très faim (fém.).</p>\n<p>7 — <strong>Няма ли да обядваш? (7)</strong> (<em>Niama li da öbiadvach?</em>)\n— Ne vas-tu pas déjeuner ?</p>\n<p>8 — <strong>Ще дойда с тебе. Трябва да хапна нещо. (8)</strong> (<em>Chtè döyda s tèbè. Triabva da khapna nèchtô.</em>)\n— Je viendrai avec toi. Il faut que je mange un morceau (quelque chose).</p>\n<p>9 — <strong>Къде да отидем?</strong> (<em>Kadè da ötidèm?</em>)\n— Où devons-nous aller ?</p>\n<p>10 — <strong>Не знам, обикновено отивам на самообслужване. (9)</strong> (<em>Nè znam, öbiknövènô ötivam na samö-öbsloujvanè.</em>)\n— Je ne sais pas, d'habitude je vais au self-service.</p>\n<p>11 — <strong>Там има ресторанти на самообслужване, но е скъпо. (10)</strong> (<em>Tam ima rèstöranti na samö-öbsloujvanè, nö è skeupô.</em>)\n— Là-bas il y a des restaurants en self-service, mais c'est cher.</p>\n<p>12 — <strong>Но има и по-евтини. Предлагам ти днес да отидем в най-големия. (11)</strong> (<em>Nö ima i pö-èftini. Prèdlagam ti dnès da ötidèm v nay-gölèmia.</em>)\n— Mais il y en a aussi de moins chers. Je te propose aujourd'hui que nous allions dans le plus grand.</p>\n<p>13 — <strong>Има много малки ресторанти, с по-голям избор. (12)</strong> (<em>Ima mnögô malki rèstöranti, s pö-göliam izbör.</em>)\n— Il y a beaucoup de petits restaurants, avec un plus grand choix.</p>\n<p>14 — <strong>Съгласна съм.</strong> (<em>Seuglasna seum.</em>)\n— Je suis d'accord (fém.).</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Умирам от глад!</strong> Je meurs de faim ! (Expression familière de <em>умирам</em>, mourir, et <em>глад</em>, faim). <em>Време е за...</em> = il est temps de / il est l'heure de...</p>\n</li>\n<li>\n<p><strong>(2) Гладен ли си?</strong> As-tu faim ? En bulgare, « avoir faim » et « avoir soif » s'expriment avec l'adjectif et le verbe <em>съм</em> : <em>гладен съм</em> (masc.) / <em>гладна съм</em> (fém.) = j'ai faim ; <em>жаден съм</em> / <em>жадна съм</em> = j'ai soif.</p>\n</li>\n<li>\n<p><strong>(3) Закусвах</strong>, j'ai petit-déjeuné : passé de <em>закусвам</em> (imperfectif) / <em>закуся</em> (perfectif).</p>\n</li>\n<li>\n<p><strong>(4) Ям</strong> (manger) : verbe irrégulier du 1er groupe au présent : <em>аз ям, ти ядеш, той яде, ние ядем, вие ядете, те ядат</em>.</p>\n</li>\n<li>\n<p><strong>(5) Кашкавал</strong> (fromage à pâte pressée jaune bulgare) et <strong>сирене</strong> (fromage blanc en saumure).</p>\n</li>\n<li>\n<p><strong>(8) С тебе</strong> (avec toi) : forme longue du pronom personnel <em>ти</em> employée après une préposition (<em>с тебе</em> ou <em>с теб</em>). <em>Да хапна</em> (manger un morceau, perfectif de <em>хапвам</em>).</p>\n</li>\n<li>\n<p><strong>(11) Най-големия</strong> (le plus grand, forme articulée courte du superlatif masculin <em>най-голям</em>, employée après la préposition <em>в</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-23","n":23,"bg":"ДВАДЕСЕТ И ТРЕТИ УРОК","t":"Au restaurant","html":"<h3>Диалог : В ресторанта (<em>V rèstöranta</em> — Au restaurant)</h3>\n<p>1 — <strong>Ти си права, тук е приятно. (1)</strong> (<em>Ti si prava, touk è priatnô.</em>)\n— Tu as raison (Tu es droite - fém.), ici c'est agréable.</p>\n<p>2 — <strong>Да, чиниите са винаги чисти, а приборите са винаги поставени върху салфетки. (2)</strong> (<em>Da, tchiniitè sa vinagi tchisti, a priböritè sa vinagi pöstavèni veurkhou salfètki.</em>)\n— Oui, les assiettes sont toujours propres, et les couverts sont toujours posés sur des serviettes.</p>\n<p>3 — <strong>Но сега няма много хора. Какво ще ядеш? (3)</strong> (<em>Nö sèga niama mnögô khora. Kakvô chtè iadèch?</em>)\n— Mais maintenant il n'y a pas beaucoup de monde (gens). Que vas-tu manger ?</p>\n<p>4 — <strong>За предястие, шопска салата, а после ще изям сигурно някакво месо. (4)</strong> (<em>Za prèdiastiè, chopska salata, a pöslè chtè iziam sigournô niakakvô mèssô.</em>)\n— En entrée, une salade shopska, et ensuite je mangerai sûrement une viande quelconque.</p>\n<p>5 — <strong>Ще пия чаша вино. (5)</strong> (<em>Chtè pia tchacha vinô.</em>)\n— Je boirai un verre de vin.</p>\n<p>6 — <strong>Аз ще изям една цаца. (6)</strong> (<em>As chtè iziam èdna tsatsa.</em>)\n— Moi je mangerai une friture de sprats (petits poissons frits).</p>\n<p>7 — <strong>За десерт ще взема крем-карамел. (7)</strong> (<em>Za dèsèrt chtè vzèma krèm-karamèl.</em>)\n— Pour le dessert je prendrai une crème caramel.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Ти си права</strong>, tu as raison (litt. « tu es droite », masc. <em>прав</em>, fém. <em>права</em>, pl. <em>прави</em>). Négation : <em>не съм прав / права</em> (j'ai tort).</p>\n</li>\n<li>\n<p><strong>(2) Чиниите</strong> (les assiettes, pl. de <em>чиния</em>), <strong>приборите</strong> (les couverts, pl. de <em>прибор</em>), <strong>салфетки</strong> (serviettes). <strong>Върху</strong> = sur (à la surface de).</p>\n</li>\n<li>\n<p><strong>(3) Хора</strong> (gens) : mot toujours pluriel qui sert de pluriel supplétif à <em>човек</em> (personne / homme).</p>\n</li>\n<li>\n<p><strong>(4) Ще изям</strong> (je mangerai entièrement / finirai de manger — futur perfectif de <em>изям</em>, composé de <em>из-</em> + <em>ям</em>).</p>\n</li>\n<li>\n<p><strong>(5) Чаша вино</strong> : pas de préposition « de » entre le contenant et le contenu (<em>чаша вода</em>, <em>бутилка бира</em>).</p>\n</li>\n<li>\n<p><strong>(6) Цаца</strong> : petits poissons de la mer Noire (sprats) frits, spécialité très populaire en Bulgarie.</p>\n</li>\n<li>\n<p><strong>(7) Ще взема</strong> (je prendrai — futur perfectif de <em>взема / взимам</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-24","n":24,"bg":"ДВАДЕСЕТ И ЧЕТВЪРТИ УРОК","t":"Des jumeaux","html":"<h3>Диалог : Близнаци (<em>Bliznatsi</em> — Des jumeaux)</h3>\n<p>1 — <strong>Здравей, Мария. Защо бързаш толкова? (1)</strong> (<em>Zdravèy, Maria. Zachtô beurzach tolkôva?</em>)\n— Salut, Maria. Pourquoi te dépêches-tu tant ?</p>\n<p>2 — <strong>Дъщеря ми е болна. Сега е при майка ми и баща ми. (2)</strong> (<em>Dachtèria mi è bölna. Sèga è pri mayka mi i bachta mi.</em>)\n— Ma fille est malade. Maintenant elle est chez ma mère et mon père.</p>\n<p>3 — <strong>Бързам да я прибера у нас. Вие как сте? (3)</strong> (<em>Beurzam da ia pribèra ou nas. Viè kak stè?</em>)\n— Je me dépêche d'aller la chercher (ramener) chez nous. Vous, comment allez-vous ?</p>\n<p>4 — <strong>Добре сме. По-големият ми син следва математика в София. (4)</strong> (<em>Döbrè smè. Pö-gölèmiat mi sin slèdva matèmatika f Sofia.</em>)\n— Nous allons bien. Mon fils aîné étudie les mathématiques à Sofia.</p>\n<p>5 — <strong>А на колко години са близнаците? (5)</strong> (<em>A na kolkô gödini sa bliznatsitè?</em>)\n— Et quel âge ont les jumeaux ?</p>\n<p>6 — <strong>На седем години. (6)</strong> (<em>Na sèdèm gödini.</em>)\n— Sept ans (À sept ans).</p>\n<p>7 — <strong>Довиждане, Мария, отивам да купя книга, а брат й само му се играе. (7)</strong> (<em>Dövijdanè, Maria, ötivam da koupia kniga, a brat i samô mou sè igraè.</em>)\n— Au revoir, Maria, je vais acheter un livre, et son frère (à elle) n'a envie que de jouer.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Защо... толкова?</strong> Pourquoi... tant / si... ?</p>\n</li>\n<li>\n<p><strong>(2) Дъщеря ми</strong> (ma fille), <strong>майка ми</strong> (ma mère), <strong>баща ми</strong> (mon père) : les noms de parenté proches au singulier ne prennent pas l'article défini devant le possessif court (<em>ми, ти, му, ѝ, ни, ви, им</em>). Exception : <em>син</em> (fils) et <em>мъж</em> (mari) prennent l'article (<em>синът ми</em>, <em>по-големият ми син</em>).</p>\n</li>\n<li>\n<p><strong>(3) Да я прибера у нас</strong>, la ramener chez nous : <em>прибирам / прибера</em> (ramener à la maison / rentrer). <em>У нас</em> = chez nous (à la maison).</p>\n</li>\n<li>\n<p><strong>(4) Следвам</strong> : suivre des études universitaires (<em>следва математика</em> = il fait des études de mathématiques).</p>\n</li>\n<li>\n<p><strong>(5) На колко години са...?</strong> Quel âge ont... ? (Litt. « À combien d'années sont... ? »). Réponse avec <strong>на</strong> : <em>На седем години (са)</em> = Ils ont sept ans.</p>\n</li>\n<li>\n<p><strong>(7) Му се играе</strong>, il a envie de jouer : tournure impersonnelle exprimant l'envie spontanée (<strong>COI court + се + verbe à la 3e pers. sing.</strong> : <em>играе ми се</em> = j'ai envie de jouer, <em>спи ми се</em> = j'ai sommeil).</p>\n</li>\n</ul>\n"},{"id":"lecon-25","n":25,"bg":"ДВАДЕСЕТ И ПЕТИ УРОК","t":"Louisa","html":"<h3>Диалог : Луиза (<em>Louiza</em> — Louisa)</h3>\n<p>1 — <strong>Кажи ми какво правиш цял ден в София. (1)</strong> (<em>Kaji mi kakvô pravich tsial dèn f Sofia.</em>)\n— Dis-moi ce que tu fais toute la journée à Sofia.</p>\n<p>2 — <strong>Ставам късно. Щом стана, бързо се мия. (2)</strong> (<em>Stavam keusnô. Chtom stana, beurzô sè mia.</em>)\n— Je me lève tard. Dès que je me lève (aussitôt levée), je me lave vite.</p>\n<p>3 — <strong>Един път (веднъж), като се измия, пия кафето си с удоволствие. (3)</strong> (<em>Èdin peut (vèdneuj), katô sè izmia, pia kafètô si s oudövölstviè.</em>)\n— Une fois lavée (quand je me suis lavée), je bois mon café avec plaisir.</p>\n<p>4 — <strong>Закусваш ли в кафенето? — Не, закусвам вкъщи с котката ми. (4)</strong> (<em>Zakousvach li f kafènètô? — Nè, zakousvam fkeuchti s kotkata mi.</em>)\n— Prends-tu ton petit-déjeuner au café ? — Non, je déjeune à la maison avec mon chat.</p>\n<p>5 — <strong>След като закуся, излизам. (5)</strong> (<em>Slèd katô zakoussia, izlizam.</em>)\n— Après avoir petit-déjeuné, je sors.</p>\n<p>6 — <strong>Но не се връщам, не ми се стои вкъщи. За мене е по-хубаво навън! (6)</strong> (<em>Nö nè sè vreuchtam, nè mi sè stöi fkeuchti. Za mènè è pö-khoubavô naveun!</em>)\n— Mais je ne rentre pas, je n'ai pas envie de rester à la maison. Pour moi c'est mieux dehors !</p>\n<p>7 — <strong>И къде отиваш? — Разхождам се по булевард “Витоша”. (7)</strong> (<em>I kadè ötivach? — Raskhojdam sè pö boulèvart “Vitocha”.</em>)\n— Et où vas-tu ? — Je me promène sur le boulevard Vitocha.</p>\n<p>8 — <strong>Разглеждам магазините, бутиците, художествените галерии. (8)</strong> (<em>Razglèjdam magazinitè, boutitsitè, khoudöjèstvènitè galèrii.</em>)\n— Je regarde les magasins, les boutiques, les galeries d'art.</p>\n<p>9 — <strong>Ясно, ти не скучаеш. Блазе ти! (9)</strong> (<em>Iasnô, ti nè skoutchaèch. Blazè ti!</em>)\n— C'est clair, tu ne t'ennuies pas. Veinarde !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Цял ден</strong>, toute la journée (<em>цял, цяла, цяло, цели</em> = tout / entier).</p>\n</li>\n<li>\n<p><strong>(2) Щом стана</strong>, dès que je me lève : <strong>щом</strong> (dès que / aussitôt que) est suivi d'un verbe conjugué au présent, souvent à l'aspect <strong>perfectif</strong> (<em>стана</em>, perfectif de <em>ставам</em>, se lever) pour marquer une action accomplie avant la suivante.</p>\n</li>\n<li>\n<p><strong>(3) Като се измия</strong> (une fois lavée, <em>измия се</em> perfectif de <em>мия се</em>, se laver). <em>Кафето си</em> (mon café — réfléchi <em>си</em>).</p>\n</li>\n<li>\n<p><strong>(5) След като закуся</strong>, après que j'ai petit-déjeuné : <strong>след като</strong> (après que) suivi du perfectif <em>закуся</em>.</p>\n</li>\n<li>\n<p><strong>(6) Не ми се стои вкъщи</strong>, je n'ai pas envie de rester à la maison (tournure impersonnelle négative de <em>стоя</em>, rester / se tenir). <em>Навън</em> = dehors.</p>\n</li>\n<li>\n<p><strong>(7) Разхождам се</strong> (se promener, imperfectif) / <em>разходя се</em> (perfectif).</p>\n</li>\n<li>\n<p><strong>(8) Разглеждам</strong> (regarder / visiter en détail, imperfectif) / <em>разгледам</em> (perfectif). <em>Художествен</em> = artistique (<em>художествена галерия</em> = galerie d'art).</p>\n</li>\n<li>\n<p><strong>(9) Блазе ти!</strong> Veinard(e) ! / Heureux es-tu ! (Expression invariable suivie du pronom COI court : <em>блазе ми, блазе ти, блазе му...</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-26","n":26,"bg":"ДВАДЕСЕТ И ШЕСТИ УРОК","t":"Change (de devise)","html":"<h3>Диалог : Обмяна на валута (<em>Öbmiana na valouta</em> — Change de devise)</h3>\n<p>1 — <strong>Добър ден, госпожо, искам да обменя валута. (1)</strong> (<em>Dobeur dèn, göspöjö, iskam da öbmènia valouta.</em>)\n— Bonjour, madame, je veux changer des devises.</p>\n<p>2 — <strong>Вземате ли комисиона? — Не, не вземаме комисиона. (2)</strong> (<em>Vzèmatè li kömissiöna? — Nè, nè vzèmamè kömissiöna.</em>)\n— Prenez-vous une commission ? — Non, nous ne prenons pas de commission.</p>\n<p>3 — <strong>Добре... Какъв е курсът на обмена? (3)</strong> (<em>Döbrè... Kakveuf è kourseut na öbmèna?</em>)\n— Bien... Quel est le taux de change ?</p>\n<p>4 — <strong>Ами... доларът. Какъв е курсът на долара днес? (4)</strong> (<em>Ami... dölareut. Kakveuf è kourseut na dölara dnès?</em>)\n— Eh bien... le dollar. Quel est le cours du dollar aujourd'hui ?</p>\n<p>5 — <strong>Два лева. Ето Ви левовете. Можете да ги преброите. (5)</strong> (<em>Dva lèva. Ètô Vi lèvövètè. Möjètè da gi prèbröitè.</em>)\n— Deux leva. Voici vos leva (à vous). Vous pouvez les compter.</p>\n<p>6 — <strong>Исках да обменя 100 долара, ако обичате. (6)</strong> (<em>Iskakh da öbmènia stô dölara, akô öbitchatè.</em>)\n— Je voulais changer 100 dollars, s'il vous plaît.</p>\n<p>7 — <strong>Заповядайте. Ето Ви сумата. Можете да преброите. (7)</strong> (<em>Zapöviadaytè. Ètô Vi soumata. Möjètè da prèbröitè.</em>)\n— Je vous en prie. Voici la somme (pour vous). Vous pouvez compter.</p>\n<p>8 — <strong>Искате ли по-едри банкноти? Така устройва ли Ви? (8)</strong> (<em>Iskatè li pö-èdri banknöti? Taka ouströyva li Vi?</em>)\n— Voulez-vous de plus grosses coupures (billets) ? Cela vous convient-il ainsi ?</p>\n<p>9 — <strong>Да, напълно. Много сте любезна. Довиждане! (9)</strong> (<em>Da, napeulnô. Mnögô stè lioubèzna. Dövijdanè!</em>)\n— Oui, tout à fait. Vous êtes très aimable. Au revoir !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Обменям / обменя</strong> : changer (de l'argent, une devise).</p>\n</li>\n<li>\n<p><strong>(4) Доларът</strong> (le dollar, sujet → article long <strong>-ът</strong>) ; <strong>на долара</strong> (du dollar, non-sujet → article court <strong>-а</strong>). <em>Сто долара</em> : forme numérale en <strong>-а</strong> après un chiffre.</p>\n</li>\n<li>\n<p><strong>(5) Можете да ги преброите</strong>, vous pouvez les compter : <em>преброявам / преброя</em> (compter / recompter). Le pronom COD court pluriel <strong>ги</strong> (« les ») se place entre <em>да</em> et le verbe.</p>\n</li>\n<li>\n<p><strong>(6) Исках</strong>, je voulais : imparfait de politesse (de <em>искам</em>), utilisé pour atténuer une demande comme en français « je voulais / je voudrais ».</p>\n</li>\n<li>\n<p><strong>(8) Едър / едра / едро / едри</strong> : gros / grand (en volume ou en valeur faciale pour les billets : <em>едри банкноти</em> = grosses coupures, par opposition à <em>дребни</em> = petite monnaie). <strong>Устройва ли Ви?</strong> Cela vous arrange-t-il / convient-il ?</p>\n</li>\n<li>\n<p><strong>(9) Напълно</strong> = tout à fait / complètement ; <strong>любезен / любезна</strong> = aimable.</p>\n</li>\n</ul>\n"},{"id":"lecon-27","n":27,"bg":"ДВАДЕСЕТ И СЕДМИ УРОК","t":"Une bonne recette","html":"<h3>Диалог : Една хубава рецепта (<em>Èdna khoubava rètsèpta</em> — Une bonne recette)</h3>\n<p>1 — <strong>Не ходиш ли на Витоша? (1)</strong> (<em>Nè khodich li na Vitocha?</em>)\n— Ne vas-tu pas au Vitocha ?</p>\n<p>2 — <strong>Разбира се, че ходя! Обикновено всяка неделя се разхождам по булевард Витоша. (2)</strong> (<em>Razbira sè, tchè khodia! Öbiknövènô vsiaka nèdèlia sè raskhojdam pö boulèvart Vitocha.</em>)\n— Bien sûr que j'y vais ! D'habitude chaque dimanche je me promène sur le boulevard Vitocha.</p>\n<p>3 — <strong>Срещам познати, приятели, колеги, с които разговарям. (3)</strong> (<em>Srèchtam pöznati, priatèli, kölègi, s köitô razgövariam.</em>)\n— Je rencontre des connaissances, des amis, des collègues, avec lesquels je discute.</p>\n<p>4 — <strong>И те не ритват парите си! (4)</strong> (<em>I tè nè ritvat paritè si!</em>)\n— Et eux non plus ne jettent pas leur argent par les fenêtres !</p>\n<p>5 — <strong>Не. Си е сигурно, сигурно е! Лека полека и аз ще се возя. (5)</strong> (<em>Nè. Si è sigournô, sigournô è! Lèka pölèka i as chtè sè vözia.</em>)\n— Non. Ce qui est sûr est sûr ! Petit à petit moi aussi je me ferai conduire (je roulerai en voiture).</p>\n<p>6 — <strong>Какво правиш тогава? (6)</strong> (<em>Kakvô pravich tögava?</em>)\n— Que fais-tu alors ?</p>\n<p>7 — <strong>Преди да стигна НДК, влизам в парка. През лятото има много хора. (7)</strong> (<em>Prèdi da stigna Èn-Dè-Ka, vlizam f parka. Prèz liatötô ima mnögô khora.</em>)\n— Avant d'atteindre le NDK (Palais national de la culture), j'entre dans le parc. En été il y a beaucoup de monde.</p>\n<p>8 — <strong>Приятно ми е да разговарям с деца, с възрастни. (8)</strong> (<em>Priatnô mi è da razgövariam s dètsa, s veuzrastni.</em>)\n— Il m'est agréable de converser avec des enfants, avec des adultes (personnes âgées).</p>\n<p>9 — <strong>Да, умееш да общуваш с всякакви хора. (9)</strong> (<em>Da, oumèèch da öbchtouvach s vsiakakvi khora.</em>)\n— Oui, tu sais communiquer avec toutes sortes de gens.</p>\n<p>10 — <strong>Няма ли да ми дадеш своята рецепта? (10)</strong> (<em>Niama li da mi dadèch svöiata rètsèpta?</em>)\n— Ne vas-tu pas me donner ta recette ?</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Не ходиш ли...?</strong> Ne vas-tu pas... ? Forme interro-négative (<em>не + verbe + ли</em>).</p>\n</li>\n<li>\n<p><strong>(2) Разбира се, че...</strong> Bien sûr que... (La conjonction <strong>че</strong> introduit une proposition subordonnée complétive après <em>разбира се</em>, <em>мисля</em>, <em>знам</em>, <em>казвам</em>).</p>\n</li>\n<li>\n<p><strong>(3) Колега</strong> (collègue) est un nom épicène terminé par <strong>-а</strong> qui s'applique aussi bien aux hommes qu'aux femmes ; son pluriel est <em>колеги</em>. <strong>С които</strong>, avec lesquels : pronom relatif pluriel (<em>който, която, което, които</em>).</p>\n</li>\n<li>\n<p><strong>(4) Разговарям</strong> (converser / bavarder / discuter, verbe imperfectif).</p>\n</li>\n<li>\n<p><strong>(5) Лека-полека</strong>, petit à petit / tout doucement. <em>Возя се</em> = se déplacer en véhicule (voiture, bus, train).</p>\n</li>\n<li>\n<p><strong>(7) Преди да стигна...</strong> Avant d'atteindre... : <strong>преди да</strong> (avant de / avant que) est suivi du présent (souvent perfectif : <em>стигна</em> de <em>стигам</em>, atteindre / arriver à). <strong>НДК</strong> (<em>Национален дворец на културата</em>) = Palais national de la culture à Sofia.</p>\n</li>\n<li>\n<p><strong>(8) Възрастни</strong> : adultes / personnes âgées (adjectif substantivé <em>възрастен</em>).</p>\n</li>\n<li>\n<p><strong>(9) Умея да...</strong> Savoir faire quelque chose (avoir la compétence/l'art de) ; <em>общувам с...</em> = communiquer / échanger avec... ; <em>всякакъв / всякаква / всякакво / всякакви</em> = toutes sortes de / n'importe quel(le).</p>\n</li>\n<li>\n<p><strong>(10) Своята рецепта</strong> : le possessif réfléchi long <strong>свой, своя, свое, свои</strong> (« son propre / ton propre ») renvoie au sujet de la phrase (<em>ти</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-28","n":28,"bg":"ДВАДЕСЕТ И ОСМИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Къде е стаята ми? — Вашата стая е на третия етаж. (1)</strong> (<em>Kadè è staiata mi? — Vachata staia è na trètia ètaj.</em>)\n— Où est ma chambre ? — Votre chambre est au troisième étage.</p>\n<p>2 — <strong>Има ли топла вода? — Да, винаги има топла вода. (2)</strong> (<em>Ima li topla vöda? — Da, vinagi ima topla vöda.</em>)\n— Y a-t-il de l'eau chaude ? — Oui, il y a toujours de l'eau chaude.</p>\n<p>3 — <strong>Колко струва една нощувка със закуска? (3)</strong> (<em>Kolkô strouva èdna nöchtoufka seus zakouska?</em>)\n— Combien coûte une nuitée avec petit-déjeuner ?</p>\n<p>4 — <strong>Петдесет лева на човек. (4)</strong> (<em>Pètdèssèt lèva na tchövèk.</em>)\n— Cinquante leva par personne.</p>\n<p>5 — <strong>Добре, ще остана три нощи. Ето паспорта ми. (5)</strong> (<em>Döbrè, chtè östana tri nöchti. Ètô passpörta mi.</em>)\n— Bien, je resterai trois nuits. Voici mon passeport.</p>\n<h3>Граматичен преговор (Synthèse des leçons 21 à 27)</h3>\n<ol>\n<li>\n<p><strong>Emploi de l'imperfectif et du perfectif :</strong></p>\n<ul>\n<li>\n<p><strong>Imperfectif :</strong> action habituelle ou répétée (<em>всяка вечер излизам</em>, <em>обикновено отивам</em>), action en cours (<em>сега вали дъжд</em>).</p>\n</li>\n<li>\n<p><strong>Perfectif :</strong> action ponctuelle, achevée ou délimitée, notamment au futur (<em>ще изям</em>, <em>ще дойда</em>), après <em>да</em> (<em>трябва да хапна</em>, <em>искам да обменя</em>), ou après les conjonctions temporelles <em>щом</em>, <em>като</em>, <em>след като</em>, <em>преди да</em> (<em>щом стана</em>, <em>преди да стигна</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les pronoms relatifs :</strong> <em>който</em> (masc.), <em>която</em> (fém.), <em>което</em> (neutre), <em>които</em> (pluriel). Ils s'accordent en genre et en nombre avec leur antécédent.</p>\n</li>\n<li>\n<p><strong>Les pronoms personnels (formes courtes et longues) :</strong></p>\n<ul>\n<li>\n<p><strong>COD courts :</strong> <em>ме, те, го, я, ни, ви, ги</em> (formes longues : <em>мене/мен, тебе/теб, него, нея, нас, вас, тях</em>).</p>\n</li>\n<li>\n<p><strong>COI courts :</strong> <em>ми, ти, му, ѝ, ни, ви, им</em> (formes longues : <em>на мене/мен, на тебе/теб, на него, на нея, на нас, на вас, на тях</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les possessifs longs et courts :</strong></p>\n<ul>\n<li>\n<p>Courts : <em>ми, ти, му, ѝ, ни, ви, им</em> + réfléchi <em>си</em>.</p>\n</li>\n<li>\n<p>Longs : <em>мой, твой, негов, неин, наш, ваш, техен</em> + réfléchi <em>свой</em>.</p>\n</li>\n</ul>\n</li>\n</ol>\n"},{"id":"lecon-29","n":29,"bg":"ДВАДЕСЕТ И ДЕВЕТИ УРОК","t":"Chez le médecin / À la pharmacie","html":"<h3>Диалог : При лекаря и в аптеката (<em>Pri lèkaria i v aptèkata</em> — Chez le médecin et à la pharmacie)</h3>\n<p>1 — <strong>Не изглеждаш добре. Какво ти е? (1)</strong> (<em>Nè izglèjdach döbrè. Kakvô ti è?</em>)\n— Tu n'as pas bonne mine (Tu n'as pas l'air bien). Qu'est-ce que tu as ?</p>\n<p>2 — <strong>Имам главоболие и ме боли гърлото. Май имам температура. (2)</strong> (<em>Imam glavöböliè i mè böli geurlötô. May imam tèmpèratoura.</em>)\n— J'ai mal à la tête (un mal de tête) et j'ai mal à la gorge. J'ai l'impression d'avoir de la fièvre.</p>\n<p>3 — <strong>Трябва да отидеш на лекар. Той ще ти препоръча лекарство. (3)</strong> (<em>Triabva da ötidèch na lèkar. Toy chtè ti prèpöreutcha lèkarstvô.</em>)\n— Tu dois aller chez le médecin. Il te recommandera un médicament.</p>\n<p>4 — <strong>Лекарят каза, че това е само настинка. (4)</strong> (<em>Lèkariat kaza, tchè töva è samô nastinka.</em>)\n— Le médecin a dit que ce n'est qu'un rhume.</p>\n<p>5 — <strong>Сега отивам в аптеката да купя витамини и лечебен чай. (5)</strong> (<em>Sèga ötivam v aptèkata da koupia vitamini i lètchèbèn tchay.</em>)\n— Maintenant je vais à la pharmacie acheter des vitamines et une tisane médicinale.</p>\n<p>6 — <strong>Използвай тази рецепта, много е полезна! (6)</strong> (<em>Izpölzvay tazi rètsèpta, mnögô è pölèzna!</em>)\n— Utilise cette ordonnance / recette, elle est très utile !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Какво ти е?</strong> Qu'est-ce que tu as ? (Litt. « Quoi à-toi est ? » — formule usuelle pour s'enquérir de l'état de santé de quelqu'un). <em>Изглеждам</em> = avoir l'air / paraître.</p>\n</li>\n<li>\n<p><strong>(2) Главоболие</strong> (mal de tête / céphalée, neutre). <strong>Май</strong> = probablement / j'ai l'impression que / il semble que.</p>\n</li>\n<li>\n<p><strong>(3) Отивам на лекар</strong> (aller chez le médecin — sens de visite/but → préposition <em>на</em> sans article) ; <em>при лекаря</em> (chez le médecin — auprès de la personne).</p>\n</li>\n<li>\n<p><strong>(4) Лекарят</strong>, le médecin : les noms masculins désignant une personne ou une profession terminés par <strong>-ар</strong> ou <strong>-тел</strong> (<em>лекар, учител, писател</em>) sont historiquement des noms à consonne molle : ils prennent donc l'article défini <strong>-ят</strong> (sujet) et <strong>-я</strong> (non-sujet).</p>\n</li>\n<li>\n<p><strong>(5) Лечебен</strong> (médicinal / curatif : <em>лечебен, лечебна, лечебно, лечебни</em> — perte de la voyelle mobile <em>-е-</em>).</p>\n</li>\n<li>\n<p><strong>(6) Използвай!</strong> Utilise ! (Impératif de <em>използвам</em>, utiliser). <em>Полезен / полезна / полезно</em> = utile.</p>\n</li>\n</ul>\n"},{"id":"lecon-30","n":30,"bg":"ТРИДЕСЕТИ УРОК","t":"Tchin-tchin ! / À votre santé !","html":"<h3>Диалог : Наздраве! (<em>Nazdravè!</em> — À votre santé / Tchin-tchin !)</h3>\n<p>1 — <strong>Заповядайте! Какво ще пиете? (1)</strong> (<em>Zapöviadaytè! Kakvô chtè piètè?</em>)\n— Je vous en prie ! Que boirez-vous ?</p>\n<p>2 — <strong>Аз ще пия една гроздова ракия с шопска салата. (2)</strong> (<em>As chtè pia èdna grözdöva rakia s chopska salata.</em>)\n— Moi je boirai une rakia de raisin avec une salade shopska.</p>\n<p>3 — <strong>А за мен една чаша червено вино, моля. (3)</strong> (<em>A za mèn èdna tchacha tchèrvènô vinô, molia.</em>)\n— Et pour moi un verre de vin rouge, s'il vous plaît.</p>\n<p>4 — <strong>Келнер, донесете ни и една бутилка минерална вода! (4)</strong> (<em>Kèlnèr, dönèssètè ni i èdna boutilka minèralna vöda!</em>)\n— Garçon, apportez-nous aussi une bouteille d'eau minérale !</p>\n<p>5 — <strong>Веднага! Да се чукнем! Наздраве! (5)</strong> (<em>Vèdnaga! Da sè tchouknèm! Nazdravè!</em>)\n— Tout de suite ! Trinquons ! À votre santé !</p>\n<p>6 — <strong>Наздраве! Черпя ви за срещата! (6)</strong> (<em>Nazdravè! Tchèrpia vi za srèchtata!</em>)\n— À votre santé ! Je vous offre la tournée pour notre rencontre !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(2) Гроздова ракия</strong>, eau-de-vie de raisin (de <em>грозде</em>, raisin → adjectif <em>гроздов, гроздова, гроздово</em>). La <em>ракия</em> est l'eau-de-vie traditionnelle des Balkans (à base de raisin, de prune <em>сливова</em> ou d'abricot <em>кайсиева</em>), généralement servie en apéritif avec la <em>шопска салата</em>.</p>\n</li>\n<li>\n<p><strong>(4) Келнер</strong> (garçon de café / serveur, synonyme de <em>сервитьор</em>). <strong>Донесете ни</strong>, apportez-nous : impératif pluriel / politesse de <em>донеса</em> (apporter, perfectif de <em>донасям</em>), suivi du pronom COI court <strong>ни</strong> (« nous / à nous »).</p>\n</li>\n<li>\n<p><strong>(5) Да се чукнем!</strong> Trinquons ! (De <em>чукам се / чукна се</em>, trinquer). <strong>Наздраве!</strong> À la santé ! / Tchin-tchin !</p>\n</li>\n<li>\n<p><strong>(6) Черпя ви</strong>, je vous offre (la tournée / un verre) : <em>черпя / почерпя</em> = offrir à boire ou à manger à quelqu'un.</p>\n</li>\n</ul>\n"},{"id":"lecon-31","n":31,"bg":"ТРИДЕСЕТ И ПЪРВИ УРОК","t":"Bon appétit","html":"<h3>Диалог : Добър апетит (<em>Dobeur apètit</em> — Bon appétit)</h3>\n<p>1 — <strong>Обядът е готов! Заповядайте на масата! (1)</strong> (<em>Öbiadeut è götof! Zapöviadaytè na massata!</em>)\n— Le déjeuner est prêt ! Prenez place à table (Je vous en prie à table) !</p>\n<p>2 — <strong>Какво си сготвила днес, мила? Мирише чудесно! (2)</strong> (<em>Kakvô si sgötvila dnès, mila? Mirichè tchoudèsnô!</em>)\n— Qu'as-tu cuisiné aujourd'hui, ma chérie ? Ça sent merveilleusement bon !</p>\n<p>3 — <strong>Направих пиле с ориз, пържени картофи и таратор. (3)</strong> (<em>Napravikh pilè s öriz, peurjèni kartöfi i taratör.</em>)\n— J'ai fait du poulet au riz, des pommes de terre frites (frites) et du tarator.</p>\n<p>4 — <strong>Супер! Аз много обичам пиле с ориз. (4)</strong> (<em>Soupèr! As mnögô öbitcham pilè s öriz.</em>)\n— Super ! J'aime beaucoup le poulet au riz.</p>\n<p>5 — <strong>Да Ви е сладко! Добър апетит на всички! (5)</strong> (<em>Da Vi è sladkô! Dobeur apètit na vsitchki!</em>)\n— Bon appétit (Qu'il vous soit doux) ! Bon appétit à tous !</p>\n<p>6 — <strong>Благодаря, всичко е много вкусно! (6)</strong> (<em>Blagödaria, vsitchkô è mnögô fkousnô!</em>)\n— Merci, tout est très savoureux !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Обядът е готов!</strong> Le déjeuner est prêt ! <em>Обяд</em> (déjeuner / midi, masc.) → sujet avec article long <strong>-ът</strong> (<em>обядът</em>). <em>Готов, готова, готово, готови</em> = prêt(e).</p>\n</li>\n<li>\n<p><strong>(2) Какво си сготвила...?</strong> Qu'as-tu cuisiné... ? Première approche du <strong>parfait</strong> (<em>минало неопределено време</em>), formé avec le verbe <em>съм</em> au présent (<em>си</em>) + le <strong>participe passé actif en -л</strong> accordé au féminin (<em>сготвила</em>, de <em>сготвя</em>, cuisiner - perfectif). <em>Мила</em> = chérie (vocatif affectueux de <em>мил, мила</em>). <em>Мирише</em> (ça sent — de <em>мириша</em>, sentir / dégager une odeur).</p>\n</li>\n<li>\n<p><strong>(3) Направих</strong>, j'ai fait (aoriste perfectif de <em>направя</em> / imperfectif <em>правя</em>). <strong>Пиле с ориз</strong> (poulet au riz), <strong>пържени картофи</strong> (frites, de <em>пържа</em> = frire → participe passif <em>пържен, пържена, пържено, пържени</em>).</p>\n</li>\n<li>\n<p><strong>(5) Да Ви е сладко!</strong> Expression idiomatique bulgare pour souhaiter « Bon appétit ! » (littéralement « Que cela vous soit doux/savoureux ! »). On utilise aussi <strong>Добър апетит!</strong></p>\n</li>\n<li>\n<p><strong>(6) Вкусно</strong> (savoureux / bon au goût — de <em>вкусен, вкусна, вкусно, вкусни</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-32","n":32,"bg":"ТРИДЕСЕТ И ВТОРИ УРОК","t":"Aux sports d'hiver","html":"<h3>Диалог : На зимен спорт (<em>Na zimèn spört</em> — Aux sports d'hiver)</h3>\n<p>1 — <strong>Здравей, Георги! Отиваш ли на ски тази зима? (1)</strong> (<em>Zdravèy, Guèörgui! Ötivach li na ski tazi zima?</em>)\n— Salut, Georgi ! Vas-tu au ski cet hiver ?</p>\n<p>2 — <strong>Да, в събота заминаваме за Банско за една седмица. (2)</strong> (<em>Da, f seuböta zaminavamè za Banskô za èdna sèdmitsa.</em>)\n— Oui, samedi nous partons pour Bansko pour une semaine.</p>\n<p>3 — <strong>Има ли достатъчно сняг на пистите? (3)</strong> (<em>Ima li döstatetchnô sniag na pistitè?</em>)\n— Y a-t-il suffisamment de neige sur les pistes ?</p>\n<p>4 — <strong>Казват, че условията са отлични. Ти скиор ли си? (4)</strong> (<em>Kazvat, tchè ouslöviiata sa ötlitchmi. Ti skiör li si?</em>)\n— On dit que les conditions sont excellentes. Es-tu skieur ?</p>\n<p>5 — <strong>Да, карам ски от малък, но сестра ми предпочита кънки на лед. (5)</strong> (<em>Da, karam ski ot maleuk, nö sèstra mi prèdpötchita keunki na lèt.</em>)\n— Oui, je fais du ski depuis tout petit, mais ma sœur préfère le patin à glace.</p>\n<p>6 — <strong>Тогава елате с нас! В Банско има и ледена пързалка. (6)</strong> (<em>Tögava èlatè s nas! V Banskô ima i lèdèna peurzaika.</em>)\n— Alors venez avec nous ! À Bansko il y a aussi une patinoire.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Зимен спорт</strong>, sport d'hiver : de <em>зима</em> (hiver) → adjectif <em>зимен, зимна, зимно, зимни</em> (perte de la voyelle mobile <em>-е-</em>).</p>\n</li>\n<li>\n<p><strong>(3) Пистите</strong>, les pistes (pluriel de <em>писта</em> + article <strong>-те</strong>). <em>Достатъчно</em> = suffisamment / assez.</p>\n</li>\n<li>\n<p><strong>(4) Условията са отлични</strong>, les conditions sont excellentes : <em>условие</em> (condition, neutre) → pluriel <em>условия</em> + article <strong>-та</strong> (<em>условията</em>).</p>\n</li>\n<li>\n<p><strong>(5) Карам ски</strong>, je fais du ski : le verbe <strong>карам</strong> signifie à la fois « conduire » (<em>карам кола</em>), « faire du vélo/ski » (<em>карам колело, карам ски</em>) et « faire faire ». <strong>От малък</strong>, depuis tout petit (litt. « depuis petit »). <strong>Кънки на лед</strong>, patins à glace (<em>лед</em> = glace).</p>\n</li>\n<li>\n<p><strong>(6) Елате с нас!</strong> Venez avec nous ! Impératif pluriel <em>елате</em> + forme longue du pronom personnel <em>ние</em> après préposition (<strong>нас</strong>).</p>\n</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>* Банско (Bansko)</strong>, située au pied du massif du Pirin dans le sud-ouest de la Bulgarie, est la station de ski la plus célèbre et la plus moderne des Balkans, réputée également pour son centre historique aux maisons fortifiées en pierre et ses tavernes traditionnelles (<em>механи</em>).</p>\n"},{"id":"lecon-33","n":33,"bg":"ТРИДЕСЕТ И ТРЕТИ УРОК","t":"À l'exposition","html":"<h3>Диалог : На изложба (<em>Na izlöjba</em> — À l'exposition)</h3>\n<p>1 — <strong>Видя ли новата изложба в художествената галерия? (1)</strong> (<em>Vidia li növa-ta izlöjba f khoudöjèstvènata galèria?</em>)\n— As-tu vu la nouvelle exposition à la galerie d'art ?</p>\n<p>2 — <strong>Не, още не съм я виждала. Какво показват? (2)</strong> (<em>Nè, öchtè nè seum ia vijdala. Kakvô pökazvat?</em>)\n— Non, je ne l'ai pas encore vue. Que montrent-ils ?</p>\n<p>3 — <strong>Картини и скулптури на съвременни български художници. (3)</strong> (<em>Kartini i skoulptouri na seuvrèmènni beulgarski khoudöjnitsi.</em>)\n— Des tableaux et des sculptures d'artistes peintres bulgares contemporains.</p>\n<p>4 — <strong>Кога беше откриването? — Вчера вечерта. Имаше много посетители. (4)</strong> (<em>Köga bèchè ötkrivanètô? — Vtchèra vètchèrta. Imachè mnögô pössètitèli.</em>)\n— Quand était le vernissage (l'ouverture) ? — Hier soir. Il y avait beaucoup de visiteurs.</p>\n<p>5 — <strong>Звучи интересно! Ще отидем ли заедно утре следобед? (5)</strong> (<em>Zvoutchi intèrèssnô! Chtè ötidèm li zaèdnô outrè slèdöbèd?</em>)\n— Cela a l'air intéressant ! Irons-nous ensemble demain après-midi ?</p>\n<p>6 — <strong>С удоволствие! Ще се видим пред входа в три часа. (6)</strong> (<em>S oudövölstviè! Chtè sè vidim prèd fkhöda f tri tchassa.</em>)\n— Avec plaisir ! Nous nous verrons devant l'entrée à trois heures.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Видя ли...?</strong> As-tu vu... ? (Aoriste de <em>видя</em>, 2e pers. sing. <em>видя</em>, identique à la 3e pers. sing.).</p>\n</li>\n<li>\n<p><strong>(2) Още не съм я виждала</strong>, je ne l'ai pas encore vue : emploi du <strong>parfait</strong> (<em>съм виждала</em> — forme féminine du participe en <em>-л</em> de l'imperfectif <em>виждам</em>) pour exprimer une expérience non encore vécue jusqu'au présent. Notez l'ordre des enclitiques : <em>не съм <strong>я</strong> виждала</em>.</p>\n</li>\n<li>\n<p><strong>(3) Художници</strong>, peintres / artistes (pluriel de <em>художник</em> : le <em>к</em> final devient <em>ц</em> devant <em>-и</em>).</p>\n</li>\n<li>\n<p><strong>(4) Откриването</strong>, le vernissage / l'inauguration (nom verbal formé sur le verbe <em>откривам</em>, ouvrir / inaugurer). <strong>Имаше</strong>, il y avait (imparfait impersonnel de <em>има</em>).</p>\n</li>\n<li>\n<p><strong>(5) Заедно</strong> = ensemble.</p>\n</li>\n<li>\n<p><strong>(6) Пред входа</strong>, devant l'entrée (<em>вход</em> = entrée, masc. non-sujet après préposition → article court <strong>-а</strong>).</p>\n</li>\n</ul>\n"},{"id":"lecon-34","n":34,"bg":"ТРИДЕСЕТ И ЧЕТВЪРТИ УРОК","t":"Pourquoi es-tu en retard ?","html":"<h3>Диалог : Защо закъсняваш? (<em>Zachtô zakeusniavach?</em> — Pourquoi es-tu en retard ?)</h3>\n<p>1 — <strong>Извинявай, че закъснях! Чакаш ли ме отдавна? (1)</strong> (<em>Izviniavay, tchè zakeusniakh! Tchakach li mè ötdavna?</em>)\n— Excuse-moi d'être en retard (que j'ai pris du retard) ! M'attends-tu depuis longtemps ?</p>\n<p>2 — <strong>Не, от десет минути. Какво стана? (2)</strong> (<em>Nè, ot dèssèt minouti. Kakvô stana?</em>)\n— Non, depuis dix minutes. Que s'est-il passé ?</p>\n<p>3 — <strong>Имаше голямо задръстване в центъра и автобусът закъсня. (3)</strong> (<em>Imachè göliamô zadreustvanè f tsèntara i avtöbousseut zakeusnia.</em>)\n— Il y avait un gros embouteillage dans le centre et le bus a pris du retard.</p>\n<p>4 — <strong>Нищо, спокойно! Горе-долу имаме достатъчно време. (4)</strong> (<em>Nichtô, spököynô! Görè-dölou imamè döstatetchnô vrèmè.</em>)\n— Ce n'est rien, du calme (tranquille) ! À peu près nous avons assez de temps.</p>\n<p>5 — <strong>Да платим сметката и да тръгваме към гарата! (5)</strong> (<em>Da platim smètkata i da treugvamè keum garata!</em>)\n— Payons l'addition et partons vers la gare !</p>\n<p>6 — <strong>Да, да не изпуснем влака! (6)</strong> (<em>Da, da nè izpousnèm vlaka!</em>)\n— Oui, pour ne pas rater le train !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Извинявай</strong>, excuse-moi (impératif singulier de <em>извинявам</em> ; pluriel / politesse : <em>извинявайте</em>). <strong>Закъснявам</strong> (être en retard / prendre du retard, imperfectif) / <strong>закъснея</strong> (perfectif ; aoriste : <em>закъснях, закъсня</em>). <strong>Отдавна</strong> = depuis longtemps.</p>\n</li>\n<li>\n<p><strong>(3) Задръстване</strong> = embouteillage / bouchon (neutre).</p>\n</li>\n<li>\n<p><strong>(4) Горе-долу</strong> = à peu près / plus ou moins (litt. « haut-bas »).</p>\n</li>\n<li>\n<p><strong>(5) Да платим... и да тръгваме!</strong> Payons... et partons ! La particule <strong>да</strong> suivie de la 1re personne du pluriel exprime l'impératif de 1re personne (« faisons... »). Notez l'opposition aspectuelle : <em>да платим</em> (perfectif : régler l'addition une fois pour toutes) vs <em>да тръгваме</em> (imperfectif : se mettre en route maintenant).</p>\n</li>\n<li>\n<p><strong>(6) Да не изпуснем влака</strong>, pour ne pas rater le train (<em>изпускам / изпусна</em> = laisser échapper / rater).</p>\n</li>\n</ul>\n"},{"id":"lecon-35","n":35,"bg":"ТРИДЕСЕТ И ПЕТИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Вчера се върнах от ваканция в планината. Бях в Банско със семейството си.</strong>\n— Hier je suis rentré de vacances à la montagne. J'étais à Bansko avec ma famille.</p>\n<p>2 — <strong>Времето беше чудесно — имаше много сняг и слънце. Карахме ски всеки ден.</strong>\n— Le temps était merveilleux — il y avait beaucoup de neige et de soleil. Nous avons skié chaque jour.</p>\n<p>3 — <strong>Вечерта ходехме в една малка механа, където ядяхме традиционни български ястия.</strong>\n— Le soir nous allions dans une petite taverne traditionnelle, où nous mangions des plats traditionnels bulgares.</p>\n<p>4 — <strong>Опитахме шопска салата, капама и баница. Всичко беше много вкусно!</strong>\n— Nous avons goûté la salade shopska, la kapama et la banitsa. Tout était très savoureux !</p>\n<p>5 — <strong>Следващата седмица ще отида на една изложба в София с приятели.</strong>\n— La semaine prochaine j'irai à une exposition à Sofia avec des amis.</p>\n<h3>Граматичен преговор (Synthèse des leçons 29 à 34)</h3>\n<ol>\n<li>\n<p><strong>L'imparfait (<em>минало несвършено време</em>) :</strong> exprime une action habituelle, répétée ou durable dans le passé (<em>ходехме</em>, nous allions ; <em>ядяхме</em>, nous mangions ; <em>имаше</em>, il y avait).</p>\n</li>\n<li>\n<p><strong>Le parfait (<em>минало неопределено време</em>) :</strong> <em>съм</em> au présent + participe passé en <em>-л</em> (<em>сготвила си</em>, tu as cuisiné ; <em>не съм виждала</em>, je n'ai pas vu).</p>\n</li>\n<li>\n<p><strong>Les participes passifs :</strong> terminaisons en <strong>-н / -т</strong> (<em>пържени картофи</em> = pommes de terre frites).</p>\n</li>\n<li>\n<p><strong>L'article défini des noms masculins en <em>-ар / -тел</em> :</strong> <em>лекарят</em> (sujet) / <em>при лекаря</em> (non-sujet).</p>\n</li>\n</ol>\n"},{"id":"lecon-36","n":36,"bg":"ТРИДЕСЕТ И ШЕСТИ УРОК","t":"À la poste","html":"<h3>Диалог : В пощата (<em>V pöchtata</em> — À la poste)</h3>\n<p>1 — <strong>Добър ден! Искам да изпратя тази картичка и едно писмо за Франция. (1)</strong> (<em>Dobeur dèn! Iskam da izpratia tazi kartitchka i èdnô pismô za Frantsia.</em>)\n— Bonjour ! Je veux envoyer cette carte postale et une lettre pour la France.</p>\n<p>2 — <strong>Искате ли писмото да бъде препоръчано? (2)</strong> (<em>Iskatè li pismötô da beudè prèpöreutchanô?</em>)\n— Voulez-vous que la lettre soit recommandée ?</p>\n<p>3 — <strong>Да, моля. Колко струват пощенските марки? (3)</strong> (<em>Da, molia. Kolkô strouvat pöchtènskitè marki?</em>)\n— Oui, s'il vous plaît. Combien coûtent les timbres-poste ?</p>\n<p>4 — <strong>Три лева за картичката и осем лева за препоръчаното писмо. (4)</strong> (<em>Tri lèva za kartitchkata i ossèm lèva za prèpöreutchanötô pismô.</em>)\n— Trois leva pour la carte postale et huit leva pour la lettre recommandée.</p>\n<p>5 — <strong>Ето единайсет лева. Откъде мога да купя пликове? (5)</strong> (<em>Ètô èdinayssèt lèva. Otkadè möga da koupia plikövè?</em>)\n— Voici onze leva. Où puis-je acheter des enveloppes ?</p>\n<p>6 — <strong>На съседното гише, вдясно. Когато напишете адреса, елате пак тук. (6)</strong> (<em>Na seusèdnötô guichè, vdiasnô. Kögatô napichètè adrèssa, èlatè pak touk.</em>)\n— Au guichet voisin, à droite. Quand vous aurez écrit l'adresse, revenez ici.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Изпращам / изпратя</strong> : envoyer (imperfectif / perfectif). <em>Картичка</em> = carte postale ; <em>писмо</em> = lettre (neutre).</p>\n</li>\n<li>\n<p><strong>(2) Да бъде</strong>, qu'elle soit : <strong>бъда</strong> (<em>бъда, бъдеш, бъде, бъдем, бъдете, бъдат</em>) est la forme perfective supplétive du verbe <em>съм</em> (être), utilisée après <em>да</em> ou <em>ще</em> (<em>ще бъда</em> = je serai). <strong>Препоръчан / препоръчана / препоръчано</strong> = recommandé(e) (participe passif de <em>препоръчам</em>).</p>\n</li>\n<li>\n<p><strong>(3) Пощенски марки</strong>, timbres-poste (<em>пощенски, пощенска, пощенско, пощенски</em> = postal).</p>\n</li>\n<li>\n<p><strong>(5) Плик (мн. пликове)</strong> : enveloppe (monosyllabique masculin → pluriel en <strong>-ове</strong>).</p>\n</li>\n<li>\n<p><strong>(6) На съседното гише</strong>, au guichet voisin (<em>съседен, съседна, съседно</em> = voisin ; <em>гише</em> = guichet, neutre). <strong>Когато напишете</strong>, quand vous aurez écrit (<em>когато</em> suivi du futur/présent perfectif <em>напишете</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-37","n":37,"bg":"ТРИДЕСЕТ И СЕДМИ УРОК","t":"La météo et la température","html":"<h3>Диалог : Прогноза за времето (<em>Prögnöza za vrèmètô</em> — Prévisions météo)</h3>\n<p>1 — <strong>Чу ли прогнозата за времето за уикенда? (1)</strong> (<em>Tchou li prögnözata za vrèmètô za ouikènda?</em>)\n— As-tu entendu les prévisions météo pour le week-end ?</p>\n<p>2 — <strong>Да, казаха, че в събота ще вали проливен дъжд и ще духа силен вятър. (2)</strong> (<em>Da, kazakha, tchè f seuböta chtè vali prölivèn deujt i chtè doukha silèn viateur.</em>)\n— Oui, ils ont dit que samedi il pleuvra à verse et il soufflera un vent fort.</p>\n<p>3 — <strong>А в неделя? — В неделя облаците ще се разсеят и ще грее слънце. (3)</strong> (<em>A v nèdèlia? — V nèdèlia öblatsitè chtè sè razsèiat i chtè grèè sleuntsè.</em>)\n— Et dimanche ? — Dimanche les nuages se dissiperont et le soleil brillera.</p>\n<p>4 — <strong>Каква ще бъде максималната температура? (4)</strong> (<em>Kakva chtè beudè maksimalnata tèmpèratoura?</em>)\n— Quelle sera la température maximale ?</p>\n<p>5 — <strong>Около осемнайсет градуса, а сутринта ще бъде около седем. (5)</strong> (<em>Ökölö ossèmnayssèt gradoussa, a soutrinta chtè beudè ökölö sèdèm.</em>)\n— Environ dix-huit degrés, et le matin il fera environ sept (degrés).</p>\n<p>6 — <strong>Значи в неделя можем да отидем на разходка в планината! (6)</strong> (<em>Znatchi v nèdèlia möjèm da ötidèm na raskhotka f planinata!</em>)\n— Donc dimanche nous pouvons aller faire une promenade à la montagne !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Чу ли...?</strong> As-tu entendu... ? (Aoriste de <em>чуя</em>, entendre).</p>\n</li>\n<li>\n<p><strong>(2) Казаха, че...</strong> Ils ont dit / on a dit que... (3e pers. pl. de l'aoriste de <em>кажа</em>, utilisée comme tournure impersonnelle « on a dit que »). <strong>Проливен дъжд</strong> = pluie torrentielle / averse.</p>\n</li>\n<li>\n<p><strong>(3) Облаците ще се разсеят</strong>, les nuages se dissiperont (<em>облак</em>, masc. → pluriel <em>облаци</em> + article <strong>-те</strong> ; <em>разсея се</em> = se dissiper). <strong>Грее слънце</strong> = le soleil brille.</p>\n</li>\n<li>\n<p><strong>(4) Каква ще бъде...?</strong> Quelle sera... ? Emploi de <strong>ще бъде</strong> (futur de <em>съм</em>, féminin <em>каква</em> accordé avec <em>температура</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-38","n":38,"bg":"ТРИДЕСЕТ И ОСМИ УРОК","t":"Faire sa valise / Les vêtements","html":"<h3>Диалог : Приготвяне на куфара (<em>Prigötvianè na koufara</em> — Préparation de la valise)</h3>\n<p>1 — <strong>Готов ли си за пътуването? Стегна ли си куфара? (1)</strong> (<em>Götof li si za pètouvanètô? Stègna li si koufara?</em>)\n— Es-tu prêt pour le voyage ? As-tu bouclé ta valise ?</p>\n<p>2 — <strong>Почти. Сложих две ризи, един пуловер, панталони и бельо. (2)</strong> (<em>Pötchti. Slöjikh dvè rizi, èdin poulövèr, pantalöni i bèliö.</em>)\n— Presque. J'ai mis deux chemises, un pull-over, des pantalons et des sous-vêtements.</p>\n<p>3 — <strong>Не забравяй да вземеш и топли обувки и дебело яке! (3)</strong> (<em>Nè zabraviay da vzèmèch i töpli öboufki i dèbèlô iakè!</em>)\n— N'oublie pas de prendre aussi des chaussures chaudes et une veste épaisse !</p>\n<p>4 — <strong>Вече ги сложих. А къде е чадърът ми? (4)</strong> (<em>Vètchè gi slöjikh. A kadè è tchadeureut mi?</em>)\n— Je les ai déjà mis. Et où est mon parapluie ?</p>\n<p>5 — <strong>В коридора е, до вратата. Сложи го най-отгоре в куфара! (5)</strong> (<em>F köridöra è, dö vratata. Slöji gö nay-ötgörè f koufara!</em>)\n— Il est dans le couloir, près de la porte. Mets-le tout en haut dans la valise !</p>\n<p>6 — <strong>Добре, всичко е готово. Утре тръгваме навреме! (6)</strong> (<em>Döbrè, vsitchkô è götövô. Outrè treugvamè navrèmè!</em>)\n— Bien, tout est prêt. Demain nous partons à l'heure !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Стегна ли си куфара?</strong> As-tu préparé/bouclé ta valise ? (<em>стягам / стегна</em> = serrer / préparer ses bagages ; <em>куфар</em> = valise, masc.).</p>\n</li>\n<li>\n<p><strong>(2) Сложих</strong>, j'ai mis / posé (aoriste perfectif de <em>сложа</em> / imperfectif <em>слагам</em>). <strong>Бельо</strong> = sous-vêtements / linge (neutre singulier).</p>\n</li>\n<li>\n<p><strong>(3) Не забравяй!</strong> N'oublie pas ! (Impératif négatif imperfectif de <em>забравям</em>). <strong>Дебел / дебела / дебело</strong> = épais(se) / gros(se).</p>\n</li>\n<li>\n<p><strong>(4) Вече ги сложих</strong>, je les ai déjà mis : le pronom COD court pluriel <strong>ги</strong> (« les », renvoyant aux chaussures et à la veste) se place devant le verbe. <strong>Чадърът ми</strong> = mon parapluie (<em>чадър</em> = parapluie, masc.).</p>\n</li>\n<li>\n<p><strong>(5) Сложи го най-отгоре</strong>, mets-le tout en haut : à l'impératif affirmatif (<em>сложи</em>), le pronom COD court <strong>го</strong> (« le ») se place <strong>juste après le verbe</strong>. <strong>Най-отгоре</strong> = tout au-dessus / tout en haut.</p>\n</li>\n</ul>\n"},{"id":"lecon-39","n":39,"bg":"ТРИДЕСЕТ И ДЕВЕТИ УРОК","t":"Une rencontre fortuite","html":"<h3>Диалог : Случайна среща (<em>Sloutchayna srèchta</em> — Une rencontre fortuite)</h3>\n<p>1 — <strong>Здравей, Борис! Каква приятна изненада! Откога не сме се виждали? (1)</strong> (<em>Zdravèy, Böris! Kakva priatna iznènada! Otköga nè smè sè vijdali?</em>)\n— Salut, Boris ! Quelle agréable surprise ! Depuis quand ne nous sommes-nous pas vus ?</p>\n<p>2 — <strong>Здравей, Анна! Наистина мина много време — сигурно цяла година! (2)</strong> (<em>Zdravèy, Anna! Naïstina mina mnögô vrèmè — sigournô tsiala gödina!</em>)\n— Salut, Anna ! Vraiment beaucoup de temps a passé — sûrement toute une année !</p>\n<p>3 — <strong>Какво правиш сега? Още ли работиш в същата фирма? (3)</strong> (<em>Kakvô pravich sèga? Öchtè li rabötich f seuchtata firma?</em>)\n— Que fais-tu maintenant ? Travailles-tu toujours dans la même entreprise ?</p>\n<p>4 — <strong>Не, преди три месеца смених работата си. Сега съм в една туристическа агенция. (4)</strong> (<em>Nè, prèdi tri mèssètsa smènikh rabötata si. Sèga seum f èdna touris-titcheska aguèntsia.</em>)\n— Non, il y a trois mois j'ai changé de travail. Maintenant je suis dans une agence de voyages.</p>\n<p>5 — <strong>Чудесно! Трябва да се видим на кафе и да поговорим по-дълго. (5)</strong> (<em>Tchoudèsnô! Triabva da sè vidim na kafè i da pögövörim pö-deulgô.</em>)\n— Merveilleux ! Nous devons nous voir autour d'un café et bavarder un peu plus longtemps.</p>\n<p>6 — <strong>Задължително! Ще ти се обадя в понеделник, за да се уговорим. (6)</strong> (<em>Zadeuljitèlnô! Chtè ti sè öbadia f pönèdèlnik, za da sè ougövörim.</em>)\n— Obligatoirement (sans faute) ! Je t'appellerai lundi pour que nous convenions d'un rendez-vous.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Откога не сме се виждали?</strong> Depuis quand ne nous sommes-nous pas vus ? Parfait négatif du verbe réciproque <em>виждам се</em> (se voir). <strong>Изненада</strong> = surprise (fém.).</p>\n</li>\n<li>\n<p><strong>(2) Мина много време</strong>, beaucoup de temps a passé (<em>минавам / мина</em> = passer).</p>\n</li>\n<li>\n<p><strong>(3) В същата фирма</strong>, dans la même entreprise : <em>същ, съща, също, същи</em> = même (toujours employé avec l'article défini : <em>същият, същата, същото, същите</em>).</p>\n</li>\n<li>\n<p><strong>(4) Преди три месеца</strong>, il y a trois mois : la préposition <strong>преди</strong> suivie d'une durée signifie « il y a... » (dans le passé).</p>\n</li>\n<li>\n<p><strong>(5) Да поговорим</strong>, bavarder un peu : le préfixe <strong>по-</strong> ajouté à un verbe (<em>говоря</em> → <em>поговоря</em>) le rend perfectif et lui donne une nuance atténuée ou délimitée (« parler un moment / un peu »).</p>\n</li>\n<li>\n<p><strong>(6) За да се уговорим</strong>, pour que nous nous mettions d'accord / convenions (<em>уговарям се / уговоря се</em> = se mettre d'accord / prendre rendez-vous).</p>\n</li>\n</ul>\n"},{"id":"lecon-40","n":40,"bg":"ЧЕТИРИДЕСЕТИ УРОК","t":"Au cinéma","html":"<h3>Диалог : На кино (<em>Na kinô</em> — Au cinéma)</h3>\n<p>1 — <strong>Искаш ли да отидем на кино довечера? Дават един нов български филм. (1)</strong> (<em>Iskach li da ötidèm na kinô dövètchèra? Davat èdin nof beulgarski film.</em>)\n— Veux-tu que nous allions au cinéma ce soir ? On passe (ils donnent) un nouveau film bulgare.</p>\n<p>2 — <strong>Какъв жанр е филмът — комедия или трилър? (2)</strong> (<em>Kakveuf janr è filmeut — kömèdia ili trileur?</em>)\n— Quel genre est le film — comédie ou thriller ?</p>\n<p>3 — <strong>Историческа драма е, но казват, че е много вълнуващ. (3)</strong> (<em>Istöritcheska drama è, nö kazvat, tchè è mnögô veulnouvacht.</em>)\n— C'est un drame historique, mais on dit qu'il est très émouvant.</p>\n<p>4 — <strong>От колко часа е прожекцията? — От осем и четвърт. (4)</strong> (<em>Ot kolkô tchassa è pröjèktsiiata? — Ot ossèm i tchètveurt.</em>)\n— À partir de quelle heure est la séance (projection) ? — À partir de huit heures et quart.</p>\n<p>5 — <strong>Добре, нека да купим билети онлайн, за да имаме хубави места! (5)</strong> (<em>Döbrè, nèka da koupim bilèti önlayn, za da imamè khoubavi mèsta!</em>)\n— Bien, achetons des billets en ligne, afin d'avoir de bonnes places !</p>\n<p>6 — <strong>Съгласен съм. А след филма можем да вечеряме в близкия ресторант. (6)</strong> (<em>Seuglassèn seum. A slèd filma möjèm da vètchèriamè v blizkia rèstörant.</em>)\n— Je suis d'accord. Et après le film nous pouvons dîner dans le restaurant tout proche.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Довечера</strong> = ce soir (adverbe en un seul mot). <strong>Дават... филм</strong>, on passe / on projette un film (litt. « ils donnent un film » — 3e pers. pl. impersonnelle de <em>давам</em>, donner).</p>\n</li>\n<li>\n<p><strong>(3) Вълнуващ</strong> = émouvant / captivant (participe présent actif utilisé comme adjectif, de <em>вълнувам</em>, émouvoir).</p>\n</li>\n<li>\n<p><strong>(4) От колко часа...?</strong> À partir de quelle heure... ? (Pour un spectacle ou un événement, on emploie souvent <strong>от</strong> plutôt que <em>в</em>).</p>\n</li>\n<li>\n<p><strong>(5) Нека да купим...</strong> Achetons / que nous achetions : <strong>нека (да)</strong> est une particule exhortative permettant d'exprimer une suggestion ou une invitation (« faisons... / allons... »). <strong>Място (мн. места)</strong> = place / lieu (irrégulier au pluriel : changement de <em>я</em> en <em>е</em>).</p>\n</li>\n<li>\n<p><strong>(6) В близкия ресторант</strong>, dans le restaurant voisin/proche (<em>близък, близка, близко, близки</em> → article masculin court <strong>-ия</strong> après préposition).</p>\n</li>\n</ul>\n"},{"id":"lecon-41","n":41,"bg":"ЧЕТИРИДЕСЕТ И ПЪРВИ УРОК","t":"Sur la plage","html":"<h3>Диалог : На плажа (<em>Na plaja</em> — Sur la plage)</h3>\n<p>1 — <strong>Колко е хубаво тук! Морето е спокойно и водата е много топла. (1)</strong> (<em>Kolkô è khoubavô touk! Mörètô è spököynô i vödata è mnögô topla.</em>)\n— Comme c'est beau ici ! La mer est calme et l'eau est très chaude.</p>\n<p>2 — <strong>Да, слънцето пече силно. Да сложим чадъра и кърпите на пясъка! (2)</strong> (<em>Da, sleuntsètô pètchè silnô. Da slöjim tchadeura i keurpitè na piaseuka!</em>)\n— Oui, le soleil tape (brûle) fort. Posons le parasol et les serviettes sur le sable !</p>\n<p>3 — <strong>Не забравяй да се намажеш със слънцезащитен крем, да не изгориш! (3)</strong> (<em>Nè zabraviay da sè namajèch seus sleuntsèzachtitèn krèm, da nè izgörich!</em>)\n— N'oublie pas de te tartiner de crème solaire, pour ne pas attraper un coup de soleil (brûler) !</p>\n<p>4 — <strong>Вече се намазах. Сега влизам да плувам. Идваш ли с мен? (4)</strong> (<em>Vètchè sè namazakh. Sèga vlizam da plouvam. Idvach li s mèn?</em>)\n— Je me suis déjà tartiné. Maintenant j'entre nager. Viens-tu avec moi ?</p>\n<p>5 — <strong>След малко, искам първо да прочета няколко страници от това списание. (5)</strong> (<em>Slèd malkô, iskam peurvô da prötchèta niakölkô stranitsi ot töva spissanè.</em>)\n— Dans un petit moment, je veux d'abord lire quelques pages de ce magazine.</p>\n<p>6 — <strong>Добре, а после ще изпием по един студен сок на бара! (6)</strong> (<em>Döbrè, a pöslè chtè izpièm pö èdin stoudèn sok na bara!</em>)\n— Bien, et ensuite nous boirons chacun un jus frais au bar !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Колко е хубаво!</strong> Comme c'est beau ! Employé en phrase exclamative, <strong>колко</strong> signifie « comme / combien / que » (<em>Колко си умен!</em> = Comme tu es intelligent !).</p>\n</li>\n<li>\n<p><strong>(2) Слънцето пече силно</strong>, le soleil tape fort : <em>пека</em> (cuire au four / rôtir / taper pour le soleil). <em>Чадър</em> désigne aussi bien le parapluie que le parasol. <em>Пясък</em> (sable, masc. → <em>пясъка</em>).</p>\n</li>\n<li>\n<p><strong>(3) Намазвам се / намажа се</strong> (s'enduire / se passer de la crème) ; <strong>изгарям / изгоря</strong> (brûler / prendre un coup de soleil). <em>Слънцезащитен крем</em> = crème solaire (litt. « crème protégeant du soleil »).</p>\n</li>\n<li>\n<p><strong>(4) Плувам</strong> = nager (verbe imperfectif du 3e groupe).</p>\n</li>\n<li>\n<p><strong>(5) След малко</strong> = dans un petit moment / tout à l'heure. <strong>Да прочета</strong>, que je lise (perfectif de <em>чета</em>, lire). <em>Списание</em> = revue / magazine (neutre).</p>\n</li>\n<li>\n<p><strong>(6) Ще изпием</strong>, nous boirons entièrement (perfectif de <em>пия</em>, boire).</p>\n</li>\n</ul>\n"},{"id":"lecon-42","n":42,"bg":"ЧЕТИРИДЕСЕТ И ВТОРИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Миналата седмица бяхме на почивка на Черно море, близо до Созопол.</strong>\n— La semaine dernière nous étions en vacances à la mer Noire, près de Sozopol.</p>\n<p>2 — <strong>Всеки ден ходехме на плажа, плувахме и се печехме на слънце.</strong>\n— Chaque jour nous allions à la plage, nous nagions et nous nous faisions bronzer au soleil.</p>\n<p>3 — <strong>Един ден валя дъжд, затова решихме да отидем на кино и да разгледаме стария град.</strong>\n— Un jour il a plu, c'est pourquoi nous avons décidé d'aller au cinéma et de visiter la vieille ville.</p>\n<p>4 — <strong>Вечерта вечеряхме в един чудесен ресторант на брега на морето.</strong>\n— Le soir nous avons dîné dans un merveilleux restaurant au bord de la mer.</p>\n<p>5 — <strong>Вчера се върнахме в София и утре пак започваме работа.</strong>\n— Hier nous sommes rentrés à Sofia et demain nous recommençons le travail.</p>\n<h3>Граматичен преговор (Synthèse des leçons 36 à 41)</h3>\n<ol>\n<li>\n<p><strong>Le futur du verbe <em>съм</em> (être) :</strong> <em>ще бъда, ще бъдеш, ще бъде, ще бъдем, ще бъдете, ще бъдат</em> (ou formes avec <em>съм</em> : <em>ще съм, ще си, ще е...</em>).</p>\n</li>\n<li>\n<p><strong>Place des pronoms personnels courts avec l'impératif :</strong></p>\n<ul>\n<li>\n<p><strong>Impératif affirmatif :</strong> le pronom se place <strong>après</strong> le verbe (<em>Сложи го!</em> = Mets-le ! ; <em>Кажи ми!</em> = Dis-moi !).</p>\n</li>\n<li>\n<p><strong>Impératif négatif :</strong> le pronom se place <strong>avant</strong> le verbe (<em>Не го слагай!</em> = Ne le mets pas ! ; <em>Не ми казвай!</em> = Ne me dis pas !).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les noms masculins monosyllabiques au pluriel :</strong> prennent généralement la terminaison <strong>-ове</strong> (<em>плик → пликове</em>, <em>влак → влакове</em>, <em>град → градове</em>).</p>\n</li>\n<li>\n<p><strong>Prépositions temporelles :</strong> <strong>преди</strong> + durée = « il y a... » (<em>преди три месеца</em>) ; <strong>след</strong> + durée = « dans... » (<em>след малко</em>, <em>след два дни</em>).</p>\n</li>\n</ol>\n"},{"id":"lecon-43","n":43,"bg":"ЧЕТИРИДЕСЕТ И ТРЕТИ УРОК","t":"Au marché","html":"<h3>Диалог : На пазара (<em>Na pazara</em> — Au marché)</h3>\n<p>1 — <strong>Добро утро! Колко струват доматите и краставиците? (1)</strong> (<em>Döbrö outrö! Kolkô strouvat dömatitè i krastavitsitè?</em>)\n— Bonjour ! Combien coûtent les tomates et les concombres ?</p>\n<p>2 — <strong>Доматите са три лева за килограм, а краставиците — два и петдесет. Много са пресни! (2)</strong> (<em>Dömatitè sa tri lèva za kilögram, a krastavitsitè — dva i pètdèssèt. Mnögô sa prèsni!</em>)\n— Les tomates sont à trois leva le kilo, et les concombres — à deux cinquante. Ils sont très frais !</p>\n<p>3 — <strong>Дайте ми един килограм домати, половин килограм краставици и една връзка магданоз. (3)</strong> (<em>Daytè mi èdin kilögram dömati, pölövin kilögram krastavitsi i èdna vreuska magdanös.</em>)\n— Donnez-moi un kilo de tomates, un demi-kilo de concombres et une botte de persil.</p>\n<p>4 — <strong>Заповядайте! Искате ли и пресни плодове — имам сладки ябълки, круши и грозде. (4)</strong> (<em>Zapöviadaytè! Iskatè li i prèsni plödövè — imam sladki iabeulki, krouchi i grözdè.</em>)\n— Je vous en prie ! Voulez-vous aussi des fruits frais — j'ai des pommes sucrées, des poires et du raisin.</p>\n<p>5 — <strong>Ще взема един килограм грозде и четири ябълки. Колко прави всичко? (5)</strong> (<em>Chtè vzèma èdin kilögram grözdè i tchètiri iabeulki. Kolkô pravi vsitchkô?</em>)\n— Je prendrai un kilo de raisin et quatre pommes. Combien fait le tout ?</p>\n<p>6 — <strong>Общо девет лева и двайсет стотинки. Ето рестото Ви! (6)</strong> (<em>Öbchtô dèvèt lèva i dvayssèt stötinki. Ètô rèstötô Vi!</em>)\n— Au total neuf leva et vingt stotinki. Voici votre monnaie (le rendu) !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Домат (мн. домати)</strong> = tomate (masc.) ; <strong>краставица (мн. краставици)</strong> = concombre (fém.).</p>\n</li>\n<li>\n<p><strong>(2) Пресен / прясна / прясно / пресни</strong> : frais / fraîche (alternance vocalique <em>я / е</em> selon que la syllabe est accentuée et suivie d'une consonne dure ou molle : <em>прясна</em> vs <em>пресни</em>).</p>\n</li>\n<li>\n<p><strong>(3) Дайте ми</strong>, donnez-moi (impératif pluriel / politesse de <em>дам</em>, donner, perfectif de <em>давам</em>). <strong>Половин</strong> = demi (adjectif invariable placé devant un nom : <em>половин килограм</em>, <em>половин час</em>). <strong>Връзка</strong> = botte / bouquet (de légumes ou d'herbes).</p>\n</li>\n<li>\n<p><strong>(4) Плод (мн. плодове)</strong> = fruit (masc.). <strong>Грозде</strong> = raisin (nom collectif neutre singulier).</p>\n</li>\n<li>\n<p><strong>(6) Ресто</strong> = la monnaie rendue (neutre → <em>рестото</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-44","n":44,"bg":"ЧЕТИРИДЕСЕТ И ЧЕТВЪРТИ УРОК","t":"Dans le magasin de vêtements","html":"<h3>Диалог : В магазина за дрехи (<em>V magazina za drèkhi</em> — Dans le magasin de vêtements)</h3>\n<p>1 — <strong>Добър ден! Мога ли да Ви помогна с нещо? (1)</strong> (<em>Dobeur dèn! Möga li da Vi pömögna s nèchtô?</em>)\n— Bonjour ! Puis-je vous aider en quelque chose ?</p>\n<p>2 — <strong>Да, търся един панталон и една бяла риза. (2)</strong> (<em>Da, teursia èdin pantalön i èdna biala riza.</em>)\n— Oui, je cherche un pantalon et une chemise blanche.</p>\n<p>3 — <strong>Кой номер носите? — Четиридесет и втори. (3)</strong> (<em>Koy nömèr nössitè? — Tchètiridèssèt i ftöri.</em>)\n— Quelle taille portez-vous ? — Quarante-deuxième (42).</p>\n<p>4 — <strong>Ето този модел е много модерен. Пробната е вдясно, ако искате да ги премерите. (4)</strong> (<em>Ètô tözi mödèl è mnögô mödèrèn. Pröbnata è vdiasnô, akô iskatè da gi prèmèritè.</em>)\n— Voici ce modèle qui est très moderne. La cabine d'essayage est à droite, si vous voulez les essayer.</p>\n<p>5 — <strong>Панталонът ми стои много добре, но ризата ми е малко тясна. Имате ли по-голям размер? (5)</strong> (<em>Pantalöneut mi stöi mnögô döbrè, nö rizata mi è malkô tiasna. Imatè li pö-göliam razmèr?</em>)\n— Le pantalon me va très bien, mais la chemise est un peu étroite pour moi. Avez-vous une plus grande taille ?</p>\n<p>6 — <strong>Да, веднага ще Ви донеса четиридесет и четвърти номер! (6)</strong> (<em>Da, vèdnaga chtè Vi dönèssa tchètiridèssèt i tchètveurti nömèr!</em>)\n— Oui, tout de suite je vais vous apporter la taille quarante-quatre !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Помагам / помогна</strong> : aider (suivi du datif / COI sans préposition : <em>да Ви помогна</em> = vous aider).</p>\n</li>\n<li>\n<p><strong>(2) Търся</strong> = chercher (2e groupe). <strong>Бял / бяла / бяло / бели</strong> = blanc(he) (alternance <em>я / е</em>).</p>\n</li>\n<li>\n<p><strong>(3) Кой номер носите?</strong> Quelle taille / pointure portez-vous ? En bulgare, on utilise les nombres ordinaux pour les tailles et pointures (<em>четиридесет и втори номер</em>).</p>\n</li>\n<li>\n<p><strong>(4) Този модел</strong>, ce modèle : démonstratifs proches : <strong>този</strong> (masc.), <strong>тази</strong> (fém.), <strong>това</strong> (neutre), <strong>тези</strong> (pluriel). <strong>Пробна</strong> = cabine d'essayage (fém.). <strong>Премервам / премеря</strong> = essayer (un vêtement).</p>\n</li>\n<li>\n<p><strong>(5) Стои ми добре</strong>, cela me va bien (litt. « cela me tient bien », du verbe <em>стоя</em>). <strong>Тясна</strong> (étroite, de <em>тесен / тясна / тясно / тесни</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-45","n":45,"bg":"ЧЕТИРИДЕСЕТ И ПЕТИ УРОК","t":"Chez le dentiste","html":"<h3>Диалог : При зъболекаря (<em>Pri zeubölèkaria</em> — Chez le dentiste)</h3>\n<p>1 — <strong>Добър ден, докторе! От два дни много ме боли един зъб. (1)</strong> (<em>Dobeur dèn, döktörè! Ot dva dni mnögô mè böli èdin zeup.</em>)\n— Bonjour, docteur ! Depuis deux jours j'ai très mal à une dent.</p>\n<p>2 — <strong>Седнете на стола и отворете широко устата! Кой зъб Ви боли? (2)</strong> (<em>Sèdnètè na stöla i ötvörètè chirökô oustata! Koy zeup Vi böli?</em>)\n— Asseyez-vous sur le fauteuil (la chaise) et ouvrez grand la bouche ! Quelle dent vous fait mal ?</p>\n<p>3 — <strong>Горе вляво, последният. Не мога да дъвча на тази страна. (3)</strong> (<em>Görè vliavô, pöslèdniiat. Nè möga da deuvtcha na tazi strana.</em>)\n— En haut à gauche, la dernière. Je ne peux pas mâcher de ce côté.</p>\n<p>4 — <strong>Виждам, имате малък кариес. Ще трябва да сложим пломба. (4)</strong> (<em>Vijdam, imatè maleuk kariès. Chtè triabva da slöjim plömba.</em>)\n— Je vois, vous avez une petite carie. Il faudra que nous mettions un plombage.</p>\n<p>5 — <strong>Ще боли ли? — Не се притеснявайте, ще Ви сложа упойка. Няма да усетите нищо! (5)</strong> (<em>Chtè böli li? — Nè sè pritèsniavaytè, chtè Vi slöja oupöyka. Niama da oussètité nichtô!</em>)\n— Est-ce que ça fera mal ? — Ne vous inquiétez pas, je vais vous faire une anesthésie. Vous ne sentirez rien !</p>\n<p>6 — <strong>Добре, благодаря Ви! Няма смисъл да търпя болката повече. (6)</strong> (<em>Döbrè, blagödaria Vi! Niama smisseul da teurpia bölkata pövetche.</em>)\n— Bien, merci à vous ! Ça ne sert à rien (il n'y a pas de sens) de supporter la douleur davantage.</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Зъб (мн. зъби)</strong> = dent (masc.). <em>Зъболекар</em> = dentiste (composé de <em>зъб</em> + <em>лекар</em>).</p>\n</li>\n<li>\n<p><strong>(2) Седнете... и отворете...</strong> Asseyez-vous... et ouvrez... : impératifs pluriels / de politesse des verbes perfectifs <em>седна</em> (s'asseoir) et <em>отворя</em> (ouvrir).</p>\n</li>\n<li>\n<p><strong>(3) Последният</strong>, la dernière (adjectif <em>последен, последна, последно</em> accordé au masculin avec <em>зъб</em>, article long <strong>-ият</strong> car isolé/sujet).</p>\n</li>\n<li>\n<p><strong>(5) Не се притеснявайте!</strong> Ne vous inquiétez pas ! (De <em>притеснявам се</em>, s'inquiéter / être gêné). <strong>Няма да усетите нищо!</strong> Vous ne sentirez rien ! Le futur négatif en bulgare se forme avec <strong>няма да</strong> + verbe conjugué au présent (<em>няма да усетите</em>). Notez la double négation obligatoire (<em>няма... нищо</em>).</p>\n</li>\n<li>\n<p><strong>(6) Няма смисъл</strong>, il n'y a pas de sens / ça ne vaut pas la peine. <strong>Търпя</strong> = supporter / endurer.</p>\n</li>\n</ul>\n"},{"id":"lecon-46","n":46,"bg":"ЧЕТИРИДЕСЕТ И ШЕСТИ УРОК","t":"L'appartement","html":"<h3>Диалог : Апартаментът (<em>Apartamènteut</em> — L'appartement)</h3>\n<p>1 — <strong>Чух, че сте се преместили в нов апартамент. Как е там? (1)</strong> (<em>Tchoukh, tchè stè sè prèmèstili f nof apartamènt. Kak è tam?</em>)\n— J'ai entendu dire que vous avez déménagé dans un nouvel appartement. Comment est-ce là-bas ?</p>\n<p>2 — <strong>Много сме доволни! Апартаментът е тристаен, светъл и просторен. (2)</strong> (<em>Mnögô smè devölni! Apartamènteut è tristaèn, svèteul i pröstörèn.</em>)\n— Nous sommes très satisfaits ! L'appartement est un trois-pièces, lumineux et spacieux.</p>\n<p>3 — <strong>Има ли тераса и хубава гледка? (3)</strong> (<em>Ima li tèrassa i khoubava glètka?</em>)\n— Y a-t-il une terrasse et une belle vue ?</p>\n<p>4 — <strong>Да, има голяма тераса с гледка към планината Витоша. (4)</strong> (<em>Da, ima göliama tèrassa s glètka keum planinata Vitocha.</em>)\n— Oui, il y a une grande terrasse avec vue sur la montagne Vitocha.</p>\n<p>5 — <strong>Колко стаи имате? — Хол, две спални, кухня и баня с тоалетна. (5)</strong> (<em>Kolkô staï imatè? — Khol, dvè spalni, koukhnia i bania s töalètna.</em>)\n— Combien de pièces avez-vous ? — Un salon (séjour), deux chambres à coucher, une cuisine et une salle de bains avec toilettes.</p>\n<p>6 — <strong>Заповядайте у нас в събота вечерта да го видите! (6)</strong> (<em>Zapöviadaytè ou nas f seuböta vètchèrta da gö viditè!</em>)\n— Venez chez nous samedi soir pour le voir !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Преместили сте се</strong>, vous avez déménagé (parfait de <em>преместя се / премествам се</em>, déménager / se déplacer).</p>\n</li>\n<li>\n<p><strong>(2) Тристаен</strong>, de trois pièces (composé de <em>три</em> + <em>стая</em> ; de même <em>едностаен</em> = studio, <em>двустаен</em> = deux-pièces). <strong>Светъл</strong> (lumineux : <em>светъл, светла, светло, светли</em> — perte du <em>-ъ-</em> mobile).</p>\n</li>\n<li>\n<p><strong>(5) Стая (мн. стаи)</strong> = pièce / chambre (fém.) ; <strong>спалня</strong> = chambre à coucher ; <strong>хол</strong> = salon / séjour ; <strong>кухня</strong> = cuisine ; <strong>баня</strong> = salle de bains.</p>\n</li>\n</ul>\n"},{"id":"lecon-47","n":47,"bg":"ЧЕТИРИДЕСЕТ И СЕДМИ УРОК","t":"Demander son chemin","html":"<h3>Диалог : Къде се намира...? (<em>Kadè sè namira...?</em> — Où se trouve... ?)</h3>\n<p>1 — <strong>Извинете, бихте ли ми казали как да стигна до храм-паметника „Александър Невски“? (1)</strong> (<em>Izvinètè, bikhtè li mi kazali kak da stigna dö khram-pamètnika „Alèksandear Nèfski“?</em>)\n— Excusez-moi, pourriez-vous me dire comment arriver à la cathédrale-monument « Alexandre Nevski » ?</p>\n<p>2 — <strong>Разбира се! Вървете по този булевард направо до кръстовището. (2)</strong> (<em>Razbira sè! Veurvètè pö tözi boulèvart naprafô dö kreustövichtètô.</em>)\n— Bien sûr ! Allez tout droit le long de ce boulevard jusqu'au carrefour.</p>\n<p>3 — <strong>Там завийте надясно по улица „Раковски“. (3)</strong> (<em>Tam zaviytè nadiasnô pö oulitsa „Raköfski“.</em>)\n— Là tournez à droite dans la rue « Rakovski ».</p>\n<p>4 — <strong>Далече ли е оттук? — Не, на около десет минути пеша. (4)</strong> (<em>Dalètchè li è öttouk? — Nè, na ökölö dèssèt minouti pècha.</em>)\n— Est-ce loin d'ici ? — Non, à environ dix minutes à pied.</p>\n<p>5 — <strong>Няма как да се объркате — ще видите златните куполи отдалече. (5)</strong> (<em>Niama kak da sè öbeurkatè — chtè viditè zlatnitè koupöli ötdalètchè.</em>)\n— Il n'y a pas moyen de vous tromper — vous verrez les coupoles dorées de loin.</p>\n<p>6 — <strong>Благодаря Ви сърдечно за помощта! (6)</strong> (<em>Blagödaria Vi seurdètchnô za pömöchtta!</em>)\n— Merci à vous cordialement pour l'aide !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Бихте ли ми казали...?</strong> Pourriez-vous me dire... ? Conditionnel de politesse (<em>бих, би, би, бихме, бихте, биха</em> + participe passé en <em>-л</em>).</p>\n</li>\n<li>\n<p><strong>(2) Кръстовище</strong> = carrefour / croisement (neutre → <em>кръстовището</em>).</p>\n</li>\n<li>\n<p><strong>(4) Оттук</strong> = d'ici ; <strong>пеша</strong> = à pied (adverbe invariable).</p>\n</li>\n<li>\n<p><strong>(5) Няма как да...</strong> Il n'y a pas moyen de / impossible de... <strong>Обърквам се / объркам се</strong> = se tromper / s'égarer. <strong>Отдалече</strong> = de loin.</p>\n</li>\n<li>\n<p><strong>(6) За помощта</strong>, pour l'aide : <em>помощ</em> (aide) est un nom féminin terminé par une consonne ; son article défini est donc <strong>-та</strong> (<em>помощта</em>).</p>\n</li>\n</ul>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>* Храм-паметник „Свети Александър Невски“</strong> : La cathédrale Saint-Alexandre-Nevski de Sofia, édifiée entre 1882 et 1912 en mémoire des soldats russes et bulgares tombés lors de la guerre russo-turque de 1877-1878 qui permit la libération de la Bulgarie, est l'un des plus grands édifices orthodoxes des Balkans et l'emblème de la capitale.</p>\n"},{"id":"lecon-48","n":48,"bg":"ЧЕТИРИДЕСЕТ И ОСМИ УРОК","t":"Les études et l'université","html":"<h3>Диалог : В университета (<em>V ounivèrsitèta</em> — À l'université)</h3>\n<p>1 — <strong>Какво следваш в Софийския университет, Мария? (1)</strong> (<em>Kakvô slèdvach f Söfiyskia ounivèrsitèt, Maria?</em>)\n— Qu'étudies-tu à l'Université de Sofia, Maria ?</p>\n<p>2 — <strong>Следвам френска филология. В трети курс съм. (2)</strong> (<em>Slèdvam frènska filölögia. F trèti kours seum.</em>)\n— J'étudie la philologie (lettres) française. Je suis en troisième année.</p>\n<p>3 — <strong>Трудни ли са изпитите? — Понякога да, но лекциите са много интересни. (3)</strong> (<em>Troudni li sa izpititè? — Pöniaköga da, nö lèktsiitè sa mnögô intèrèssni.</em>)\n— Les examens sont-ils difficiles ? — Parfois oui, mais les cours magistraux sont très intéressants.</p>\n<p>4 — <strong>Какво искаш да работиш, след като завършиш? (4)</strong> (<em>Kakvô iskach da rabötich, slèd katô zaveurchich?</em>)\n— Que veux-tu faire comme travail, après avoir terminé (tes études) ?</p>\n<p>5 — <strong>Бих искала да стана преводачка или да участвам в международни проекти. (5)</strong> (<em>Bikh iskala da stana prèvödatchka ili da outchastvam v mèjdounarödni pröèkti.</em>)\n— Je voudrais devenir traductrice ou participer à des projets internationaux.</p>\n<p>6 — <strong>Желая ти успех на предстоящата сесия! (6)</strong> (<em>Jèlaia ti ouspèkh na prèdstöiachtata sèssia!</em>)\n— Je te souhaite du succès pour la prochaine session d'examens !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) В Софийския университет</strong>, à l'Université de Sofia : l'adjectif dérivé de <em>София</em> (<em>софийски</em>) porte l'article masculin court <strong>-ия</strong> après préposition.</p>\n</li>\n<li>\n<p><strong>(2) В трети курс съм</strong>, je suis en troisième année d'université (<em>курс</em> désigne l'année universitaire : <em>първи курс, втори курс, трети курс...</em>).</p>\n</li>\n<li>\n<p><strong>(4) След като завършиш</strong>, après que tu auras terminé (<em>завършвам / завърша</em> = terminer / obtenir son diplôme).</p>\n</li>\n<li>\n<p><strong>(5) Бих искала</strong>, je voudrais (conditionnel féminin de <em>искам</em>, très courant pour exprimer un souhait poli). <strong>Преводач (м.) / преводачка (ж.)</strong> = traducteur / traductrice.</p>\n</li>\n<li>\n<p><strong>(6) Желая ти успех!</strong> Je te souhaite du succès ! (<em>желая</em> + COI court <em>ти</em>).</p>\n</li>\n</ul>\n"},{"id":"lecon-49","n":49,"bg":"ЧЕТИРИДЕСЕТ И ДЕВЕТИ УРОК","t":"Révision","html":"<h3>Текст за преговор (Texte de révision)</h3>\n<p>1 — <strong>Тази сутрин станах рано и отидох на пазара да купя пресни плодове и зеленчуци.</strong>\n— Ce matin je me suis levé tôt et je suis allé au marché acheter des fruits et légumes frais.</p>\n<p>2 — <strong>След това минах през един магазин за дрехи и си купих нова синя риза.</strong>\n— Ensuite je suis passé par un magasin de vêtements et je me suis acheté une nouvelle chemise bleue.</p>\n<p>3 — <strong>На обяд се видях с един приятел, който наскоро се премести в нов апартамент.</strong>\n— À midi j'ai vu un ami qui a récemment déménagé dans un nouvel appartement.</p>\n<p>4 — <strong>Той ме покани у тях в неделя. Каза, че ще сготви нещо вкусно.</strong>\n— Il m'a invité chez eux dimanche. Il a dit qu'il cuisinerait quelque chose de bon.</p>\n<p>5 — <strong>Нямам търпение да видя новия му дом и да поговорим за плановете ни за лятото!</strong>\n— J'ai hâte (je n'ai pas patience) de voir sa nouvelle maison et de parler de nos projets pour l'été !</p>\n<h3>Граматичен преговор (Synthèse des leçons 43 à 48)</h3>\n<ol>\n<li>\n<p><strong>Le conditionnel (<em>условно наклонение</em>) :</strong> formes conjuguées de <em>съм</em> à l'aoriste (<strong>бих, би, би, бихме, бихте, биха</strong>) + participe passé en <em>-л</em> (<em>бих искала</em> = je voudrais ; <em>бихте ли ми казали</em> = pourriez-vous me dire).</p>\n</li>\n<li>\n<p><strong>Le futur négatif :</strong> <strong>няма да</strong> + verbe au présent (<em>няма да усетите</em> = vous ne sentirez pas).</p>\n</li>\n<li>\n<p><strong>Les démonstratifs :</strong></p>\n<ul>\n<li>\n<p>Proches : <em>този</em> (m.), <em>тази</em> (f.), <em>това</em> (n.), <em>тези</em> (pl.).</p>\n</li>\n<li>\n<p>Éloignés : <em>онзи</em> (m.), <em>онази</em> (f.), <em>онова</em> (n.), <em>онези</em> (pl.).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>L'alternance vocalique <em>я / е</em> :</strong> <em>бял, бяла, бяло</em> → <em>бели</em> ; <em>тясна, тясно</em> → <em>тесен, тесни</em> ; <em>прясна, прясно</em> → <em>пресен, пресни</em>.</p>\n</li>\n</ol>\n"},{"id":"lecon-50","n":50,"bg":"ПЕТДЕСЕТИ УРОК","t":"Faire connaissance / Inviter des amis","html":"<h3>Диалог : На гости (<em>Na gösti</em> — En visite / Invité chez des amis)</h3>\n<p>1 — <strong>Добре дошли! Влизайте, заповядайте в хола! (1)</strong> (<em>Döbrè dochli! Vlizaytè, zapöviadaytè f khola!</em>)\n— Bienvenue ! Entrez, je vous en prie dans le salon !</p>\n<p>2 — <strong>Благодаря за поканата! Носим ви бутилка червено вино и цветя за домакинята. (2)</strong> (<em>Blagödaria za pökanata! Nössim vi boutilka tchèrvènô vinô i tsvètia za dömakiniata.</em>)\n— Merci pour l'invitation ! Nous vous apportons une bouteille de vin rouge et des fleurs pour la maîtresse de maison.</p>\n<p>3 — <strong>Много мило от ваша страна! Седнете, чувствайте се като у дома си! (3)</strong> (<em>Mnögô milô ot vacha strana! Sèdnètè, tchöustvaytè sè katô ou döma si!</em>)\n— Très gentil de votre part ! Asseyez-vous, sentez-vous comme chez vous !</p>\n<p>4 — <strong>Какъв хубав апартамент имате! Обзаведен е с много вкус. (4)</strong> (<em>Kakveuf khoubaf apartamènt imatè! Öbzavèdèn è s mnögô fkous.</em>)\n— Quel bel appartement vous avez ! Il est meublé avec beaucoup de goût.</p>\n<p>5 — <strong>Радвам се, че ви харесва. С какво да ви почерпя — кафе, чай или нещо по-силно? (5)</strong> (<em>Radvam sè, tchè vi kharèsva. S kakvô da vi pötchèrpia — kafè, tchay ili nèchtô pö-silnô?</em>)\n— Je suis ravi(e) qu'il vous plaise. Que puis-je vous offrir — du café, du thé ou quelque chose de plus fort ?</p>\n<p>6 — <strong>Едно кафе с удоволствие, а после може и по чаша вино! (6)</strong> (<em>Èdnô kafè s oudövölstviè, a pöslè möjè i pö tchacha vinô!</em>)\n— Un café avec plaisir, et ensuite volontiers aussi un verre de vin chacun !</p>\n<h3>Граматични бележки (Notes)</h3>\n<ul>\n<li>\n<p><strong>(1) Отивам на гости / съм на гости</strong> : aller en visite / être invité chez quelqu'un (litt. « aux invités »).</p>\n</li>\n<li>\n<p><strong>(2) Нося</strong> = porter / apporter (avec soi). <strong>Цвете (мн. цветя)</strong> = fleur (pluriel irrégulier en <em>-я</em>). <strong>Домакин (м.) / домакиня (ж.)</strong> = hôte / maîtresse de maison.</p>\n</li>\n<li>\n<p><strong>(3) Чувствайте се като у дома си!</strong> Sentez-vous comme chez vous ! (<strong>У дома</strong> = à la maison / chez soi, adverbe formé sur le nom <em>дом</em>, foyer/maison).</p>\n</li>\n<li>\n<p><strong>(4) Обзаведен</strong> = meublé / aménagé (participe passif de <em>обзаведа</em>).</p>\n</li>\n<li>\n<p><strong>(5) Радвам се, че ви харесва</strong>, je suis content que cela vous plaise : noter la construction inverse du verbe <em>харесвам</em> (« plaire ») : <em>това ми харесва</em> = cela me plaît (j'aime cela).</p>\n</li>\n</ul>\n"}];
/* ================= SECTION « LEÇONS » =================
   Nécessite lecons-data.js (window.LECONS_DATA) chargé avant ce fichier.
   Le bouton de navigation (data-target="lecons") est géré par le code
   « NAV » existant de script.js : rien d'autre à brancher. */
(function(){
  'use strict';
  const DATA = window.LECONS_DATA;
  const sec  = document.getElementById('sec-lecons');
  if(!sec || !Array.isArray(DATA) || !DATA.length) return;

  const MASQUER_CORRIGES = true;           // false = corrigés toujours visibles
  const KEY_LAST = 'lecons.derniere', KEY_FS = 'lecons.taille';

  const sel  = document.getElementById('lc-sel');
  const card = document.getElementById('lc-card');
  const prev = sec.querySelector('.lc-prev');
  const next = sec.querySelector('.lc-next');
  const pick = sec.querySelector('.lc-pick');
  const total = DATA.filter(l => l.n > 0).length;
  let cur = 0, fs = 1.02;

  const store = {
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  };
  const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if(cls) e.className = cls; if(txt!=null) e.textContent = txt; return e; };
  const label = l => l.n ? 'Leçon ' + l.n + ' : ' + l.t : 'Introduction : ' + l.t;

  /* Liste déroulante, groupée par blocs de 7 leçons (chaque bloc se termine par une révision) */
  function buildSelect(){
    sel.innerHTML = '';
    let group = null, groupKey = null;
    DATA.forEach((l, i) => {
      const k = l.n ? Math.floor((l.n - 1) / 7) : -1;
      if(k !== groupKey){
        groupKey = k;
        group = document.createElement('optgroup');
        group.label = k < 0 ? 'Introduction' : 'Leçons ' + (k*7 + 1) + ' à ' + (k*7 + 7);
        sel.appendChild(group);
      }
      const o = document.createElement('option');
      o.value = i; o.textContent = label(l);
      group.appendChild(o);
    });
  }

  /* Enveloppe le corrigé de chaque série d'exercices dans un bloc repliable */
  function foldKeys(body){
    body.querySelectorAll('p').forEach(p => {
      if(p.closest('.lc-key') || !p.textContent.includes('Ключ към упражненията')) return;
      const det = mk('details', 'lc-key');
      det.appendChild(mk('summary', null, 'Voir les corrigés'));
      const inner = mk('div', 'lc-key-body');
      det.appendChild(inner);
      p.replaceWith(det);
      inner.appendChild(p);
    });
  }

  function render(i, scroll){
    if(i < 0 || i >= DATA.length) return;
    cur = i;
    const l = DATA[i];
    card.textContent = '';

    const head = mk('div', 'cdj-head');
    head.append(
      mk('span', 'cdj-testament', l.n ? l.bg : 'Introduction'),
      mk('p', 'cdj-book', l.n ? 'Leçon ' + l.n + ' sur ' + total : 'Avant de commencer'),
      mk('h3', 'cdj-chap ct-title', l.t)
    );
    card.appendChild(head);

    const body = mk('div', 'lc-body');
    body.innerHTML = l.html;               // HTML issu de manuel.md, généré à la construction (données de confiance)
    if(MASQUER_CORRIGES) foldKeys(body);
    card.appendChild(body);

    sel.value = String(i);
    prev.disabled = i <= 0;
    next.disabled = i >= DATA.length - 1;
    const ps = prev.querySelector('small'), ns = next.querySelector('small');
    if(ps) ps.textContent = i > 0 ? label(DATA[i-1]) : '';
    if(ns) ns.textContent = i < DATA.length - 1 ? label(DATA[i+1]) : '';

    store.set(KEY_LAST, DATA[i].id);
    if(scroll) card.scrollIntoView({behavior: reduced() ? 'auto' : 'smooth', block: 'start'});
  }

  function setFs(v){
    fs = Math.min(1.6, Math.max(.85, v));
    sec.style.setProperty('--lc-fs', fs.toFixed(2) + 'rem');
    store.set(KEY_FS, fs);
  }

  sel.addEventListener('change', () => render(+sel.value, true));
  prev.addEventListener('click', () => { if(cur > 0) render(cur - 1, true); });
  next.addEventListener('click', () => { if(cur < DATA.length - 1) render(cur + 1, true); });
  pick.addEventListener('click', () => {
    sel.scrollIntoView({behavior: reduced() ? 'auto' : 'smooth', block: 'center'});
    sel.focus({preventScroll: true});
  });
  sec.querySelector('.lc-fs-up').addEventListener('click',   () => setFs(fs + .08));
  sec.querySelector('.lc-fs-down').addEventListener('click', () => setFs(fs - .08));

  /* Flèches ← → quand la section est affichée */
  document.addEventListener('keydown', e => {
    if(!sec.classList.contains('active')) return;
    if(/INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY/.test(e.target.tagName || '')) return;
    if(e.key === 'ArrowLeft'  && cur > 0)               render(cur - 1, true);
    if(e.key === 'ArrowRight' && cur < DATA.length - 1) render(cur + 1, true);
  });

  /* Démarrage : taille mémorisée, dernière leçon consultée (sinon la première) */
  const savedFs = parseFloat(store.get(KEY_FS));
  setFs(isNaN(savedFs) ? fs : savedFs);
  buildSelect();
  const last = DATA.findIndex(l => l.id === store.get(KEY_LAST));
  render(last >= 0 ? last : 0, false);
})();

/* ================= CONJUGAISON : EXERCICES PERFECTIF vs IMPERFECTIF =================
   Remplit #cj-pane-aspect (onglet « Perfectif vs imperfectif »).
   Dans chaque phrase : {0}, {1} = emplacements où l'on choisit entre 2 formes.
   o = formes [imperfectif/perfectif, ordre du fichier] · a = index de la bonne forme · t = aspect · e = explication */
(function(){
  'use strict';
  const pane = document.getElementById('cj-pane-aspect');
  if(!pane) return;

  const SERIES = [
    {t:"Habitudes, présent et actions ponctuelles (Leçons 1 à 15)", items:[
      {"n":1,"s":"От шест месеца {0} български език в София.","o":[["уча","науча"]],"a":[0],"t":"Imperfectif","e":"Action continue / processus d'apprentissage en cours depuis six mois."},
      {"n":2,"s":"Всеки ден сутрин {0} едно кафе със захар.","o":[["пия","изпия"]],"a":[0],"t":"Imperfectif","e":"Action répétée tous les jours (<em>всеки ден сутрин</em>)."},
      {"n":3,"s":"В осем часа {0} за Бургас с влака.","o":[["ще тръгвам","ще тръгна"]],"a":[1],"t":"Perfectif","e":"Départ ponctuel prévu à une heure précise (<em>в осем часа</em>)."},
      {"n":4,"s":"Всяка неделя {0} на разходка в парка.","o":[["ходя","отида"]],"a":[0],"t":"Imperfectif","e":"Habitude hebdomadaire (<em>всяка неделя</em>)."},
      {"n":5,"s":"Искам да {0} сто евро в банката.","o":[["сменям","сменя"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle et achevée après <em>искам да</em> (changer ces 100 euros)."},
      {"n":6,"s":"В това обменно бюро не {0} комисиона.","o":[["взимат","вземат"]],"a":[0],"t":"Imperfectif","e":"Règle générale / habitude de l'établissement."},
      {"n":7,"s":"Бихте ли му {0}, че {1} пак утре?","o":[["предавали","предали"],["ще се обаждам","ще се обадя"]],"a":[1,1],"t":"Perfectif","e":"Transmission ponctuelle d'un message et appel futur précis demain."},
      {"n":8,"s":"Само му {0}, че {1} в пет часа.","o":[["казвайте","кажете"],["ще пристигам","ще пристигна"]],"a":[1,1],"t":"Perfectif","e":"Impératif d'un message ponctuel et arrivée ponctuelle à cinq heures."},
      {"n":9,"s":"Вървете направо по улицата и след това {0} наляво.","o":[["завивайте","завийте"]],"a":[1],"t":"Perfectif","e":"Impératif d'un changement de direction ponctuel (« tournez à gauche »)."},
      {"n":10,"s":"Утре {0} с банкова карта.","o":[["ще плащам","ще платя"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle de règlement demain."}
    ]},
    {t:"Vie quotidienne, repas et sorties (Leçons 16 à 30)", items:[
      {"n":11,"s":"Всяка вечер {0} с приятели в центъра.","o":[["излизам","изляза"]],"a":[0],"t":"Imperfectif","e":"Habitude quotidienne (<em>всяка вечер</em>)."},
      {"n":12,"s":"Днес искам да {0} нещо бързо на обяд.","o":[["хапвам","хапна"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle et limitée (« manger un petit quelque chose ») après <em>искам да</em>."},
      {"n":13,"s":"Винаги {0} с топъл сандвич и кафе.","o":[["закусвам","закуся"]],"a":[0],"t":"Imperfectif","e":"Habitude marquée par <em>винаги</em> (toujours)."},
      {"n":14,"s":"За десерт {0} крем-карамел.","o":[["ще взимам","ще взема"]],"a":[1],"t":"Perfectif","e":"Choix ponctuel d'un dessert."},
      {"n":15,"s":"Щом {0} сутрин, бързо се мия.","o":[["ставам","стана"]],"a":[1],"t":"Perfectif","e":"Après <em>щом</em> (dès que), le perfectif marque l'accomplissement du lever avant l'action suivante."},
      {"n":16,"s":"След като {0}, излизам от вкъщи.","o":[["закусвам","закуся"]],"a":[1],"t":"Perfectif","e":"Après <em>след като</em> (après que), le perfectif indique que le petit-déjeuner est achevé avant la sortie."},
      {"n":17,"s":"Обикновено всяка неделя {0} по булевард „Витоша“.","o":[["се разхождам","се разходя"]],"a":[0],"t":"Imperfectif","e":"Promenade habituelle du dimanche (<em>обикновено всяка неделя</em>)."},
      {"n":18,"s":"Преди да {0} НДК, влизам в парка.","o":[["стигам","стигна"]],"a":[1],"t":"Perfectif","e":"Point d'arrivée ponctuel après <em>преди да</em>."},
      {"n":19,"s":"Сега отивам в аптеката да {0} витамини и чай.","o":[["купувам","купя"]],"a":[1],"t":"Perfectif","e":"But ponctuel d'achat en pharmacie après <em>да</em>."},
      {"n":20,"s":"Наздраве! Днес аз {0} за срещата!","o":[["черпя","почерпя"]],"a":[0],"t":"Imperfectif","e":"Action en cours / acte social présent (« j'offre la tournée »)."}
    ]},
    {t:"Projets, voyages et situations concrètes (Leçons 31 à 50)", items:[
      {"n":21,"s":"Вчера {0} пиле с ориз и таратор.","o":[["правех","направих"]],"a":[1],"t":"Perfectif — aoriste","e":"Préparation achevée d'un repas hier."},
      {"n":22,"s":"Всяка зима {0} ски в планината.","o":[["карам","покарам"]],"a":[0],"t":"Imperfectif","e":"Pratique habituelle chaque hiver (<em>всяка зима</em>)."},
      {"n":23,"s":"Още не съм {0} новата изложба в галерията.","o":[["виждала","видяла"]],"a":[0],"t":"Imperfectif — parfait","e":"Constat d'expérience globale non encore réalisée jusqu'à présent (<em>още не съм...</em>)."},
      {"n":24,"s":"Да {0} сметката и да тръгваме към гарата!","o":[["плащаме","платим"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle de régler l'addition."},
      {"n":25,"s":"Да не {0} влака за Пловдив!","o":[["изпускаме","изпуснем"]],"a":[1],"t":"Perfectif","e":"Événement ponctuel à éviter (« rater le train »)."},
      {"n":26,"s":"Искам да {0} това препоръчано писмо за Франция.","o":[["изпращам","изпратя"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle d'expédier cette lettre précise."},
      {"n":27,"s":"Когато {0} адреса, елате пак на гишето.","o":[["пишете","напишете"]],"a":[1],"t":"Perfectif","e":"Action achevée d'écriture de l'adresse avant de revenir au guichet."},
      {"n":28,"s":"Преди три месеца {0} работата си.","o":[["сменях","смених"]],"a":[1],"t":"Perfectif — aoriste","e":"Changement ponctuel intervenu il y a trois mois."},
      {"n":29,"s":"Следващата седмица {0} на кафе.","o":[["ще се виждаме","ще се видим"]],"a":[1],"t":"Perfectif","e":"Rencontre ponctuelle prévue la semaine prochaine."},
      {"n":30,"s":"Не забравяй да {0} топли обувки и дебело яке!","o":[["взимаш","вземеш"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle de prendre ces affaires dans sa valise après <em>да</em>."},
      {"n":31,"s":"След малко {0} по един студен сок на бара.","o":[["ще пием","ще изпием"]],"a":[1],"t":"Perfectif","e":"Consommation menée à son terme (« boire chacun un jus »)."},
      {"n":32,"s":"Вчера {0} да отидем на кино и да разгледаме стария град.","o":[["решавахме","решихме"]],"a":[1],"t":"Perfectif — aoriste","e":"Décision ponctuelle prise hier."},
      {"n":33,"s":"Дайте ми един килограм домати и {0} и грозде.","o":[["ще взимам","ще взема"]],"a":[1],"t":"Perfectif","e":"Action ponctuelle d'achat sur le marché."},
      {"n":34,"s":"Мога ли да Ви {0} с нещо в магазина?","o":[["помагам","помогна"]],"a":[1],"t":"Perfectif","e":"Offre d'aide ponctuelle en situation."},
      {"n":35,"s":"Щом {0} в новия апартамент, ще ви поканим на гости!","o":[["се преместваме","се преместим"]],"a":[1],"t":"Perfectif","e":"Déménagement accompli après <em>щом</em>."}
    ]}
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const all = SERIES.flatMap(s => s.items);
  const TOTAL = all.length;
  let choice = {};     // choice[n][k] = index de la forme choisie (0/1) pour le blanc k
  let order = {};      // order[n][k]  = [0,1] ou [1,0] (ordre d'affichage des 2 formes)
  let corrected = false;

  function shuffleOrders(){
    order = {};
    all.forEach(it => { order[it.n] = it.o.map(() => Math.random() < .5 ? [0,1] : [1,0]); });
  }
  function reset(){ choice = {}; corrected = false; shuffleOrders(); }

  function slotHTML(it, k){
    const ord = order[it.n][k], picked = (choice[it.n] || {})[k];
    return '<span class="asp-slot" role="group" aria-label="Choisir la forme du verbe">' +
      ord.map(idx => {
        let cls = 'asp-opt';
        if(!corrected && picked === idx) cls += ' sel';
        if(corrected){
          if(idx === it.a[k]) cls += ' solution';
          if(picked === idx) cls += idx === it.a[k] ? ' correct' : ' incorrect';
        }
        return '<button type="button" class="' + cls + '" data-n="' + it.n + '" data-k="' + k + '" data-idx="' + idx + '"' +
               (corrected ? ' disabled' : '') + ' aria-pressed="' + (picked === idx) + '">' + esc(it.o[k][idx]) + '</button>';
      }).join('') + '</span>';
  }

  function isRight(it){
    const c = choice[it.n] || {};
    return it.a.every((a, k) => c[k] === a);
  }
  function isAnswered(it){
    const c = choice[it.n] || {};
    return it.a.every((a, k) => c[k] === 0 || c[k] === 1);
  }

  function itemHTML(it){
    const sent = esc(it.s).replace(/\{(\d+)\}/g, (m, k) => slotHTML(it, +k));
    let fb = '';
    if(corrected){
      const good = isRight(it), answered = isAnswered(it);
      const sol = it.a.map((a, k) => '<b>' + esc(it.o[k][a]) + '</b>').join(' / ');
      const verdict = good ? '✔ Correct' : (answered ? '✘ Incorrect' : '— Non répondu');
      fb = '<div class="cj-fb' + (good ? '' : ' ko') + '"><div class="verdict">' + verdict + '</div>' +
           '<div class="ans">' + sol + ' <small>(' + esc(it.t) + ')</small></div>' +
           '<div class="why">' + it.e + '</div></div>';
    }
    return '<div class="asp-item"><div class="asp-sent"><span class="asp-n">' + it.n + '.</span> ' + sent + '</div>' + fb + '</div>';
  }

  function render(){
    const nAns = all.filter(isAnswered).length;
    let h = '<div class="cj-card asp-recap"><h3>Rappel rapide</h3>' +
      '<p><b>Imperfectif</b> <small>(несвършен вид)</small> : action en cours, habituelle ou répétée (<em>всеки ден, често, винаги, обикновено, всяка неделя</em>), activité envisagée sans limite de fin.</p>' +
      '<p><b>Perfectif</b> <small>(свършен вид)</small> : action ponctuelle, unique, achevée ou menée à son terme (notamment après <em>ще</em> au futur, après <em>да</em>, à l\'impératif d\'un acte ponctuel, ou après <em>щом, като, след като, преди да</em>).</p></div>' +
      '<p class="lead asp-lead">Pour chaque phrase, choisissez la forme verbale correcte (imperfectif ou perfectif). Le corrigé s\'affiche à la fin.</p>';

    SERIES.forEach((s, i) => {
      h += '<div class="cj-card"><h3>Série ' + (i + 1) + ' : ' + esc(s.t) + '</h3>' + s.items.map(itemHTML).join('') + '</div>';
    });

    if(!corrected){
      h += '<div class="cj-actions asp-actions"><button type="button" class="action primary" id="asp-correct">Corrigé</button>' +
           '<button type="button" class="action ghost" id="asp-reset">Effacer mes réponses</button>' +
           '<span class="asp-count" id="asp-count">' + nAns + ' / ' + TOTAL + ' phrases répondues</span></div>';
    } else {
      const score = all.filter(isRight).length;
      h += '<div class="cj-card asp-score" id="asp-score"><h3>Résultat : ' + score + ' / ' + TOTAL + '</h3>' +
           '<p>' + (score === TOTAL ? 'Sans faute, bravo !' : 'Relisez les explications ci-dessus, puis recommencez pour vous entraîner.') + '</p>' +
           '<div class="cj-actions"><button type="button" class="action primary" id="asp-reset">Recommencer</button></div></div>';
    }
    pane.innerHTML = h;
  }

  pane.addEventListener('click', e => {
    const opt = e.target.closest('.asp-opt');
    if(opt && !corrected){
      const n = opt.dataset.n, k = +opt.dataset.k, idx = +opt.dataset.idx;
      choice[n] = choice[n] || {};
      choice[n][k] = choice[n][k] === idx ? undefined : idx;   // un 2e clic annule le choix
      opt.parentNode.querySelectorAll('.asp-opt').forEach(b => {
        const on = choice[n][k] === +b.dataset.idx;
        b.classList.toggle('sel', on);
        b.setAttribute('aria-pressed', on);
      });
      const c = document.getElementById('asp-count');
      if(c) c.textContent = all.filter(isAnswered).length + ' / ' + TOTAL + ' phrases répondues';
      return;
    }
    if(e.target.closest('#asp-correct')){
      corrected = true; render();
      const sc = document.getElementById('asp-score');
      if(sc) sc.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center'});
      return;
    }
    if(e.target.closest('#asp-reset')){
      reset(); render();
      pane.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    }
  });

  reset(); render();
})();