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

/* ---------------- VOCAB LISTS ---------------- */
const vocabChips = document.getElementById("vocab-chips");
const vocabList = document.getElementById("vocab-list");
let currentVocabCat = Object.keys(VOCAB)[0];

function renderVocabChips(){
  vocabChips.innerHTML = "";
  Object.entries(VOCAB).forEach(([key, cat])=>{
    const chip = document.createElement("button");
    chip.className = "chip" + (key===currentVocabCat ? " active":"");
    chip.textContent = cat.label;
    chip.addEventListener("click", ()=>{ currentVocabCat = key; renderVocabChips(); renderVocabList(); });
    vocabChips.appendChild(chip);
  });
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
  fcChips.innerHTML = "";
  Object.entries(VOCAB).forEach(([key, cat])=>{
    const chip = document.createElement("button");
    chip.className = "chip" + (key===fcCat ? " active":"");
    chip.textContent = cat.label;
    chip.addEventListener("click", ()=>{ fcCat = key; fcReset(); renderFcChips(); renderFlashcard(); });
    fcChips.appendChild(chip);
  });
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
  quizChips.innerHTML = "";

  const weakChip = document.createElement("button");
  weakChip.type = "button";
  weakChip.className = "chip weak" + (quizCat===WEAK_KEY ? " active":"");
  weakChip.textContent = " Points faibles";
  weakChip.addEventListener("click", ()=>{ quizCat = WEAK_KEY; renderQuizChips(); startQuiz(); });
  quizChips.appendChild(weakChip);

  Object.entries(VOCAB).forEach(([key, cat])=>{
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (key===quizCat ? " active":"");
    chip.textContent = cat.label;
    chip.addEventListener("click", ()=>{ quizCat = key; renderQuizChips(); startQuiz(); });
    quizChips.appendChild(chip);
  });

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
  const paneF = $("cj-pane-fiches"), paneT = $("cj-pane-train");
  function showTab(name){
    document.querySelectorAll(".cj-tab").forEach(b=>b.classList.toggle("active", b.dataset.cj===name));
    paneF.style.display = name==="fiches" ? "block" : "none";
    paneT.style.display = name==="train" ? "block" : "none";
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
(function(){
  const toc = document.querySelector("#sec-cuisine .cu-toc");
  if(!toc) return;
  toc.addEventListener("click", e=>{
    const a = e.target.closest("a[href^='#cu-']"); if(!a) return;
    e.preventDefault();
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if(t) t.scrollIntoView({behavior:"smooth", block:"start"});
  });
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
window.LECONS_DATA = [{"id":"intro","n":0,"bg":"","t":"Guide de prononciation et alphabet","k":"Introduction : Guide de prononciation et alphabet","html":"<h3>L'alphabet cyrillique bulgare (Българската азбука)</h3>\n<p>Le bulgare s'écrit au moyen de l'alphabet cyrillique, qui compte 30 lettres. La correspondance entre les lettres et les sons est très régulière.</p>\n<div class=\"tbl-scroll\"><table class=\"gtable\">\n<thead>\n<tr>\n<th style=\"text-align:left\">Majuscule</th>\n<th style=\"text-align:left\">Minuscule</th>\n<th style=\"text-align:left\">Nom / Valeur phonétique</th>\n<th style=\"text-align:left\">Exemple bulgare</th>\n<th style=\"text-align:left\">Traduction</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\"><strong>А</strong></td>\n<td style=\"text-align:left\"><strong>а</strong></td>\n<td style=\"text-align:left\">[a] comme dans <em>papa</em></td>\n<td style=\"text-align:left\">мама</td>\n<td style=\"text-align:left\">maman</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Б</strong></td>\n<td style=\"text-align:left\"><strong>б</strong></td>\n<td style=\"text-align:left\">[b] comme dans <em>bébé</em></td>\n<td style=\"text-align:left\">баба</td>\n<td style=\"text-align:left\">grand-mère</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>В</strong></td>\n<td style=\"text-align:left\"><strong>в</strong></td>\n<td style=\"text-align:left\">[v] comme dans <em>vélo</em></td>\n<td style=\"text-align:left\">вода</td>\n<td style=\"text-align:left\">eau</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Г</strong></td>\n<td style=\"text-align:left\"><strong>г</strong></td>\n<td style=\"text-align:left\">[g] dur comme dans <em>gare</em></td>\n<td style=\"text-align:left\">град</td>\n<td style=\"text-align:left\">ville</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Д</strong></td>\n<td style=\"text-align:left\"><strong>д</strong></td>\n<td style=\"text-align:left\">[d] comme dans <em>date</em></td>\n<td style=\"text-align:left\">ден</td>\n<td style=\"text-align:left\">jour</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Е</strong></td>\n<td style=\"text-align:left\"><strong>е</strong></td>\n<td style=\"text-align:left\">[è] ouvert comme dans <em>belle</em></td>\n<td style=\"text-align:left\">небе</td>\n<td style=\"text-align:left\">ciel</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ж</strong></td>\n<td style=\"text-align:left\"><strong>ж</strong></td>\n<td style=\"text-align:left\">[j] comme dans <em>journal</em></td>\n<td style=\"text-align:left\">жена</td>\n<td style=\"text-align:left\">femme</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>З</strong></td>\n<td style=\"text-align:left\"><strong>з</strong></td>\n<td style=\"text-align:left\">[z] comme dans <em>zéro</em></td>\n<td style=\"text-align:left\">зима</td>\n<td style=\"text-align:left\">hiver</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>И</strong></td>\n<td style=\"text-align:left\"><strong>и</strong></td>\n<td style=\"text-align:left\">[i] comme dans <em>midi</em></td>\n<td style=\"text-align:left\">име</td>\n<td style=\"text-align:left\">prénom</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Й</strong></td>\n<td style=\"text-align:left\"><strong>й</strong></td>\n<td style=\"text-align:left\">[y] semi-voyelle comme dans <em>yoga</em></td>\n<td style=\"text-align:left\">майка</td>\n<td style=\"text-align:left\">mère</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>К</strong></td>\n<td style=\"text-align:left\"><strong>к</strong></td>\n<td style=\"text-align:left\">[k] comme dans <em>kilo</em></td>\n<td style=\"text-align:left\">кафе</td>\n<td style=\"text-align:left\">café</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Л</strong></td>\n<td style=\"text-align:left\"><strong>л</strong></td>\n<td style=\"text-align:left\">[l] dur (devant а, о, у, ъ) ou mou (devant е, и, ю, я)</td>\n<td style=\"text-align:left\">лампа / лимон</td>\n<td style=\"text-align:left\">lampe / citron</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>М</strong></td>\n<td style=\"text-align:left\"><strong>м</strong></td>\n<td style=\"text-align:left\">[m] comme dans <em>mer</em></td>\n<td style=\"text-align:left\">море</td>\n<td style=\"text-align:left\">mer</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Н</strong></td>\n<td style=\"text-align:left\"><strong>н</strong></td>\n<td style=\"text-align:left\">[n] comme dans <em>nord</em></td>\n<td style=\"text-align:left\">нощ</td>\n<td style=\"text-align:left\">nuit</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>О</strong></td>\n<td style=\"text-align:left\"><strong>о</strong></td>\n<td style=\"text-align:left\">[o] ouvert comme dans <em>porte</em></td>\n<td style=\"text-align:left\">око</td>\n<td style=\"text-align:left\">œil</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>П</strong></td>\n<td style=\"text-align:left\"><strong>п</strong></td>\n<td style=\"text-align:left\">[p] comme dans <em>père</em></td>\n<td style=\"text-align:left\">път</td>\n<td style=\"text-align:left\">route / chemin</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Р</strong></td>\n<td style=\"text-align:left\"><strong>р</strong></td>\n<td style=\"text-align:left\">[r] roulé (avec la pointe de la langue)</td>\n<td style=\"text-align:left\">ръка</td>\n<td style=\"text-align:left\">main / bras</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>С</strong></td>\n<td style=\"text-align:left\"><strong>с</strong></td>\n<td style=\"text-align:left\">[s] dur comme dans <em>soleil</em></td>\n<td style=\"text-align:left\">слънце</td>\n<td style=\"text-align:left\">soleil</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Т</strong></td>\n<td style=\"text-align:left\"><strong>т</strong></td>\n<td style=\"text-align:left\">[t] comme dans <em>table</em></td>\n<td style=\"text-align:left\">татко</td>\n<td style=\"text-align:left\">papa</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>У</strong></td>\n<td style=\"text-align:left\"><strong>у</strong></td>\n<td style=\"text-align:left\">[ou] comme dans <em>loup</em></td>\n<td style=\"text-align:left\">улица</td>\n<td style=\"text-align:left\">rue</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ф</strong></td>\n<td style=\"text-align:left\"><strong>ф</strong></td>\n<td style=\"text-align:left\">[f] comme dans <em>fleur</em></td>\n<td style=\"text-align:left\">филм</td>\n<td style=\"text-align:left\">film</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Х</strong></td>\n<td style=\"text-align:left\"><strong>х</strong></td>\n<td style=\"text-align:left\">[h] aspiré guttural (comme la <em>jota</em> espagnole)</td>\n<td style=\"text-align:left\">хляб</td>\n<td style=\"text-align:left\">pain</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ц</strong></td>\n<td style=\"text-align:left\"><strong>ц</strong></td>\n<td style=\"text-align:left\">[ts] comme dans <em>tsar</em></td>\n<td style=\"text-align:left\">цвете</td>\n<td style=\"text-align:left\">fleur</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ч</strong></td>\n<td style=\"text-align:left\"><strong>ч</strong></td>\n<td style=\"text-align:left\">[tch] comme dans <em>tchèque</em></td>\n<td style=\"text-align:left\">час</td>\n<td style=\"text-align:left\">heure</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ш</strong></td>\n<td style=\"text-align:left\"><strong>ш</strong></td>\n<td style=\"text-align:left\">[ch] comme dans <em>chat</em></td>\n<td style=\"text-align:left\">шапка</td>\n<td style=\"text-align:left\">chapeau</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Щ</strong></td>\n<td style=\"text-align:left\"><strong>щ</strong></td>\n<td style=\"text-align:left\">[cht] (combinaison de ш + т)</td>\n<td style=\"text-align:left\">щастие</td>\n<td style=\"text-align:left\">bonheur</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ъ</strong></td>\n<td style=\"text-align:left\"><strong>ъ</strong></td>\n<td style=\"text-align:left\">[ə] voyelle neutre centrale (proche du <em>e</em> muet français)</td>\n<td style=\"text-align:left\">българин</td>\n<td style=\"text-align:left\">Bulgare</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ь</strong></td>\n<td style=\"text-align:left\"><strong>ь</strong></td>\n<td style=\"text-align:left\">signe mou (mouille la consonne précédente devant <em>о</em>)</td>\n<td style=\"text-align:left\">актьор</td>\n<td style=\"text-align:left\">acteur</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Ю</strong></td>\n<td style=\"text-align:left\"><strong>ю</strong></td>\n<td style=\"text-align:left\">[you] comme dans <em>yaourt</em> (ou [u] après consonne)</td>\n<td style=\"text-align:left\">юг</td>\n<td style=\"text-align:left\">sud</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>Я</strong></td>\n<td style=\"text-align:left\"><strong>я</strong></td>\n<td style=\"text-align:left\">[ya] comme dans <em>yak</em> (ou [a] mouillé après consonne)</td>\n<td style=\"text-align:left\">ябълка</td>\n<td style=\"text-align:left\">pomme</td>\n</tr>\n</tbody>\n</table></div>\n<h3>Règles essentielles de prononciation</h3>\n<ol>\n<li><strong>L'accent tonique :</strong> L'accent tonique en bulgare est dynamique et libre (il peut tomber sur n'importe quelle syllabe selon le mot). La syllabe accentuée est prononcée avec plus d'intensité.</li>\n<li><strong>La réduction des voyelles non accentuées :</strong> Lorsqu'elles ne portent pas l'accent tonique, les voyelles <strong>а</strong>, <strong>о</strong>, <strong>е</strong> s'affaiblissent :\n<ul>\n<li><strong>а</strong> non accentué tend vers <strong>ъ</strong> : <em>баща</em> [bəchtá] (père).</li>\n<li><strong>о</strong> non accentué tend vers <strong>у</strong> : <em>добре</em> [doubré] (bien).</li>\n<li><strong>е</strong> non accentué tend vers <strong>и</strong> : <em>зелен</em> [zilén] (vert).</li>\n</ul>\n</li>\n<li><strong>L'assourdissement des consonnes en fin de mot :</strong> En position finale, les consonnes sonores se prononcent comme leurs correspondantes sourdes :\n<ul>\n<li><strong>б</strong> → [p] (<em>хляб</em> [hlyap] - pain)</li>\n<li><strong>в</strong> → [f] (<em>хубав</em> [houbaf] - beau)</li>\n<li><strong>г</strong> → [k] (<em>сняг</em> [snyak] - neige)</li>\n<li><strong>д</strong> → [t] (<em>град</em> [grat] - ville)</li>\n<li><strong>ж</strong> → [ch] (<em>мъж</em> [məch] - homme / mari)</li>\n<li><strong>з</strong> → [s] (<em>аз</em> [as] - je)</li>\n</ul>\n</li>\n</ol>\n"},{"id":"lecon-01","n":1,"bg":"ПЪРВИ УРОК","t":"Premiers contacts","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Здравейте! Аз съм Иван. А вие кой сте?</strong><br />\n— Bonjour ! Je suis Ivan. Et vous, qui êtes-vous ? <em>(Litt. : Bonjour ! Moi suis Ivan. Et vous qui êtes ?)</em></p>\n<p><strong>— Здравейте, Иван! Аз съм Пиер. Приятно ми е!</strong><br />\n— Bonjour, Ivan ! Je suis Pierre. Enchanté ! <em>(Litt. : Bonjour, Ivan ! Moi suis Pierre. Agréable à-moi est !)</em></p>\n<p><strong>— И на мен ми е приятно! Как сте, Пиер?</strong><br />\n— Moi aussi, je suis enchanté ! Comment allez-vous, Pierre ? <em>(Litt. : Et à moi à-moi est agréable ! Comment êtes, Pierre ?)</em></p>\n<p><strong>— Благодаря, много добре. А вие как сте?</strong><br />\n— Merci, très bien. Et vous, comment allez-vous ? <em>(Litt. : Merci, très bien. Et vous comment êtes ?)</em></p>\n<p><strong>— И аз съм добре, благодаря.</strong><br />\n— Moi aussi je vais bien, merci. <em>(Litt. : Et moi suis bien, merci.)</em></p>\n<p><strong>— Довиждане, Иван!</strong><br />\n— Au revoir, Ivan !</p>\n<p><strong>— Довиждане! До скоро!</strong><br />\n— Au revoir ! À bientôt ! <em>(Litt. : Au revoir ! Jusqu'à bientôt !)</em></p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les pronoms personnels sujets :</strong></p>\n<ul>\n<li><strong>аз</strong> : je</li>\n<li><strong>ти</strong> : tu</li>\n<li><strong>той</strong> : il</li>\n<li><strong>тя</strong> : elle</li>\n<li><strong>то</strong> : il / elle (neutre)</li>\n<li><strong>ние</strong> : nous</li>\n<li><strong>вие</strong> : vous (pluriel et forme de politesse <strong>Вие</strong>)</li>\n<li><strong>те</strong> : ils / elles</li>\n</ul>\n</li>\n<li>\n<p><strong>Le verbe <em>съм</em> (être) au présent :</strong><br />\nEn bulgare, il n'y a pas d'infinitif ; les verbes sont cités à la 1re personne du singulier du présent. Le pronom sujet est souvent omis car la terminaison indique la personne, sauf si l'on veut insister.</p>\n<ul>\n<li>(аз) <strong>съм</strong> — je suis</li>\n<li>(ти) <strong>си</strong> — tu es</li>\n<li>(той, тя, то) <strong>е</strong> — il, elle est</li>\n<li>(ние) <strong>сме</strong> — nous sommes</li>\n<li>(вие) <strong>сте</strong> — vous êtes</li>\n<li>(те) <strong>са</strong> — ils, elles sont</li>\n</ul>\n<p><em>Note syntaxique :</em> Le verbe <em>съм</em> au présent est un mot atone (enclitique) : il ne peut jamais commencer une phrase. On dit : <em>Аз съм Пиер</em> ou <em>Пиер съм</em>, mais jamais <em>Съм Пиер</em>.</p>\n</li>\n<li>\n<p><strong>Les mots interrogatifs :</strong></p>\n<ul>\n<li><strong>кой?</strong> (masculin) / <strong>коя?</strong> (féminin) / <strong>кое?</strong> (neutre) / <strong>кои?</strong> (pluriel) : qui ?</li>\n<li><strong>как?</strong> : comment ?</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>En Bulgarie, <strong>Здравейте!</strong> (<em>Zdraveyte</em>) est la salutation passe-partout (équivalent de « Bonjour » ou « Salut » au pluriel / vouvoiement). Entre amis ou avec des enfants, on utilise <strong>Здравей!</strong> (<em>Zdravey</em>) ou familièrement <strong>Здрасти!</strong> (<em>Zdrasti</em>). Selon le moment de la journée, on emploie également <strong>Добро утро!</strong> (Bonjour, le matin), <strong>Добър ден!</strong> (Bonjour, la journée) et <strong>Добър вечер!</strong> (Bonsoir).</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec la forme correcte du verbe <em>съм</em> (être).</strong></p>\n<ol>\n<li>Аз _____ Мария.</li>\n<li>Ти _____ от София.</li>\n<li>Той _____ Иван.</li>\n<li>Ние _____ добре.</li>\n<li>Вие _____ Пиер.</li>\n<li>Те _____ тук (ici).</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>Bonjour ! Je suis Marie.</li>\n<li>Comment allez-vous ?</li>\n<li>Très bien, merci. Et vous ?</li>\n<li>Enchanté ! Au revoir !</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. съм | 2. си | 3. е | 4. сме | 5. сте | 6. са.<br />\n<em>Ex. 2 :</em> 1. Здравейте! Аз съм Мария. | 2. Как сте? | 3. Много добре, благодаря. А вие? | 4. Приятно ми е! Довиждане!</p>\n"},{"id":"lecon-02","n":2,"bg":"ВТОРИ УРОК","t":"À la terrasse d'un café","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Заповядайте!</strong><br />\n— Bonjour ! Je vous en prie (asseyez-vous / que désirez-vous) !</p>\n<p><strong>— Добър ден! Едно кафе и една минерална вода, моля.</strong><br />\n— Bonjour ! Un café et une eau minérale, s'il vous plaît.</p>\n<p><strong>— Добре. А за вас?</strong><br />\n— Très bien. Et pour vous ?</p>\n<p><strong>— За мен един чай с лимон, моля.</strong><br />\n— Pour moi un thé au citron, s'il vous plaît. <em>(Litt. : Pour moi un thé avec citron, s'il vous plaît.)</em></p>\n<p><strong>— Кафето със захар ли е?</strong><br />\n— Le café est-il avec du sucre ? <em>(Litt. : Le-café avec sucre est-ce-que est ?)</em></p>\n<p><strong>— Да, с малко захар. А водата студена ли е?</strong><br />\n— Oui, avec un peu de sucre. Et l'eau est-elle fraîche ? <em>(Litt. : Oui, avec peu sucre. Et l'eau froide est-ce-que est ?)</em></p>\n<p><strong>— Да, много е студена. Заповядайте!</strong><br />\n— Oui, elle est très fraîche. Voilà (je vous en prie) !</p>\n<p><strong>— Благодаря много!</strong><br />\n— Merci beaucoup !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le genre des noms en bulgare :</strong><br />\nIl existe trois genres grammaticaux, reconnaissables dans la grande majorité des cas à la terminaison du mot :</p>\n<ul>\n<li><strong>Masculin :</strong> se termine généralement par une consonne (<em>чай</em> - thé, <em>лимон</em> - citron, <em>ден</em> - jour).</li>\n<li><strong>Féminin :</strong> se termine généralement par <strong>-а</strong> ou <strong>-я</strong> (<em>вода</em> - eau, <em>захар</em> - sucre [exception féminine en consonne], <em>жена</em> - femme).</li>\n<li><strong>Neutre :</strong> se termine généralement par <strong>-о</strong> ou <strong>-е</strong> (<em>кафе</em> - café, <em>мляко</em> - lait, <em>вино</em> - vin).</li>\n</ul>\n</li>\n<li>\n<p><strong>L'article indéfini / le chiffre « un » :</strong><br />\nIl n'y a pas d'article indéfini proprement dit en bulgare. Pour préciser l'unité, on utilise le numéral <em>un</em>, qui s'accorde en genre :</p>\n<ul>\n<li><strong>един</strong> (masculin) : <em>един чай</em> (un thé)</li>\n<li><strong>една</strong> (féminin) : <em>една вода</em> (une eau)</li>\n<li><strong>едно</strong> (neutre) : <em>едно кафе</em> (un café)</li>\n</ul>\n</li>\n<li>\n<p><strong>Les nombres de 1 à 10 :</strong><br />\n1 : <strong>един / една / едно</strong> | 2 : <strong>два</strong> (masc.) / <strong>две</strong> (fém., neutre) | 3 : <strong>три</strong> | 4 : <strong>четири</strong> | 5 : <strong>пет</strong> | 6 : <strong>шест</strong> | 7 : <strong>седем</strong> | 8 : <strong>осем</strong> | 9 : <strong>девет</strong> | 10 : <strong>десет</strong>.</p>\n</li>\n<li>\n<p><strong>La particule interrogative <em>ли</em> :</strong><br />\nPour poser une question fermée (réponse par oui ou non), on utilise la particule <strong>ли</strong> placée juste après le mot sur lequel porte la question :</p>\n<ul>\n<li><em>Водата студена <strong>ли</strong> е?</em> — L'eau est-elle fraîche ?</li>\n<li><em>Кафето със захар <strong>ли</strong> е?</em> — Le café est-il sucré ?</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Le mot <strong>Заповядайте!</strong> (<em>Zapovyadayte</em>, littéralement « Ordonnez ! ») est l'une des expressions les plus fréquentes en Bulgarie. On l'utilise aussi bien pour inviter quelqu'un à entrer ou s'asseoir, que pour tendre un objet ou servir un client (au sens de « Voilà », « Je vous en prie »).</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez <em>един</em>, <em>една</em> ou <em>едно</em> devant les noms suivants.</strong></p>\n<ol>\n<li>_____ бира (bière - fém.)</li>\n<li>_____ сок (jus - masc.)</li>\n<li>_____ мляко (lait - neutre)</li>\n<li>_____ салата (salade - fém.)</li>\n<li>_____ сандвич (sandwich - masc.)</li>\n</ol>\n<p><strong>Упражнение 2 : Transformez les phrases affirmatives en questions à l'aide de <em>ли</em>.</strong></p>\n<ol>\n<li>Чаят е топъл (Le thé est chaud). → ________________________?</li>\n<li>Водата е минерална (L'eau est minérale). → ________________________?</li>\n<li>Кафето е добро (Le café est bon). → ________________________?</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. една бира | 2. един сок | 3. едно мляко | 4. една салата | 5. един сандвич.<br />\n<em>Ex. 2 :</em> 1. Чаят топъл ли е? (ou Топъл ли е чаят?) | 2. Водата минерална ли е? | 3. Кафето добро ли е?</p>\n"},{"id":"lecon-03","n":3,"bg":"ТРЕТИ УРОК","t":"D'où venez-vous ?","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Извинете, вие българин ли сте?</strong><br />\n— Excusez-moi, êtes-vous bulgare ? <em>(Litt. : Excusez, vous Bulgare est-ce-que êtes ?)</em></p>\n<p><strong>— Не, не съм българин. Французин съм. От Париж съм.</strong><br />\n— Non, je ne suis pas bulgare. Je suis français. Je suis de Paris.</p>\n<p><strong>— О, от Франция! Но вие говорите много добре български!</strong><br />\n— Oh, de France ! Mais vous parlez très bien bulgare !</p>\n<p><strong>— Благодаря, но говоря само малко български. А вие откъде сте?</strong><br />\n— Merci, mais je parle seulement un peu bulgare. Et vous, d'où êtes-vous ?</p>\n<p><strong>— Аз съм българка. От София съм, но живея в Пловдив.</strong><br />\n— Je suis bulgare (fém.). Je suis de Sofia, mais j'habite à Plovdiv.</p>\n<p><strong>— А говорите ли френски?</strong><br />\n— Et parlez-vous français ? <em>(Litt. : Et parlez est-ce-que français ?)</em></p>\n<p><strong>— Не, за съжаление не говоря френски. Говоря само български и английски.</strong><br />\n— Non, malheureusement je ne parle pas français. Je parle seulement bulgare et anglais.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>La négation avec <em>не</em> :</strong><br />\nPour former une phrase négative, on place la particule <strong>не</strong> directement devant le verbe :</p>\n<ul>\n<li><em>Аз <strong>не</strong> съм българин.</em> — Je ne suis pas bulgare.</li>\n<li><em><strong>Не</strong> говоря френски.</em> — Je ne parle pas français.<br />\n<em>Note phonétique :</em> La particule <em>не</em> ne porte pas d'accent, mais elle attire l'accent du verbe <em>съм</em> (<em>не́ съм</em>).</li>\n</ul>\n</li>\n<li>\n<p><strong>Le présent des verbes en -я / -а (2e conjugaison : <em>говоря</em> - parler) :</strong></p>\n<ul>\n<li>(аз) <strong>говоря</strong> — je parle</li>\n<li>(ти) <strong>говориш</strong> — tu parles</li>\n<li>(той, тя, то) <strong>говори</strong> — il, elle parle</li>\n<li>(ние) <strong>говорим</strong> — nous parlons</li>\n<li>(вие) <strong>говорите</strong> — vous parlez</li>\n<li>(те) <strong>говорят</strong> — ils, elles parlent</li>\n</ul>\n</li>\n<li>\n<p><strong>Les nationalités et les langues :</strong></p>\n<ul>\n<li><em>българин</em> (un Bulgare) / <em>българка</em> (une Bulgare) / <em>български</em> (la langue bulgare)</li>\n<li><em>французин</em> (un Français) / <em>французойка</em> (une Française) / <em>френски</em> (la langue française)</li>\n<li><em>англичанин</em> (un Anglais) / <em>англичанка</em> (une Anglaise) / <em>английски</em> (la langue anglaise)<br />\n<em>(Les noms de langues ne prennent jamais de majuscule en bulgare.)</em></li>\n</ul>\n</li>\n<li>\n<p><strong>Les prépositions <em>от</em> (de - provenance) et <em>в</em> (à / dans - lieu) :</strong></p>\n<ul>\n<li><em>От Париж съм.</em> — Je suis de Paris.</li>\n<li><em>Живея в София.</em> — J'habite à Sofia. (Devant un mot commençant par <em>в</em> ou <em>ф</em>, la préposition <em>в</em> devient <strong>във</strong> : <em>във Франция</em> - en France, <em>във Варна</em> - à Varna).</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>София</strong> (Sofia), la capitale de la Bulgarie, est l'une des plus anciennes villes d'Europe (fondée par les Thraces sous le nom de <em>Serdica</em>). Sa devise est <em>« Расте, но не старее »</em> (« Elle grandit, mais ne vieillit pas »). <strong>Пловдив</strong> (Plovdiv), deuxième ville du pays, est célèbre pour sa vieille ville de la Renaissance bulgare et son théâtre antique romain.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Conjuguez le verbe <em>говоря</em> (parler) ou <em>живея</em> (habiter : живея, живееш, живее, живеем, живеете, живеят) au présent.</strong></p>\n<ol>\n<li>Аз _____ (живея) във Франция.</li>\n<li>Вие _____ (говоря) ли английски?</li>\n<li>Тя не _____ (говоря) френски.</li>\n<li>Ние _____ (живея) в София.</li>\n<li>Те _____ (говоря) български.</li>\n</ol>\n<p><strong>Упражнение 2 : Répondez négativement aux questions suivantes.</strong></p>\n<ol>\n<li>Вие от България ли сте? → Не, ____________________.</li>\n<li>Говорите ли руски (russe)? → Не, ____________________.</li>\n<li>Той французин ли е? → Не, ____________________.</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. живея | 2. говорите | 3. говори | 4. живеем | 5. говорят.<br />\n<em>Ex. 2 :</em> 1. Не, не съм от България. | 2. Не, не говоря руски. | 3. Не, той не е французин.</p>\n"},{"id":"lecon-04","n":4,"bg":"ЧЕТВЪРТИ УРОК","t":"Dans la rue","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Извинете, господине, къде е пощата, моля?</strong><br />\n— Excusez-moi, monsieur, où est la poste, s'il vous plaît ?</p>\n<p><strong>— Пощата е много близо. Вървете направо по тази улица.</strong><br />\n— La poste est très proche. Allez tout droit dans cette rue.</p>\n<p><strong>— Направо до светофара ли?</strong><br />\n— Tout droit jusqu'au feu tricolore ?</p>\n<p><strong>— Да, до светофара, и след това завийте наляво.</strong><br />\n— Oui, jusqu'au feu tricolore, et ensuite tournez à gauche.</p>\n<p><strong>— А банката там ли е?</strong><br />\n— Et la banque est-elle là-bas ?</p>\n<p><strong>— Не, банката не е наляво. Тя е надясно, срещу хотела.</strong><br />\n— Non, la banque n'est pas à gauche. Elle est à droite, en face de l'hôtel.</p>\n<p><strong>— Много ви благодаря!</strong><br />\n— Je vous remercie beaucoup ! <em>(Litt. : Beaucoup à-vous remercie !)</em></p>\n<p><strong>— Моля, няма защо!</strong><br />\n— Je vous en prie, il n'y a pas de quoi !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'article défini postposé (première approche) :</strong><br />\nEn bulgare, il n'y a pas d'article défini placé devant le nom (<em>le, la, les</em>). L'article défini est une <strong>terminaison soudée à la fin du nom</strong> :</p>\n<ul>\n<li><strong>Féminin :</strong> on ajoute <strong>-та</strong> à la fin du mot :\n<ul>\n<li><em>поща</em> (poste) → <em>поща<strong>та</strong></em> (la poste)</li>\n<li><em>банка</em> (banque) → <em>банка<strong>та</strong></em> (la banque)</li>\n<li><em>улица</em> (rue) → <em>улица<strong>та</strong></em> (la rue)</li>\n</ul>\n</li>\n<li><strong>Neutre :</strong> on ajoute <strong>-то</strong> à la fin du mot :\n<ul>\n<li><em>кафе</em> (café) → <em>кафе<strong>то</strong></em> (le café)</li>\n<li><em>място</em> (place / lieu) → <em>място<strong>то</strong></em> (la place / le lieu)</li>\n</ul>\n</li>\n<li><strong>Masculin :</strong> on ajoute <strong>-ът</strong> (lorsque le nom est sujet de la phrase) ou <strong>-а</strong> (dans tous les autres cas, notamment après une préposition ou comme complément) :\n<ul>\n<li><em>хотел</em> (hôtel) → <em>хотел<strong>ът</strong></em> (sujet) / <em>срещу хотел<strong>а</strong></em> (en face de l'hôtel)</li>\n<li><em>светофар</em> (feu tricolore) → <em>светофар<strong>ът</strong></em> (sujet) / <em>до светофар<strong>а</strong></em> (jusqu'au feu)</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Indiquer une direction :</strong></p>\n<ul>\n<li><strong>направо</strong> : tout droit</li>\n<li><strong>наляво</strong> : à gauche</li>\n<li><strong>надясно</strong> : à droite</li>\n<li><strong>близо (до)</strong> : près (de)</li>\n<li><strong>далече (от)</strong> : loin (de)</li>\n<li><strong>срещу</strong> : en face de</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Attention au langage corporel en Bulgarie ! Pour dire <strong>« oui »</strong> (<em>да</em>), les Bulgares hochent la tête horizontalement (de gauche à droite, un mouvement qui signifie « non » en France). À l'inverse, pour dire <strong>« non »</strong> (<em>не</em>), ils font un léger mouvement vertical de la tête vers le haut accompagné d'un petit claquement de langue. En cas de doute, fiez-vous toujours aux mots <em>да</em> et <em>не</em> !</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Ajoutez l'article défini correct (-ът / -а, -та, -то) aux noms suivants.</strong></p>\n<ol>\n<li>гара (gare - fém.) → __________</li>\n<li>ресторант (restaurant - masc., sujet) → __________</li>\n<li>кино (cinéma - neutre) → __________</li>\n<li>музей (musée - masc., après préposition : <em>до...</em>) → до __________</li>\n<li>аптека (pharmacie - fém.) → __________</li>\n</ol>\n<p><strong>Упражнение 2 : Complétez le dialogue avec les mots suivants : <em>къде, направо, срещу, близо, наляво</em>.</strong><br />\n— Извинете, ________ е гарата?<br />\n— Гарата е ________. Вървете ________ и след това завийте ________. Тя е ________ парка.</p>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. гарата | 2. ресторантът | 3. киното | 4. до музея <em>(les mots masculins en -й prennent -ят / -я)</em> | 5. аптеката.<br />\n<em>Ex. 2 :</em> къде / близо / направо / наляво / срещу.</p>\n"},{"id":"lecon-05","n":5,"bg":"ПЕТИ УРОК","t":"Quelle heure est-il ?","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Извинете, колко е часът?</strong><br />\n— Excusez-moi, quelle heure est-il ? <em>(Litt. : Excusez, combien est l'heure ?)</em></p>\n<p><strong>— Сега е десет и половина.</strong><br />\n— Maintenant il est dix heures et demie.</p>\n<p><strong>— О, вече е късно! В колко часа тръгва влакът за Варна?</strong><br />\n— Oh, il est déjà tard ! À quelle heure part le train pour Varna ?</p>\n<p><strong>— Влакът тръгва в единайсет без четвърт.</strong><br />\n— Le train part à onze heures moins le quart. <em>(Litt. : Le-train part à onze sans quart.)</em></p>\n<p><strong>— Имаме само петнайсет минути! А кога пристигаме във Варна?</strong><br />\n— Nous avons seulement quinze minutes ! Et quand arrivons-nous à Varna ?</p>\n<p><strong>— Пристигаме следобед, в пет часа.</strong><br />\n— Nous arrivons l'après-midi, à cinq heures.</p>\n<p><strong>— Много добре. Бързаме за гарата!</strong><br />\n— Très bien. Nous nous dépêchons vers la gare !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Dire l'heure en bulgare :</strong></p>\n<ul>\n<li><strong>Колко е часът?</strong> — Quelle heure est-il ?</li>\n<li><strong>Един часът е.</strong> — Il est une heure.</li>\n<li><strong>Два часът е.</strong> — Il est deux heures. (On utilise <em>два</em> car <em>час</em> est masculin).</li>\n<li>Pour les minutes après l'heure, on utilise <strong>и</strong> (et) : <em>десет <strong>и</strong> десет</em> (10h10), <em>десет <strong>и</strong> четвърт</em> (10h15), <em>десет <strong>и</strong> половина</em> (10h30).</li>\n<li>Pour les minutes avant l'heure suivante, on utilise <strong>без</strong> (sans / moins) : <em>единайсет <strong>без</strong> четвърт</em> (10h45), <em>дванадесет <strong>без</strong> пет</em> (11h55).</li>\n<li>Pour dire <strong>« à quelle heure ? »</strong>, on utilise <strong>в колко часа?</strong> et on répond avec <strong>в + chiffre + часа</strong> (<em>в пет часа</em> - à cinq heures).</li>\n</ul>\n</li>\n<li>\n<p><strong>Les nombres de 11 à 100 :</strong><br />\nLes nombres de 11 à 19 possèdent une forme longue officielle (en <em>-надесет</em>) et une forme courte courante à l'oral (en <em>-найсет</em>) :</p>\n<ul>\n<li>11 : <strong>единадесет / единайсет</strong></li>\n<li>12 : <strong>дванадесет / дванайсет</strong></li>\n<li>13 : <strong>тринадесет / тринайсет</strong></li>\n<li>14 : <strong>четиринадесет / четиринайсет</strong></li>\n<li>15 : <strong>петнадесет / петнайсет</strong></li>\n<li>16 : <strong>шестнадесет / шестнайсет</strong></li>\n<li>17 : <strong>седемнадесет / седемнайсет</strong></li>\n<li>18 : <strong>осемнадесет / осемнайсет</strong></li>\n<li>19 : <strong>деветнадесет / деветнайсет</strong></li>\n<li>20 : <strong>двадесет / двайсет</strong> | 21 : <strong>двадесет и един (една, едно)</strong></li>\n<li>30 : <strong>тридесет / трийсет</strong> | 40 : <strong>четиридесет</strong> | 50 : <strong>петдесет</strong> | 60 : <strong>шестдесет</strong> | 70 : <strong>седемдесет</strong> | 80 : <strong>осемдесет</strong> | 90 : <strong>деветдесет</strong> | 100 : <strong>сто</strong>.</li>\n</ul>\n</li>\n<li>\n<p><strong>Le présent des verbes en -ам / -ям (3e conjugaison : <em>тръгвам</em> - partir, <em>имам</em> - avoir) :</strong><br />\nC'est la conjugaison la plus régulière du bulgare :</p>\n<ul>\n<li>(аз) <strong>имам</strong> — j'ai</li>\n<li>(ти) <strong>имаш</strong> — tu as</li>\n<li>(той, тя, то) <strong>има</strong> — il, elle a</li>\n<li>(ние) <strong>имаме</strong> — nous avons</li>\n<li>(вие) <strong>имате</strong> — vous avez</li>\n<li>(те) <strong>имат</strong> — ils, elles ont</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>Варна</strong> (Varna) est la troisième ville de Bulgarie et la « capitale maritime » du pays, située sur la côte de la mer Noire (<em>Черно море</em>). C'est une station balnéaire réputée qui abrite également un célèbre musée archéologique où est exposé le plus ancien or travaillé du monde (datant du Ve millénaire av. J.-C.).</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Écrivez l'heure en bulgare en toutes lettres.</strong></p>\n<ol>\n<li>08:00 → ________________________</li>\n<li>09:30 → ________________________</li>\n<li>02:15 → ________________________</li>\n<li>06:45 → ________________________</li>\n<li>À 4 heures → ________________________</li>\n</ol>\n<p><strong>Упражнение 2 : Conjuguez les verbes entre parenthèses au présent.</strong></p>\n<ol>\n<li>Ние _____ (имам) билети за Варна.</li>\n<li>Кога _____ (тръгвам - вие)?</li>\n<li>Аз _____ (бързам - se dépêcher) за влака.</li>\n<li>Те _____ (пристигам - arriver) в три часа.</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Осем часът е. | 2. Девет и половина е. | 3. Два и четвърт е. | 4. Седем без четвърт е. | 5. В четири часа.<br />\n<em>Ex. 2 :</em> 1. имаме | 2. тръгвате | 3. бързам | 4. пристигат.</p>\n"},{"id":"lecon-06","n":6,"bg":"ШЕСТИ УРОК","t":"La famille","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Това снимка на семейството ти ли е, Елена?</strong><br />\n— Est-ce une photo de ta famille, Elena ? <em>(Litt. : Cela photo de la-famille à-toi est-ce-que est, Elena ?)</em></p>\n<p><strong>— Да, това са майка ми и баща ми. Те живеят в Стара Загора.</strong><br />\n— Oui, ce sont ma mère et mon père. Ils habitent à Stara Zagora. <em>(Litt. : Oui, cela sont mère à-moi et père à-moi...)</em></p>\n<p><strong>— А това момче брат ти ли е?</strong><br />\n— Et ce garçon est-il ton frère ?</p>\n<p><strong>— Да, той е по-малкият ми брат, Георги. Той е студент в София.</strong><br />\n— Oui, c'est mon frère cadet, Georgi. Il est étudiant à Sofia.</p>\n<p><strong>— А имаш ли сестра?</strong><br />\n— Et as-tu une sœur ?</p>\n<p><strong>— Да, имам една сестра, Мария. Тя е омъжена и има две деца — момче и момиче.</strong><br />\n— Oui, j'ai une sœur, Maria. Elle est mariée et elle a deux enfants — un garçon et une fille.</p>\n<p><strong>— Колко хубаво! Значи ти си леля!</strong><br />\n— Comme c'est joli ! Donc tu es tante !</p>\n<p><strong>— Да, и много обичам племенниците си!</strong><br />\n— Oui, et j'aime beaucoup mes neveux !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les pronoms possessifs courts (enclitiques) :</strong><br />\nEn bulgare, pour exprimer la possession, on utilise le plus souvent des formes courtes placées <strong>juste après le nom muni de l'article défini</strong> :</p>\n<ul>\n<li>\n<p><strong>ми</strong> (mon, ma, mes) : <em>семейство<strong>то ми</strong></em> (ma famille), <em>брат <strong>ми</strong></em> (mon frère)</p>\n</li>\n<li>\n<p><strong>ти</strong> (ton, ta, tes) : <em>книга<strong>та ти</strong></em> (ton livre)</p>\n</li>\n<li>\n<p><strong>му</strong> (son, sa, ses — à lui) : <em>кола<strong>та му</strong></em> (sa voiture)</p>\n</li>\n<li>\n<p><strong>ѝ</strong> (son, sa, ses — à elle ; s'écrit avec un accent grave pour le distinguer de la conjonction <em>и</em> « et ») : <em>дете<strong>то ѝ</strong></em> (son enfant)</p>\n</li>\n<li>\n<p><strong>ни</strong> (notre, nos) : <em>къща<strong>та ни</strong></em> (notre maison)</p>\n</li>\n<li>\n<p><strong>ви</strong> (votre, vos) : <em>град<strong>ът ви</strong></em> (votre ville)</p>\n</li>\n<li>\n<p><strong>им</strong> (leur, leurs) : <em>родители<strong>те им</strong></em> (leurs parents)</p>\n</li>\n</ul>\n<p><em>Exception importante :</em> Les noms de parenté proches au singulier (<em>майка</em> - mère, <em>баща</em> - père, <em>брат</em> - frère, <em>сестра</em> - sœur, <em>баба</em> - grand-mère, <em>дядо</em> - grand-père, <em>мъж</em> - mari, <em>жена</em> - femme) <strong>ne prennent pas l'article défini</strong> devant le possessif court :<br />\nOn dit <em>майка ми</em> (ma mère), <em>баща ти</em> (ton père), <em>брат му</em> (son frère), mais <em>деца<strong>та</strong> ми</em> (mes enfants - pluriel).</p>\n</li>\n<li>\n<p><strong>La particule réflexive possessive <em>си</em> :</strong><br />\nLorsque le possesseur est le sujet même de la phrase, on utilise le possessif réfléchi <strong>си</strong> (son propre / mon propre) :<br />\n<em>Обичам племенниците <strong>си</strong>.</em> — J'aime mes (propres) neveux.</p>\n</li>\n<li>\n<p><strong>Le présent des verbes en -я / -а (1re conjugaison : <em>чета</em> - lire, <em>пиша</em> - écrire) :</strong></p>\n<ul>\n<li>\n<p>(аз) <strong>чета</strong> — je lis</p>\n</li>\n<li>\n<p>(ти) <strong>четеш</strong> — tu lis</p>\n</li>\n<li>\n<p>(той, тя, то) <strong>чете</strong> — il, elle lit</p>\n</li>\n<li>\n<p>(ние) <strong>четем</strong> — nous lisons</p>\n</li>\n<li>\n<p>(вие) <strong>четете</strong> — vous lisez</p>\n</li>\n<li>\n<p>(те) <strong>четат</strong> — ils, elles lisent</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>En Bulgarie, outre l'anniversaire (<em>рожден ден</em>), on célèbre avec beaucoup d'enthousiasme la <strong>fête du prénom</strong> (<em>Имен ден</em>). Chaque prénom traditionnel correspond à une fête du calendrier orthodoxe (par exemple, la Saint-Georges / <em>Гергьовден</em> le 6 mai, la Saint-Jean / <em>Ивановден</em> le 7 janvier). La tradition veut qu'on ne soit pas invité pour un <em>Имен ден</em> : les proches et amis passent librement féliciter la personne fêtée, qui offre boissons et friandises.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Traduisez les groupes nominaux suivants en utilisant le possessif court (<em>ми, ти, му, ѝ, ни, ви, им</em>).</strong></p>\n<ol>\n<li>\n<p>Ma mère → ________________</p>\n</li>\n<li>\n<p>Ton café → ________________</p>\n</li>\n<li>\n<p>Son père (à lui) → ________________</p>\n</li>\n<li>\n<p>Sa sœur (à elle) → ________________</p>\n</li>\n<li>\n<p>Notre hôtel → ________________</p>\n</li>\n<li>\n<p>Votre ville → ________________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Complétez avec <em>обичам</em> (aimer) ou <em>живея</em> (habiter) au présent.</strong></p>\n<ol>\n<li>\n<p>Родителите ми ________ в Пловдив.</p>\n</li>\n<li>\n<p>Ние много ________ България.</p>\n</li>\n<li>\n<p>Ти къде ________?</p>\n</li>\n<li>\n<p>Сестра ѝ ________ да чете.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. майка ми | 2. кафето ти | 3. баща му | 4. сестра ѝ | 5. хотелът ни | 6. градът ви.<br />\n<em>Ex. 2 :</em> 1. живеят | 2. обичаме | 3. живееш | 4. обича.</p>\n"},{"id":"lecon-07","n":7,"bg":"СЕДМИ УРОК","t":"Révision et synthèse","html":"<h3>Обобщителен текст (Texte de synthèse)</h3>\n<p>Аз се казвам Никола и съм от България. Живея в София с моето семейство. Баща ми е инженер, а майка ми е учителка. Имам и една сестра, която се казва Ася. Тя не живее в София, а във Варна, близо до морето. Сега съм в едно малко кафене в центъра на града с моя приятел Пиер. Пиер е французин, от Лион е. Той говори вече много добре български, защото учи езика всеки ден. Пием кафе и чай с лимон и говорим за България и за Франция. Сега е четири и половина следобед. В пет часа Пиер има влак за Пловдив, затова бързаме към гарата.</p>\n<p><strong>Traduction :</strong><br />\nJe m'appelle Nikola et je suis de Bulgarie. J'habite à Sofia avec ma famille. Mon père est ingénieur, et ma mère est professeure. J'ai aussi une sœur, qui s'appelle Assia. Elle n'habite pas à Sofia, mais à Varna, près de la mer. Maintenant je suis dans un petit café au centre de la ville avec mon ami Pierre. Pierre est français, il est de Lyon. Il parle déjà très bien bulgare, parce qu'il étudie la langue chaque jour. Nous buvons du café et du thé au citron et nous parlons de la Bulgarie et de la France. Maintenant il est quatre heures et demie de l'après-midi. À cinq heures, Pierre a un train pour Plovdiv, c'est pourquoi nous nous dépêchons vers la gare.</p>\n<h3>Граматичен преговор (Récapitulatif grammatical des leçons 1 à 6)</h3>\n<ol>\n<li>\n<p><strong>Verbe <em>съм</em> (être) :</strong> съм, си, е, сме, сте, са. (Négation : <em>не съм</em>).</p>\n</li>\n<li>\n<p><strong>Genres et articles définis :</strong></p>\n<ul>\n<li>\n<p>Masculin (consonne) → <strong>-ът</strong> (sujet) / <strong>-а</strong> (non-sujet) : <em>градът / града</em>. (Mots en <em>-й</em> : <em>-ят / -я</em>).</p>\n</li>\n<li>\n<p>Féminin (<strong>-а, -я</strong>) → <strong>-та</strong> : <em>водата, гарата</em>.</p>\n</li>\n<li>\n<p>Neutre (<strong>-о, -е</strong>) → <strong>-то</strong> : <em>кафето, киното</em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les trois groupes de conjugaison au présent :</strong></p>\n<ul>\n<li>\n<p><strong>1er groupe (en -е- au présent) :</strong> <em>чет<strong>а</strong>, чет<strong>еш</strong>, чет<strong>е</strong>, чет<strong>ем</strong>, чет<strong>ете</strong>, чет<strong>ат</strong></em>.</p>\n</li>\n<li>\n<p><strong>2e groupe (en -и- au présent) :</strong> <em>говор<strong>я</strong>, говор<strong>иш</strong>, говор<strong>и</strong>, говор<strong>им</strong>, говор<strong>ите</strong>, говор<strong>ят</strong></em>.</p>\n</li>\n<li>\n<p><strong>3e groupe (en -а- / -я- au présent) :</strong> <em>им<strong>ам</strong>, им<strong>аш</strong>, им<strong>а</strong>, им<strong>аме</strong>, им<strong>ате</strong>, им<strong>ат</strong></em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Possessifs courts :</strong> <em>ми, ти, му, ѝ, ни, ви, им</em> (placés après le nom articulé, sauf noms de parenté proches au singulier).</p>\n</li>\n</ol>\n<h3>Упражнения за преговор (Exercices de révision)</h3>\n<p><strong>Упражнение 1 : Mettez les mots entre parenthèses à la forme définie (avec l'article défini).</strong></p>\n<ol>\n<li>\n<p>(Влак) ________ тръгва в шест часа.</p>\n</li>\n<li>\n<p>Къде е (поща) ________?</p>\n</li>\n<li>\n<p>(Кафе) ________ е много горещо (très chaud).</p>\n</li>\n<li>\n<p>Отивам към (хотел) ________.</p>\n</li>\n<li>\n<p>(Сестра) ________ ми живее в Париж. <em>(Attention à l'exception !)</em></p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Où habite ta sœur ?</p>\n</li>\n<li>\n<p>Le restaurant est à droite, en face de la gare.</p>\n</li>\n<li>\n<p>Nous ne parlons pas anglais, mais nous parlons français.</p>\n</li>\n<li>\n<p>Il est neuf heures moins dix.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Влакът | 2. пощата | 3. Кафето | 4. хотела | 5. Сестра ми.<br />\n<em>Ex. 2 :</em> 1. Къде живее сестра ти? | 2. Ресторантът е надясно, срещу гарата. | 3. Ние не говорим английски, но говорим френски. | 4. Девет без десет е.</p>\n"},{"id":"lecon-08","n":8,"bg":"ОСМИ УРОК","t":"Au restaurant","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър вечер! Имате ли свободна маса за двама души?</strong><br />\n— Bonsoir ! Avez-vous une table libre pour deux personnes ?</p>\n<p><strong>— Добър вечер! Да, заповядайте ето там, до прозореца. Ето менюто.</strong><br />\n— Bonsoir ! Oui, je vous en prie juste là-bas, près de la fenêtre. Voici le menu.</p>\n<p><strong>— Благодаря. Какво ще препоръчате за предястие?</strong><br />\n— Merci. Que recommandez-vous comme entrée ?</p>\n<p><strong>— Препоръчвам ви шопска салата и таратор. Много са пресни.</strong><br />\n— Je vous recommande la salade shopska et le tarator. Ils sont très frais.</p>\n<p><strong>— Чудесно! Тогава две шопски салати, един таратор, а за основно ястие — една мусака и две кюфтета с картофи.</strong><br />\n— Merveilleux ! Alors deux salades shopska, un tarator, et comme plat principal — une moussaka et deux boulettes de viande grillées avec des pommes de terre.</p>\n<p><strong>— А какво ще пиете?</strong><br />\n— Et que boirez-vous ?</p>\n<p><strong>— Една бутилка червено вино и една голяма минерална вода.</strong><br />\n— Une bouteille de vin rouge et une grande eau minérale.</p>\n<p><em>(След вечерята / Après le dîner)</em></p>\n<p><strong>— Сервитьор, сметката, моля!</strong><br />\n— Garçon (serveur), l'addition, s'il vous plaît !</p>\n<p><strong>— Ето сметката. Всичко струва трийсет и шест лева.</strong><br />\n— Voici l'addition. Le tout coûte trente-six leva.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le pluriel des noms (règles principales) :</strong></p>\n<ul>\n<li>\n<p><strong>Noms masculins polysyllabiques (plus d'une syllabe) :</strong> prennent la terminaison <strong>-и</strong> (les consonnes finales <em>к, г, х</em> deviennent <em>ц, з, с</em>) :</p>\n<ul>\n<li>\n<p><em>сервитьор</em> (serveur) → <em>сервитьор<strong>и</strong></em></p>\n</li>\n<li>\n<p><em>картоф</em> (pomme de terre) → <em>картоф<strong>и</strong></em></p>\n</li>\n<li>\n<p><em>ученик</em> (élève) → <em>учениц<strong>и</strong></em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Noms masculins monosyllabiques (une seule syllabe) :</strong> prennent généralement la terminaison <strong>-ове</strong> :</p>\n<ul>\n<li>\n<p><em>стол</em> (chaise) → <em>стол<strong>ове</strong></em></p>\n</li>\n<li>\n<p><em>град</em> (ville) → <em>град<strong>ове</strong></em></p>\n</li>\n<li>\n<p><em>влак</em> (train) → <em>влак<strong>ове</strong></em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Noms féminins en -а / -я :</strong> remplacent cette voyelle par <strong>-и</strong> :</p>\n<ul>\n<li>\n<p><em>маса</em> (table) → <em>мас<strong>и</strong></em></p>\n</li>\n<li>\n<p><em>салата</em> (salade) → <em>салат<strong>и</strong></em></p>\n</li>\n<li>\n<p><em>бутилка</em> (bouteille) → <em>бутилк<strong>и</strong></em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Noms neutres :</strong></p>\n<ul>\n<li>\n<p>Ceux en <strong>-о</strong> prennent <strong>-а</strong> : <em>вино</em> → <em>вин<strong>а</strong></em>, <em>кюфте</em> (exception en -е) → <em>кюфте<strong>та</strong></em>.</p>\n</li>\n<li>\n<p>Ceux en <strong>-е</strong> prennent généralement <strong>-та</strong> : <em>кафе</em> → <em>кафе<strong>та</strong></em>, <em>ястие</em> (plat) → <em>ясти<strong>я</strong></em>.</p>\n</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>L'article défini au pluriel :</strong><br />\nAu pluriel, l'article défini est <strong>-те</strong> pour tous les noms se terminant par <em>-и</em> ou <em>-е</em>, et <strong>-та</strong> pour tous les noms se terminant par <em>-а</em> ou <em>-я</em> :</p>\n<ul>\n<li>\n<p><em>салати</em> → <em>салати<strong>те</strong></em> (les salades)</p>\n</li>\n<li>\n<p><em>столове</em> → <em>столове<strong>те</strong></em> (les chaises)</p>\n</li>\n<li>\n<p><em>кюфтета</em> → <em>кюфтета<strong>та</strong></em> (les boulettes)</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La <strong>шопска салата</strong> (<em>shopska salata</em>) est le plat emblématique de la Bulgarie : tomates, concombres, poivrons, oignons et fromage blanc saumuré râpé (<em>сирене</em>), reproduisant les couleurs du drapeau bulgare (blanc, vert, rouge). Le <strong>таратор</strong> (<em>tarator</em>) est une soupe froide rafraîchissante à base de yaourt bulgare (<em>кисело мляко</em>), concombres, ail, aneth et noix.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les noms suivants au pluriel.</strong></p>\n<ol>\n<li>\n<p>ресторант → ______________</p>\n</li>\n<li>\n<p>парк (monosyllabique) → ______________</p>\n</li>\n<li>\n<p>чаша (verre - fém.) → ______________</p>\n</li>\n<li>\n<p>кафе → ______________</p>\n</li>\n<li>\n<p>билет → ______________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Remettez les phrases du dialogue au restaurant dans l'ordre logique.</strong><br />\na) Ето менюто. Какво ще поръчате?<br />\nb) Сметката, моля!<br />\nc) Добър вечер! Имате ли свободна маса?<br />\nd) Една шопска салата и една мусака, моля.</p>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. ресторанти | 2. паркове | 3. чаши | 4. кафета | 5. билети.<br />\n<em>Ex. 2 :</em> c - a - d - b.</p>\n"},{"id":"lecon-09","n":9,"bg":"ДЕВЕТИ УРОК","t":"À l'hôtel","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Имам резервация на името на Дюпон.</strong><br />\n— Bonjour ! J'ai une réservation au nom de Dupont.</p>\n<p><strong>— Момент, да проверя... Да, господин Дюпон, резервация за три нощувки в двойна стая.</strong><br />\n— Un moment, que je vérifie... Oui, monsieur Dupont, une réservation pour trois nuitées dans une chambre double.</p>\n<p><strong>— Точно така. Стаята има ли тераса и изглед към морето?</strong><br />\n— Exactement. La chambre a-t-elle une terrasse et une vue sur la mer ?</p>\n<p><strong>— Да, стаята е на четвъртия етаж. Тя е много светла, тиха и с хубав изглед към морето.</strong><br />\n— Oui, la chambre est au quatrième étage. Elle est très lumineuse, calme et avec une belle vue sur la mer.</p>\n<p><strong>— Закуската включена ли е в цената?</strong><br />\n— Le petit-déjeuner est-il inclus dans le prix ?</p>\n<p><strong>— Да, закуската е от седем и половина до десет часа в ресторанта на партера.</strong><br />\n— Oui, le petit-déjeuner est de sept heures et demie à dix heures au restaurant au rez-de-chaussée.</p>\n<p><strong>— Чудесно! Къде е асансьорът?</strong><br />\n— Merveilleux ! Où est l'ascenseur ?</p>\n<p><strong>— Ето там, вдясно. Заповядайте ключа! Приятен престой!</strong><br />\n— Juste là-bas, à droite. Voici la clé ! Agréable séjour !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'accord des adjectifs qualificatifs :</strong><br />\nL'adjectif se place <strong>avant</strong> le nom et s'accorde en genre et en nombre avec lui :</p>\n<ul>\n<li>\n<p><strong>Masculin :</strong> se termine par une consonne (<em>хубав</em> - beau, <em>нов</em> - nouveau, <em>тих</em> - calme).</p>\n</li>\n<li>\n<p><strong>Féminin :</strong> prend <strong>-а</strong> (<em>хубав<strong>а</strong></em>, <em>нов<strong>а</strong></em>, <em>тих<strong>а</strong></em>).</p>\n</li>\n<li>\n<p><strong>Neutre :</strong> prend <strong>-о</strong> (<em>хубав<strong>о</strong></em>, <em>нов<strong>о</strong></em>, <em>тих<strong>о</strong></em>).</p>\n</li>\n<li>\n<p><strong>Pluriel (tous genres) :</strong> prend <strong>-и</strong> (<em>хубав<strong>и</strong></em>, <em>нов<strong>и</strong></em>, <em>тих<strong>и</strong></em>).<br />\n<em>Note :</em> Certains adjectifs masculins perdent une voyelle mobile (<strong>-ъ-</strong> ou <strong>-е-</strong>) au féminin, neutre et pluriel : <em>свет<strong>ъ</strong>л</em> (lumineux) → <em>светла, светло, светли</em> ; <em>доб<strong>ъ</strong>р</em> (bon) → <em>добра, добро, добри</em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>L'article défini avec un groupe « adjectif + nom » :</strong><br />\nEn bulgare, lorsqu'un nom est précédé d'un adjectif, <strong>c'est l'adjectif qui porte l'article défini</strong>, jamais le nom :</p>\n<ul>\n<li>\n<p><em>четвърти етаж</em> (quatrième étage) → <em>на четвърт<strong>ия</strong> етаж</em> (au quatrième étage). <em>(Au masculin, l'adjectif articulé prend <strong>-ият</strong> au sujet et <strong>-ия</strong> au non-sujet).</em></p>\n</li>\n<li>\n<p><em>нова стая</em> (nouvelle chambre) → <em>нова<strong>та</strong> стая</em> (la nouvelle chambre).</p>\n</li>\n<li>\n<p><em>голямо море</em> (grande mer) → <em>голямо<strong>то</strong> море</em> (la grande mer).</p>\n</li>\n<li>\n<p><em>хубави стаи</em> (belles chambres) → <em>хубави<strong>те</strong> стаи</em> (les belles chambres).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les nombres ordinaux (1er au 10e) :</strong><br />\n1er : <strong>първи</strong> | 2e : <strong>втори</strong> | 3e : <strong>трети</strong> | 4e : <strong>четвърти</strong> | 5e : <strong>пети</strong> | 6e : <strong>шести</strong> | 7e : <strong>седми</strong> | 8e : <strong>осми</strong> | 9e : <strong>девети</strong> | 10e : <strong>десети</strong>. (Ils s'accordent comme des adjectifs : <em>първи, първа, първо, първи</em>).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La côte bulgare de la mer Noire (<em>Българското Черноморие</em>), longue de près de 380 km, est divisée en deux grandes zones autour des aéroports de <strong>Varna</strong> au nord (Sables d'Or / <em>Златни пясъци</em>, Albena, Balchik) et de <strong>Bourgas</strong> au sud (Côte du Soleil / <em>Слънчев бряг</em>, Nessebar, Sozopol). <strong>Nessebar</strong> (<em>Несебър</em>), située sur une presqu'île rocheuse, est classée au patrimoine mondial de l'UNESCO pour ses nombreuses églises médiévales et ses maisons en bois.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Accordez l'adjectif entre parenthèses avec le nom.</strong></p>\n<ol>\n<li>\n<p>(голям) ________ стая</p>\n</li>\n<li>\n<p>(хубав) ________ хотел</p>\n</li>\n<li>\n<p>(студен) ________ кафе</p>\n</li>\n<li>\n<p>(нов) ________ ресторанти</p>\n</li>\n<li>\n<p>(светъл) _<strong><strong><strong>_ апартамент / (светъл) _</strong></strong></strong>_ стая</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Ajoutez l'article défini au groupe nominal suivant.</strong></p>\n<ol>\n<li>\n<p>хубав хотел (sujet) → ____________________</p>\n</li>\n<li>\n<p>малка маса → ____________________</p>\n</li>\n<li>\n<p>червено вино → ____________________</p>\n</li>\n<li>\n<p>свободни стаи → ____________________</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. голяма стая | 2. хубав хотел | 3. студено кафе | 4. нови ресторанти | 5. светъл апартамент / светла стая.<br />\n<em>Ex. 2 :</em> 1. хубавият хотел | 2. малката маса | 3. червеното вино | 4. свободните стаи.</p>\n"},{"id":"lecon-10","n":10,"bg":"ДЕСЕТИ УРОК","t":"Faire des courses","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добро утро! Какво обичате?</strong><br />\n— Bonjour (le matin) ! Que désirez-vous ? <em>(Litt. : Bon matin ! Quoi aimez ?)</em></p>\n<p><strong>— Добро утро! Искам един килограм домати и половин килограм краставици.</strong><br />\n— Bonjour ! Je veux un kilogramme de tomates et un demi-kilogramme de concombres.</p>\n<p><strong>— Заповядайте. Нещо друго? Имаме много сладки ягоди и праскови.</strong><br />\n— Voilà. Autre chose ? Nous avons des fraises et des pêches très sucrées.</p>\n<p><strong>— Колко струват ягодите?</strong><br />\n— Combien coûtent les fraises ?</p>\n<p><strong>— Четири лева и петдесет стотинки за килограм.</strong><br />\n— Quatre leva et cinquante stotinki le kilogramme.</p>\n<p><strong>— Добре, дайте ми два килограма ягоди и шест праскови. Колко струва всичко?</strong><br />\n— Bien, donnez-moi deux kilogrammes de fraises et six pêches. Combien coûte le tout ?</p>\n<p><strong>— Всичко е шестнайсет лева и двайсет стотинки.</strong><br />\n— Le tout fait seize leva et vingt stotinki.</p>\n<p><strong>— Заповядайте двайсет лева.</strong><br />\n— Voici vingt leva.</p>\n<p><strong>— Благодаря. Ето вашето ресто — три лева и осемдесет стотинки. Приятен ден!</strong><br />\n— Merci. Voici votre monnaie — trois leva et quatre-vingts stotinki. Bonne journée !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>La forme numérale des noms masculins (<em>бройна форма</em>) :</strong><br />\nC'est une règle propre au bulgare : lorsqu'un <strong>nom masculin désignant un objet ou un animal</strong> (non-personne) est précédé d'un chiffre (à partir de 2) ou du mot <em>колко</em> (combien) / <em>няколко</em> (quelques), il ne prend pas le pluriel habituel, mais une terminaison spéciale en <strong>-а</strong> (ou <strong>-я</strong> pour les mots en <em>-й</em>) :</p>\n<ul>\n<li>\n<p><em>един лев</em> (un lev) → <em>два лев<strong>а</strong></em>, <em>пет лев<strong>а</strong></em>, <em>колко лев<strong>а</strong></em> (et non <em>левове</em>)</p>\n</li>\n<li>\n<p><em>един килограм</em> (un kilo) → <em>два килограм<strong>а</strong></em> (et non <em>килограми</em>)</p>\n</li>\n<li>\n<p><em>един домат</em> (une tomate) → <em>три домат<strong>а</strong></em> (et non <em>домати</em>)</p>\n</li>\n<li>\n<p><em>един стол</em> (une chaise) → <em>четири стол<strong>а</strong></em> (et non <em>столове</em>)<br />\n<em>Note :</em> Cette règle ne s'applique <strong>jamais</strong> aux noms féminins ou neutres, ni aux noms masculins désignant des êtres humains (ex: <em>двама студенти</em> - deux étudiants).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Absence de préposition « de » pour les quantités :</strong><br />\nContrairement au français, il n'y a pas de préposition entre l'unité de mesure et le produit :</p>\n<ul>\n<li>\n<p><em>един килограм домати</em> — un kilo (de) tomates</p>\n</li>\n<li>\n<p><em>една чаша вода</em> — un verre (d') eau</p>\n</li>\n<li>\n<p><em>една бутилка вино</em> — une bouteille (de) vin</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les pronoms possessifs longs :</strong><br />\nLorsqu'on veut insister sur le possesseur ou lorsque le possessif est utilisé seul (comme attribut), on emploie les formes longues qui s'accordent en genre et en nombre :</p>\n<ul>\n<li>\n<p><em>мой, моя, мое, мои</em> (mon / le mien)</p>\n</li>\n<li>\n<p><em>твой, твоя, твое, твои</em> (ton / le tien)</p>\n</li>\n<li>\n<p><em>негов, негова, негово, негови</em> (son / le sien — à lui)</p>\n</li>\n<li>\n<p><em>неин, нейна, нейно, нейни</em> (son / le sien — à elle)</p>\n</li>\n<li>\n<p><em>наш, наша, наше, наши</em> (notre / le nôtre)</p>\n</li>\n<li>\n<p><em>ваш, ваша, ваше, ваши</em> (votre / le vôtre) : <em>Ето <strong>вашето</strong> ресто</em> (Voici votre monnaie).</p>\n</li>\n<li>\n<p><em>техен, тяхна, тяхно, техни</em> (leur / le leur).</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La monnaie nationale de la Bulgarie est le <strong>lev</strong> (<em>лев</em>, littéralement « lion » en vieux bulgare), divisé en 100 <strong>stotinki</strong> (<em>стотинки</em>, au singulier <em>стотинка</em>). Le lev est arrimé à l'euro à un taux fixe (1 EUR = 1,95583 BGN). Sur les marchés en plein air (<em>пазар</em>), comme le célèbre marché <em>Женски пазар</em> (le Marché des Femmes) à Sofia, on trouve des fruits et légumes locaux de saison à des prix très abordables.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez le nom masculin entre parenthèses à la forme correcte (pluriel ordinaire ou forme numérale).</strong></p>\n<ol>\n<li>\n<p>Искам три (билет) ______________ за влака.</p>\n</li>\n<li>\n<p>В стаята има два (стол) ______________ и една маса.</p>\n</li>\n<li>\n<p>Колко (килограм) ______________ ябълки (pommes) искате?</p>\n</li>\n<li>\n<p>На пазара има много (домат) _<strong><strong><strong><strong><strong><strong>_ и (картоф) _</strong></strong></strong></strong></strong></strong>_ <em>(pas de chiffre → pluriel normal)</em>.</p>\n</li>\n<li>\n<p>Това струва десет (лев) ______________ .</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Combien coûte un kilo de pêches ?</p>\n</li>\n<li>\n<p>Donnez-moi deux verres d'eau et trois cafés, s'il vous plaît.</p>\n</li>\n<li>\n<p>Voici votre billet.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. билета | 2. стола | 3. килограма | 4. домати / картофи | 5. лева.<br />\n<em>Ex. 2 :</em> 1. Колко струва един килограм праскови? | 2. Дайте ми две чаши вода и три кафета, моля. | 3. Ето вашия билет (ou Ето билета ви).</p>\n"},{"id":"lecon-11","n":11,"bg":"ЕДИНАДЕСЕТИ УРОК","t":"Quel temps fait-il ?","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добро утро, Стефане! Какво е времето днес в София?</strong><br />\n— Bonjour (le matin), Stéphane ! Quel temps fait-il aujourd'hui à Sofia ?</p>\n<p><strong>— Днес времето е чудесно — слънчево и топло е, но духа лек вятър.</strong><br />\n— Aujourd'hui le temps est merveilleux — il fait soleil et chaud, mais un vent léger souffle.</p>\n<p><strong>— А колко градуса е температурата?</strong><br />\n— Et de combien de degrés est la température ?</p>\n<p><strong>— Сега е двайсет и два градуса. Идеално време за разходка в парка!</strong><br />\n— Maintenant il fait vingt-deux degrés. Un temps idéal pour une promenade dans le parc !</p>\n<p><strong>— Да, но утре казват, че ще вали дъжд и ще стане студено.</strong><br />\n— Oui, mais demain on dit qu'il va pleuvoir et qu'il va faire froid.</p>\n<p><strong>— Жалко! Аз много обичам пролетта и лятото, но не обичам зимата, когато вали сняг.</strong><br />\n— Dommage ! J'aime beaucoup le printemps et l'été, mais je n'aime pas l'hiver, quand il neige.</p>\n<p><strong>— Аз пък обичам зимата, защото ходя на ски на Витоша!</strong><br />\n— Moi par contre j'aime l'hiver, parce que je vais skier sur le mont Vitocha !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les expressions météorologiques et tournures impersonnelles :</strong><br />\nEn bulgare, il n'y a pas de pronom sujet neutre « il » dans les phrases impersonnelles :</p>\n<ul>\n<li>\n<p><strong>Слънчево е.</strong> — Il fait soleil / Le temps est ensoleillé.</p>\n</li>\n<li>\n<p><strong>Топло е / Студено е / Горещо е / Хладно е.</strong> — Il fait chaud / froid / très chaud / frais.</p>\n</li>\n<li>\n<p><strong>Вали дъжд.</strong> — Il pleut. <em>(Litt. : Tombe pluie.)</em></p>\n</li>\n<li>\n<p><strong>Вали сняг.</strong> — Il neige. <em>(Litt. : Tombe neige.)</em></p>\n</li>\n<li>\n<p><strong>Духа вятър.</strong> — Il y a du vent. <em>(Litt. : Souffle vent.)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les saisons (<em>сезоните</em>) :</strong></p>\n<ul>\n<li>\n<p><strong>пролет</strong> (fém.) → <strong>пролетта</strong> (le printemps) — <em>през пролетта</em> (au printemps)</p>\n</li>\n<li>\n<p><strong>лято</strong> (neutre) → <strong>лятото</strong> (l'été) — <em>през лятото</em> (en été)</p>\n</li>\n<li>\n<p><strong>есен</strong> (fém.) → <strong>есента</strong> (l'automne) — <em>през есента</em> (en automne)</p>\n</li>\n<li>\n<p><strong>зима</strong> (fém.) → <strong>зимата</strong> (l'hiver) — <em>през зимата</em> (en hiver)<br />\n<em>Note :</em> <em>Пролет</em> et <em>есен</em> sont des noms féminins se terminant par une consonne ; leur article défini <strong>-та</strong> est donc directement collé à la consonne finale (<em>пролетта</em>, <em>есента</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les adverbes de temps et de fréquence :</strong></p>\n<ul>\n<li>\n<p><strong>днес</strong> (aujourd'hui), <strong>вчера</strong> (hier), <strong>утре</strong> (demain), <strong>сега</strong> (maintenant).</p>\n</li>\n<li>\n<p><strong>винаги</strong> (toujours), <strong>често</strong> (souvent), <strong>понякога</strong> (parfois), <strong>рядко</strong> (rarement), <strong>никога</strong> (jamais — utilisé avec la négation <em>не</em> : <em>Никога не ходя...</em> - Je ne vais jamais...).</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Sofia bénéficie d'un privilège rare en Europe : le massif montagneux du <strong>Vitocha</strong> (<em>Витоша</em>), culminant à 2 290 mètres (au pic <em>Черни връх</em>), surplombe directement la capitale. Accessible en moins de 30 minutes depuis le centre-ville, c'est le lieu favori des Sofiotes pour la randonnée en été et le ski en hiver. Les autres grandes stations de ski bulgares sont <strong>Bansko</strong> (dans le massif du Pirin) et <strong>Borovets</strong> (dans le massif du Rila).</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez les phrases avec le vocabulaire de la météo (<em>вали, слънчево, градуса, зимата, духа</em>).</strong></p>\n<ol>\n<li>\n<p>През лятото е много горещо и ________.</p>\n</li>\n<li>\n<p>Днес е петнайсет ________.</p>\n</li>\n<li>\n<p>Когато е студено, ________ сняг.</p>\n</li>\n<li>\n<p>________ силен вятър.</p>\n</li>\n<li>\n<p>През ________ ходим на планина.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Quel temps fait-il aujourd'hui ?</p>\n</li>\n<li>\n<p>Il pleut et il fait froid.</p>\n</li>\n<li>\n<p>Au printemps, il fait souvent beau (хубаво).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. слънчево | 2. градуса | 3. вали | 4. Духа | 5. зимата.<br />\n<em>Ex. 2 :</em> 1. Какво е времето днес? | 2. Вали дъжд и е студено. | 3. През пролетта често е хубаво.</p>\n"},{"id":"lecon-12","n":12,"bg":"ДВАНАДЕСЕТИ УРОК","t":"Les loisirs et les goûts","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Какво обичаш да правиш през свободното си време, Петя?</strong><br />\n— Qu'aimes-tu faire pendant ton temps libre, Petia ?</p>\n<p><strong>— Много обичам да чета книги, да слушам музика и да ходя на кино. А ти?</strong><br />\n— J'aime beaucoup lire des livres, écouter de la musique et aller au cinéma. Et toi ?</p>\n<p><strong>— Аз предпочитам да спортувам. Играя тенис всяка събота и плувам в басейна.</strong><br />\n— Moi je préfère faire du sport. Je joue au tennis chaque samedi et je nage à la piscine.</p>\n<p><strong>— Искаш ли да отидем на концерт тази вечер? Свири Софийската филхармония.</strong><br />\n— Veux-tu que nous allions à un concert ce soir ? L'Orchestre philharmonique de Sofia joue.</p>\n<p><strong>— С удоволствие! Но първо трябва да купя билети. Можеш ли да дойдеш с мен?</strong><br />\n— Avec plaisir ! Mais d'abord je dois acheter des billets. Peux-tu venir avec moi ?</p>\n<p><strong>— Разбира се! В колко часа да се срещнем?</strong><br />\n— Bien sûr ! À quelle heure devons-nous nous retrouver ?</p>\n<p><strong>— Да се срещнем в шест часа пред залата.</strong><br />\n— Retrouvons-nous à six heures devant la salle.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'absence d'infinitif et la construction avec <em>да</em> :</strong><br />\nLe bulgare moderne ne possède pas d'infinitif. Là où le français utilise « verbe conjugué + infinitif » (<em>j'aime lire</em>, <em>je veux acheter</em>, <em>je peux venir</em>), le bulgare relie deux verbes conjugués au présent au moyen de la particule invariable <strong>да</strong> :</p>\n<ul>\n<li>\n<p><em>Обичам <strong>да чета</strong>.</em> — J'aime lire. <em>(Litt. : J'aime que je-lis.)</em></p>\n</li>\n<li>\n<p><em>Обичаш <strong>да четеш</strong>.</em> — Tu aimes lire. <em>(Litt. : Tu aimes que tu-lis.)</em></p>\n</li>\n<li>\n<p><em>Можеш ли <strong>да дойдеш</strong>?</em> — Peux-tu venir ? <em>(Litt. : Peux-tu que tu-viennes ?)</em></p>\n</li>\n<li>\n<p><em>Искаме <strong>да пътуваме</strong>.</em> — Nous voulons voyager.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les verbes impersonnels de nécessité et de possibilité :</strong></p>\n<ul>\n<li>\n<p><strong>трябва да...</strong> (il faut que / devoir — invariable à toutes les personnes) :</p>\n<ul>\n<li>\n<p><em>(Аз) трябва да купя билети.</em> — Je dois acheter des billets.</p>\n</li>\n<li>\n<p><em>(Ние) трябва да тръгваме.</em> — Nous devons partir.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>може да...</strong> (il est possible que / on peut) ≠ <strong>мога да...</strong> (je peux : <em>мога, можеш, може, можем, можете, могат</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les jours de la semaine (<em>дните на седмицата</em>) :</strong></p>\n<ul>\n<li>\n<p><strong>понеделник</strong> (lundi - masc.)</p>\n</li>\n<li>\n<p><strong>вторник</strong> (mardi - masc.)</p>\n</li>\n<li>\n<p><strong>сряда</strong> (mercredi - fém.)</p>\n</li>\n<li>\n<p><strong>четвъртък</strong> (jeudi - masc.)</p>\n</li>\n<li>\n<p><strong>петък</strong> (vendredi - masc.)</p>\n</li>\n<li>\n<p><strong>събота</strong> (samedi - fém.)</p>\n</li>\n<li>\n<p><strong>неделя</strong> (dimanche - fém.)<br />\n<em>(Les jours de la semaine s'écrivent sans majuscule. Pour dire « le lundi » / « chaque lundi », on dit <strong>в понеделник</strong> ou <strong>всеки понеделник</strong>.)</em></p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La Bulgarie possède une tradition musicale et chorégraphique d'une richesse exceptionnelle. Les danses folkloriques traditionnelles, appelées <strong>хоро</strong> (<em>horo</em>), se dansent en cercle ou en chaîne en se tenant par la main ou par la ceinture, sur des rythmes asymétriques complexes (comme le 7/8, le 9/8 ou le 11/8) caractéristiques des Balkans. Par ailleurs, le <em>Mystère des Voix Bulgares</em> a fait connaître dans le monde entier les polyphonies vocales féminines du pays.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Reliez les deux verbes en conjuguant le second verbe au présent après <em>да</em>.</strong></p>\n<ol>\n<li>\n<p>Аз искам да ________ (пия - boire : пия, пиеш, пие...) едно кафе.</p>\n</li>\n<li>\n<p>Вие обичате ли да ________ (пътувам - voyager)?</p>\n</li>\n<li>\n<p>Тя може да ________ (говоря) три езика.</p>\n</li>\n<li>\n<p>Ние трябва да ________ (уча - étudier : уча, учиш, учи...) български.</p>\n</li>\n<li>\n<p>Те предпочитат да ________ (ходя - aller : ходя, ходиш, ходи...) на театър.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Samedi, je vais au cinéma.</p>\n</li>\n<li>\n<p>Peux-tu m'aider (помогнеш)?</p>\n</li>\n<li>\n<p>Nous devons acheter deux billets pour le concert.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. пия | 2. пътувате | 3. говори | 4. учим | 5. ходят.<br />\n<em>Ex. 2 :</em> 1. В събота ходя (ou отивам) на кино. | 2. Можеш ли да ми помогнеш? | 3. Трябва да купим два билета за концерта.</p>\n"},{"id":"lecon-13","n":13,"bg":"ТРИНАДЕСЕТИ УРОК","t":"À la banque et au bureau de change","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Искам да сменя евро в левове. Какъв е курсът днес?</strong><br />\n— Bonjour ! Je veux changer des euros en leva. Quel est le taux aujourd'hui ?</p>\n<p><strong>— Добър ден! Курсът купува е един лев и деветдесет и пет стотинки за едно евро.</strong><br />\n— Bonjour ! Le cours d'achat est de un lev et quatre-vingt-quinze stotinki pour un euro.</p>\n<p><strong>— Добре, искам да сменя двеста евро. Взимате ли комисиона?</strong><br />\n— Bien, je veux changer deux cents euros. Prenez-vous une commission ?</p>\n<p><strong>— Не, при нас няма комисиона. Дайте ми паспорта си или личната си карта, моля.</strong><br />\n— Non, chez nous il n'y a pas de commission. Donnez-moi votre passeport ou votre carte d'identité, s'il vous plaît.</p>\n<p><strong>— Заповядайте паспорта ми.</strong><br />\n— Voici mon passeport.</p>\n<p><strong>— Благодаря. Ето вашите триста и деветдесет лева. Моля, подпишете тук.</strong><br />\n— Merci. Voici vos trois cent quatre-vingt-dix leva. S'il vous plaît, signez ici.</p>\n<p><strong>— Мога ли да платя с банкова карта в магазините?</strong><br />\n— Puis-je payer avec une carte bancaire dans les magasins ?</p>\n<p><strong>— Да, разбира се, почти навсякъде приемат карти, а банкомати има на всяка улица.</strong><br />\n— Oui, bien sûr, presque partout on accepte les cartes, et il y a des distributeurs automatiques dans chaque rue.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les pronoms personnels compléments d'objet direct (COD) :</strong><br />\nComme pour les possessifs, le bulgare dispose de <strong>formes courtes (atones)</strong> très fréquentes et de formes longues (pour l'insistance) :</p>\n<ul>\n<li>\n<p><strong>ме</strong> (me) — <em>Той <strong>ме</strong> вижда.</em> (Il me voit.)</p>\n</li>\n<li>\n<p><strong>те</strong> (te) — <em>Аз <strong>те</strong> чувам.</em> (Je t'entends.)</p>\n</li>\n<li>\n<p><strong>го</strong> (le — masc. et neutre) — <em>Купувам <strong>го</strong>.</em> (Je l'achète.)</p>\n</li>\n<li>\n<p><strong>я</strong> (la — fém.) — <em>Познавам <strong>я</strong>.</em> (Je la connais.)</p>\n</li>\n<li>\n<p><strong>ни</strong> (nous) — <em>Тя <strong>ни</strong> чака.</em> (Elle nous attend.)</p>\n</li>\n<li>\n<p><strong>ви</strong> (vous) — <em>Моля <strong>ви</strong>.</em> (Je vous en prie.)</p>\n</li>\n<li>\n<p><strong>ги</strong> (les — pluriel) — <em>Приемаме <strong>ги</strong>.</em> (Nous les acceptons.)<br />\n<em>Règle de placement :</em> Les pronoms courts se placent <strong>juste devant le verbe</strong>, sauf s'ils se trouvent en tout début de phrase (ils passent alors juste après le verbe : <em>Виждам <strong>го</strong></em> - Je le vois). Après la négation <em>не</em>, ils se placent entre <em>не</em> et le verbe (<em>Не <strong>го</strong> виждам</em> - Je ne le vois pas).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les centaines (de 100 à 1000) :</strong></p>\n<ul>\n<li>\n<p>100 : <strong>сто</strong></p>\n</li>\n<li>\n<p>200 : <strong>двеста</strong></p>\n</li>\n<li>\n<p>300 : <strong>триста</strong></p>\n</li>\n<li>\n<p>400 : <strong>четиристотин</strong></p>\n</li>\n<li>\n<p>500 : <strong>петстотин</strong></p>\n</li>\n<li>\n<p>600 : <strong>шестстотин</strong></p>\n</li>\n<li>\n<p>700 : <strong>седемстотин</strong></p>\n</li>\n<li>\n<p>800 : <strong>осемстотин</strong></p>\n</li>\n<li>\n<p>900 : <strong>деветстотин</strong></p>\n</li>\n<li>\n<p>1000 : <strong>хиляда</strong> (2000 : <em>две хиляди</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les mots interrogatifs <em>какъв, каква, какво, какви</em> (quel / quelle / quels) :</strong><br />\nIls s'accordent en genre et en nombre avec le nom auquel ils se rapportent :</p>\n<ul>\n<li>\n<p><em>Какъв е курсът?</em> (Quel est le taux ? - masc.)</p>\n</li>\n<li>\n<p><em>Каква е цената?</em> (Quel est le prix ? - fém.)</p>\n</li>\n<li>\n<p><em>Какво е времето?</em> (Quel temps fait-il ? - neutre)</p>\n</li>\n<li>\n<p><em>Какви книги четеш?</em> (Quels livres lis-tu ? - pluriel)</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Lorsque vous changez de l'argent en Bulgarie, il est toujours préférable de s'adresser aux banques (<em>банка</em>) ou aux bureaux de change officiels situés dans les centres commerciaux et les grandes artères, qui affichent clairement leurs taux sans commission (<em>без комисиона</em>). Les distributeurs automatiques (<em>банкомат</em>) sont omniprésents et délivrent des billets de 10, 20, 50 et 100 leva.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Remplacez le nom souligné par le pronom COD court correspondant (<em>го, я, ги</em>).</strong></p>\n<ol>\n<li>\n<p>Купувам билета. → Купувам _____.</p>\n</li>\n<li>\n<p>Не познавам тази жена. → Не _____ познавам.</p>\n</li>\n<li>\n<p>Приемаме кредитните карти. → Приемаме _____.</p>\n</li>\n<li>\n<p>Искам да сменя парите (l'argent - pluriel en bulgare). → Искам да _____ сменя.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Écrivez les nombres suivants en bulgare en toutes lettres.</strong></p>\n<ol>\n<li>\n<p>150 → ________________________</p>\n</li>\n<li>\n<p>280 → ________________________</p>\n</li>\n<li>\n<p>435 → ________________________</p>\n</li>\n<li>\n<p>1000 → ________________________</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. го | 2. я | 3. ги | 4. ги.<br />\n<em>Ex. 2 :</em> 1. сто и петдесет | 2. двеста и осемдесет | 3. четиристотин трийсет и пет | 4. хиляда.</p>\n"},{"id":"lecon-14","n":14,"bg":"ЧЕТИРИНАДЕСЕТИ УРОК","t":"Révision et synthèse","html":"<h3>Обобщителен текст (Texte de synthèse)</h3>\n<p>Днес е събота и времето в София е прекрасно. Слънчево и топло е, температурата е двайсет и четири градуса. Аз и моята приятелка Мария имаме много планове за уикенда. Първо отиваме в центъра, защото трябва да сменя сто евро в банката. След това искаме да отидем на пазар, за да купим пресни плодове — ягоди, череши и праскови. На обяд предпочитаме да хапнем в един традиционен български ресторант. Там винаги поръчваме шопска салата и таратор, защото много ги обичаме. Следобед можем да се разходим в Борисовата градина или да отидем на театър. През уикенда никога не работим и се радваме на свободното си време!</p>\n<p><strong>Traduction :</strong><br />\nAujourd'hui c'est samedi et le temps à Sofia est magnifique. Il fait soleil et chaud, la température est de vingt-quatre degrés. Moi et mon amie Maria avons beaucoup de projets pour le week-end. D'abord nous allons au centre, parce que je dois changer cent euros à la banque. Ensuite nous voulons aller au marché, pour acheter des fruits frais — des fraises, des cerises et des pêches. À midi nous préférons manger un morceau dans un restaurant traditionnel bulgare. Là-bas nous commandons toujours une salade shopska et un tarator, parce que nous les aimons beaucoup. L'après-midi nous pouvons nous promener dans le jardin Borisova ou aller au théâtre. Pendant le week-end nous ne travaillons jamais et nous profitons de notre temps libre !</p>\n<h3>Граматичен преговор (Récapitulatif grammatical des leçons 8 à 13)</h3>\n<ol>\n<li>\n<p><strong>Pluriel des noms :</strong></p>\n<ul>\n<li>\n<p>Masculin polysyllabique → <strong>-и</strong> (<em>ресторанти</em>) ; monosyllabique → <strong>-ове</strong> (<em>градове</em>).</p>\n</li>\n<li>\n<p>Masculin après un chiffre (objets) → forme numérale en <strong>-а / -я</strong> (<em>два лева</em>).</p>\n</li>\n<li>\n<p>Féminin → <strong>-и</strong> (<em>маси</em>).</p>\n</li>\n<li>\n<p>Neutre → <strong>-а</strong> ou <strong>-та</strong> (<em>вина, кафета</em>).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Adjectifs qualificatifs :</strong></p>\n<ul>\n<li>\n<p>Accord : <em>нов, нова, ново, нови</em>.</p>\n</li>\n<li>\n<p>L'article défini se place sur l'adjectif : <em>новият хотел, новата маса, новото кафе, новите книги</em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Construction avec <em>да</em> :</strong></p>\n<ul>\n<li>Remplace l'infinitif après <em>искам, обичам, мога, трябва, предпочитам</em> : <em>Искам <strong>да купя</strong>...</em></li>\n</ul>\n</li>\n<li>\n<p><strong>Pronoms COD courts :</strong></p>\n<ul>\n<li><em>ме, те, го, я, ни, ви, ги</em> (placés avant le verbe, ou après le verbe s'il est en tête de phrase).</li>\n</ul>\n</li>\n</ol>\n<h3>Упражнения за преговор (Exercices de révision)</h3>\n<p><strong>Упражнение 1 : Choisissez la forme correcte entre parenthèses.</strong></p>\n<ol>\n<li>\n<p>Искам да (купувам / купя) два (килограма / килограми) домати.</p>\n</li>\n<li>\n<p>Тази книга е много интересна, чета (го / я) всеки ден.</p>\n</li>\n<li>\n<p>В (неделя / Неделя) не работим.</p>\n</li>\n<li>\n<p>(Какъв / Какво) е времето във Варна?</p>\n</li>\n<li>\n<p>Живеем на (трети / третия) етаж.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Nous voulons aller à la mer en été.</p>\n</li>\n<li>\n<p>Je ne les connais pas (ils/elles).</p>\n</li>\n<li>\n<p>Combien coûtent trois billets ?</p>\n</li>\n<li>\n<p>Il faut changer des euros à la banque.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. купя / килограма | 2. я | 3. неделя | 4. Какво | 5. третия.<br />\n<em>Ex. 2 :</em> 1. Искаме да отидем на море през лятото. | 2. Не ги познавам. | 3. Колко струват три билета? | 4. Трябва да сменим евро в банката.</p>\n"},{"id":"lecon-15","n":15,"bg":"ПЕТНАДЕСЕТИ УРОК","t":"Les voyages et les transports","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Един билет за Пловдив, моля.</strong><br />\n— Bonjour ! Un billet pour Plovdiv, s'il vous plaît.</p>\n<p><strong>— Отиване и връщане или само отиване?</strong><br />\n— Aller-retour ou aller simple ? <em>(Litt. : Aller et retour ou seulement aller ?)</em></p>\n<p><strong>— Отиване и връщане. Кога ще тръгне следващият влак?</strong><br />\n— Aller-retour. Quand partira le prochain train ?</p>\n<p><strong>— Следващият бърз влак ще тръгне в четиринайсет и двайсет от трети коловоз.</strong><br />\n— Le prochain train rapide partira à quatorze heures vingt de la voie trois.</p>\n<p><strong>— Колко време пътува влакът до Пловдив?</strong><br />\n— Combien de temps voyage le train jusqu'à Plovdiv ?</p>\n<p><strong>— Около два часа и половина. Ще пристигнете в Пловдив в шестнайсет и петдесет.</strong><br />\n— Environ deux heures et demie. Vous arriverez à Plovdiv à seize heures cinquante.</p>\n<p><strong>— Трябва ли да резервирам място?</strong><br />\n— Dois-je réserver une place ?</p>\n<p><strong>— Да, за бързия влак мястото е задължително. Ето билета ви — струва осемнайсет лева. Приятно пътуване!</strong><br />\n— Oui, pour le train rapide la place est obligatoire. Voici votre billet — il coûte dix-huit leva. Bon voyage !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le futur simple (<em>бъдеще време</em>) :</strong><br />\nLe futur en bulgare est extrêmement simple et régulier : il se forme en plaçant la particule invariable <strong>ще</strong> devant le verbe conjugué au présent :</p>\n<ul>\n<li>\n<p>(аз) <strong>ще пътувам</strong> — je voyagerai</p>\n</li>\n<li>\n<p>(ти) <strong>ще пътуваш</strong> — tu voyageras</p>\n</li>\n<li>\n<p>(той, тя, то) <strong>ще пътува</strong> — il, elle voyagera</p>\n</li>\n<li>\n<p>(ние) <strong>ще пътуваме</strong> — nous voyagerons</p>\n</li>\n<li>\n<p>(вие) <strong>ще пътувате</strong> — vous voyagerez</p>\n</li>\n<li>\n<p>(те) <strong>ще пътуват</strong> — ils, elles voyageront</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le futur négatif :</strong><br />\nPour former le futur à la forme négative, on n'utilise pas <em>не ще</em>, mais la tournure impersonnelle invariable <strong>няма да</strong> + verbe au présent :</p>\n<ul>\n<li>\n<p><strong>Няма да пътувам</strong> утре. — Je ne voyagerai pas demain.</p>\n</li>\n<li>\n<p>Влакът <strong>няма да тръгне</strong> навреме. — Le train ne partira pas à l'heure.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le futur interrogatif :</strong><br />\nOn ajoute simplement la particule <strong>ли</strong> après le verbe (ou après le mot interrogatif) :</p>\n<ul>\n<li>\n<p><strong>Ще пътувате ли</strong> с влак? — Voyagerez-vous en train ?</p>\n</li>\n<li>\n<p><strong>Кога ще пристигне</strong> автобусът? — Quand arrivera le bus ?</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les prépositions de transport :</strong></p>\n<ul>\n<li><strong>с влак</strong> (en train), <strong>с автобус</strong> (en bus), <strong>с кола</strong> (en voiture), <strong>със самолет</strong> (en avion), <strong>с метро</strong> (en métro), <strong>пеша</strong> (à pied).</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>En Bulgarie, les déplacements interurbains s'effectuent aussi bien en train (<em>влак</em>, géré par les chemins de fer bulgares <em>БДЖ</em>) qu'en autocar (<em>автобус</em>). Les gares routières (<em>автогара</em>) sont très modernes et desservent rapidement toutes les villes du pays ainsi que la côte de la mer Noire. À Sofia, le métro (<em>метро</em>) est moderne, propre et relie directement l'aéroport (<em>Летище София</em>) au centre-ville et aux gares centrale et routière.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes entre parenthèses au futur simple (affirmatif ou négatif).</strong></p>\n<ol>\n<li>\n<p>Утре ние ________ (пътувам) за Варна със самолет.</p>\n</li>\n<li>\n<p>Той ________ (не дойда - venir : дойда, дойдеш...) на гарата.</p>\n</li>\n<li>\n<p>В колко часа ________ (пристигна - arriver : пристигна, пристигнеш...) влакът?</p>\n</li>\n<li>\n<p>Аз ________ (купя) два билета отиване и връщане.</p>\n</li>\n<li>\n<p>Вие ________ (не имам) време за кафе.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Demain j'irai à Plovdiv en bus.</p>\n</li>\n<li>\n<p>Nous n'arriverons pas à sept heures.</p>\n</li>\n<li>\n<p>Voyagerez-vous en avion ?</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. ще пътуваме | 2. няма да дойде | 3. ще пристигне | 4. ще купя | 5. няма да имате.<br />\n<em>Ex. 2 :</em> 1. Утре ще отида в Пловдив с автобус. | 2. Няма да пристигнем в седем часа. | 3. Ще пътувате ли със самолет?</p>\n"},{"id":"lecon-16","n":16,"bg":"ШЕСТНАДЕСЕТИ УРОК","t":"Chez le médecin","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден, докторе! Може ли да вляза?</strong><br />\n— Bonjour, docteur ! Puis-je entrer ?</p>\n<p><strong>— Добър ден! Заповядайте, седнете. Какво ви притеснява?</strong><br />\n— Bonjour ! Je vous en prie, asseyez-vous. Qu'est-ce qui vous tracasse / vous gêne ?</p>\n<p><strong>— От два дни не се чувствам добре. Много ме боли главата и имам лека температура.</strong><br />\n— Depuis deux jours je ne me sens pas bien. J'ai très mal à la tête et j'ai une légère fièvre.</p>\n<p><strong>— Имате ли кашлица или хрема?</strong><br />\n— Avez-vous de la toux ou un rhume ?</p>\n<p><strong>— Имам суха кашлица, а и гърлото ме боли, особено сутрин.</strong><br />\n— J'ai une toux sèche, et puis j'ai mal à la gorge, surtout le matin.</p>\n<p><strong>— Да ви преслушам и да ви измеря кръвното налягане. Дишайте дълбоко... Така. Не е нищо сериозно, лека настинка е.</strong><br />\n— Que je vous ausculte et que je vous prenne la tension artérielle. Respirez profondément... Voilà. Ce n'est rien de grave, c'est un léger rhume.</p>\n<p><strong>— Какви лекарства трябва да вземам?</strong><br />\n— Quels médicaments dois-je prendre ?</p>\n<p><strong>— Ще ви изпиша сироп за кашлица и таблетки за гърло. Трябва да почивате и да пиете много течности.</strong><br />\n— Je vais vous prescrire un sirop contre la toux et des pastilles / comprimés pour la gorge. Vous devez vous reposer et boire beaucoup de liquides.</p>\n<p><strong>— Благодаря ви много, докторе! Довиждане!</strong><br />\n— Merci beaucoup, docteur ! Au revoir !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les pronoms personnels compléments d'objet indirect (COI) courts :</strong><br />\nComme pour le COD, les formes courtes du COI (datif) sont très fréquentes en bulgare :</p>\n<ul>\n<li>\n<p><strong>ми</strong> (me / à moi)</p>\n</li>\n<li>\n<p><strong>ти</strong> (te / à toi)</p>\n</li>\n<li>\n<p><strong>му</strong> (lui / à lui)</p>\n</li>\n<li>\n<p><strong>ѝ</strong> (lui / à elle)</p>\n</li>\n<li>\n<p><strong>ни</strong> (nous / à nous)</p>\n</li>\n<li>\n<p><strong>ви</strong> (vous / à vous)</p>\n</li>\n<li>\n<p><strong>им</strong> (leur / à eux, elles)<br />\n<em>Exemple :</em> <em>Ще <strong>ви</strong> изпиша рецепта.</em> — Je vais vous écrire une ordonnance.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Exprimer la douleur physique avec le verbe <em>боля</em> (faire mal) :</strong><br />\nLe verbe <em>боля</em> s'accorde en genre et en nombre avec la <strong>partie du corps qui fait mal</strong> (3e personne du singulier ou du pluriel), et la personne qui ressent la douleur est exprimée par le <strong>pronom COD court</strong> (<em>ме, те, го, я, ни, ви, ги</em>) :</p>\n<ul>\n<li>\n<p><strong>Боли ме</strong> главата. — J'ai mal à la tête. <em>(Litt. : Fait-mal me la-tête — fém. sing.)</em></p>\n</li>\n<li>\n<p><strong>Боли ме</strong> гърлото. — J'ai mal à la gorge. <em>(neutre sing.)</em></p>\n</li>\n<li>\n<p><strong>Боли ме</strong> зъбът / коремът. — J'ai mal à la dent / au ventre. <em>(masc. sing.)</em></p>\n</li>\n<li>\n<p><strong>Болят ме</strong> очите / краката. — J'ai mal aux yeux / aux jambes. <em>(pluriel → болят)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les parties du corps (<em>части на тялото</em>) :</strong><br />\n<em>глава</em> (tête - fém.), <em>око</em> (œil - neutre, pl. <em>очи</em>), <em>ухо</em> (oreille - neutre, pl. <em>уши</em>), <em>нос</em> (nez - masc.), <em>гърло</em> (gorge - neutre), <em>ръка</em> (main / bras - fém., pl. <em>ръце</em>), <em>крак</em> (pied / jambe - masc., pl. <em>крака</em>), <em>корем</em> (ventre - masc.), <em>зъб</em> (dent - masc.).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La Bulgarie est réputée pour la richesse de ses <strong>sources minérales et thermales</strong> (<em>минерални извори</em>) — on en dénombre plus de 500 à travers le pays. Des stations thermales comme <strong>Velingrad</strong> (<em>Велинград</em>, surnommée la « capitale des spas des Balkans »), <strong>Hisarya</strong> (<em>Хисаря</em>) ou <strong>Sapareva Banya</strong> (<em>Сапарева баня</em>, connue pour son geyser d'eau chaude à plus de 100 °C) attirent de nombreux visiteurs en quête de détente et de soins.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec <em>боли</em> ou <em>болят</em> et le pronom COD court approprié (<em>ме, я, го, ни</em>).</strong></p>\n<ol>\n<li>\n<p>Много _<strong><strong><strong>_</strong> _</strong></strong><strong>_</strong> главата днес (аз).</p>\n</li>\n<li>\n<p>_<strong><strong><strong>_</strong> _</strong></strong><strong>_</strong> краката след дълга разходка (аз).</p>\n</li>\n<li>\n<p>Мария има температура и _<strong><strong><strong>_</strong> _</strong></strong><strong>_</strong> гърлото (тя).</p>\n</li>\n<li>\n<p>Студено е и _<strong><strong><strong>_</strong> _</strong></strong><strong>_</strong> ръцете (ние).</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>I don't feel well today.</p>\n</li>\n<li>\n<p>He has a cough and a cold.</p>\n</li>\n<li>\n<p>You must rest and drink water.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. ме боли | 2. Болят ме | 3. я боли | 4. ни болят.<br />\n<em>Ex. 2 :</em> 1. Днес не се чувствам добре. | 2. Той има кашлица и хрема. | 3. Трябва да почивате и да пиете вода.</p>\n"},{"id":"lecon-17","n":17,"bg":"СЕДЕМНАДЕСЕТИ УРОК","t":"Le logement et la maison","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Здравей, Мартин! Нов ли е този апартамент?</strong><br />\n— Salut, Martin ! Est-il nouvel cet appartement ? <em>(Litt. : Nouveau est-ce-que cet appartement ?)</em></p>\n<p><strong>— Здравей, Софи! Да, нанесох се миналия месец. Заповядай вътре!</strong><br />\n— Salut, Sophie ! Oui, j'ai emménagé le mois dernier. Entre / Je t'en prie à l'intérieur !</p>\n<p><strong>— Много е хубав и уютен! Колко стаи има?</strong><br />\n— Il est très joli et accueillant / confortable ! Combien de pièces a-t-il ?</p>\n<p><strong>— Има хол, спалня, малка кухня, баня и балкон.</strong><br />\n— Il a un séjour, une chambre à coucher, une petite cuisine, une salle de bain et un balcon.</p>\n<p><strong>— Холът е наистина голям! Диванът е точно срещу телевизора, а масата е до прозореца.</strong><br />\n— Le séjour est vraiment grand ! Le canapé est juste en face de la télévision, et la table est près de la fenêtre.</p>\n<p><strong>— Да, тук прекарвам най-много време. А ето я и кухнята — хладилникът е вляво, а печката е вдясно.</strong><br />\n— Oui, ici je passe le plus de temps. Et voici aussi la cuisine — le réfrigérateur est à gauche, et la cuisinière est à droite.</p>\n<p><strong>— Имаш прекрасен изглед от балкона към града!</strong><br />\n— Tu as une vue magnifique depuis le balcon vers la ville !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les adjectifs démonstratifs (<em>този, тази, това, тези</em>) :</strong><br />\nIls désignent un être ou un objet proche (ce / cet / cette / ces) et s'accordent en genre et en nombre avec le nom :</p>\n<ul>\n<li>\n<p><strong>този</strong> (masculin singulier) : <em>този апартамент</em> (cet appartement)</p>\n</li>\n<li>\n<p><strong>тази</strong> (féminin singulier) : <em>тази стая</em> (cette pièce)</p>\n</li>\n<li>\n<p><strong>това</strong> (neutre singulier) : <em>това легло</em> (ce lit)</p>\n</li>\n<li>\n<p><strong>тези</strong> (pluriel, tous genres) : <em>тези прозорци</em> (ces fenêtres)<br />\n<em>(Le nom qui suit un démonstratif ne prend jamais l'article défini.)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les prépositions de lieu :</strong></p>\n<ul>\n<li>\n<p><strong>в / във</strong> : dans / à (<em>в стаята</em> - dans la pièce)</p>\n</li>\n<li>\n<p><strong>на</strong> : sur / à (<em>на масата</em> - sur la table, <em>на балкона</em> - sur le balcon)</p>\n</li>\n<li>\n<p><strong>до</strong> : à côté de / près de (<em>до прозореца</em> - près de la fenêtre)</p>\n</li>\n<li>\n<p><strong>пред</strong> : devant (<em>пред вратата</em> - devant la porte)</p>\n</li>\n<li>\n<p><strong>зад</strong> : derrière (<em>зад дивана</em> - derrière le canapé)</p>\n</li>\n<li>\n<p><strong>под</strong> : sous (<em>под масата</em> - sous la table)</p>\n</li>\n<li>\n<p><strong>над</strong> : au-dessus de (<em>над леглото</em> - au-dessus du lit)</p>\n</li>\n<li>\n<p><strong>между</strong> : entre (<em>между шкафа и стола</em> - entre l'armoire et la chaise)<br />\n<em>(Après une préposition, un nom masculin singulier prend la forme définie courte en <strong>-а / -я</strong> : <em>под стол<strong>а</strong></em>.)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les meubles et pièces (<em>мебели и стаи</em>) :</strong><br />\n<em>хол</em> (séjour / salon), <em>спалня</em> (chambre), <em>кухня</em> (cuisine), <em>баня</em> (salle de bain), <em>врата</em> (porte), <em>прозорец</em> (fenêtre), <em>легло</em> (lit), <em>диван</em> (canapé), <em>стол</em> (chaise), <em>маса</em> (table), <em>шкаф</em> (armoire / placard), <em>хладилник</em> (réfrigérateur).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Dans des villes historiques comme <strong>Koprivshtitsa</strong> (<em>Копривщица</em>), <strong>Tryavna</strong> (<em>Трявна</em>) ou <strong>Veliko Tarnovo</strong> (<em>Велико Търново</em>), on peut admirer l'architecture de la Renaissance bulgare (<em>Възраждане</em>, XVIIIe–XIXe siècles) : grandes maisons en bois et en pierre aux façades peintes, aux étages en encorbellement (<em>еркери</em>) surplombant la rue et aux cours intérieures fleuries.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec le démonstratif correct (<em>този, тази, това, тези</em>).</strong></p>\n<ol>\n<li>\n<p>________ кухня е много малка.</p>\n</li>\n<li>\n<p>________ диван е удобен (confortable).</p>\n</li>\n<li>\n<p>________ книги са нови.</p>\n</li>\n<li>\n<p>________ легло е в спалнята.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Complétez avec la préposition de lieu qui convient (<em>в, на, под, над, до</em>).</strong></p>\n<ol>\n<li>\n<p>Книгата е ________ масата.</p>\n</li>\n<li>\n<p>Колата е ________ гаража (le garage - masc.).</p>\n</li>\n<li>\n<p>Лампата е ________ масата.</p>\n</li>\n<li>\n<p>Котката (le chat - fém.) спи (dort) ________ дивана.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Тази | 2. Този | 3. Тези | 4. Това.<br />\n<em>Ex. 2 :</em> 1. на | 2. в | 3. над | 4. под.</p>\n"},{"id":"lecon-18","n":18,"bg":"ОСЕМНАДЕСЕТИ УРОК","t":"Les vêtements et la mode","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Търся една лятна рокля. Можете ли да ми помогнете?</strong><br />\n— Bonjour ! Je cherche une robe d'été. Pouvez-vous m'aider ?</p>\n<p><strong>— Добър ден! Разбира се. Какъв размер носите и какъв цвят предпочитате?</strong><br />\n— Bonjour ! Bien sûr. Quelle taille portez-vous et quelle couleur préférez-vous ?</p>\n<p><strong>— Нося размер трийсет и осем. Харесвам светли цветове — бяло, синьо или зелено.</strong><br />\n— Je porte la taille trente-huit. J'aime les couleurs claires — blanc, bleu ou vert.</p>\n<p><strong>— Ето тази синя рокля е много хубава и по-евтина от другата.</strong><br />\n— Voici cette robe bleue est très jolie et moins chère / plus bon marché que l'autre.</p>\n<p><strong>— А тази зелена по-дълга ли е?</strong><br />\n— Et cette verte est-elle plus longue ?</p>\n<p><strong>— Не, тя е по-къса, но е от много хубав плат. Къде е пробната?</strong><br />\n— Non, elle est plus courte, mais elle est dans un très beau tissu. Où est la cabine d'essayage ?</p>\n<p><strong>— Пробната е там, вдясно. Заповядайте да я пробвате!</strong><br />\n— La cabine d'essayage est là-bas, à droite. Je vous en prie, essayez-la !</p>\n<p><em>(След пробната / Après l'essayage)</em></p>\n<p><strong>— Синята рокля ми стои чудесно, но ми е малко широка. Имате ли я в по-малък размер?</strong><br />\n— La robe bleue me va merveilleusement bien, mais elle est un peu large pour moi. L'avez-vous dans une taille plus petite ?</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le comparatif et le superlatif des adjectifs et adverbes :</strong><br />\nLa formation des degrés de comparaison est entièrement régulière en bulgare :</p>\n<ul>\n<li>\n<p><strong>Comparatif de supériorité :</strong> on ajoute le préfixe <strong>по-</strong> (lié par un trait d'union) devant l'adjectif ou l'adverbe :</p>\n<ul>\n<li>\n<p><em>хубав</em> (beau) → <strong>по-хубав</strong> (plus beau)</p>\n</li>\n<li>\n<p><em>голям</em> (grand) → <strong>по-голям</strong> (plus grand)</p>\n</li>\n<li>\n<p><em>бързо</em> (vite) → <strong>по-бързо</strong> (plus vite)</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Superlatif relatif de supériorité :</strong> on ajoute le préfixe <strong>най-</strong> (lié par un trait d'union) devant l'adjectif ou l'adverbe :</p>\n<ul>\n<li>\n<p><em>хубав</em> → <strong>най-хубав</strong> (le plus beau)</p>\n</li>\n<li>\n<p><em>добър</em> (bon) → <strong>най-добър</strong> (le meilleur)</p>\n</li>\n<li>\n<p><em>много</em> (beaucoup) → <strong>най-много</strong> (le plus / davantage).</p>\n</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Exprimer la comparaison (« que ») :</strong><br />\nAprès un comparatif, « que » se traduit par <strong>от</strong> :<br />\n<em>Тази рокля е по-евтина <strong>от</strong> другата.</em> — Cette robe est moins chère que l'autre.</p>\n</li>\n<li>\n<p><strong>Les vêtements et les couleurs (<em>дрехи и цветове</em>) :</strong></p>\n<ul>\n<li><em>рокля</em> (robe), <em>пола</em> (jupe), <em>риза</em> (chemise), <em>панталон</em> (pantalon), <em>яке</em> (veste / blouson), <em>палто</em> (manteau), <em>обувки</em> (chaussures - pl.).</li>\n<li><em>бял</em> (blanc), <em>черен</em> (noir), <em>червен</em> (rouge), <em>син</em> (bleu), <em>зелен</em> (vert), <em>жълт</em> (jaune), <em>сив</em> (gris), <em>кафяв</em> (marron).</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Les motifs géométriques et floraux brodés sur les costumes traditionnels bulgares (<em>носии</em>) sont appelés <strong>шевица</strong> (<em>shevitsa</em>). Chaque région possède ses propres motifs et codes de couleurs (le rouge dominant symbolise la vie, la santé et la force), autrefois porteurs d'informations sur l'origine géographique et le statut social.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Formez le comparatif (по-) et le superlatif (най-) des adjectifs suivants.</strong></p>\n<ol>\n<li>\n<p>нов → _<strong><strong><strong>_ / _</strong></strong></strong>_</p>\n</li>\n<li>\n<p>скъп (cher) → _<strong><strong><strong>_ / _</strong></strong></strong>_</p>\n</li>\n<li>\n<p>хубава → _<strong><strong><strong>_ / _</strong></strong></strong>_</p>\n</li>\n<li>\n<p>студен → _<strong><strong><strong>_ / _</strong></strong></strong>_</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>This shirt is nicer than that one (онази).</p>\n</li>\n<li>\n<p>It is the best solution (решение - neutre).</p>\n</li>\n<li>\n<p>I wear size forty.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. по-нов / най-нов | 2. по-скъп / най-скъп | 3. по-хубава / най-хубава | 4. по-студен / най-студен.<br />\n<em>Ex. 2 :</em> 1. Тази риза е по-хубава от онази. | 2. Това е най-доброто решение. | 3. Нося размер четирийсет.</p>\n"},{"id":"lecon-19","n":19,"bg":"ДЕВЕТНАДЕСЕТИ УРОК","t":"Au téléphone","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Ало! Добър ден!</strong><br />\n— Allô ! Bonjour !</p>\n<p><strong>— Добър ден! Мога ли да разговарям с господин Димитров, моля?</strong><br />\n— Bonjour ! Puis-je parler avec monsieur Dimitrov, s'il vous plaît ?</p>\n<p><strong>— Съжалявам, в момента той не е в офиса. Кой се обажда?</strong><br />\n— Je suis désolé, en ce moment il n'est pas au bureau. Qui appelle ? <em>(Litt. : Qui se-annonce / appelle ?)</em></p>\n<p><strong>— Обажда се Александър Петров от фирма «Балкан». Бихте ли му предали, че ще се обадя пак утре сутрин?</strong><br />\n— C'est Alexandre Petrov de la société « Balkan » qui appelle. Voudriez-vous lui transmettre que je rappellerai demain matin ?</p>\n<p><strong>— Разбира се, ще му предам. Искате ли да оставите съобщение?</strong><br />\n— Bien sûr, je lui transmettrai. Voulez-vous laisser un message ?</p>\n<p><strong>— Не, благодаря, само му кажете, че договорът е готов.</strong><br />\n— Non, merci, dites-lui seulement que le contrat est prêt.</p>\n<p>**— Добре, записах си. Хубав ден!»<br />\n— Bien, j'ai noté. Bonne journée !</p>\n<p><strong>— Благодаря, довиждане!</strong><br />\n— Merci, au revoir !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Introduction à l'aspect verbal (imperfectif / perfectif) :</strong><br />\nC'est une notion clé des langues slaves : la plupart des verbes bulgares existent en <strong>paires aspectuelles</strong> :</p>\n<ul>\n<li>\n<p><strong>L'aspect imperfectif (<em>несвършен вид</em>)</strong> exprime une action en cours, habituelle, répétée ou un processus sans limite précise : <em>обаждам се</em> (être en train d'appeler / appeler régulièrement), <em>предавам</em> (transmettre / être en train de transmettre).</p>\n</li>\n<li>\n<p><strong>L'aspect perfectif (<em>свършен вид</em>)</strong> exprime une action envisagée comme un tout achevé, ponctuel ou mené à son terme : <em>обадя се</em> (passer un coup de fil / rappeler à un moment précis), <em>предам</em> (avoir fini de transmettre).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Aspect et temps verbaux :</strong></p>\n<ul>\n<li>\n<p>Au <strong>présent</strong>, on utilise presque exclusivement l'<strong>imperfectif</strong> (<em>Обаждам се сега</em> - J'appelle maintenant).</p>\n</li>\n<li>\n<p>Après <strong>ще</strong> (futur) ou <strong>да</strong>, on peut employer <strong>les deux aspects</strong> selon le sens voulu : <em>Ще се обаждам всеки ден</em> (J'appellerai tous les jours - imperfectif) vs <em>Ще ти се обадя утре</em> (Je t'appellerai demain / je te passerai un coup de fil - perfectif).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les verbes pronominaux avec <em>се</em> :</strong><br />\nDe nombreux verbes sont accompagnés de la particule réflexive courte <strong>се</strong> : <em>обаждам се</em> (appeler quelqu'un / se manifester), <em>чувствам се</em> (se sentir), <em>казвам се</em> (s'appeler). Elle suit les mêmes règles de placement que les pronoms COD courts (<em>Не <strong>се</strong> обаждам</em> - Je n'appelle pas).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>En bulgare, les prénoms et noms de famille se déclinent ou s'accordent parfois selon le genre : les noms de famille masculins se terminent souvent par <strong>-ов / -ев</strong> (<em>Димитров, Петров, Иванов</em>), tandis que les noms féminins correspondants prennent un <strong>-а</strong> final (<em>Димитрова, Петрова, Иванова</em>).</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Choisissez le verbe qui convient au contexte (action répétée/en cours ou action ponctuelle future).</strong></p>\n<ol>\n<li>\n<p>Утре ще ________ (се обаждам / се обадя) на лекаря.</p>\n</li>\n<li>\n<p>Всеки ден ________ (предавам / предам) новините.</p>\n</li>\n<li>\n<p>Искам да ________ (оставям / оставя) едно кратко съобщение.</p>\n</li>\n<li>\n<p>Кой ________ (се обажда / се обади) в момента?</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Can I speak with Maria, please ?</p>\n</li>\n<li>\n<p>I will call you (ти) tomorrow at ten.</p>\n</li>\n<li>\n<p>Sorry, wrong number (грешен номер).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. се обадя | 2. предавам | 3. оставя | 4. се обажда.<br />\n<em>Ex. 2 :</em> 1. Мога ли да разговарям с Мария, моля? | 2. Ще ти се обадя утре в десет. | 3. Извинете, грешен номер.</p>\n"},{"id":"lecon-20","n":20,"bg":"ДВАДЕСЕТИ УРОК","t":"Que s'est-il passé hier ?","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Здравей, Ивайло! Къде беше вчера? Не те видях в университета.</strong><br />\n— Salut, Ivaylo ! Où étais-tu hier ? Je ne t'ai pas vu à l'université.</p>\n<p><strong>— Здравей, Даниела! Вчера отидох на екскурзия до Рилския манастир.</strong><br />\n— Salut, Daniela ! Hier je suis allé en excursion jusqu'au monastère de Rila.</p>\n<p><strong>— О, колко хубаво! Сам ли отиде или с приятели?</strong><br />\n— Oh, comme c'est bien ! Es-tu allé seul ou avec des amis ?</p>\n<p><strong>— Отидох с двама приятели. Тръгнахме рано сутринта в седем часа и пристигнахме в девет и половина.</strong><br />\n— Je suis allé avec deux amis. Nous sommes partis tôt le matin à sept heures et nous sommes arrivés à neuf heures et demie.</p>\n<p><strong>— Какво видяхте там?</strong><br />\n— Qu'avez-vous vu là-bas ?</p>\n<p><strong>— Разгледахме църквата и музея, снимахме много и обядвахме в един малък ресторант наблизо. Времето беше прекрасно!</strong><br />\n— Nous avons visité l'église et le musée, nous avons pris beaucoup de photos et nous avons déjeuné dans un petit restaurant tout près. Le temps était magnifique !</p>\n<p><strong>— А кога се върнахте в София?</strong><br />\n— Et quand êtes-vous rentrés à Sofia ?</p>\n<p><strong>— Върнахме се вечерта, около осем часа. Много ни хареса!</strong><br />\n— Nous sommes rentrés le soir, vers huit heures. Cela nous a beaucoup plu !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'aoriste (<em>минало свършено време</em>) :</strong><br />\nL'aoriste est le temps du récit pour les <strong>actions ponctuelles ou achevées dans le passé</strong> (équivalent fréquent du passé composé ou du passé simple français dans une narration) :</p>\n<ul>\n<li>\n<p><strong>Verbes en -а / -я (1re conjugaison) :</strong><br />\n<em>чета</em> (lire) → <em>четох, чете, чете, четохме, четохте, четоха</em> (2e et 3e pers. sing. sans <em>-х</em>, avec voyelle thématique <em>-е-</em>).<br />\n<em>видя</em> (voir - perf.) → <em>видях, видя, видя, видяхме, видяхте, видяха</em>.</p>\n</li>\n<li>\n<p><strong>Verbes en -и- (2e conjugaison) :</strong><br />\n<em>говоря</em> (parler) → <em>говорих, говори, говори, говорихме, говорихте, говориха</em>.</p>\n</li>\n<li>\n<p><strong>Verbes en -ам / -ям (3e conjugaison) :</strong><br />\n<em>снимам</em> (photographier) → <em>снимах, снима, снима, снимахме, снимахте, снимаха</em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le passé du verbe <em>съм</em> (être) :</strong></p>\n<ul>\n<li>\n<p>(аз) <strong>бях</strong> — j'étais / j'ai été</p>\n</li>\n<li>\n<p>(ти) <strong>беше / бе</strong> — tu étais</p>\n</li>\n<li>\n<p>(той, тя, то) <strong>беше / бе</strong> — il, elle était</p>\n</li>\n<li>\n<p>(ние) <strong>бяхме</strong> — nous étions</p>\n</li>\n<li>\n<p>(вие) <strong>бяхте</strong> — vous étiez</p>\n</li>\n<li>\n<p>(те) <strong>бяха</strong> — ils, elles étaient.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les verbes de mouvement (paire imperfectif / perfectif) :</strong></p>\n<ul>\n<li>\n<p><strong>отивам</strong> (imp.) / <strong>отида</strong> (perf.) : aller. Aoriste perf. : <em>отидох, отиде, отиде, отидохме, отидохте, отидоха</em>.</p>\n</li>\n<li>\n<p><strong>връщам се</strong> (imp.) / <strong>върна се</strong> (perf.) : revenir / rentrer. Aoriste perf. : <em>върнах се, върна се, върна се, върнахме се, върнахте се, върнаха се</em>.</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Fondé au Xe siècle par saint Jean de Rila (<em>Св. Иван Рилски</em>), le <strong>monastère de Rila</strong> (<em>Рилски манастир</em>), niché à 1 147 m d'altitude dans les montagnes du Rila, est le plus grand et le plus célèbre monastère orthodoxe de Bulgarie, inscrit au patrimoine mondial de l'UNESCO. Ses fresques colorées et son architecture majestueuse en font un haut lieu spirituel et culturel.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes entre parenthèses à l'aoriste.</strong></p>\n<ol>\n<li>\n<p>Вчера ние ________ (отида) на екскурзия.</p>\n</li>\n<li>\n<p>Той ________ (говоря) с директора вчера.</p>\n</li>\n<li>\n<p>Къде ________ (съм - ти) снощи (hier soir)?</p>\n</li>\n<li>\n<p>Аз ________ (снимам) много хубави снимки.</p>\n</li>\n<li>\n<p>Те ________ (върна се) в девет часа.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Yesterday we arrived at six o'clock.</p>\n</li>\n<li>\n<p>Did you (ти) see Maria ?</p>\n</li>\n<li>\n<p>The weather was cold, but sunny.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. отидохме | 2. говори | 3. беше (ou бе) | 4. снимах | 5. върнаха се.<br />\n<em>Ex. 2 :</em> 1. Вчера пристигнахме в шест часа. | 2. Видя ли Мария? | 3. Времето беше студено, но слънчево.</p>\n"},{"id":"lecon-21","n":21,"bg":"ДВАДЕСЕТ И ПЪРВИ УРОК","t":"Révision et synthèse","html":"<h3>Обобщителен текст (Texte de synthèse)</h3>\n<p>Миналата седмица бях в командировка в Пловдив. Тръгнах от София в понеделник сутринта с бързия влак. Пътувах около два часа и половина и пристигнах навреме. В вторник ме болеше малко главата, затова отидох до аптеката и си купих лекарства. През останалите дни работих много, но вечерта се разхождах в Стария град и опитах различни български ястия. В петък следобед се върнах в София с автобус. Следващата седмица няма да пътувам, защото ще остана в офиса и ще подготвя новия проект.</p>\n<p><strong>Traduction :</strong><br />\nLa semaine dernière j'étais en déplacement professionnel à Plovdiv. Je suis parti de Sofia lundi matin par le train rapide. J'ai voyagé environ deux heures et demie et je suis arrivé à l'heure. Mardi j'avais un peu mal à la tête, c'est pourquoi je suis allé à la pharmacie et je me suis acheté des médicaments. Les autres jours j'ai beaucoup travaillé, mais le soir je me promenais dans la Vieille Ville et j'ai goûté différents plats bulgares. Vendredi après-midi je suis rentré à Sofia en bus. La semaine prochaine je ne voyagerai pas, parce que je resterai au bureau et je préparerai le nouveau projet.</p>\n<h3>Граматичен преговор (Récapitulatif grammatical des leçons 15 à 20)</h3>\n<ol>\n<li>\n<p><strong>Futur simple :</strong> <strong>ще</strong> + présent (<em>ще пътувам</em>). Négation : <strong>няма да</strong> + présent (<em>няма да пътувам</em>).</p>\n</li>\n<li>\n<p><strong>Douleur physique :</strong> <em>боли ме / те / го / я / ни / ви / ги</em> + nom au singulier (<em>боли ме главата</em>) ou <em>болят ме...</em> + nom au pluriel (<em>болят ме краката</em>).</p>\n</li>\n<li>\n<p><strong>Démonstratifs :</strong> <em>този, тази, това, тези</em> (accord en genre et en nombre, sans article défini sur le nom).</p>\n</li>\n<li>\n<p><strong>Comparatif et superlatif :</strong> préfixes <strong>по-</strong> (<em>по-хубав</em>) et <strong>най-</strong> (<em>най-хубав</em>) ; comparaison avec <strong>от</strong>.</p>\n</li>\n<li>\n<p><strong>Aoriste :</strong> temps des actions ponctuelles/achevées dans le passé (<em>отидох, отиде, отидохме</em> ; <em>бях, беше, бяхме</em>).</p>\n</li>\n</ol>\n<h3>Упражнения за преговор (Exercices de révision)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes entre parenthèses au temps qui convient (présent, futur avec ще/няма да ou aoriste).</strong></p>\n<ol>\n<li>\n<p>Вчера ние ________ (отида) на кино.</p>\n</li>\n<li>\n<p>Утре той ________ (не дойда) на работа.</p>\n</li>\n<li>\n<p>Сега ________ (боли - тя) гърлото.</p>\n</li>\n<li>\n<p>След два дни ще ________ (пътувам) за морето.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>This room is larger than that one (онази).</p>\n</li>\n<li>\n<p>Yesterday I didn't feel well.</p>\n</li>\n<li>\n<p>Tomorrow we will go to Plovdiv by train.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. отидохме | 2. няма да дойде | 3. я боли | 4. пътуваме.<br />\n<em>Ex. 2 :</em> 1. Тази стая е по-голяма от онази. | 2. Вчера не се чувствах добре. | 3. Утре ще отидем в Пловдив с влак.</p>\n"},{"id":"lecon-22","n":22,"bg":"ДВАДЕСЕТ И ВТОРИ УРОК","t":"Souvenirs d'enfance","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Като дете къде прекарваше лятната ваканция, бабо?</strong><br />\n— Quand tu étais enfant, où passais-tu les vacances d'été, grand-mère ?</p>\n<p><strong>— Прекарвах ги на село при баба си и дядо си. Всяко лято отивахме там веднага след края на учебната година.</strong><br />\n— Je les passais au village chez ma grand-mère et mon grand-père. Chaque été nous y allions aussitôt après la fin de l'année scolaire.</p>\n<p><strong>— Какво правехте там по цял ден?</strong><br />\n— Que faisiez-vous là-bas toute la journée ?</p>\n<p><strong>— Играехме навън с другите деца, беряхме плодове от градината и се къпехме в реката, когато беше много горещо.</strong><br />\n— Nous jouions dehors avec les autres enfants, nous cueillions des fruits dans le jardin et nous nous baignions dans la rivière quand il faisait très chaud.</p>\n<p><strong>— А имахте ли телевизор?</strong><br />\n— Et aviez-vous une télévision ?</p>\n<p><strong>— Не, нямахме телевизор, нито компютри. Вечерта баба ни разказваше приказки край огнището или пеехме народни песни.</strong><br />\n— Non, nous n'avions pas de télévision, ni d'ordinateurs. Le soir grand-mère nous racontait des contes près de l'âtre ou nous chantions des chansons populaires.</p>\n<p><strong>— Звучи толкова хубаво и спокойно!</strong><br />\n— Cela a l'air si beau et paisible !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'imparfait (<em>минало несвършено време</em>) :</strong><br />\nL'imparfait exprime une <strong>action habituelle, répétée, durable ou en cours dans le passé</strong> (équivalent fréquent de l'imparfait français) :</p>\n<ul>\n<li>\n<p><strong>1re conjugaison (en -е- au présent) :</strong> <em>чета</em> (lire) → <em>четях, четеше, четеше, четяхме, четяхте, четяха</em> (la voyelle <em>-е-</em> passe à <em>-я-</em> devant <em>-х / -хме / -хте / -ха</em> lorsque l'accent tombe sur elle).</p>\n</li>\n<li>\n<p><strong>2e conjugaison (en -и- au présent) :</strong> <em>ходя</em> (aller) → <em>ходех, ходеше, ходеше, ходехме, ходехте, ходеха</em>.</p>\n</li>\n<li>\n<p><strong>3e conjugaison (en -а / -ям au présent) :</strong> <em>играя</em> (jouer) → <em>играех, играеше, играеше, играехме, играехте, играеха</em>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Aoriste vs Imparfait :</strong></p>\n<ul>\n<li>\n<p><strong>Aoriste :</strong> <em>Вчера <strong>отидох</strong> на кино.</em> (Action ponctuelle, achevée hier).</p>\n</li>\n<li>\n<p><strong>Imparfait :</strong> <em>Като дете <strong>ходех</strong> на кино всяка неделя.</em> (Action répétée / habitude dans le passé).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les mots liés aux souvenirs et au temps passé :</strong><br />\n<em>детство</em> (enfance), <em>спомен</em> (souvenir), <em>ваканция</em> (vacances), <em>село</em> (village), <em>приказка</em> (conte), <em>песен</em> (chanson), <em>тогава</em> (alors / à cette époque), <em>някога</em> (autrefois).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Le folklore bulgare est riche d'un vaste patrimoine de <strong>contes populaires</strong> (<em>народни приказки</em>), de fables et de légendes (notamment autour du personnage malicieux de <em>Хитър Петър</em> — Pierre le Rusé). Les chants populaires (<em>народни песни</em>) accompagnent tous les moments de la vie traditionnelle, des travaux des champs aux fêtes calendaires.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes entre parenthèses à l'imparfait.</strong></p>\n<ol>\n<li>\n<p>Като дете аз много ________ (чета) приказки.</p>\n</li>\n<li>\n<p>Всяко лято ние ________ (ходя) на село.</p>\n</li>\n<li>\n<p>Когато бях малка, ________ (имам) куче.</p>\n</li>\n<li>\n<p>Те често ________ (пея - chanter : пея, пееш, пее...) песни вечерта.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>When I was little, we lived in Sofia.</p>\n</li>\n<li>\n<p>Every morning he drank (пия) coffee.</p>\n</li>\n<li>\n<p>Yesterday we went (отида) to the museum.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. четях | 2. ходехме | 3. имах | 4. пееха.<br />\n<em>Ex. 2 :</em> 1. Като бях малък / малка, живеехме в София. | 2. Всяка сутрин той пиеше кафе. | 3. Вчера отидохме в музея.</p>\n"},{"id":"lecon-23","n":23,"bg":"ДВАДЕСЕТ И ТРЕТИ УРОК","t":"Le travail et les professions","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Къде работиш в момента, Ирена?</strong><br />\n— Où travailles-tu en ce moment, Irena ?</p>\n<p><strong>— Работя като преводачка в една международна компания в София.</strong><br />\n— Je travaille comme traductrice dans une entreprise internationale à Sofia.</p>\n<p><strong>— Колко езици владееш?</strong><br />\n— Combien de langues maîtrises-tu ?</p>\n<p><strong>— Владея свободно френски, английски и испански, а сега уча и немски.</strong><br />\n— Je maîtrise couramment le français, l'anglais et l'espagnol, et maintenant j'apprends aussi l'allemand.</p>\n<p><strong>— Много интересно! Доволна ли си от работата си и от колегите?</strong><br />\n— Très intéressant ! Es-tu satisfaite de ton travail et de tes collègues ?</p>\n<p><strong>— Да, много съм доволна. Работата е динамична, понякога имаме дълги срещи, но екипът е чудесен.</strong><br />\n— Oui, je suis très satisfaite. Le travail est dynamique, parfois nous avons de longues réunions, mais l'équipe est merveilleuse.</p>\n<p><strong>— А какъв е съпругът ти по професия?</strong><br />\n— Et quelle est la profession de ton mari ? <em>(Litt. : Et quel est ton-mari par profession ?)</em></p>\n<p><strong>— Той е архитект и работи на свободна практика.</strong><br />\n— Il est architecte et il travaille en indépendant / freelance.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les noms de professions au masculin et au féminin :</strong><br />\nDe nombreux noms de métiers forment leur féminin en ajoutant <strong>-ка</strong> (parfois avec modification de la consonne finale) :</p>\n<ul>\n<li>\n<p><em>преводач</em> (traducteur) → <em>преводач<strong>ка</strong></em> (traductrice)</p>\n</li>\n<li>\n<p><em>учител</em> (enseignant) → <em>учител<strong>ка</strong></em> (enseignante)</p>\n</li>\n<li>\n<p><em>лекар</em> (médecin) → <em>лекар<strong>ка</strong></em> (médecin - fém.)</p>\n</li>\n<li>\n<p><em>студент</em> (étudiant) → <em>студент<strong>ка</strong></em> (étudiante)</p>\n</li>\n<li>\n<p><em>журналист</em> (journaliste) → <em>журналист<strong>ка</strong></em>.<br />\n<em>(Certains métiers restent identiques aux deux genres, comme <strong>инженер</strong>, <strong>архитект</strong>, <strong>директор</strong>.)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Dire « travailler comme... » et exprimer la satisfaction :</strong></p>\n<ul>\n<li>\n<p><strong>Работя като + profession (sans article) :</strong> <em>Работя като преводач.</em> (Je travaille comme traducteur.)</p>\n</li>\n<li>\n<p><strong>Доволен съм от...</strong> (je suis satisfait de — masc.) / <strong>Доволна съм от...</strong> (fém.) / <strong>Доволни сме от...</strong> (pluriel) : <em>Доволна съм от работата си.</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les conjonctions de coordination et de subordination :</strong></p>\n<ul>\n<li>\n<p><strong>защото</strong> : parce que (<em>Не дойдох, <strong>защото</strong> бях болен</em> - Je ne suis pas venu parce que j'étais malade).</p>\n</li>\n<li>\n<p><strong>затова</strong> : c'est pourquoi (<em>Бях болен, <strong>затова</strong> не дойдох</em> - J'étais malade, c'est pourquoi je ne suis pas venu).</p>\n</li>\n<li>\n<p><strong>въпреки че</strong> : bien que / quoique.</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Ces dernières décennies, le secteur des technologies de l'information (<strong>IT</strong>), des services externalisés et des centres d'affaires internationaux s'est fortement développé à Sofia, Plovdiv et Varna, attirant de nombreux jeunes professionnels multilingues bulgares et étrangers.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Formez le féminin des noms de professions suivants.</strong></p>\n<ol>\n<li>\n<p>учител → ______________</p>\n</li>\n<li>\n<p>лекар → ______________</p>\n</li>\n<li>\n<p>студент → ______________</p>\n</li>\n<li>\n<p>журналист → ______________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>She works as a teacher in a school (училище).</p>\n</li>\n<li>\n<p>We are very satisfied with our new office (офис).</p>\n</li>\n<li>\n<p>I didn't come because I had a meeting.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. учителка | 2. лекарка | 3. студентка | 4. журналистка.<br />\n<em>Ex. 2 :</em> 1. Тя работи като учителка в едно училище. | 2. Много сме доволни от новия си офис. | 3. Не дойдох, защото имах среща.</p>\n"},{"id":"lecon-24","n":24,"bg":"ДВАДЕСЕТ И ЧЕТВЪРТИ УРОК","t":"La poste et les services","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Искам да изпратя това препоръчано писмо и този колет за Франция.</strong><br />\n— Bonjour ! Je veux envoyer cette lettre recommandée et ce colis pour la France.</p>\n<p><strong>— Добър ден! Сложите колета на везната, моля. Тежи един килограм и триста грама.</strong><br />\n— Bonjour ! Posez le colis sur la balance, s'il vous plaît. Il pèse un kilogramme et trois cents grammes.</p>\n<p><strong>— Колко ще струва изпращането със самолет?</strong><br />\n— Combien coûtera l'envoi par avion ?</p>\n<p><strong>— Въздушната поща за Франция струва двайсет и четири лева. Попълнете тази митническа декларация, моля.</strong><br />\n— Le courrier aérien pour la France coûte vingt-quatre leva. Remplissez cette déclaration douanière, s'il vous plaît.</p>\n<p><strong>— Добре. Искам да купя и няколко пощенски марки за картички.</strong><br />\n— Bien. Je veux acheter aussi quelques timbres-poste pour des cartes postales.</p>\n<p><strong>— Заповядайте пет марки по два лева. Не забравяйте да напишете пощенския код на адреса.</strong><br />\n— Voici cinq timbres à deux leva. N'oubliez pas d'écrire le code postal sur l'adresse.</p>\n<p><strong>— Благодаря ви. Колко време пътува писмото?</strong><br />\n— Merci à vous. Combien de temps voyage la lettre ?</p>\n<p><strong>— Обикновено около пет до седем работни дни.</strong><br />\n— D'habitude environ cinq à sept jours ouvrables.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>L'impératif (<em>повелително наклонение</em>) :</strong><br />\nL'impératif s'utilise pour donner un ordre, un conseil ou faire une demande polie. Il a deux formes : une forme familière (2e pers. singulier) et une forme plurielle / de politesse (2e pers. pluriel) :</p>\n<ul>\n<li>\n<p><strong>Verbes en -а / -я (1re conjugaison) :</strong><br />\n<em>чета</em> → <strong>чети!</strong> (lis !) / <strong>четете!</strong> (lisez !).</p>\n</li>\n<li>\n<p><strong>Verbes en -и- (2e conjugaison) :</strong><br />\n<em>говоря</em> → <strong>говори!</strong> (parle !) / <strong>говорете!</strong> (parlez !).</p>\n</li>\n<li>\n<p><strong>Verbes en -ам / -ям (3e conjugaison) :</strong><br />\n<em>попълвам</em> (remplir) → <strong>попълвай!</strong> / <strong>попълвайте!</strong>.</p>\n</li>\n<li>\n<p><strong>Verbes perfectifs (fréquents à l'impératif pour une action ponctuelle) :</strong><br />\n<em>напиша</em> (écrire) → <strong>напиши!</strong> / <strong>напишете!</strong>.<br />\n<em>сложа</em> (poser / mettre) → <strong>сложи!</strong> / <strong>сложете!</strong>.<br />\n<em>дам</em> (donner) → <strong>дай!</strong> / <strong>дайте!</strong>.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>L'impératif négatif :</strong><br />\nPour interdire ou conseiller de ne pas faire quelque chose, on utilise <strong>не</strong> + impératif (ou <strong>недей / недейте да</strong> + présent) :</p>\n<ul>\n<li>\n<p><strong>Не забравяй!</strong> / <strong>Не забравяйте!</strong> — N'oublie pas ! / N'oubliez pas !</p>\n</li>\n<li>\n<p><strong>Не пиши</strong> тук! — N'écris pas ici !</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les pronoms à l'impératif :</strong><br />\nLes pronoms courts (<em>ме, те, го, я, ни, ви, ги, се, си</em>) se placent <strong>juste après le verbe à l'impératif</strong> : <em>Кажи <strong>ми</strong>!</em> (Dis-moi !), <em>Обадете <strong>ми се</strong>!</em> (Appelez-moi !).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Le <strong>24 mai</strong> est la <em>Fête de l'alphabet, de la culture et de l'éducation bulgares</em> (<em>Ден на българската азбука, просвета и култура и на славянската книжовност</em>). Elle rend hommage aux saints frères <strong>Cyrille et Méthode</strong> (<em>Св. Св. Кирил и Методий</em>), créateurs de l'alphabet glagolitique au IXe siècle, et à leurs disciples qui développèrent l'alphabet cyrillique à l'école littéraire de Preslav et d'Ohrid.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes suivants à l'impératif (2e personne du pluriel / politesse).</strong></p>\n<ol>\n<li>\n<p>напиша (адреса) → ________________________</p>\n</li>\n<li>\n<p>попълвам (декларацията) → ________________________</p>\n</li>\n<li>\n<p>не забравям (паспорта) → ________________________</p>\n</li>\n<li>\n<p>се обадя (утре) → ________________________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Write the address here, please !</p>\n</li>\n<li>\n<p>Don't forget your (твоя) passport !</p>\n</li>\n<li>\n<p>Tell me (ти) the truth (истината).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Напишете адреса. | 2. Попълвайте декларацията. | 3. Не забравяйте паспорта. | 4. Обадете се утре.<br />\n<em>Ex. 2 :</em> 1. Напишете адреса тук, моля! | 2. Не забравяй паспорта си! | 3. Кажи ми истината.</p>\n"},{"id":"lecon-25","n":25,"bg":"ДВАДЕСЕТ И ПЕТИ УРОК","t":"Les fêtes et traditions","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Честит празник, Баба Марта! Честита пролет!</strong><br />\n— Joyeuse fête, Baba Marta ! Joyeux printemps !</p>\n<p><strong>— Честита да е, миличък! Ето ти една мартеница за здраве и щастие!</strong><br />\n— Qu'elle le soit, mon chéri ! Voici pour toi une marténitsa pour la santé et le bonheur !</p>\n<p><strong>— Благодаря, бабо! Каква красива мартеница — с пискюли от червена и бяла вълна!</strong><br />\n— Merci, grand-mère ! Quelle belle marténitsa — avec des glands en laine rouge et blanche !</p>\n<p><strong>— Знаеш ли легендата за Баба Марта?</strong><br />\n— Connais-tu la légende de Baba Marta ?</p>\n<p><strong>— Да, Баба Марта е капризна старица — когато се усмихва, времето е топло и слънчево, а когато се сърди, завалява сняг.</strong><br />\n— Oui, Baba Marta est une vieille dame capricieuse — quand elle sourit, le temps est chaud et ensoleillé, et quand elle se fâche, la neige se met à tomber.</p>\n<p><strong>— Точно така! И носим мартеницата на китката или на ревера, докато не видим щъркел или цъфнало дърво.</strong><br />\n— Exactement ! Et nous portons la marténitsa au poignet ou au revers, jusqu'à ce que nous voyions une cigogne ou un arbre en fleurs.</p>\n<p><strong>— А после я завързваме на някое плодно дръвче, за да ни носи плодородие.</strong><br />\n— Et ensuite nous l'accrochons à un arbre fruitier, pour qu'il nous porte fertilité.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le parfait (<em>минало неопределено време</em>) :</strong><br />\nLe parfait exprime un <strong>fait passé dont le résultat est présent ou qui est constaté sans précision de moment</strong>, ou encore une expérience vécue :</p>\n<ul>\n<li>\n<p>Il se forme avec le verbe <strong>съм</strong> au présent (<em>съм, си, е, сме, сте, са</em>) + le <strong>participe passé actif en -л</strong> (qui s'accorde en genre et en nombre avec le sujet).</p>\n</li>\n<li>\n<p><em>видя</em> (voir) → <strong>виждал съм / видял съм</strong> (j'ai vu / j'ai déjà vu).</p>\n</li>\n<li>\n<p><em>чел съм</em> (masc.) / <em>чела съм</em> (fém.) / <em>чели сме</em> (pluriel).<br />\n<em>(À la 3e personne du singulier, l'auxiliaire <strong>е</strong> est souvent omis à l'oral et dans certains contextes : <em>Той идвал ли е тук?</em> — Est-il déjà venu ici ?)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les vœux et formules festives :</strong></p>\n<ul>\n<li>\n<p><strong>Честит рожден ден!</strong> — Joyeux anniversaire !</p>\n</li>\n<li>\n<p><strong>Честита Нова година!</strong> — Bonne année !</p>\n</li>\n<li>\n<p><strong>Честита Коледа!</strong> — Joyeux Noël !</p>\n</li>\n<li>\n<p><strong>Честит Великден!</strong> — Joyeuses Pâques !</p>\n</li>\n<li>\n<p><strong>Честит имен ден!</strong> — Joyeuse fête du prénom !</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le but avec <em>за да</em> :</strong><br />\nPour exprimer le but (« pour que / afin de »), on utilise <strong>за да</strong> + verbe conjugué au présent :<br />\n<em>Носим мартеницата, <strong>за да</strong> сме здрави.</em> — Nous portons la marténitsa pour être en bonne santé.</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Chaque <strong>1er mars</strong>, les Bulgares s'offrent des <strong>мартеници</strong> (<em>martenitsi</em>, au singulier <em>мартеница</em>), tressées de fil blanc (symbole de pureté, longévité et lumière) et rouge (symbole de vie, chaleur et sang). C'est l'une des traditions populaires les plus vivantes et touchantes de Bulgarie.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec le vocabulaire des fêtes (<em>червена, честит, пролет, щастие, баба</em>).</strong></p>\n<ol>\n<li>\n<p>________ рожден ден!</p>\n</li>\n<li>\n<p>Мартеницата е от бяла и ________ вълна.</p>\n</li>\n<li>\n<p>На първи март празнуваме _<strong>_ Марта и идването на _</strong>_.</p>\n</li>\n<li>\n<p>Пожелавам ти здраве и ________.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Happy birthday !</p>\n</li>\n<li>\n<p>Have you (ти) ever visited (посещавал) Bulgaria ?</p>\n</li>\n<li>\n<p>We wear the martenitsa for health and happiness.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Честит | 2. червена | 3. Баба / пролет | 4. щастие.<br />\n<em>Ex. 2 :</em> 1. Честит рожден ден! | 2. Посещавал ли си България? <em>(ou Посещавала ли си... pour une femme)</em> | 3. Носим мартеницата за здраве и щастие.</p>\n"},{"id":"lecon-26","n":26,"bg":"ДВАДЕСЕТ И ШЕСТИ УРОК","t":"À la campagne et dans la nature","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Къде отивате този уикенд?</strong><br />\n— Où allez-vous ce week-end ?</p>\n<p><strong>— Отиваме в Розовата долина, близо до Казанлък. Ще спим в една стара къща за гости на село.</strong><br />\n— Nous allons dans la Vallée des Roses, près de Kazanlak. Nous dormirons dans une vieille maison d'hôtes au village.</p>\n<p><strong>— Много красиво място! Кога цъфтят розите?</strong><br />\n— Un endroit très beau ! Quand fleurissent les roses ?</p>\n<p><strong>— Розоберът е в края на май и началото на юни. Тогава въздухът ухае невероятно на рози.</strong><br />\n— La récolte des roses a lieu fin mai et début juin. À ce moment-là l'air sent incroyablement bon la rose.</p>\n<p><strong>— Планирате ли преходи в планината?</strong><br />\n— Prévoyez-vous des randonnées en montagne ?</p>\n<p><strong>— Да, през деня ще вървим по горски пътеки край реката и ще посетим тракийска гробница.</strong><br />\n— Oui, pendant la journée nous marcherons le long de sentiers forestiers au bord de la rivière et nous visiterons un tombeau thrace.</p>\n<p><strong>— А какво ще правите вечерта?</strong><br />\n— Et que ferez-vous le soir ?</p>\n<p><strong>— Ще седнем на двора, ще печем зеленчуци на скара и ще гледаме звездите — на село няма светлинно замърсяване.</strong><br />\n— Nous nous assiérons dans la cour, nous ferons griller des légumes au barbecue et nous regarderons les étoiles — au village il n'y a pas de pollution lumineuse.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les pronoms relatifs (<em>който, която, което, които</em>) :</strong><br />\nLe pronom relatif (« qui / que / lequel / laquelle... ») s'accorde en <strong>genre et en nombre</strong> avec son antécédent, et reçoit l'article défini :</p>\n<ul>\n<li>\n<p><strong>който</strong> (masculin singulier) : <em>човекът, <strong>който</strong> говори</em> (l'homme qui parle).</p>\n</li>\n<li>\n<p><strong>която</strong> (féminin singulier) : <em>реката, <strong>която</strong> тече</em> (la rivière qui coule).</p>\n</li>\n<li>\n<p><strong>което</strong> (neutre singulier) : <em>селото, <strong>което</strong> посетихме</em> (le village que nous avons visité).</p>\n</li>\n<li>\n<p><strong>които</strong> (pluriel, tous genres) : <em>цветята, <strong>които</strong> растат</em> (les fleurs qui poussent).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le vocabulaire de la nature et de la campagne (<em>природа и село</em>) :</strong><br />\n<em>планина</em> (montagne), <em>гора</em> (forêt), <em>пътека</em> (sentier), <em>река</em> (rivière), <em>езеро</em> (lac), <em>поле</em> (champ), <em>ливада</em> (pré / prairie), <em>село</em> (village), <em>двор</em> (cour), <em>цвете</em> (fleur, pl. <em>цветя</em>), <em>дърво</em> (arbre, pl. <em>дървета</em>), <em>звезда</em> (étoile, pl. <em>звезди</em>).</p>\n</li>\n<li>\n<p><strong>Les mois de l'année (<em>месеците на годината</em>) :</strong><br />\n<em>януари</em> (janvier), <em>февруари</em> (février), <em>март</em> (mars), <em>април</em> (avril), <em>май</em> (mai), <em>юни</em> (juin), <em>юли</em> (juillet), <em>август</em> (août), <em>септември</em> (septembre), <em>октомври</em> (octobre), <em>ноември</em> (novembre), <em>декември</em> (décembre). <em>(S'écrivent sans majuscule en bulgare.)</em></p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La <strong>Vallée des Roses</strong> (<em>Розовата долина</em>), située entre les monts des Balkans (<em>Стара планина</em>) et la chaîne de <em>Средна гора</em> autour de Kazanlak et Karlovo, est célèbre dans le monde entier pour sa rose de Damas (<em>Казанлъшка роза</em>), utilisée dans la parfumerie fine pour produire l'essence de rose. La région abrite également le <strong>tombeau thrace de Kazanlak</strong> (<em>Казанлъшката гробница</em>), classé au patrimoine mondial de l'UNESCO pour ses remarquables fresques hellénistiques.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec le pronom relatif qui convient (<em>който, която, което, които</em>).</strong></p>\n<ol>\n<li>\n<p>Това е планината, ________ е много висока.</p>\n</li>\n<li>\n<p>Градът, ________ видяхме вчера, е много стар.</p>\n</li>\n<li>\n<p>Мястото, ________ избрахме за почивка, е тихо.</p>\n</li>\n<li>\n<p>Дърветата, ________ растат в гората, са високи.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>In June we will go to the mountains.</p>\n</li>\n<li>\n<p>The river flows (тече) near the village.</p>\n</li>\n<li>\n<p>There are many stars in the sky (в небето).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. която | 2. който | 3. което | 4. които.<br />\n<em>Ex. 2 :</em> 1. През юни ще отидем в планината. | 2. Реката тече близо до селото. | 3. В небето има много звезди.</p>\n"},{"id":"lecon-27","n":27,"bg":"ДВАДЕСЕТ И СЕДМИ УРОК","t":"Les médias et l'actualité","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Чел ли си днешния вестник? Има много новини за новата изложба.</strong><br />\n— As-tu lu le journal d'aujourd'hui ? Il y a beaucoup de nouvelles sur la nouvelle exposition.</p>\n<p><strong>— Не, още не съм го чел. Аз по-често следя новините в интернет и слушам радио сутрин.</strong><br />\n— Non, je ne l'ai pas encore lu. Moi je suis plus souvent les actualités sur internet et j'écoute la radio le matin.</p>\n<p><strong>— Според мен печатните вестници все още имат своя чар, особено в неделя с кафето.</strong><br />\n— Selon moi les journaux imprimés ont encore leur charme, surtout le dimanche avec le café.</p>\n<p><strong>— Съгласен съм донякъде, но онлайн медиите дават информация веднага.</strong><br />\n— Je suis d'accord dans une certaine mesure, mais les médias en ligne donnent l'information immédiatement.</p>\n<p><strong>— Ако имах повече свободно време, бих чел повече книги и списания.</strong><br />\n— Si j'avais plus de temps libre, je lirais davantage de livres et de revues.</p>\n<p><strong>— И аз бих искал да пътувам повече, но засега нямам възможност.</strong><br />\n— Moi aussi j'aimerais voyager davantage, mais pour l'instant je n'en ai pas la possibilité.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le conditionnel (<em>условно наклонение</em>) :</strong><br />\nLe conditionnel exprime une action soumise à une condition, un souhait, une hypothèse ou une demande polie :</p>\n<ul>\n<li>Il se forme avec les formes spéciales <strong>бих, би, би, бихме, бихте, биха</strong> + le <strong>participe passé actif en -л</strong> (accordé en genre et en nombre avec le sujet) :\n<ul>\n<li><em>аз бих чел</em> (masc.) / <em>бих чела</em> (fém.) — je lirais</li>\n<li><em>ти би чел / чела</em> — tu lirais</li>\n<li><em>той би чел / тя би чела / то би чело</em> — il / elle lirait</li>\n<li><em>ние бихме чели</em> — nous lirions</li>\n<li><em>вие бихте чели</em> — vous liriez</li>\n<li><em>те биха чели</em> — ils / elles liraient.</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les phrases hypothétiques avec <em>ако</em> (si) :</strong><br />\nDans une hypothèse irréelle ou potentielle au présent/futur :<br />\n<em>Ако <strong>имах</strong> време, <strong>бих дошъл</strong>.</em> (masc.) / <em><strong>бих дошла</strong></em> (fém.) — Si j'avais le temps, je viendrais. <em>(On n'emploie pas le futur avec ще après ако dans ce type de phrase.)</em></p>\n</li>\n<li>\n<p><strong>Exprimer son opinion et l'accord :</strong></p>\n<ul>\n<li>\n<p><strong>Според мен...</strong> — Selon moi / À mon avis... (<em>според теб</em>, <em>според него</em>, <em>според нея</em>).</p>\n</li>\n<li>\n<p><strong>Съгласен съм (с теб / с вас).</strong> — Je suis d'accord (avec toi / avec vous). <em>(Fém. : <strong>Съгласна съм</strong>, pl. : <strong>Съгласни сме</strong>.)</em></p>\n</li>\n<li>\n<p><strong>Не съм съгласен / съгласна.</strong> — Je ne suis pas d'accord.</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>La presse bulgare compte des quotidiens nationaux historiques comme <em>24 часа</em> ou <em>Труд</em>, ainsi que des revues culturelles et des portails d'information en ligne très consultés. La télévision nationale bulgare (<strong>БНТ</strong> — <em>Българска национална телевизия</em>) et la radio nationale (<strong>БНР</strong> — <em>Българско национално радио</em>) jouent un rôle important dans la diffusion culturelle et linguistique.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez les verbes au conditionnel (бих / би / бихме... + participe en -л).</strong></p>\n<ol>\n<li>\n<p>Аз _<strong><strong><strong>_ _</strong></strong></strong>_ (искам - masc.) едно кафе.</p>\n</li>\n<li>\n<p>Ако имахме пари, ние _<strong><strong><strong>_ _</strong></strong></strong>_ (пътувам) повече.</p>\n</li>\n<li>\n<p>Тя _<strong><strong><strong>_ _</strong></strong></strong>_ (чета) тази книга с удоволствие.</p>\n</li>\n<li>\n<p>Вие _<strong><strong><strong>_ _</strong></strong></strong>_ (мога) ли да ни помогнете?</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>In my opinion, the news is interesting.</p>\n</li>\n<li>\n<p>I agree with you (с вас).</p>\n</li>\n<li>\n<p>If I had time, I would read more.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. бих искал | 2. бихме пътували | 3. би чела | 4. бихте могли.<br />\n<em>Ex. 2 :</em> 1. Според мен новините са интересни. | 2. Съгласен съм с вас. <em>(ou Съгласна съм с вас.)</em> | 3. Ако имах време, бих чел (ou бих чела) повече.</p>\n"},{"id":"lecon-28","n":28,"bg":"ДВАДЕСЕТ И ОСМИ УРОК","t":"Révision et synthèse","html":"<h3>Обобщителен текст (Texte de synthèse)</h3>\n<p>През миналия уикенд направихме чудесно пътуване до планината. Тръгнахме в събота сутринта и пристигнахме в едно малко село, което се намира близо до реката. Къщата, в която отседнахме, беше стара и уютна, с голям двор и красива градина. Като малка често прекарвах лятото на село при баба си, затова веднага се почувствах у дома. В неделя се разходихме по горска пътека и видяхме много цветя и птици. Ако имахме още един ден, бихме останали по-дълго, но вечерта трябваше да се върнем в града, защото в понеделник започваше работната седмица.</p>\n<p><strong>Traduction :</strong><br />\nLe week-end dernier nous avons fait un merveilleux voyage à la montagne. Nous sommes partis samedi matin et nous sommes arrivés dans un petit village qui se trouve près de la rivière. La maison dans laquelle nous avons séjourné était vieille et accueillante, avec une grande cour et un beau jardin. Quand j'étais petite je passais souvent l'été au village chez ma grand-mère, c'est pourquoi je me suis tout de suite sentie chez moi. Dimanche nous nous sommes promenés sur un sentier forestier et nous avons vu beaucoup de fleurs et d'oiseaux. Si nous avions eu un jour de plus, nous serions restés plus longtemps, mais le soir nous devions rentrer en ville, parce que lundi commençait la semaine de travail.</p>\n<h3>Граматичен преговор (Récapitulatif grammatical des leçons 22 à 27)</h3>\n<ol>\n<li>\n<p><strong>Imparfait :</strong> actions répétées/habituelles dans le passé (<em>ходех, ходеше, ходехме</em> ; <em>четях, четеше</em>).</p>\n</li>\n<li>\n<p><strong>Impératif :</strong> ordres/conseils (<em>чети / четете</em>, <em>напиши / напишете</em>) ; négation avec <em>не</em> (<em>не забравяйте</em>) ; pronoms placés après le verbe (<em>кажи ми</em>).</p>\n</li>\n<li>\n<p><strong>Parfait :</strong> <em>съм</em> au présent + participe en <em>-л</em> (<em>ходил съм / ходила съм</em>).</p>\n</li>\n<li>\n<p><strong>Pronoms relatifs :</strong> <em>който, която, което, които</em> (accord en genre et nombre avec l'antécédent).</p>\n</li>\n<li>\n<p><strong>Conditionnel :</strong> <em>бих, би, би, бихме, бихте, биха</em> + participe en <em>-л</em> (<em>бих искал / искала</em>).</p>\n</li>\n</ol>\n<h3>Упражнения за преговор (Exercices de révision)</h3>\n<p><strong>Упражнение 1 : Choisissez la forme correcte entre parenthèses.</strong></p>\n<ol>\n<li>\n<p>Книгата, (който / която) чета, е много интересна.</p>\n</li>\n<li>\n<p>Като дете често (отидох / ходех) на море.</p>\n</li>\n<li>\n<p>(Напиши / Напишете) ми, моля, когато пристигнете!</p>\n</li>\n<li>\n<p>Ако знаех (savais), (ще дойда / бих дошъл) веднага.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>I have never been (никога не съм бил / била) to Varna.</p>\n</li>\n<li>\n<p>The village where we stayed (отседнахме) is very quiet (тихо).</p>\n</li>\n<li>\n<p>Tell me (кажете ми) your opinion (мнението си).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. която | 2. ходех | 3. Напишете | 4. бих дошъл.<br />\n<em>Ex. 2 :</em> 1. Никога не съм бил (ou била) във Варна. | 2. Селото, в което отседнахме, е много тихо. | 3. Кажете ми мнението си.</p>\n"},{"id":"lecon-29","n":29,"bg":"ДВАДЕСЕТ И ДЕВЕТИ УРОК","t":"Chez le coiffeur et les services de beauté","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Имате ли час за подстригване днес?</strong><br />\n— Bonjour ! Avez-vous un créneau / rendez-vous pour une coupe de cheveux aujourd'hui ?</p>\n<p><strong>— Добър ден! Момент да погледна в графика... Можем да ви приемем след половин час, в три часа.</strong><br />\n— Bonjour ! Un instant que je regarde dans le planning... Nous pouvons vous recevoir dans une demi-heure, à trois heures.</p>\n<p><strong>— Чудесно, ще почакам. Как искате да ви подстрижа?</strong><br />\n— Merveilleux, j'attendrai. Comment voulez-vous que je vous coupe les cheveux ?</p>\n<p><strong>— Искам само да скъсим краищата с около два сантиметра и да оформим бретона.</strong><br />\n— Je veux seulement qu'on raccourcisse les pointes d'environ deux centimètres et qu'on façonne la frange.</p>\n<p><strong>— Няма проблем. Първо ще ви измия косата, а след това ще я подстрижа и изсуша със сешоар.</strong><br />\n— Pas de problème. D'abord je vais vous laver les cheveux, et ensuite je vais les couper et les sécher au sèche-cheveux.</p>\n<p><strong>— Много добре. Сресвам се сутрин бързо, затова ми трябва лесна прическа.</strong><br />\n— Très bien. Je me peigne le matin vite, c'est pourquoi j'ai besoin d'une coiffure facile.</p>\n<p><em>(След подстригването / Après la coupe)</em></p>\n<p><strong>— Харесва ли ви как стана?</strong><br />\n— Est-ce que cela vous plaît comment c'est devenu / le résultat ?</p>\n<p><strong>— Да, много ми харесва! Точно това исках!</strong><br />\n— Oui, ça me plaît beaucoup ! C'est exactement ce que je voulais !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les verbes réfléchis / pronominaux avec <em>се</em> et <em>си</em> :</strong></p>\n<ul>\n<li>\n<p><strong>се</strong> correspond à un COD réfléchi (« se » / « soi-même ») : <em>мия се</em> (se laver), <em>сресвам се</em> (se peigner), <em>обличам се</em> (s'habiller).</p>\n</li>\n<li>\n<p><strong>си</strong> correspond à un COI réfléchi (« à soi-même / pour soi ») : <em>мия си ръцете</em> (se laver les mains — litt. : laver à-soi les-mains), <em>сресвам си косата</em> (se coiffer les cheveux).</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le vocabulaire des cheveux et de la coiffure (<em>коса и прическа</em>) :</strong><br />\n<em>коса</em> (cheveux - singulier collectif en bulgare : <em>косата ми</em> - mes cheveux), <em>прическа</em> (coiffure), <em>подстригване</em> (coupe de cheveux), <em>бретон</em> (frange), <em>боядисване</em> (coloration), <em>сешоар</em> (sèche-cheveux), <em>гребен</em> (peigne), <em>четка</em> (brosse), <em>къс</em> (court), <em>дълъг</em> (long), <em>къдрав</em> (bouclé), <em>прав</em> (raide / lisse).</p>\n</li>\n<li>\n<p><strong>Les verbes <em>харесвам</em> / <em>харесам</em> (plaire / aimer) :</strong><br />\nÀ la différence de <em>обичам</em>, le verbe <em>харесвам</em> peut se construire comme un verbe transitif direct (<em>Харесвам този филм</em> — J'aime ce film) ou comme un verbe impersonnel avec le COI court (<em>Много <strong>ми</strong> харесва</em> — Cela me plaît beaucoup).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Dans les salons de coiffure et d'esthétique (<em>фризьорски салон / салон за красота</em>) en Bulgarie, il est courant de prendre rendez-vous (<em>записвам си час</em>), bien que certains salons acceptent des clients sans rendez-vous selon la disponibilité. Les formules de politesse et l'attention portée au client sont très chaleureuses.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec <em>се</em> ou <em>си</em>.</strong></p>\n<ol>\n<li>\n<p>Сутрин бързо мия ________ и се обличам.</p>\n</li>\n<li>\n<p>Преди вечеря винаги си мия ________ ръцете.</p>\n</li>\n<li>\n<p>Тя ________ сресва косата пред огледалото (le miroir).</p>\n</li>\n<li>\n<p>Ние ________ записваме час при фризьора.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>I want to cut my hair a little bit (малко).</p>\n</li>\n<li>\n<p>Do you (ти) like this hairstyle ?</p>\n</li>\n<li>\n<p>Every morning I wash my face (лицето си).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. се | 2. си | 3. си | 4. се.<br />\n<em>Ex. 2 :</em> 1. Искам да си подстрижа малко косата. | 2. Харесва ли ти тази прическа? | 3. Всяка сутрин си мия лицето.</p>\n"},{"id":"lecon-30","n":30,"bg":"ТРИДЕСЕТИ УРОК","t":"En voiture / Incidents de route","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Добър ден! Бих искал да наема кола за четири дни.</strong><br />\n— Bonjour ! Je voudrais louer une voiture pour quatre jours.</p>\n<p><strong>— Добър ден! Имате ли валидна шофьорска книжка и лична карта или паспорт?</strong><br />\n— Bonjour ! Avez-vous un permis de conduire valide et une carte d'identité ou un passeport ?</p>\n<p><strong>— Да, ето ги. Колата с пълния резервоар ли е?</strong><br />\n— Oui, les voici. La voiture a-t-elle le plein du réservoir ? <em>(Litt. : Est-elle avec le-plein réservoir ?)</em></p>\n<p><strong>— Да, резервоарът е пълен. Преди да тръгнете, мислех, че ще вали, но времето се оправи.</strong><br />\n— Oui, le réservoir est plein. Avant que vous ne partiez, je pensais qu'il allait pleuvoir, mais le temps s'est arrangé.</p>\n<p><strong>— Чудесно! А какво да направя, ако спукам гума или имам някаква повреда по пътя?</strong><br />\n— Merveilleux ! Et que dois-je faire si je crève un pneu ou si j'ai une panne quelconque sur la route ?</p>\n<p><strong>— В багажника има резервна гума, крик и аптечка, а в договора е записан телефонът за пътна помощ.</strong><br />\n— Dans le coffre il y a une roue de secours, un cric et une trousse de secours, et dans le contrat est inscrit le numéro de l'assistance routière.</p>\n<p><strong>— Благодаря много! В колко часа трябва да върна колата в четвъртък?</strong><br />\n— Merci beaucoup ! À quelle heure dois-je rendre la voiture jeudi ?</p>\n<p><strong>— До обяд, в дванайсет часа. Приятен и безавариен път!</strong><br />\n— Jusqu'à midi, à douze heures. Bon voyage et bonne route sans incident !</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le futur dans le passé (<em>бъдеще време в миналото</em>) :</strong><br />\nCe temps exprime une action future envisagée depuis un repère situé dans le passé (« j'allais faire / je devais faire / il était prévu que... ») :</p>\n<ul>\n<li>\n<p>Il se forme avec l'imparfait de <strong>ща</strong> (<em>щях, щеше, щеше, щяхме, щяхте, щяха</em>) + <strong>да</strong> + verbe conjugué au présent :</p>\n<ul>\n<li><em>Мислех, че <strong>щеше да вали</strong>.</em> — Je pensais qu'il allait pleuvoir.</li>\n<li><em>Казаха, че <strong>щяха да пристигнат</strong> в шест.</em> — Ils ont dit qu'ils arriveraient à six heures.</li>\n</ul>\n</li>\n<li>\n<p>À la forme négative, on utilise <strong>нямаше да</strong> + verbe au présent :</p>\n<ul>\n<li><em>Знаех, че <strong>нямаше да има</strong> проблем.</em> — Je savais qu'il n'y aurait pas de problème.</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le vocabulaire de la voiture et de la route (<em>кола и път</em>) :</strong><br />\n<em>кола / автомобил</em> (voiture), <em>шофьорска книжка</em> (permis de conduire), <em>резервоар</em> (réservoir), <em>бензиностанция</em> (station-service), <em>гориво / бензин / дизел</em> (carburant / essence / diesel), <em>гума</em> (pneu / roue), <em>резервна гума</em> (roue de secours), <em>багажник</em> (coffre), <em>повреда</em> (panne), <em>пътна помощ</em> (assistance routière).</p>\n</li>\n<li>\n<p><strong>Les conjonctions temporelles <em>преди да</em> (avant de) et <em>след като</em> (après que) :</strong></p>\n<ul>\n<li>\n<p><strong>преди да</strong> + présent : <em>Преди да тръгна, проверих гумите.</em> (Avant de partir, j'ai vérifié les pneus.)</p>\n</li>\n<li>\n<p><strong>след като</strong> + passé : <em>След като пристигнахме, се настанихме.</em> (Après être arrivés, nous nous sommes installés.)</p>\n</li>\n</ul>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Pour circuler sur les autoroutes (<em>магистрали</em>) et routes nationales de première classe en Bulgarie, les véhicules légers doivent être munis d'une <strong>vignette électronique</strong> (<em>електронна винетка</em>), disponible en ligne ou aux postes-frontières et stations-service. Les phares doivent être allumés en permanence (<em>къси светлини</em>), de jour comme de nuit, toute l'année.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Mettez le verbe au futur dans le passé (щях / щеше / щяхме... да + présent).</strong></p>\n<ol>\n<li>\n<p>Казах ти, че _<strong><strong><strong>_ _</strong></strong></strong>_ ________ (закъснея - être en retard : закъснея, закъснееш...).</p>\n</li>\n<li>\n<p>Мислехме, че _<strong><strong><strong>_ _</strong></strong></strong>_ ________ (има) много хора на концерта.</p>\n</li>\n<li>\n<p>Той каза, че _<strong><strong><strong>_ _</strong></strong></strong>_ ________ (не дойда) днес.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>I would like to rent a car for three days.</p>\n</li>\n<li>\n<p>Before leaving (тръгнем), we must fill up (напълним) the tank.</p>\n</li>\n<li>\n<p>Where is the nearest (най-близката) gas station ?</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. щях да закъснея | 2. щеше да има | 3. нямаше да дойде.<br />\n<em>Ex. 2 :</em> 1. Бих искал (ou Бих искала) да наема кола за три дни. | 2. Преди да тръгнем, трябва да напълним резервоара. | 3. Къде е най-близката бензиностанция?</p>\n"},{"id":"lecon-31","n":31,"bg":"ТРИДЕСЕТ И ПЪРВИ УРОК","t":"L'éducation et les études","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Какво следваш в университета, Боряна?</strong><br />\n— Qu'étudies-tu à l'université, Boryana ?</p>\n<p><strong>— Следвам славянска филология в Софийския университет. Сега съм в трети курс.</strong><br />\n— J'étudie la philologie slave à l'Université de Sofia. Maintenant je suis en troisième année.</p>\n<p><strong>— Трудни ли са изпитите тази сесия?</strong><br />\n— Les examens sont-ils difficiles cette session ?</p>\n<p><strong>— Доста са натоварени, но съм доволна от подготовката си. Вчера предадох курсовата си работа.</strong><br />\n— Ils sont assez chargés, mais je suis satisfaite de ma préparation. Hier j'ai rendu mon mémoire / devoir de semestre.</p>\n<p><strong>— Браво! Имаш ли вече написана тема за дипломната работа?</strong><br />\n— Bravo ! As-tu déjà un sujet écrit pour ton mémoire de fin d'études ?</p>\n<p><strong>— Да, темата е свързана с историята на българския език. Книгата, написана от моя професор, ми помага много.</strong><br />\n— Oui, le sujet est lié à l'histoire de la langue bulgare. Le livre écrit par mon professeur m'aide beaucoup.</p>\n<p><strong>— А планираш ли магистратура в чужбина след завършването?</strong><br />\n— Et envisages-tu un master à l'étranger après l'obtention du diplôme / la fin des études ?</p>\n<p><strong>— Може би, ще видим как ще минат държавните изпити.</strong><br />\n— Peut-être, on verra comment se passeront les examens d'État.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les participes passifs (<em>минало страдателно причастие</em>) et la voix passive :</strong><br />\nLe participe passé passif s'accorde en <strong>genre et en nombre</strong> comme un adjectif qualificatif :</p>\n<ul>\n<li>\n<p><strong>Masculin singulier :</strong> se termine le plus souvent par <strong>-н</strong> ou <strong>-т</strong> (<em>написа<strong>н</strong></em> - écrit, <em>прочете<strong>н</strong></em> - lu, <em>откри<strong>т</strong></em> - ouvert / découvert).</p>\n</li>\n<li>\n<p><strong>Féminin singulier :</strong> prend <strong>-а</strong> (<em>написан<strong>а</strong></em>, <em>прочетен<strong>а</strong></em>, <em>открит<strong>а</strong></em>).</p>\n</li>\n<li>\n<p><strong>Neutre singulier :</strong> prend <strong>-о</strong> (<em>написан<strong>о</strong></em>, <em>прочетен<strong>о</strong></em>, <em>открит<strong>о</strong></em>).</p>\n</li>\n<li>\n<p><strong>Pluriel :</strong> prend <strong>-и</strong> (<em>написан<strong>и</strong></em>, <em>прочетен<strong>и</strong></em>, <em>открит<strong>и</strong></em>).<br />\n<em>(À l'article défini : написаният, написаната, написаното, написаните.)</em></p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Formation de la voix passive :</strong><br />\nLa voix passive peut se former avec le verbe <strong>съм</strong> + participe passif (<em>Книгата е <strong>написана</strong> през миналия век</em> — Le livre a été écrit au siècle dernier), ou plus couramment à l'oral avec un <strong>verbe pronominal en се</strong> (<em>Книгата се чете лесно</em> — Le livre se lit facilement).</p>\n</li>\n<li>\n<p><strong>Le vocabulaire de l'éducation (<em>образование</em>) :</strong><br />\n<em>училище</em> (école), <em>ученик / ученичка</em> (élève), <em>университет</em> (université), <em>студент / студентка</em> (étudiant / étudiante), <em>курс</em> (année d'études / cours), <em>изпит</em> (examen), <em>сесия</em> (session d'examens), <em>лекция</em> (cours magistral / conférence), <em>диплома</em> (diplôme).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Fondée en 1888, l'<strong>Université Saint-Clément-d'Ohrid de Sofia</strong> (<em>Софийски университет „Св. Климент Охридски“</em>) est la plus ancienne et la plus prestigieuse université de Bulgarie. Son bâtiment principal néobaroque, inauguré en 1934 grâce au don des frères Evlogi et Hristo Georgievi, est l'un des monuments emblématiques de la capitale.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Accordez le participe passif entre parenthèses avec le nom.</strong></p>\n<ol>\n<li>\n<p>(написан) ________ писмо (lettre - neutre)</p>\n</li>\n<li>\n<p>(прочетен) ________ книга (livre - fém.)</p>\n</li>\n<li>\n<p>(направен) ________ снимки (photos - pl.)</p>\n</li>\n<li>\n<p>(открит) ________ магазин (magasin - masc.)</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>The exam is tomorrow morning.</p>\n</li>\n<li>\n<p>I study (следвам) at the university in Sofia.</p>\n</li>\n<li>\n<p>This article (статията) was written (написана) by a young author (млад автор).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. написано писмо | 2. прочетена книга | 3. направени снимки | 4. открит магазин.<br />\n<em>Ex. 2 :</em> 1. Изпитът е утре сутрин. | 2. Следвам в университета в София. | 3. Статията е написана от млад автор.</p>\n"},{"id":"lecon-32","n":32,"bg":"ТРИДЕСЕТ И ВТОРИ УРОК","t":"Les arts et la littérature","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Харесваш ли съвременното изкуство, Николай?</strong><br />\n— Aimes-tu l'art contemporain, Nikolay ?</p>\n<p><strong>— Да, много, но обичам и класическата литература и история. Вчера бях в Националния исторически музей.</strong><br />\n— Oui, beaucoup, mais j'aime aussi la littérature classique et l'histoire. Hier j'étais au Musée national d'histoire.</p>\n<p><strong>— Какво видя там?</strong><br />\n— Qu'as-tu vu là-bas ?</p>\n<p><strong>— Разгледах тракийските съкровища, включително Панагюрското златно съкровище. Удивително е колко фини са детайлите!</strong><br />\n— J'ai visité / regardé les trésors thraces, y compris le trésor d'or de Panagyurishte. C'est étonnant combien les détails sont fins !</p>\n<p><strong>— А чел ли си «Под игото» от Иван Вазов?</strong><br />\n— Et as-tu lu « Sous le joug » d'Ivan Vazov ?</p>\n<p><strong>— Разбира се! Четейки романа, човек разбира много за духа на епохата и за борбата за свобода.</strong><br />\n— Bien sûr ! En lisant le roman, on comprend beaucoup sur l'esprit de l'époque et sur la lutte pour la liberté.</p>\n<p><strong>— Напълно съм съгласен. А ходиш ли често на изложби или концерти?</strong><br />\n— Je suis tout à fait d'accord. Et vas-tu souvent à des expositions ou à des concerts ?</p>\n<p><strong>— Почти всеки месец. Следващата седмица отивам на една изложба на българска живопис.</strong><br />\n— Presque tous les mois. La semaine prochaine je vais à une exposition de peinture bulgare.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Les gérondifs / adverbes verbaux en -йки (<em>деепричастия</em>) :</strong><br />\nLe bulgare possède une forme verbale invariable en <strong>-йки</strong> qui correspond au gérondif français (« en faisant... »), exprimant une action secondaire qui se déroule simultanément à l'action principale :</p>\n<ul>\n<li>\n<p><em>чета</em> → <strong>четейки</strong> (en lisant)</p>\n</li>\n<li>\n<p><em>слушам</em> → <strong>слушайки</strong> (en écoutant)</p>\n</li>\n<li>\n<p><em>вървя</em> → <strong>вървейки</strong> (en marchant)</p>\n</li>\n<li>\n<p><em>гледам</em> → <strong>гледайки</strong> (en regardant)<br />\n<em>Exemple :</em> <em><strong>Слушайки</strong> музика, аз си почивам.</em> — En écoutant de la musique, je me repose.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le pronom indéfini générique <em>човек</em> :</strong><br />\nDans le langage courant, le mot <em>човек</em> (litt. « homme / être humain ») employé sans article fonctionne souvent comme le pronom indéfini français « on » :<br />\n<em>Тук <strong>човек</strong> може да види красиви гледки.</em> — Ici on peut voir de belles vues.</p>\n</li>\n<li>\n<p><strong>Le vocabulaire des arts et de la littérature (<em>изкуство и литература</em>) :</strong><br />\n<em>изкуство</em> (art), <em>литература</em> (littérature), <em>музей</em> (musée), <em>галерия</em> (galerie), <em>изложба</em> (exposition), <em>живопис</em> (peinture), <em>скулптура</em> (sculpture), <em>роман</em> (roman), <em>стихотворение</em> (poème), <em>писател</em> (écrivain), <em>художник</em> (peintre / artiste).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p><strong>Ivan Vazov</strong> (<em>Иван Вазов</em>, 1850–1921), surnommé le « patriarche de la littérature bulgare », est l'auteur du célèbre roman <em>Под игото</em> (<em>Sous le joug</em>, 1889–1890), fresque majeure sur la préparation de l'insurrection d'avril 1876 contre la domination ottomane, traduit dans de nombreuses langues. Sur le plan archéologique, le <strong>trésor de Panagyurishte</strong> (<em>Панагюрското златно съкровище</em>, IVe–IIIe siècle av. J.-C.), composé de neuf vases en or massif ciselé, est l'un des chefs-d'œuvre de l'orfèvrerie thrace.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Formez la forme en -йки à partir des verbes suivants.</strong></p>\n<ol>\n<li>\n<p>чета → ______________</p>\n</li>\n<li>\n<p>пиша → ______________</p>\n</li>\n<li>\n<p>говоря → ______________</p>\n</li>\n<li>\n<p>гледам → ______________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>While walking (вървейки) in the park, we talked (говорихме).</p>\n</li>\n<li>\n<p>Yesterday we visited the art gallery (художествената галерия).</p>\n</li>\n<li>\n<p>Ivan Vazov is a famous (известен) Bulgarian writer.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. четейки | 2. пишейки | 3. говорейки | 4. гледайки.<br />\n<em>Ex. 2 :</em> 1. Вървейки в парка, разговаряхме. | 2. Вчера посетихме художествената галерия. | 3. Иван Вазов е известен български писател.</p>\n"},{"id":"lecon-33","n":33,"bg":"ТРИДЕСЕТ И ТРЕТИ УРОК","t":"Raconter une histoire rapportée","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Чу ли новата история за стария часовник на площада?</strong><br />\n— As-tu entendu la nouvelle histoire à propos de la vieille horloge sur la place ?</p>\n<p><strong>— Не, разкажи ми я!</strong><br />\n— Non, raconte-la-moi !</p>\n<p><strong>— Казват, че часовникът бил направен преди повече от сто години от известен майстор.</strong><br />\n— On dit que l'horloge aurait été fabriquée il y a plus de cent ans par un maître réputé.</p>\n<p><strong>— И какво станало после?</strong><br />\n— Et que se serait-il passé ensuite ?</p>\n<p><strong>— Според легендата, веднъж той спрял точно в полунощ и никой не могъл да го поправи, докато не дошъл внукът на майстора.</strong><br />\n— Selon la légende, une fois elle se serait arrêtée exactement à minuit et personne n'aurait pu la réparer jusqu'à ce que vienne le petit-fils du maître.</p>\n<p><strong>— Интересно! А вярно ли е, че сега пак работи точно?</strong><br />\n— Intéressant ! Et est-il vrai que maintenant elle remarche exactement ?</p>\n<p><strong>— Така разправят хората в града, но аз лично не съм я виждал отдавна.</strong><br />\n— C'est ainsi que racontent les gens en ville, mais moi personnellement je ne l'ai pas vue depuis longtemps.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Le mode renarratif / testimonial (<em>преизказно наклонение</em>) :</strong><br />\nC'est l'une des particularités grammaticales les plus célèbres du bulgare moderne : il permet de rapporter des faits <strong>dont le locuteur n'a pas été témoin direct</strong> (rumeurs, récits historiques, contes, informations entendues).</p>\n<ul>\n<li>\n<p>Il se forme à partir des <strong>participes passés actifs en -л</strong> (avec omission de l'auxiliaire <em>съм</em> à la 3e personne, et parfois conservation de <em>съм / сме / сте</em> aux 1re et 2e personnes selon le contexte) :</p>\n<ul>\n<li>\n<p><em>бил</em> (au lieu de <em>беше</em> — il était / il aurait été)</p>\n</li>\n<li>\n<p><em>направил</em> (au lieu de <em>направи</em> — il a fait / il aurait fait)</p>\n</li>\n<li>\n<p><em>спрял</em> (au lieu de <em>спря</em> — elle s'est arrêtée / elle se serait arrêtée).</p>\n</li>\n</ul>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Les verbes introducteurs de récit rapporté :</strong></p>\n<ul>\n<li>\n<p><strong>Казват, че...</strong> — On dit que...</p>\n</li>\n<li>\n<p><strong>Разправят, че...</strong> — On raconte que...</p>\n</li>\n<li>\n<p><strong>Според легендата / преданието...</strong> — Selon la légende / la tradition...</p>\n</li>\n<li>\n<p><strong>Оказва се, че...</strong> — Il s'avère que...</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Distinction entre témoignage direct et indirect :</strong><br />\nSi j'ai vu moi-même un événement : <em>Вчера <strong>валя</strong> дъжд.</em> (aoriste).<br />\nSi je rapporte ce qu'on m'a dit sans l'avoir constaté moi-même : <em>Казват, че вчера <strong>валяло</strong> дъжд.</em> (renarratif en <em>-ло</em>).</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>L'histoire de la Bulgarie est marquée par le <strong>Premier Empire bulgare</strong> (fondé en 681 par le khan Asparoukh, avec les capitales Pliska et Preslav), le <strong>Second Empire bulgare</strong> (XIIe–XIVe siècles, avec Veliko Tarnovo), cinq siècles de domination ottomane (fin XIVe–1878), la renaissance nationale et l'intégration à l'Union européenne en 2007.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Transformez les verbes suivants au passé en formes en -л (3e personne du singulier, genre masculin / neutre selon l'exemple).</strong></p>\n<ol>\n<li>\n<p>пристигна (masc.) → ______________</p>\n</li>\n<li>\n<p>стане (neutre) → ______________</p>\n</li>\n<li>\n<p>каже (masc.) → ______________</p>\n</li>\n<li>\n<p>живее (masc.) → ______________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>They say (казват, че) the museum is very interesting.</p>\n</li>\n<li>\n<p>According to the legend, he lived in the mountains.</p>\n</li>\n<li>\n<p>I haven't seen (не съм виждал / виждала) him for a long time (отдавна).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. пристигнал | 2. станало | 3. казал | 4. живял.<br />\n<em>Ex. 2 :</em> 1. Казват, че музеят е много интересен. | 2. Според легендата той живял в планината. | 3. Не съм го виждал (ou виждала) отдавна.</p>\n"},{"id":"lecon-34","n":34,"bg":"ТРИДЕСЕТ И ЧЕТВЪРТИ УРОК","t":"Débats et argumentation","html":"<h3>Диалог (Dialogue)</h3>\n<p><strong>— Какво мислиш за новата пешеходна зона в центъра?</strong><br />\n— Que penses-tu de la nouvelle zone piétonne au centre ?</p>\n<p><strong>— Смятам, че е отлична идея, въпреки че в началото имаше спорове за трафика.</strong><br />\n— J'estime que c'est une excellente idée, bien qu'au début il y ait eu des débats sur le trafic.</p>\n<p><strong>— Да, от една страна, градът става по-зелен и по-приятен за разходки, но от друга страна, някои шофьори срещат затруднения.</strong><br />\n— Oui, d'une part, la ville devient plus verte et plus agréable pour les promenades, mais d'autre part, certains conducteurs rencontrent des difficultés.</p>\n<p><strong>— Следователно е важно да има добри буферни паркинги и удобен градски транспорт.</strong><br />\n— Par conséquent il est important qu'il y ait de bons parkings relais et des transports en commun pratiques.</p>\n<p><strong>— Точно така! Освен това, ако хората използват повече метрото и велосипедите, въздухът ще бъде много по-чист.</strong><br />\n— Exactement ! En outre, si les gens utilisent davantage le métro et les vélos, l'air sera beaucoup plus pur.</p>\n<p><strong>— Напълно подкрепям това мнение. В крайна сметка качеството на живот е най-важно.</strong><br />\n— Je soutiens pleinement cet avis. En fin de compte la qualité de vie est le plus important.</p>\n<h3>Граматични бележки (Notes grammaticales)</h3>\n<ol>\n<li>\n<p><strong>Connecteurs logiques et argumentatifs :</strong></p>\n<ul>\n<li>\n<p><strong>От една страна... от друга страна...</strong> — D'une part... d'autre part...</p>\n</li>\n<li>\n<p><strong>Следователно / Затова</strong> — Par conséquent / C'est pourquoi.</p>\n</li>\n<li>\n<p><strong>Въпреки че</strong> — Bien que / Quoique (<em>Въпреки че вали, ще излезем</em> — Bien qu'il pleuve, nous sortirons).</p>\n</li>\n<li>\n<p><strong>Освен това</strong> — En outre / De plus.</p>\n</li>\n<li>\n<p><strong>В крайна сметка</strong> — En fin de compte / Finalement.</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Exprimer un jugement ou une opinion :</strong></p>\n<ul>\n<li>\n<p><strong>Смятам, че...</strong> — J'estime / Je pense que...</p>\n</li>\n<li>\n<p><strong>Подкрепям това мнение / предложение.</strong> — Je soutiens cet avis / cette proposition.</p>\n</li>\n<li>\n<p><strong>Важно е да...</strong> — Il est important de / que...</p>\n</li>\n</ul>\n</li>\n<li>\n<p><strong>Le but avec <em>за да</em> (rappel et approfondissement) :</strong><br />\n<em>Трябва да инвестираме в зелени пространства, <strong>за да</strong> подобрим градската среда.</em> — Nous devons investir dans les espaces verts afin d'améliorer l'environnement urbain.</p>\n</li>\n</ol>\n<h3>Културна бележка (Note culturelle)</h3>\n<p>Depuis son adhésion à l'Union européenne en 2007 et à l'espace Schengen (aérien puis terrestre), la Bulgarie participe activement aux échanges culturels, universitaires et économiques européens, tout en préservant fortement son identité et ses traditions propres.</p>\n<h3>Упражнения (Exercices)</h3>\n<p><strong>Упражнение 1 : Complétez avec les connecteurs suivants : <em>въпреки че, следователно, освен това, от една страна</em>.</strong></p>\n<ol>\n<li>\n<p>________, работата е интересна, но от друга страна, е много натоварена.</p>\n</li>\n<li>\n<p>________ беше късно, решихме да останем още малко.</p>\n</li>\n<li>\n<p>Всички са съгласни, ________ можем да започнем.</p>\n</li>\n<li>\n<p>________, проектът ще помогне на местните жители.</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>I think that this idea is very good.</p>\n</li>\n<li>\n<p>Although (въпреки че) it is cold, we will go for a walk.</p>\n</li>\n<li>\n<p>Therefore (следователно), we must decide (решим) today.</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. От една страна | 2. Въпреки че | 3. следователно | 4. Освен това.<br />\n<em>Ex. 2 :</em> 1. Смятам, че тази идея е много добра. | 2. Въпреки че е студено, ще отидем на разходка. | 3. Следователно трябва да решим днес.</p>\n"},{"id":"lecon-35","n":35,"bg":"ТРИДЕСЕТ И ПЕТИ УРОК","t":"Révision générale et bilan","html":"<h3>Заключителен текст (Texte de conclusion)</h3>\n<p>Преди една година започнах да уча български език. В началото азбуката и новите звукове ми се струваха трудни, но стъпка по стъпка започнах да чета надписи, да разбирам кратки разговори и да задавам въпроси. Пътувах до София, Пловдив и Варна, общувах с местни хора, опитвах традиционна храна и научих много за българската история и култура. Днес вече мога да разказвам за миналото, да споделям мненията си за настоящето и да правя планове за бъдещето. Изучаването на един нов език отваря нови врати и нови хоризонти — и това пътуване тепърва продължава!</p>\n<p><strong>Traduction :</strong><br />\nIl y a un an j'ai commencé à apprendre la langue bulgare. Au début l'alphabet et les nouveaux sons me semblaient difficiles, mais pas à pas j'ai commencé à lire des panneaux, à comprendre de brèves conversations et à poser des questions. J'ai voyagé à Sofia, Plovdiv et Varna, j'ai communiqué avec des habitants locaux, j'ai goûté de la nourriture traditionnelle et j'ai appris beaucoup sur l'histoire et la culture bulgares. Aujourd'hui je peux déjà raconter le passé, partager mes opinions sur le présent et faire des projets pour l'avenir. L'apprentissage d'une nouvelle langue ouvre de nouvelles portes et de nouveaux horizons — et ce voyage ne fait que continuer !</p>\n<h3>Общ преговор на граматиката (Synthèse générale de la méthode)</h3>\n<ol>\n<li>\n<p><strong>Alphabet et phonétique :</strong> 30 lettres cyrilliques, accent tonique libre, réduction des voyelles atones (<em>а, о, е</em>), assourdissement des consonnes finales.</p>\n</li>\n<li>\n<p><strong>Nom et adjectif :</strong> 3 genres (masculin, féminin, neutre) ; pluriel ; forme numérale des noms masculins après un chiffre ; <strong>article défini postposé</strong> (-ът/-а, -та, -то, -те/-та) placé sur le nom ou sur le premier adjectif du groupe nominal ; comparatif (<strong>по-</strong>) et superlatif (<strong>най-</strong>).</p>\n</li>\n<li>\n<p><strong>Pronoms :</strong> pronoms sujets (<em>аз, ти, той, тя, то, ние, вие, те</em>) ; possessifs courts (<em>ми, ти, му, ѝ, ни, ви, им</em>) et longs ; COD courts (<em>ме, те, го, я, ни, ви, ги</em>) et COI courts (<em>ми, ти, му, ѝ, ни, ви, им</em>) ; démonstratifs (<em>този, тази, това, тези</em>) ; relatifs (<em>който, която, което, които</em>).</p>\n</li>\n<li>\n<p><strong>Verbe et aspect :</strong> absence d'infinitif (remplacé par <strong>да</strong> + verbe conjugué) ; opposition imperfectif / perfectif ; présent (3 groupes) ; futur (<strong>ще</strong> + présent, négation <strong>няма да</strong> + présent) ; aoriste (actions ponctuelles achevées) ; imparfait (actions habituelles/durables passées) ; parfait (<strong>съм</strong> + participe en <em>-л</em>) ; conditionnel (<strong>бих...</strong> + participe en <em>-л</em>) ; futur dans le passé (<strong>щях да...</strong>) ; impératif ; participes passifs et mode renarratif.</p>\n</li>\n</ol>\n<h3>Заключителни упражнения (Exercices de synthèse générale)</h3>\n<p><strong>Упражнение 1 : Identifiez le temps ou le mode de chaque forme verbale.</strong></p>\n<ol>\n<li>\n<p>Ще пътувам утре. → ________________________</p>\n</li>\n<li>\n<p>Вчера отидохме на театър. → ________________________</p>\n</li>\n<li>\n<p>Като дете често ходех на село. → ________________________</p>\n</li>\n<li>\n<p>Ако имах време, бих дошъл. → ________________________</p>\n</li>\n<li>\n<p>Напишете адреса тук. → ________________________</p>\n</li>\n</ol>\n<p><strong>Упражнение 2 : Traduisez en bulgare.</strong></p>\n<ol>\n<li>\n<p>Thank you for helping me to learn Bulgarian !</p>\n</li>\n<li>\n<p>Tomorrow we will visit Plovdiv and we will eat a shopska salad.</p>\n</li>\n<li>\n<p>In my opinion, Bulgaria is a very interesting country (страна).</p>\n</li>\n</ol>\n<p><strong>Ключ към упражненията (Corrigés) :</strong><br />\n<em>Ex. 1 :</em> 1. Бъдеще време (futur simple) | 2. Минало свършено време / Аорист (aoriste) | 3. Минало несвършено време / Имперфект (imparfait) | 4. Условно наклонение (conditionnel) | 5. Повелително наклонение (impératif).<br />\n<em>Ex. 2 :</em> 1. Благодаря ви, че ми помагате да уча български! | 2. Утре ще посетим Пловдив и ще ядем шопска салата. | 3. Според мен България е много интересна страна.</p>\n"}];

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
