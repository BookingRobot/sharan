/* ===== Šarano filmukas: 3 diena, Miunchenas =====
   „Šimtas milijonų, ultrų žvilgsnis ir Modesto triumfas“: Mindaugo scenarijus (įžanga + 7 scenos, 4:55).
   Rodomas <section id="kino"> viršuje, lange #kino3Box (2 dienos filmukas yra kinas.js).
   Kiekviena scena trunka tiksliai tiek, kiek parašyta scenarijuje (SC[].t0–t1), užkadrinis balsas eina kaip subtitrai (SC[].vo),
   titrai piešiami pačiame kadre. Herojai imami iš index.html (CHAR, face). Abramovič rodomas tik kaip dvasia.
   Garsas sintetinamas naršyklėje (WebAudio), failų nėra. Testams: ?greitis=8 (be garso), ?stop=<sek.> sustabdo ties filmo laiku. */
(function(){
"use strict";
const box=document.getElementById("kino3Box");
if(!box||typeof CHAR==="undefined"||typeof face!=="function"||typeof torso!=="function"||typeof head!=="function") return;
const NS="http://www.w3.org/2000/svg", W=1080, H=1350;
const QS=new URLSearchParams(location.search);
const SPEED=Math.min(8,Math.max(.25,+QS.get("greitis")||1));
const STOPAT=QS.has("stop")?+QS.get("stop"):null;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const R=(a,b)=>a+Math.random()*(b-a);
const CREW=["Simonas","Deksnys","Thūlė","Modė","Kvedaravičius","Vacys"], GHOST="Abramovič";

/* ---------- scenos: laikai ir užkadrinis balsas tiksliai pagal scenarijų ---------- */
const SC=[
 {k:"Įžanga",n:"Legendos sugrįžimas",t0:0,t1:20,vo:[
  [.4,"Šeši draugai + dvasia, vienas legendinis „šaraniukas“, stogo bagažinė ir kelias į Vokietiją."],
  [9.2,"Pirmos dvi dienos jau istorija."],
  [12.2,"Bet viskas, dėl ko iš tikrųjų čia važiavome, prasidėjo trečiąją dieną Miunchene."]]},
 {k:"1 scena",n:"Rytas po audros",t0:20,t1:40,vo:[
  [.4,"Naktis prieš tai buvo, švelniai tariant, audringa."],
  [5.6,"Bet kai laukia tokia dienotvarkė, organizmas atsigauna greičiau nei programuotojo kompiuteris po perkrovimo."],
  [14.2,"Jėgos atstatytos. Pirmas taškas – mašinų rojus."]]},
 {k:"2 scena",n:"Šimto milijonų pasaulis",t0:40,t1:75,vo:[
  [.4,"Čia suvažiavo viskas, ką geriausio sukūrė žmonija."],
  [4.5,"Bugatti, Brabusai, Ferrari, Lamborghini, Mercedesai, visų įmanomų tipų BMW."],
  [12.5,"Kai kurių egzempliorių kaina siekia iki šimto milijonų."],
  [18,"Pasižiūrėjom, pasigrožėjom, įvertinom vokišką inžineriją…"],
  [24.5,"…ir nusprendėm, kad mūsų „šaraniukas“ vis tiek praktiškesnis. Ypač su stogo bagažine."]]},
 {k:"3 scena",n:"Užsispyręs Uberis ir ultrų „banas“ Kvedaravičiui",t0:75,t1:115,vo:[
  [.4,"Atėjo laikas didžiajam futbolui – „Bayern“ prieš „Köln“."],
  [5.2,"„Uberis“ taip spiriojosi, kad vietoj penkių minučių važiavo daugiau nei pusvalandį."],
  [12.6,"Jau tada supratom: važiuojam ten, kur bus tikrai įdomu."],
  [17.6,"Nuvažiavom kaip priklauso – visiškai be bilietų."],
  [22.4,"Ir vos išlipus iš mašinos mūsų režisierius ir programuotojas Mindaugas gavo tiesioginį draudimą iš ultrų."],
  [31,"Žmogus, kuris pats kasdien rašo kodus, Vokietijoje per penkias sekundes buvo užblokuotas realybėje."]]},
 {k:"4 scena",n:"Uraganas ir bilietų medžioklė",t0:115,t1:155,vo:[
  [.4,"Bet lietuviai taip lengvai nepasiduoda."],
  [4,"Lauke pūtė toks vėjas, kad nei kojyčių, nei rankyčių, o iki rungtynių buvo likusios vos dvi valandos."],
  [12.6,"Bilietų kainos krito žemyn, bet mūsų adrenalinas šovė į kosmosą –"],
  [18.4,"visi jau pradėjo pergyventi, kad liksim už borto."],
  [23.5,"Kieme, per patį vėją, griebėm Viagogo ir StubHub."],
  [31.5,"Ir pavyko! Bilietai rankose."]]},
 {k:"5 scena",n:"Didysis apsisukimas: Kelno svečių sektorius",t0:155,t1:200,vo:[
  [.4,"Tik pradėjus eiti paaiškėjo siurprizas – visi nusipirkom bilietus ne į „Bayern“, o į svečių iš Kelno ultrų sekciją."],
  [8.6,"Vieni apsidžiaugė, kiti tiesiog lengviau atsikvėpė."],
  [13.4,"Laukė pusvalandžio žygis aplink spygliuotas tvoras, atgal iki stoties ir link svečių vartų."],
  [28.2,"Pakeliui pamatėm tikrą fanų kultūrą – kaip sirgaliai eina į mūšį,"],
  [35,"pagarbiai glostydami kiekvieną ant stulpo priklijuotą savo klubo lipduką."]]},
 {k:"6 scena",n:"Ultrų zona, „storas raudonasis“ ir Simo sudrausminimas",t0:200,t1:245,vo:[
  [.4,"Pagaliau įėjom į vidų ir atsidūrėm pačioje ultrų zonoje, kurioje galioja savos, nerašytos taisyklės."],
  [9,"Iš visų išsiskyrė vienas stambus vyrukas raudona apranga – toks tikras „storas raudonasis“,"],
  [15.4,"kuris per visą kėlinį nė karto nepažiūrėjo į futbolą, o tik stebėjo žmones."],
  [21.4,"Ir čia kliuvo mūsų Simui."],
  [25,"Nuo to storo raudonojo jis gavo ne šiaip sau tylų „baną“, o rimtą įspėjimą"],
  [31,"ir tokį griežtą sudrausminimą, kad akimirksniu sugadino jam nuotaiką"],
  [37,"ir visiškai numušė vidinį pasitenkinimą."]]},
 {k:"7 scena",n:"Taktinis atsitraukimas ir Modesto solo šou",t0:245,t1:295,vo:[
  [.4,"Po pirmo kėlinio daliai kompanijos neatlaikė nervai –"],
  [3.6,"vienam po „storo raudonojo“ pamokslo dingo visas ūpas,"],
  [7,"kiti pabijojo, kad po rungtynių „Uberio“ teks laukti iki ryto."],
  [11,"Visi, išskyrus vieną, išvažiavo į viešbutį."],
  [14,"O liko Modė."],
  [16.2,"Ir jis nedažiūrėjo futbolo veltui – Modė turėjo geriausią vakarėlį su ultromis:"],
  [21.6,"išmoko gražiausių vokiškų dainų,"],
  [26.4,"išbandė tikrus tribūnų pasistumdymus"],
  [31.4,"ir gavo krikštą skraidančiu alumi."],
  [36.8,"Po varžybų jis su metro grįžo pas draugus į viešbutį."],
  [42.6,"Žinoma, irgi su nuotykiais… bet tuos nuotykius spauda nutyli."]]}
];
const NSC=SC.length, TOTAL=SC[NSC-1].t1;
const LINES={
 "Simonas":["Aš nieko nedariau!","Kas kiek spaudžiat?","Pakelčiau tą Bugatti","Pasitenkinimas krenta…"],
 "Deksnys":["Vokiška inžinerija. Pritariu.","Tolerancija nulinė","Pagal skaičiavimus: ne tie vartai","Vėjo greitis kritinis"],
 "Thūlė":["KIJA!","Jaunystėj bilietų nereikėjo","Karatistai nešąla","Kur čia tualetas?"],
 "Modė":["Dar tris ir einam","Balsuojam: kas už Kelną?","Schalala!","Aš lieku!"],
 "Kvedaravičius":["Mane užbanino. Gyvai.","Error 403","Aš tik režisierius","Kur tas Uberis?!"],
 "Vacys":["Uberis: pristatymas per 35 min","Užsakau du Bugatti","Bilietai su Prime?","Optimizuojam lanką"],
 "Abramovič":["Uuuu… aš su jumis dvasia","Man bilieto nereikia","Bū!","Dvasių ultros nebanina"],
 "fan":["Kölle!","Effzeh!","Schalalala!","Prost!"], "ultra":["Verboten!","Nein.","Weiter gehen!"], "red":["Was guckst du?!","Ordnung muss sein!","Ich sehe alles."]
};

/* ---------- piešiniai ---------- */
const SKIN={"Simonas":"#f2c9a0","Deksnys":"#eebb94","Thūlė":"#f1cfae","Modė":"#eab98f","Kvedaravičius":"#f0c49c","Vacys":"#f0c49c"};
const LEGS={"Simonas":["#f2c9a0","#f8f9fa","#212529"],"Deksnys":["#3b5bdb","#8d5a3b"],"Thūlė":["#f8f9fa","#f1cfae"],"Modė":["#2b3a55","#111"],"Kvedaravičius":["#212529","#000"],"Vacys":["#495057","#f8f9fa"]};
function legs(p){ const [leg,shoe,shorts]=LEGS[p];
  return `<rect x="-25" y="42" width="21" height="21" fill="${leg}"/><rect x="4" y="42" width="21" height="21" fill="${leg}"/>${shorts?`<rect x="-27" y="42" width="54" height="12" fill="${shorts}"/>`:""}
<ellipse cx="-15" cy="64" rx="15" ry="6.5" fill="${shoe}" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><ellipse cx="15" cy="64" rx="15" ry="6.5" fill="${shoe}" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/>` }
const ghostBody=()=>`<ellipse cx="0" cy="10" rx="60" ry="76" fill="#d0ebff" opacity=".4"/><path d="M-36 44 V70 Q-27 84 -18 72 Q-9 60 0 72 Q9 84 18 72 Q27 60 36 70 V44 Z" fill="#f8f9fa" stroke="#ced4da" stroke-width="1.5"/>`;
function vanSvg(){
  return `<ellipse cx="219" cy="168" rx="214" ry="7" fill="rgba(0,0,0,.28)"/>
<path d="M60 21 L262 16 M72 21 L72 27 M250 16 L250 23" fill="none" stroke="#7D86AC" stroke-width="5" stroke-linecap="round"/>
<g class="vbox"><path d="M96 12 V20 M236 9 V17" stroke="#495057" stroke-width="7" stroke-linecap="round"/>
<path d="M70 15 L70 0 Q70 -11 84 -12 L218 -17 Q252 -17 268 5 Q272 12 262 12 Z" fill="#2b2f3a" stroke="#1f2328" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M80 1 L256 -4" stroke="#868e96" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><rect x="150" y="2" width="30" height="7" rx="2" fill="#F7C948"/></g>
<path d="M6 134 L6 62 Q6 30 36 28 L282 22 Q298 22 308 32 L352 82 L408 96 Q428 101 430 118 L432 132 Q432 140 424 140 L354 140 A32 32 0 0 0 290 140 L124 140 A32 32 0 0 0 60 140 L14 140 Q6 140 6 134 Z" fill="#EEF1F7" stroke="#1f2328" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M22 46 Q22 39 30 39 L280 33 Q291 33 299 42 L337 86 L22 88 Z" fill="#9bd0f2"/>
<path d="M40 82 L68 46 M150 82 L176 44 M214 82 L238 46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
<path d="M104 33 h11 v57 h-11 z M258 30 h10 v60 h-10 z" fill="#EEF1F7"/>
<path d="M334 80 L351 77 L353 89 L338 91 Z" fill="#EEF1F7" stroke="rgba(0,0,0,.3)" stroke-width="2" stroke-linejoin="round"/>
<path d="M10 104 L428 112 M116 92 L116 116 M263 92 L263 138" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2.5" stroke-linecap="round"/>
<path d="M130 100 h16 M276 100 h16" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="4" stroke-linecap="round"/>
<path d="M410 100 L428 104 Q431 110 429 113 L413 110 Z" fill="#FFF1C4"/>
<rect x="6" y="56" width="7" height="32" rx="2" fill="#FF5A4E"/>
${[92,322].map(x=>`<g transform="translate(${x} 140)"><circle r="26" fill="#14161f"/><g class="spin0"><circle r="13" fill="#A9B0CC"/><path d="M-11 0H11M0 -11V11" fill="none" stroke="#5c6488" stroke-width="2.5" stroke-linecap="round"/></g><circle r="5" fill="#14161f"/></g>`).join("")}`;
}
/* mašinos iš šono (300x130, ratai remiasi į y=128); markių logotipų nepiešiam, tik lentelės su pavadinimais */
const whl=(x,y,r,rim)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#14161f"/><g class="spin0"><circle r="${(r*.56).toFixed(1)}" fill="${rim||"#ced4da"}"/><path d="M${-r*.5} 0H${r*.5}M0 ${-r*.5}V${r*.5}" stroke="#5c6488" stroke-width="2.5"/></g><circle r="${(r*.18).toFixed(1)}" fill="#14161f"/></g>`;
const OL=`stroke="#0b0d14" stroke-width="3" stroke-linejoin="round"`;
const CARS={
 hyper:`<path d="M10 104 Q2 86 20 78 L70 66 Q110 36 168 36 Q226 38 262 66 L286 76 Q300 84 294 104 Z" fill="#2456e0" ${OL}/><path d="M10 104 Q2 86 20 78 L70 66 Q110 36 168 36 Q146 70 172 104 Z" fill="#0b1433"/>
<path d="M168 36 Q146 70 172 104" fill="none" stroke="#dbe4ff" stroke-width="4"/><path d="M112 62 Q134 46 166 46 Q200 47 222 64 Z" fill="#0d1020"/><path d="M276 78 l14 4 l-2 6 l-14 -4 z" fill="#fff8d6"/><ellipse cx="292" cy="94" rx="4" ry="7" fill="#0b0d14"/>${whl(62,104,24)}${whl(240,104,24)}`,
 suv:`<rect x="2" y="50" width="13" height="46" rx="6" fill="#0b0d14"/><path d="M14 104 V44 Q14 30 28 30 H190 Q200 30 204 40 L214 62 L280 66 Q292 68 292 80 V104 Z" fill="#1b1e26" ${OL}/>
<path d="M30 40 H96 V62 H30 Z M106 40 H186 Q192 40 195 47 L201 62 H106 Z" fill="#3a4257"/><path d="M150 26 h42" stroke="#ffd43b" stroke-width="5" stroke-linecap="round"/><path d="M16 80 H290" stroke="#454b5c" stroke-width="4"/><circle cx="283" cy="76" r="6" fill="#fff8d6"/>${whl(66,100,28,"#868e96")}${whl(238,100,28,"#868e96")}`,
 sport:`<path d="M8 104 Q4 88 22 82 L86 70 Q124 44 176 44 Q218 46 248 70 L286 80 Q300 86 294 104 Z" fill="#e01e1e" ${OL}/><path d="M122 68 Q142 52 176 52 Q204 53 226 70 Z" fill="#1a1d2b"/>
<path d="M196 86 l34 -6" stroke="#8f0f0f" stroke-width="5" stroke-linecap="round"/><path d="M268 81 l16 5 l-2 5 l-16 -4 z" fill="#fff8d6"/>${whl(64,104,24)}${whl(238,104,24)}`,
 wedge:`<path d="M4 104 L12 86 L92 64 L150 42 L206 46 L258 74 L294 84 L296 104 Z" fill="#ffd000" ${OL}/><path d="M112 62 L152 48 L200 52 L232 72 Z" fill="#1a1d2b"/>
<path d="M150 82 L212 78 L192 98" fill="none" stroke="#b38f00" stroke-width="4"/><path d="M270 85 l18 4" stroke="#fff8d6" stroke-width="5" stroke-linecap="round"/>${whl(62,104,24,"#343a40")}${whl(240,104,24,"#343a40")}`,
 classic:`<path d="M8 104 Q2 82 28 76 Q66 72 92 60 Q120 42 166 42 Q204 44 226 66 Q268 68 288 80 Q298 88 294 104 Z" fill="#cfd4dc" ${OL}/><path d="M106 64 Q128 50 164 50 Q192 51 208 66 Z" fill="#2b3140"/>
<path d="M122 66 H182 V98 H122 Z" fill="#7a2e1a"/><g transform="rotate(-40 152 50)"><path d="M120 50 H184 V96 H120 Z" fill="#b8bec9" stroke="#0b0d14" stroke-width="2.5"/><path d="M126 56 H178 V72 H126 Z" fill="#2b3140"/></g>
<path d="M30 92 H118 M186 92 H282" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="276" cy="82" r="7" fill="#fff8d6" stroke="#0b0d14" stroke-width="2"/>${whl(64,105,23)}${whl(236,105,23)}`,
 gt:`<path d="M8 104 Q4 86 24 80 L64 72 Q96 50 142 48 Q188 48 216 72 L284 78 Q298 84 294 104 Z" fill="#4c6170" ${OL}/><path d="M90 70 Q112 56 142 56 Q176 57 198 72 Z" fill="#141829"/>
<path d="M258 81 l28 3" stroke="#bfe9ff" stroke-width="4" stroke-linecap="round"/><path d="M30 92 H280" stroke="#2e3c47" stroke-width="3"/>${whl(62,104,24,"#343a40")}${whl(240,104,24,"#343a40")}`,
 bubble:`<path d="M96 108 Q70 108 72 72 Q76 26 138 24 Q202 26 214 76 Q218 108 196 108 Z" fill="#a5d8ff" ${OL}/><path d="M92 68 Q98 36 138 34 Q182 36 198 70 Z" fill="#e7f5ff" stroke="#0b0d14" stroke-width="2"/>
<path d="M196 72 Q205 88 200 106" fill="none" stroke="#0b0d14" stroke-width="2"/><circle cx="207" cy="82" r="7" fill="#fff8d6" stroke="#0b0d14" stroke-width="2"/>${whl(106,112,16)}${whl(188,112,16)}`,
 sedan:`<path d="M10 104 V78 Q10 70 22 68 L72 64 L100 38 Q104 34 112 34 H194 Q202 34 208 40 L232 66 L282 72 Q294 74 294 86 V104 Z" fill="#f76707" ${OL}/>
<path d="M82 64 L104 42 H150 V64 Z M158 42 H194 L220 64 H158 Z" fill="#2b3140"/><rect x="286" y="78" width="6" height="12" rx="2" fill="#0b0d14"/><circle cx="279" cy="80" r="6" fill="#fff8d6"/><path d="M6 100 H24 M278 100 H297" stroke="#ced4da" stroke-width="6" stroke-linecap="round"/>${whl(64,106,22)}${whl(238,106,22)}`,
 coupe:`<path d="M8 104 Q4 84 24 78 L84 70 Q118 44 168 44 Q212 46 240 70 L286 78 Q298 84 294 104 Z" fill="#f8f9fa" ${OL}/><path d="M112 68 Q134 52 168 52 Q200 53 222 70 Z" fill="#1a1d2b"/>
<path d="M150 76 h9 l-10 26 h-9 z" fill="#4dabf7"/><path d="M161 76 h9 l-10 26 h-9 z" fill="#1c3faa"/><path d="M172 76 h9 l-10 26 h-9 z" fill="#e03131"/><rect x="288" y="82" width="6" height="11" rx="2" fill="#0b0d14"/><path d="M266 80 l18 4" stroke="#bfe9ff" stroke-width="4" stroke-linecap="round"/>${whl(64,104,24,"#343a40")}${whl(238,104,24,"#343a40")}`
};
const SHOW=[["hyper","BUGATTI"],["suv","BRABUS"],["sport","FERRARI"],["wedge","LAMBORGHINI"],["classic","MERCEDES · klasika"],["gt","MERCEDES · naujausias"],["bubble","BMW"],["sedan","dar vienas BMW"],["coupe","ir vėl BMW"]];
/* stadionas iš lauko: raudonai šviečiantis „pagalvėlių“ fasadas */
function arena(cx,by,k,idp){ let grid=""; for(let x=-760;x<=760;x+=76) grid+=`M${x} 0 l300 -300 M${x} 0 l-300 -300 `;
  const body="M-450 0 Q-474 -150 -330 -214 Q0 -292 330 -214 Q474 -150 450 0 Z";
  return `<defs><clipPath id="${idp}c"><path d="${body}"/></clipPath><radialGradient id="${idp}g" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ff8787" stop-opacity="0"/><stop offset="1" stop-color="#7d1a1a" stop-opacity=".6"/></radialGradient></defs>
<g transform="translate(${cx} ${by}) scale(${k})"><ellipse cx="0" cy="-130" rx="580" ry="270" fill="#ff6b6b" opacity=".13"/><ellipse cx="0" cy="8" rx="480" ry="24" fill="rgba(0,0,0,.4)"/>
<path d="${body}" fill="#e03131"/><g clip-path="url(#${idp}c)"><path d="${grid}" fill="none" stroke="#ffa8a8" stroke-width="4" opacity=".75"/></g><path d="${body}" fill="url(#${idp}g)" stroke="#5c0f0f" stroke-width="5"/>
<rect x="-70" y="-64" width="140" height="64" rx="6" fill="#141829"/><rect x="-60" y="-56" width="120" height="56" fill="#ffe59a" opacity=".5"/><path d="M-20 -56 V0 M20 -56 V0" stroke="#141829" stroke-width="5"/></g>` }
function stars(n,ymax){ let s=""; for(let i=0;i<n;i++) s+=`<circle class="tw" cx="${(i*197+61)%1080}" cy="${100+(i*131+17)%ymax}" r="${(1.6+(i%3)*.8).toFixed(1)}" fill="#F4F1EA" opacity=".8" style="animation-delay:${((i%7)*.4).toFixed(1)}s"/>`; return s }
/* Kelno sirgaliai, ultros ir „storas raudonasis“ */
const FSK=["#f2c9a0","#eebb94","#f0c49c","#e6b68a","#d9a47a","#c68c5f"], FHR=["#3b2a1a","#6b4423","#1a1a1a","#d9a441","#8a5a2b","#ced4da"];
const SCARF=`<path d="M-23 13 Q0 25 23 13 L24 24 Q0 37 -24 24 Z" fill="#e03131" stroke="#a51111" stroke-width="1"/><path d="M-13 19.5 v10.5 M0 22 v11 M13 19.5 v10.5" stroke="#fff" stroke-width="5"/><path d="M11 27 h13 v22 h-13 z" fill="#e03131" stroke="#a51111" stroke-width="1"/><path d="M11 35 h13 M11 42 h13" stroke="#fff" stroke-width="3"/>`;
const JEANS=`<rect x="-25" y="42" width="21" height="21" fill="#364fc7"/><rect x="4" y="42" width="21" height="21" fill="#364fc7"/><ellipse cx="-15" cy="64" rx="15" ry="6.5" fill="#f8f9fa" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><ellipse cx="15" cy="64" rx="15" ry="6.5" fill="#f8f9fa" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/>`;
function fan(i,o){ o=o||{}; const sk=FSK[i%6], hr=FHR[(i*5+2)%6], red=i%2===0, top=i%4;
  const hat=top===0?`<path d="M-26 -8 Q-27 -34 0 -34 Q27 -34 26 -8 Z" fill="#e03131"/><rect x="-27" y="-13" width="54" height="8" rx="3" fill="#fff"/><circle cy="-37" r="6" fill="#fff"/>`
    :top===1?`<path d="M-26 -6 Q-28 -31 0 -31 Q28 -31 26 -6 Q14 -19 0 -19 Q-14 -19 -26 -6 Z" fill="${hr}"/>`
    :top===2?`<path d="M-26 -9 Q-26 -33 0 -33 Q26 -33 26 -9 Z" fill="#f8f9fa" stroke="#ced4da" stroke-width="1"/><path d="M-4 -12 Q22 -16 40 -8 L26 -8 Z" fill="#e03131"/>`
    :`<path d="M-25 -10 Q-22 -30 0 -30 Q22 -30 25 -10 Q0 -22 -25 -10 Z" fill="${hr}"/>`;
  const mouth=o.calm?smile():(i%3===0?`<ellipse cx="0" cy="12" rx="6.5" ry="7.5" fill="#5a1f14"/>`:i%3===1?`<path d="M-11 8 Q0 23 11 8 Z" fill="#fff" stroke="#7a2e1a" stroke-width="2" stroke-linejoin="round"/>`:smile());
  const arms=o.arms?`<path d="M-31 24 L-45 -22 M31 24 L45 -22" stroke="${red?"#e03131":"#f1f3f5"}" stroke-width="12" stroke-linecap="round"/><circle cx="-46" cy="-27" r="7.5" fill="${sk}"/><circle cx="46" cy="-27" r="7.5" fill="${sk}"/>`:"";
  return `${o.legs?JEANS:""}${arms}${torso(red?"#e03131":"#f1f3f5",red?"#a51111":"#ced4da")}${o.noscarf?"":SCARF}${head(sk)}${hat}${eyes}${cheeks}${mouth}` }
const REDSK="#eab98f";
const RED=()=>`<ellipse cx="0" cy="100" rx="70" ry="9" fill="rgba(0,0,0,.3)"/>
<rect x="-34" y="70" width="28" height="26" fill="#212529"/><rect x="6" y="70" width="28" height="26" fill="#212529"/><ellipse cx="-20" cy="97" rx="19" ry="7" fill="#f8f9fa" stroke="#adb5bd" stroke-width="1.2"/><ellipse cx="20" cy="97" rx="19" ry="7" fill="#f8f9fa" stroke="#adb5bd" stroke-width="1.2"/>
<path d="M-66 76 Q-74 26 -36 12 L36 12 Q74 26 66 76 Z" fill="#d42020" stroke="#8f1010" stroke-width="2"/>
<path d="M-30 12 Q0 40 30 12 Q30 30 0 36 Q-30 30 -30 12 Z" fill="#a51111"/><path d="M-7 31 v19 M7 31 v19" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
<g class="rcross"><path d="M-58 42 Q-20 70 26 54" fill="none" stroke="#b81818" stroke-width="21" stroke-linecap="round"/><path d="M58 42 Q20 72 -26 56" fill="none" stroke="#d42020" stroke-width="21" stroke-linecap="round"/><circle cx="30" cy="53" r="10" fill="${REDSK}"/><circle cx="-30" cy="56" r="10" fill="${REDSK}"/></g>
<g class="rpoint" style="display:none"><path d="M-58 42 Q-40 66 -8 60" fill="none" stroke="#b81818" stroke-width="21" stroke-linecap="round"/><circle cx="-6" cy="60" r="10" fill="${REDSK}"/><path d="M52 34 L104 30" fill="none" stroke="#d42020" stroke-width="21" stroke-linecap="round"/><circle cx="108" cy="30" r="11" fill="${REDSK}"/><rect x="112" y="25" width="26" height="8.5" rx="4.2" fill="${REDSK}"/></g>
<g transform="scale(1.12)">${head(REDSK)}<path d="M-23 8 Q-19 30 0 30 Q19 30 23 8 Q12 20 0 20 Q-12 20 -23 8 Z" fill="#3b2a1a" opacity=".28"/>
<path d="M-27 -7 Q-27 -34 0 -34 Q27 -34 27 -7 Z" fill="#d42020" stroke="#8f1010" stroke-width="1.5"/><path d="M-27 -9 H27 L41 -3 Q0 -12 -28 -4 Z" fill="#a51111"/>
<path d="M-18 -7 l13 5 M18 -7 l-13 5" stroke="#3b2a1a" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="-9" cy="2.5" rx="6" ry="4.4" fill="#fff"/><ellipse cx="9" cy="2.5" rx="6" ry="4.4" fill="#fff"/><g class="rp"><circle cx="-9" cy="2.5" r="2.8" fill="${INK}"/><circle cx="9" cy="2.5" r="2.8" fill="${INK}"/></g>
<path d="M-9 16 Q0 12 9 16" fill="none" stroke="#7a2e1a" stroke-width="3" stroke-linecap="round"/></g>`;
const ULTRA=(i,palm)=>{ const sk=FSK[(i*2+1)%6];
  return `<rect x="-25" y="42" width="21" height="21" fill="#212529"/><rect x="4" y="42" width="21" height="21" fill="#212529"/><ellipse cx="-15" cy="64" rx="15" ry="6.5" fill="#111" stroke="rgba(255,255,255,.3)" stroke-width="1.2"/><ellipse cx="15" cy="64" rx="15" ry="6.5" fill="#111" stroke="rgba(255,255,255,.3)" stroke-width="1.2"/>
${torso("#2b2f3a","#000")}<path d="M-7 22 v18 M7 22 v18" stroke="#868e96" stroke-width="2" stroke-linecap="round"/>
<path d="M-33 10 Q-36 -38 0 -38 Q36 -38 33 10 Q26 20 14 16 L-14 16 Q-26 20 -33 10 Z" fill="#2b2f3a" stroke="#000" stroke-width="1.5"/><circle r="24" fill="${sk}"/>
<path d="M-17 -9 l12 5 M17 -9 l-12 5" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/>${eyes}<path d="M-8 13 Q0 9 8 13" fill="none" stroke="#7a2e1a" stroke-width="2.8" stroke-linecap="round"/>
${palm?`<g class="upalm" style="display:none"><path d="M-30 24 Q-54 14 -58 -14" fill="none" stroke="#2b2f3a" stroke-width="13" stroke-linecap="round"/><g transform="translate(-60 -34)"><rect x="-13" y="-6" width="26" height="24" rx="8" fill="${sk}"/>${[-10,-3.4,3.2,9.8].map((x,k)=>`<rect x="${(x-2.8).toFixed(1)}" y="${(-22+Math.abs(k-1.5)*3).toFixed(1)}" width="5.6" height="20" rx="2.8" fill="${sk}"/>`).join("")}<rect x="11" y="-2" width="9" height="6" rx="3" fill="${sk}" transform="rotate(25 16 0)"/></g></g>`:""}` };
const mugSvg=()=>`<path d="M24 -62 q30 0 30 24 q0 24 -30 24" fill="none" stroke="#e9ecef" stroke-width="10"/><rect x="-26" y="-80" width="52" height="80" rx="8" fill="#f2b632" stroke="#e9ecef" stroke-width="5"/><path d="M-14 -58 v40 M0 -58 v40 M14 -58 v40" stroke="#f8d477" stroke-width="5" stroke-linecap="round"/><path d="M-31 -74 q0 -20 16 -16 q6 -14 20 -6 q18 -8 26 8 q6 14 -6 14 z" fill="#fff"/>`;
const CUPB=`<path d="M-13 -22 H13 L9 22 H-9 Z" fill="#fff" fill-opacity=".85" stroke="#adb5bd" stroke-width="2"/><path d="M-11.6 -8 H11.6 L9 22 H-9 Z" fill="#f2b632"/><path d="M-12 -12 H12" stroke="#fff" stroke-width="7"/>`;
const sticker=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#e03131" stroke-width="${(r*.28).toFixed(1)}"/><text y="${(r*.34).toFixed(1)}" text-anchor="middle" font-size="${r}">🐐</text></g>`;

/* ---------- SVG vidaus stiliai ---------- */
const CSS=`
.k3 text{font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-weight:700}
.k3 .bf{font-family:'Bricolage Grotesque','Arial Black',system-ui,sans-serif;font-weight:800}
.k3 .ol{paint-order:stroke;stroke:rgba(14,20,48,.82);stroke-width:10px;stroke-linejoin:round}
.k3 .olw{paint-order:stroke;stroke:#fffdf8;stroke-width:8px;stroke-linejoin:round}
.k3 .num{font-variant-numeric:tabular-nums}
.k3 .ks{fill:#8fb0d1}
.k3 .ks2{fill:#bcd3e8}
.k3 .kbp{fill:#fffdf8;stroke:#1f2328;stroke-width:4px;stroke-linejoin:round}
.k3 .kbt{font-size:36px;fill:#1f2328}
.k3 .kbub.g .kbp{fill:#e7f5ff;stroke:#4dabf7}
.k3 .kbub.g .kbt{fill:#1864ab;font-style:italic}
.k3 .kbub.de .kbp{fill:#1f2328;stroke:#e03131}
.k3 .kbub.de .kbt{fill:#fff}
.k3 .kpop{animation:k3Pop .28s cubic-bezier(.3,1.6,.5,1)}
.k3 .kha{font-size:40px;fill:#ffe066;paint-order:stroke;stroke:#1f2328;stroke-width:7px;stroke-linejoin:round}
.k3 .kha.g{fill:#d0ebff;font-style:italic}
.k3 .kha.n{fill:#fff}
.k3 .kha.r{fill:#ff8787}
.k3 .ka{cursor:pointer}
.k3 .klol{animation:k3Lol .62s ease-in-out}
.k3 .kpk{animation:k3Hop .5s ease-out}
.k3 .kfl{animation:k3Float 2.4s ease-in-out infinite}
.k3 .roll .spin0{animation:k3Spin .45s linear infinite}
.k3 .rays{animation:k3Spin 26s linear infinite}
.k3 .rays2{animation:k3Spin 9s linear infinite}
.k3 .jmp{animation:k3Jmp .54s ease-in-out infinite}
.k3 .sway{animation:k3Sway 1.7s ease-in-out infinite}
.k3 .wave{animation:k3Wave 1.2s ease-in-out infinite}
.k3 .tw{animation:k3Tw 3s ease-in-out infinite}
.k3 .wind{animation:k3Wind .7s linear infinite}
.k3 .shiver{animation:k3Shiver .13s linear infinite}
.k3 .blink{animation:k3Tw .9s steps(2,jump-none) infinite}
.k3 .pulse{animation:k3Pulse .5s ease-in-out infinite}
.k3 .strk{animation:k3Strk .5s linear infinite}
.k3 .drift{animation:k3Drift 7s ease-in-out infinite}
@keyframes k3Spin{to{transform:rotate(360deg)}}
@keyframes k3Float{50%{transform:translateY(-12px)}}
@keyframes k3Hop{0%{transform:none}35%{transform:translateY(-34px)}62%{transform:none}80%{transform:translateY(-10px)}100%{transform:none}}
@keyframes k3Lol{0%,100%{transform:none}14%{transform:translateY(-11px)}28%{transform:none}42%{transform:translateY(-11px)}56%{transform:none}70%{transform:translateY(-7px)}84%{transform:none}}
@keyframes k3Pop{0%{transform:scale(.3)}100%{transform:none}}
@keyframes k3Tw{50%{opacity:.2}}
@keyframes k3Jmp{0%,100%{transform:none}50%{transform:translateY(-20px)}}
@keyframes k3Sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes k3Wave{0%,100%{transform:rotate(-9deg) skewY(-3deg)}50%{transform:rotate(9deg) skewY(3deg)}}
@keyframes k3Wind{from{transform:translateX(1500px)}to{transform:translateX(-700px)}}
@keyframes k3Shiver{0%,100%{transform:translateX(-2.5px)}50%{transform:translateX(2.5px)}}
@keyframes k3Pulse{50%{transform:scale(1.12)}}
@keyframes k3Strk{to{transform:translateX(-600px)}}
@keyframes k3Drift{0%,100%{transform:translate(0,0)}50%{transform:translate(46px,-26px)}}
.k3.kp *,.k3 .frz *{animation-play-state:paused!important}
`;

/* ---------- langas: scena perpiešiama kiekvieną kartą iš naujo, todėl peršokimai nepalieka šiukšlių ---------- */
box.insertAdjacentHTML("afterbegin",`<svg xmlns="${NS}" id="k3Svg" class="k3 kp" viewBox="0 0 ${W} ${H}" role="img" aria-label="Filmukas: trečia diena Miunchene"><style>${CSS}</style>
<defs><clipPath id="k3Clip"><rect width="${W}" height="${H}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="#0E1430"/>
<g clip-path="url(#k3Clip)"><g id="k3Shk"><g id="k3Stage"></g></g><g id="k3Top"></g></g>
<g id="k3Ha" pointer-events="none"></g><g id="k3Bub"></g>
<rect id="k3Fl" width="${W}" height="${H}" fill="#fff" opacity="0" pointer-events="none"/><rect id="k3Fade" width="${W}" height="${H}" fill="#05070f" opacity="0" pointer-events="none"/></svg>`);
const svg=$("k3Svg"), stage=$("k3Stage"), shk=$("k3Shk"), topL=$("k3Top"), haL=$("k3Ha"), bubL=$("k3Bub"), fade=$("k3Fade"), flashEl=$("k3Fl");
const capEl=$("k3Cap"), cover=$("k3Cover"), fxEl=$("k3Fx");
const q=s=>svg.querySelector(s), qa=s=>[...svg.querySelectorAll(s)];
function el(html,layer){ const g=document.createElementNS(NS,"g"); g.innerHTML=html; (layer||stage).appendChild(g); return g }

/* ---------- laikas: visi judesiai eina per vieną laikrodį, todėl veikia pauzė ir peršokimas ---------- */
const E={lin:p=>p, io:p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2, out:p=>1-Math.pow(1-p,3), inn:p=>p*p*p, back:p=>{ const c=1.70158; return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2) }};
const CANCEL={};
let playing=false, visible=true, started=false, ended=false, vt=0, last=0, raf=0, sc=0, sc0=0, mute=false, lastSec=-1;
const tweens=new Set();
const filmT=()=>ended?TOTAL:SC[sc].t0+Math.max(0,Math.min(SC[sc].t1-SC[sc].t0,(vt-sc0)/1000));
function frame(t){ raf=0; if(!playing||!visible) return; const dt=Math.min(50,t-last); last=t; vt+=dt*SPEED;
  tweens.forEach(w=>{ const p=w.dur>0?Math.min(1,(vt-w.t0)/w.dur):1;
    try{ if(w.fn) w.fn(w.ease(p),p) }catch(e){ tweens.delete(w); w.no(e); return }
    if(p>=1){ tweens.delete(w); w.ok() } });
  clock();
  if(STOPAT!=null&&filmT()>=STOPAT&&playing){ playing=false; ui(); kick(); return }
  raf=requestAnimationFrame(frame) }
function kick(){ const run=playing&&visible; svg.classList.toggle("kp",!run); S.run(run); if(run&&!raf){ last=performance.now(); raf=requestAnimationFrame(frame) } }
function tw(dur,fn,ease){ return new Promise((ok,no)=>tweens.add({t0:vt,dur,fn,ease:ease||E.io,ok,no})) }
const wait=ms=>tw(ms);
const T=s=>tw(Math.max(0,sc0+s*1000-vt));                               // laukti iki scenos sekundės s
const bg=p=>{ p.catch(()=>{}) };
function cancel(){ const old=[...tweens]; tweens.clear(); old.forEach(w=>w.no(CANCEL)) }
const fmt=s=>{ s=Math.max(0,Math.floor(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0") };
function clock(){ const t=filmT(), s=Math.floor(t); $("k3Prog").style.transform=`scaleX(${(t/TOTAL).toFixed(4)})`;
  if(s!==lastSec){ lastSec=s; $("k3Tc").textContent=fmt(t) } }

/* ---------- garsas: viskas sintetinama vietoje, jokių failų ---------- */
const S=(()=>{
  const ACx=window.AudioContext||window.webkitAudioContext; let ctx=null, master, bus, nb, an, want=true; const live=new Set();
  try{ want=localStorage.getItem("sharan-kinas-garsas")!=="0" }catch(e){}
  const VOL=.5, DUMMY={vol(){},freq(){},stop(){}};
  function init(){ if(ctx||!ACx||SPEED!==1) return; try{ ctx=new ACx() }catch(e){ ctx=null; return }
    master=ctx.createGain(); master.gain.value=want?VOL:0; const comp=ctx.createDynamicsCompressor(); comp.threshold.value=-18; comp.ratio.value=8; comp.attack.value=.004; comp.release.value=.2;
    an=ctx.createAnalyser(); an.fftSize=1024; master.connect(comp); comp.connect(ctx.destination); comp.connect(an);
    const n=ctx.sampleRate*2; nb=ctx.createBuffer(1,n,ctx.sampleRate); const d=nb.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
    bus=ctx.createGain(); bus.connect(master) }
  function cut(){ if(!ctx) return; live.forEach(f=>{ try{ f() }catch(e){} }); live.clear(); const b=bus; b.gain.setTargetAtTime(0,ctx.currentTime,.03); setTimeout(()=>{ try{ b.disconnect() }catch(e){} },500); bus=ctx.createGain(); bus.connect(master) }
  function env(g,t,a,d,v){ g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+a); g.gain.exponentialRampToValueAtTime(.0001,t+a+d) }
  function tone(o){ const t=o.t||ctx.currentTime, a=o.a||.005, os=ctx.createOscillator(), g=ctx.createGain(); os.type=o.type||"sine"; os.frequency.setValueAtTime(o.f,t);
    if(o.f1) os.frequency.exponentialRampToValueAtTime(o.f1,t+a+o.d*(o.fk||1)); if(o.det) os.detune.value=o.det; env(g,t,a,o.d,o.v);
    if(o.vib){ const l=ctx.createOscillator(), lg=ctx.createGain(); l.frequency.value=o.vib; lg.gain.value=o.f*.02; l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t+a+o.d+.05) }
    let n=os; if(o.lp){ const f=ctx.createBiquadFilter(); f.type=o.ft||"lowpass"; f.frequency.value=o.lp; f.Q.value=o.q||.7; os.connect(f); n=f } n.connect(g); g.connect(bus); os.start(t); os.stop(t+a+o.d+.05) }
  function nz(o){ const t=o.t||ctx.currentTime, a=o.a||.004, s=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=nb; s.loop=true; f.type=o.type||"bandpass"; f.frequency.setValueAtTime(o.f||1000,t);
    if(o.f1) f.frequency.exponentialRampToValueAtTime(o.f1,t+a+o.d); f.Q.value=o.q||1; env(g,t,a,o.d,o.v); s.connect(f); f.connect(g); g.connect(bus); s.start(t,Math.random()*1.5); s.stop(t+a+o.d+.05) }
  function bed(o){ const s=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain(), t=ctx.currentTime, extra=[]; s.buffer=nb; s.loop=true; f.type=o.type||"bandpass"; f.frequency.value=o.f; f.Q.value=o.q||1;
    g.gain.value=0; g.gain.setTargetAtTime(o.v,t,o.att||.4); s.connect(f); f.connect(g); g.connect(bus); s.start(t,Math.random()*1.5);
    const lfo=(hz,amt,param)=>{ const l=ctx.createOscillator(), lg=ctx.createGain(); l.frequency.value=hz; lg.gain.value=amt; l.connect(lg); lg.connect(param); l.start(); extra.push(l); return lg };
    if(o.lf) lfo(o.lf[0],o.lf[1],f.frequency); const gl=o.lg?lfo(o.lg[0],o.lg[1],g.gain):null;
    const h={vol(k,tc){ g.gain.setTargetAtTime(o.v*k,ctx.currentTime,tc||.3); if(gl) gl.gain.setTargetAtTime(o.lg[1]*k,ctx.currentTime,tc||.3) }, freq(v,tc){ f.frequency.setTargetAtTime(v,ctx.currentTime,tc||.3) },
      stop(){ live.delete(h.stop); g.gain.setTargetAtTime(0,ctx.currentTime,.1); try{ s.stop(ctx.currentTime+.6); extra.forEach(l=>l.stop(ctx.currentTime+.6)) }catch(e){} }}; live.add(h.stop); return h }
  const N=m=>440*Math.pow(2,(m-69)/12);
  const I={
   kick:(t,v)=>{ tone({t,f:150,f1:42,d:.2,v:v||.8}); tone({t,type:"triangle",f:300,f1:90,d:.05,v:(v||.8)*.35}) },
   snare:(t,v)=>{ nz({t,f:1900,q:.8,d:.13,v:v||.28}); tone({t,type:"triangle",f:190,f1:120,d:.08,v:(v||.28)*.6}) },
   hat:(t,v)=>nz({t,type:"highpass",f:7000,d:.035,v:v||.09}),
   clap:(t,v)=>{ nz({t,f:1500,q:1.2,d:.07,v:v||.25}); nz({t:(t||ctx.currentTime)+.012,f:1700,q:1.2,d:.06,v:(v||.25)*.7}) },
   tom:(t,v)=>{ tone({t,f:120,f1:70,d:.2,v:v||.6}); tone({t,type:"triangle",f:240,f1:140,d:.07,v:(v||.6)*.3}) },
   bass:(t,m,d,v)=>tone({t,type:"sawtooth",f:N(m),d:d||.16,v:v||.2,lp:650}),
   lead:(t,m,d,v,type)=>tone({t,type:type||"square",f:N(m),d:d||.1,v:v||.06,lp:2600}),
   pluck:(t,m,d,v)=>{ tone({t,type:"triangle",f:N(m),d:d||.22,v:v||.13}); tone({t,f:N(m+12),d:(d||.22)*.7,v:(v||.13)*.3}) },
   voice:(t,m,d,v)=>{ [-9,0,8].forEach(det=>tone({t,type:"sawtooth",f:N(m),det,a:.03,d:d||.3,v:(v||.06),lp:950,ft:"bandpass",q:1.1})) },
   pad:(ms,d,v)=>ms.forEach(m=>[-7,7].forEach(det=>tone({type:"sawtooth",f:N(m),det,a:.35,d:d||3,v:v||.035,lp:1300}))),
   bell:(m,v,d)=>{ tone({f:N(m),d:d||.5,v:v||.12}); tone({f:N(m)*2.76,d:(d||.5)*.4,v:(v||.12)*.25}) },
   ding:()=>{ I.bell(88,.1,.5); tone({t:ctx.currentTime+.09,f:N(93),d:.6,v:.1}) },
   pop:()=>tone({f:900,f1:300,d:.08,v:.25}),
   tick:(hi)=>{ nz({type:"highpass",f:3500,d:.018,v:.14}); tone({f:hi?1300:850,d:.02,v:.1}) },
   click:()=>{ nz({type:"highpass",f:4500,d:.02,v:.2}); nz({t:ctx.currentTime+.07,type:"highpass",f:3800,d:.025,v:.16}) },
   whoosh:(up)=>nz({f:up?400:3600,f1:up?3600:300,q:1.4,a:.05,d:.38,v:.3}),
   boom:(v)=>{ tone({f:110,f1:36,d:.6,v:v||.9}); tone({type:"triangle",f:220,f1:60,d:.25,v:(v||.9)*.4}); nz({type:"lowpass",f:900,f1:200,d:.35,v:(v||.9)*.5}) },
   crash:()=>nz({type:"highpass",f:5000,a:.004,d:1.2,v:.16}),
   scratch:()=>nz({f:3200,f1:260,q:4,d:.26,v:.45}),
   honk:()=>[0,.3].forEach(dt=>{ tone({t:ctx.currentTime+dt,type:"square",f:440,d:.2,v:.09,lp:1800}); tone({t:ctx.currentTime+dt,type:"square",f:554,d:.2,v:.09,lp:1800}) }),
   thunk:()=>{ tone({f:140,f1:60,d:.1,v:.5}); nz({type:"lowpass",f:500,d:.07,v:.3}) },
   vroom:()=>{ tone({type:"sawtooth",f:70,f1:230,a:.05,d:.6,v:.16,lp:700}); tone({t:ctx.currentTime+.6,type:"sawtooth",f:230,f1:80,d:.8,v:.14,lp:600}) },
   bird:()=>{ const t=ctx.currentTime, f=R(2600,3600); [0,.09,.2].forEach((dt,k)=>tone({t:t+dt,f:f*(1+k*.08),f1:f*1.25,d:.06,v:.035})) },
   beep:(m,v)=>tone({type:"square",f:N(m),d:.07,v:v||.05,lp:3000}),
   heart:(v)=>{ const t=ctx.currentTime; [[0,1],[.15,.75]].forEach(([dt,k])=>{ tone({t:t+dt,f:78,f1:44,d:.13,v:(v||.7)*k}); tone({t:t+dt,type:"triangle",f:156,f1:88,d:.08,v:(v||.7)*k*.35}) }) },
   fanfare:()=>{ const t=ctx.currentTime; [72,76,79,84].forEach((m,k)=>{ tone({t:t+k*.11,type:"square",f:N(m),d:k===3?.7:.12,v:.07,lp:3000}); tone({t:t+k*.11,type:"triangle",f:N(m-12),d:k===3?.7:.12,v:.09}) }); nz({t:t+.33,f:1300,q:.6,a:.3,d:1.4,v:.2}) },
   tada:()=>{ const t=ctx.currentTime; [[0,.14],[.2,.9]].forEach(([dt,d])=>[72,76,79].forEach(m=>tone({t:t+dt,type:"sawtooth",f:N(m),d,v:.05,lp:2200}))) },
   boing:()=>{ tone({f:260,f1:900,d:.16,v:.2}); tone({t:ctx.currentTime+.17,f:900,f1:200,d:.3,v:.2}) },
   pat:()=>{ tone({f:190,f1:110,d:.05,v:.3}); nz({type:"lowpass",f:600,d:.04,v:.16}) },
   alarm:()=>[0,.22].forEach(dt=>tone({t:ctx.currentTime+dt,type:"square",f:1480,d:.12,v:.07,lp:4000})),
   doom:()=>{ [[110,0],[116.5,0],[55,5]].forEach(([f,det])=>tone({type:"sawtooth",f,det,a:1.4,d:3.6,v:.11,lp:520})); nz({type:"lowpass",f:180,a:1.2,d:3.4,v:.5}); tone({f:46,a:1,d:3.6,v:.5}) },
   trombone:()=>{ const t=ctx.currentTime; [58,57,56,55].forEach((m,k)=>tone({t:t+k*.42,type:"sawtooth",f:N(m),f1:k===3?N(m)*.9:0,fk:1,a:.03,d:k===3?1.1:.36,v:.13,lp:900,vib:k===3?5.5:0})) },
   timp:()=>{ tone({f:98,f1:90,d:.7,v:.7}); tone({type:"triangle",f:196,f1:180,d:.3,v:.25}) },
   splash:()=>nz({f:2600,f1:500,q:.8,a:.01,d:.4,v:.4}),
   chant:(v)=>{ nz({f:850,q:2,a:.02,d:.2,v:v||.26}); [220,277,330].forEach(f=>tone({type:"sawtooth",f,a:.02,d:.18,v:(v||.26)*.16,lp:1100})) },
   clack:()=>[0,.13].forEach(dt=>nz({t:ctx.currentTime+dt,f:1100,q:2.2,d:.035,v:.13})),
   wind:()=>[bed({f:520,q:.7,v:.24,lf:[.23,300],lg:[.37,.1],att:.8}),bed({f:1900,q:26,v:.2,lf:[.31,650],lg:[.19,.09],att:1.2})],
   crowd:(v)=>[bed({f:950,q:.5,v:v||.2,lg:[.21,(v||.2)*.4],lf:[.13,220]}),bed({type:"lowpass",f:320,v:(v||.2)*.8,lg:[.33,(v||.2)*.3]})],
   murmur:()=>[bed({type:"lowpass",f:520,v:.1,lg:[.4,.03]})],
   train:()=>[bed({type:"lowpass",f:240,v:.26,lg:[2.2,.05]}),bed({f:2400,q:8,v:.02,lf:[.6,500]})]
  };
  const api={ init, cut, ready:()=>!!ctx, now:()=>ctx?ctx.currentTime:0, on:()=>want,
    set(v){ want=!!v; try{ localStorage.setItem("sharan-kinas-garsas",want?"1":"0") }catch(e){} if(ctx) master.gain.setTargetAtTime(want?VOL:0,ctx.currentTime,.05) },
    run(r){ if(!ctx) return; try{ if(r&&ctx.state==="suspended") ctx.resume(); else if(!r&&ctx.state==="running") ctx.suspend() }catch(e){} },
    peak(){ if(!an) return 0; const d=new Float32Array(an.fftSize); an.getFloatTimeDomainData(d); let m=0; for(const x of d) m=Math.max(m,Math.abs(x)); return m },
    state:()=>ctx?ctx.state:"none" };
  const BEDS=new Set(["wind","crowd","murmur","train"]);
  return new Proxy(api,{get(t,k){ if(k in t) return t[k]; if(!(k in I)) return undefined;
    return (...a)=>{ if(!ctx) return BEDS.has(k)?[DUMMY]:undefined; try{ return I[k](...a) }catch(e){ return BEDS.has(k)?[DUMMY]:undefined } } }});
})();
const bedStop=b=>b&&b.forEach(h=>h.stop()), bedVol=(b,k,tc)=>b&&b.forEach(h=>h.vol(k,tc));
/* muzika: taktas suplanuojamas iš anksto garso laikrodžiu, todėl ritmas nešokinėja */
async function music(bpm,bars,fn){ const my=scn, sd=60/bpm/4; let t=S.now()+.06;
  for(let n=0;n<bars&&my===scn;n++){ if(S.ready()){ t=Math.max(t,S.now()+.03); for(let i=0;i<16;i++) fn(i,t+i*sd,n); t+=16*sd } await wait(16*sd*1000) } }
let scn=0;                                                               // scenos numeris: ciklai ir muzika nutrūksta, kai scena pasikeičia
function loop(fn,min,max){ const my=scn; bg((async()=>{ while(my===scn){ fn(); await wait(R(min,max||min)) } })()) }

/* ---------- pagalbininkai ---------- */
const LA=[];                                                             // scenos aktoriai (juokui ir bakstelėjimams)
function clearStage(){ scn++; S.cut(); stage.innerHTML=""; topL.innerHTML=""; stage.removeAttribute("transform"); shk.removeAttribute("transform"); stage.classList.remove("frz"); topL.classList.remove("frz");
  bubL.innerHTML=""; haL.innerHTML=""; fxEl.innerHTML=""; LA.length=0; mute=false; flashEl.setAttribute("opacity",0) }
async function enter(html,quick){ if(!quick) await tw(170,e=>fade.setAttribute("opacity",e.toFixed(2)),E.lin); clearStage(); stage.innerHTML=html;
  if(quick) fade.setAttribute("opacity",0); else bg(tw(230,e=>fade.setAttribute("opacity",(1-e).toFixed(2)),E.lin)) }
function cap(t){ capEl.innerHTML=t?`<span>${esc(t)}</span>`:"" }
async function voLoop(i){ try{ for(const [t,s] of SC[i].vo){ await T(t); cap(s) } }catch(e){} }
function mk(p,layer,x,y,s,o){ o=o||{}; const ghost=p===GHOST&&!o.html, g=document.createElementNS(NS,"g"); g.setAttribute("class","ka"); g.dataset.p=o.key||p;
  g.innerHTML=`<g class="kw${ghost?" kfl":""}"><g class="kin"${ghost?' opacity=".76"':""}>${o.html||((ghost?ghostBody():o.bust?"":legs(p))+CHAR[p]())}<circle class="anc" r="26" fill="#000" opacity="0"/></g></g>`;
  (layer||stage).appendChild(g); const a={p,key:o.key||p,el:g,w:g.firstChild,inn:g.firstChild.firstChild,x:0,y:0,s:1,ghost,crew:!o.html&&!ghost,mute:false}; a.anc=a.inn.lastChild; g._a=a; setPos(a,x||0,y||0,s||1); LA.push(a); return a }
function setPos(a,x,y,s){ a.x=x; a.y=y; if(s!=null) a.s=s; a.el.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${a.s})`) }
function rock(a,deg,dy,sx){ a.inn.setAttribute("transform",`translate(0 ${(dy||0).toFixed(1)}) rotate(${deg.toFixed(1)})${sx!=null?` scale(${sx.toFixed(2)} 1)`:""}`) }
const show=(a,on)=>{ a.el.style.display=on?"":"none" };
function acc(a,cls,html){ let g=a.inn.querySelector("."+cls); if(g) g.remove(); if(html==null) return null; g=document.createElementNS(NS,"g"); g.setAttribute("class",cls); g.innerHTML=html; a.inn.insertBefore(g,a.anc); return g }
const shades=a=>acc(a,"xsh",`<path d="M-20 -9 h17 v7 q0 6 -8.5 6 q-8.5 0 -8.5 -6 z M3 -9 h17 v7 q0 6 -8.5 6 q-8.5 0 -8.5 -6 z" fill="#111"/><path d="M-3 -7 h6 M-20 -7 l-6 -2 M20 -7 l6 -2" stroke="#111" stroke-width="2.4" stroke-linecap="round"/><path d="M-17 -6 h5 M6 -6 h5" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`);
const cup=a=>acc(a,"xcup",`<g transform="translate(38 32)"><path d="M-8 -11 h16 l-2.4 23 h-11.2 z" fill="#fff" stroke="#adb5bd" stroke-width="1.2"/><rect x="-9.5" y="-14.5" width="19" height="5" rx="2" fill="#6b4423"/><rect x="-7" y="-3" width="14" height="8" fill="#c9a37f"/></g>`);
const phone=(a,on)=>acc(a,"xph",on?`<g transform="translate(36 -6) rotate(8)"><rect x="-9" y="-16" width="18" height="32" rx="3.5" fill="#111"/><rect x="-7" y="-13" width="14" height="24" rx="1.5" fill="#74c0fc"/></g>`:null);
const ticket=a=>acc(a,"xtk",`<g transform="translate(42 -28) rotate(16)"><rect x="-13" y="-22" width="26" height="44" rx="3" fill="#fff8e1" stroke="#b8860b" stroke-width="1.5"/><path d="M-8 -13 h16 M-8 -5 h16" stroke="#e03131" stroke-width="3"/><path d="M-8 9 h16" stroke="#1f2328" stroke-width="6" stroke-dasharray="2 2"/></g>`);
const mugUp=a=>acc(a,"xmg",`<g transform="translate(46 -6) scale(.38)">${mugSvg()}</g>`);
const scarf=a=>acc(a,"xsc",SCARF);
const wet=a=>acc(a,"xwt",`<path d="M-19 -27 q5 -10 14 -5 q8 -9 16 0 q11 -2 8 8 q-20 6 -38 -3 z" fill="#fff" opacity=".92"/><g fill="#f2b632" stroke="#b8860b" stroke-width=".8"><path d="M-22 -8 q-4 8 0 11 q4 -3 0 -11 z"/><path d="M24 2 q-4 8 0 11 q4 -3 0 -11 z"/><path d="M-30 30 q-4 8 0 11 q4 -3 0 -11 z"/><path d="M14 32 q-4 8 0 11 q4 -3 0 -11 z"/><path d="M32 44 q-4 8 0 11 q4 -3 0 -11 z"/><path d="M-8 50 q-4 8 0 11 q4 -3 0 -11 z"/></g>`);
const happyEyes=a=>acc(a,"xey",`<circle cx="-9" cy="-3" r="4.4" fill="${SKIN[a.p]}"/><circle cx="9" cy="-3" r="4.4" fill="${SKIN[a.p]}"/><path d="M-13.5 -1.5 q4.5 -6.5 9 0 M4.5 -1.5 q4.5 -6.5 9 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`);
const MY={"Thūlė":[18,9,3.6],"Kvedaravičius":[12,11,4.4]};
function mouth(a,kind){ if(!kind) return acc(a,"xmo",null); const [my,rx,ry]=MY[a.p]||[12.5,15,6.5], sk=SKIN[a.p]||"#f0c49c", th=a.p==="Thūlė";
  const m=kind==="o"?`<ellipse cx="0" cy="${my+1.5}" rx="${th?4:5.5}" ry="${th?4.6:7}" fill="#5a1f14"/>`
    :kind==="sad"?`<path d="M-7 ${my+3.5} Q0 ${my-3.5} 7 ${my+3.5}" fill="none" stroke="#7a2e1a" stroke-width="2.6" stroke-linecap="round"/>`
    :kind==="sing"?`<ellipse cx="0" cy="${my+2}" rx="8" ry="9.5" fill="#5a1f14"/><ellipse cx="0" cy="${my+7}" rx="4.5" ry="3.2" fill="#e8590c"/>`
    :`<path d="M-7 ${my} H7" fill="none" stroke="#7a2e1a" stroke-width="2.6" stroke-linecap="round"/>`;
  return acc(a,"xmo",`<ellipse cx="0" cy="${my}" rx="${rx}" ry="${ry}" fill="${sk}"/>${m}`) }
function sxy(node){ const r=node.getBoundingClientRect(), b=svg.getBoundingClientRect(), k=W/(b.width||W); return [(r.left+r.width/2-b.left)*k,(r.top-b.top)*k,r.width*k] }
function fxBurst(ux,uy,em,n){ const k=box.clientWidth/W; if(!k) return;
  for(let i=0;i<(n||6);i++){ const e=document.createElement("span"), a=-Math.PI/2+(Math.random()-.5)*2.4, d=(150+Math.random()*170)*k;
    e.className="suv-em"; e.textContent=em; e.style.left=ux*k+"px"; e.style.top=uy*k+"px"; e.style.fontSize=Math.max(16,52*k)+"px"; e.style.animationDelay=i*40+"ms";
    e.style.setProperty("--dx",Math.cos(a)*d+"px"); e.style.setProperty("--dy",Math.sin(a)*d+"px"); e.style.setProperty("--r",(Math.random()*90-45)+"deg");
    e.addEventListener("animationend",()=>e.remove()); fxEl.appendChild(e) } }
function bubble(x,y,txt,cls){ const g=document.createElementNS(NS,"g"); g.setAttribute("class","kbub "+(cls||""));
  g.innerHTML=`<g class="kpop"><path class="kbp"/><text class="kbt" text-anchor="middle">${esc(txt)}</text></g>`; bubL.appendChild(g);
  const t=g.querySelector("text"); let w=0; try{ w=t.getComputedTextLength() }catch(e){} if(!w) w=txt.length*20; w+=52;
  const h=72, cx=Math.max(w/2+12,Math.min(W-w/2-12,x)), tx=Math.max(-w/2+30,Math.min(w/2-30,x-cx)), l=-w/2, r=w/2, tp=-h-20, b=-20, Rr=24;
  y=Math.max(h+120,y);
  g.querySelector("path").setAttribute("d",`M${l+Rr} ${tp}H${r-Rr}A${Rr} ${Rr} 0 0 1 ${r} ${tp+Rr}V${b-Rr}A${Rr} ${Rr} 0 0 1 ${r-Rr} ${b}H${tx+13}L${tx} 0L${tx-13} ${b}H${l+Rr}A${Rr} ${Rr} 0 0 1 ${l} ${b-Rr}V${tp+Rr}A${Rr} ${Rr} 0 0 1 ${l+Rr} ${tp}Z`);
  t.setAttribute("y",(tp+h/2+13).toFixed(0)); g.setAttribute("transform",`translate(${cx.toFixed(0)} ${y.toFixed(0)})`); return g }
async function sayAt(x,y,txt,ms,cls){ const b=bubble(x,y,txt,cls); try{ await wait(ms||1300) } finally{ b.remove() } }
const say=(a,txt,ms,cls)=>{ const [x,top,w]=sxy(a.anc); return sayAt(x,top-w*.42,txt,ms,(a.ghost?"g ":"")+(cls||"")) };
function floaty(x,y,txt,dy,dur,cls,size){ const t=document.createElementNS(NS,"text"); t.setAttribute("class","bf kha "+(cls||"n")); t.setAttribute("text-anchor","middle"); if(size) t.style.fontSize=size+"px"; t.textContent=txt; haL.appendChild(t);
  return tw(dur||900,(e,p)=>{ t.setAttribute("x",x); t.setAttribute("y",(y+(dy==null?-70:dy)*e).toFixed(1)); t.setAttribute("opacity",(p<.12?p/.12:p>.7?(1-p)/.3:1).toFixed(2)) },E.out).then(()=>t.remove(),e=>{ t.remove(); throw e }) }
const fl=(a,txt,dy,dur,cls,size)=>{ const [x,top]=sxy(a.anc); return floaty(x,top-12,txt,dy,dur,cls,size) };
const HA=["HA HA HA!","hahaha!","hahah!","CHA CHA CHA!","ha ha ha!","hahaha 😂","achachaaa!","hi hi hi!"];
function haha(x,y,txt,lane,cls,slow){ const t=document.createElementNS(NS,"text"), r=Math.random()*20-10, dx=Math.random()*40-20; y-=(lane||0)*46;
  t.setAttribute("class","bf kha "+(cls||"")); t.setAttribute("text-anchor","middle"); t.textContent=txt||rnd(HA); haL.appendChild(t);
  return tw(slow?2800:1200,(e,p)=>{ t.setAttribute("transform",`translate(${(x+dx*e).toFixed(1)} ${(y-95*e).toFixed(1)}) rotate(${r.toFixed(1)}) scale(${((slow?1.5:1)*(.5+.5*Math.min(1,p*6))).toFixed(3)})`);
    t.setAttribute("opacity",(p>.7?(1-p)/.3:1).toFixed(2)) },E.out).then(()=>t.remove(),e=>{ t.remove(); throw e }) }
const pick3=a=>a.slice().sort(()=>Math.random()-.5).slice(0,3);
function anim(n,c){ n.classList.remove("kpk","klol"); n.getBoundingClientRect(); n.classList.add(c) }
const alive=a=>a.el.isConnected&&a.el.style.display!=="none";
function laugh(){ if(mute) return; const out=LA.filter(a=>a.crew&&!a.mute&&alive(a)).map(a=>[a,sxy(a.anc)]).filter(([a,[x,y]])=>x>30&&x<W-30&&y>110&&y<H-160);
  if(!out.length) return; const txs=pick3(HA), s0=scn; out.forEach(([a])=>anim(a.w,"klol"));
  pick3(out).forEach(([a,[x,top,w]],k)=>bg(wait(k*50).then(()=>{ if(scn===s0&&!mute) return haha(x,top-w*.3,txs[k],k) })));
  const g=LA.find(a=>a.ghost&&!a.mute&&alive(a)); if(g&&Math.random()<.3){ const [x,top]=sxy(g.anc); if(x>30&&x<W-30) bg(wait(380).then(()=>{ if(scn===s0&&!mute) return haha(x,top-30,rnd(["hu hu huuu…","uhuhuuu!","bū-cha-cha!"]),0,"g") })) } }
async function laughLoop(){ try{ await wait(1200); for(;;){ laugh(); await wait(2100+Math.random()*1300) } }catch(e){} }
const hopAll=as=>as.forEach((a,k)=>setTimeout(()=>{ if(alive(a)) anim(a.w,"kpk") },k*60));
async function walk(a,x,y,dur){ const x0=a.x,y0=a.y,n=Math.max(2,Math.round(Math.hypot(x-x0,y-y0)/52));
  await tw(dur,(e,p)=>{ setPos(a,x0+(x-x0)*p,y0+(y-y0)*p); const ph=p*n*Math.PI; rock(a,Math.sin(ph)*9,-Math.abs(Math.sin(ph))*12) },E.lin); rock(a,0,0) }
async function hop(a,x,y,h,dur,s1){ const x0=a.x,y0=a.y,s0=a.s; if(s1==null) s1=s0;
  await tw(dur,(e,p)=>setPos(a,x0+(x-x0)*p,y0+(y-y0)*p-Math.sin(p*Math.PI)*h,s0+(s1-s0)*p),E.lin) }
const floatTo=(a,x,y,dur,ease)=>{ const x0=a.x,y0=a.y; return tw(dur,e=>setPos(a,x0+(x-x0)*e,y0+(y-y0)*e),ease) };
const bob=(a,dur,k)=>tw(dur,(e,p)=>{ const ph=p*dur/170+(k||0); rock(a,Math.sin(ph)*5,-Math.abs(Math.sin(ph))*9) },E.lin).then(()=>rock(a,0,0));
async function flash(op,i,o){ await tw(i||60,e=>flashEl.setAttribute("opacity",((op||.9)*e).toFixed(2)),E.lin); await tw(o||260,e=>flashEl.setAttribute("opacity",((op||.9)*(1-e)).toFixed(2)),E.lin) }
async function shake(ms,amp){ try{ await tw(ms,(e,p)=>shk.setAttribute("transform",`translate(${((Math.random()-.5)*2*amp*(1-p)).toFixed(1)} ${((Math.random()-.5)*2*amp*(1-p)).toFixed(1)})`),E.lin) } finally{ shk.removeAttribute("transform") } }
let cam=[540,675,1];
function setCam(x,y,z,layer){ cam=[x,y,z]; (layer||stage).setAttribute("transform",`translate(${(540-x*z).toFixed(1)} ${(675-y*z).toFixed(1)}) scale(${z.toFixed(3)})`) }
const camTo=(c,dur,ease,layer)=>{ const o=cam; return tw(dur,e=>setCam(o[0]+(c[0]-o[0])*e,o[1]+(c[1]-o[1])*e,o[2]+(c[2]-o[2])*e,layer),ease) };
function put(html,x,y,layer,rot){ const g=document.createElementNS(NS,"g"); g.setAttribute("transform",`translate(${x} ${y})${rot?` rotate(${rot})`:""}`); g.innerHTML=`<g>${html}</g>`; (layer||topL).appendChild(g); return g }
const scaleIn=(g,from,dur,ease)=>tw(dur||220,e=>{ g.firstChild.setAttribute("transform",`scale(${(from+(1-from)*e).toFixed(3)})`); g.setAttribute("opacity",Math.min(1,e*2.5).toFixed(2)) },ease||E.out);
async function slam(html,x,y,rot,layer){ const g=put(html,x,y,layer,rot); g.setAttribute("opacity",0); await scaleIn(g,3.4,190,E.inn); return g }
async function popIn(html,x,y,rot,layer){ const g=put(html,x,y,layer,rot); g.setAttribute("opacity",0); await scaleIn(g,.3,280,E.back); return g }
const fadeOut=(g,dur)=>tw(dur||300,e=>g.setAttribute("opacity",(1-e).toFixed(2)),E.lin).then(()=>g.remove(),e=>{ g.remove(); throw e });
const fadeIn=(g,dur)=>tw(dur||300,e=>g.setAttribute("opacity",e.toFixed(2)),E.lin);
const tx=(s,size,fill,y,cls,anchor,x)=>`<text class="${cls==null?"bf ol":cls}" x="${x||0}" y="${y||0}" text-anchor="${anchor||"middle"}" font-size="${size}" fill="${fill||"#fff"}">${esc(s)}</text>`;
const panel=(w,h,stroke)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22" fill="#0E1430" opacity=".97"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22" fill="none" stroke="${stroke||"#F7C948"}" stroke-width="4"/>`;
const sp=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const rays=(n,r0,r1,fill,op,wd)=>{ let s=""; for(let i=0;i<n;i++) s+=`<path transform="rotate(${i*360/n})" d="M${-(wd||14)} ${-r0} L0 ${-r1} L${wd||14} ${-r0} Z" fill="${fill}" opacity="${op}"/>`; return s };
const cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".9"><ellipse rx="90" ry="34"/><ellipse cx="-50" cy="-22" rx="48" ry="30"/><ellipse cx="30" cy="-32" rx="60" ry="38"/></g>`;
const MUNCHEN=`<path class="ks2" d="M-500 880 V760 L-380 700 L-250 770 L-120 690 L0 770 L120 700 L210 760 L330 670 L450 770 L560 710 L690 790 L820 700 L950 780 L1080 730 L1200 790 L1330 700 L1500 780 V880 Z"/>
<g class="ks"><rect x="672" y="590" width="56" height="290"/><rect x="762" y="590" width="56" height="290"/><circle cx="700" cy="584" r="31"/><circle cx="790" cy="584" r="31"/><rect x="696" y="528" width="8" height="32"/><rect x="786" y="528" width="8" height="32"/><path d="M818 720 H1000 V880 H818 Z M818 720 L909 656 L1000 720 Z"/>
<rect x="500" y="700" width="40" height="180"/><path d="M494 700 L520 615 L546 700 Z"/><rect x="420" y="820" width="1060" height="60"/></g>`;

/* ---------- Modė: išlipęs ant greičio surūko 3 cigaretes, kiekvieną sutrypia batu ir užgeria alumi ---------- */
const CIG=`<g transform="translate(7 13) rotate(12)"><rect x="0" y="-3.2" width="30" height="6.4" rx="2" fill="#fff" stroke="#868e96" stroke-width=".9"/><rect x="23" y="-3.2" width="8" height="6.4" rx="2" fill="#ff6b00"/></g>`;
const BOT=`<rect x="-5.5" y="-10" width="11" height="24" rx="3" fill="#7a4a21" stroke="#4a2c10" stroke-width="1.2"/><rect x="-2.4" y="-23" width="4.8" height="14" rx="1.6" fill="#7a4a21" stroke="#4a2c10" stroke-width="1.2"/><rect x="-5.5" y="-3" width="11" height="9" fill="#ffe066"/><rect x="-3" y="-25.5" width="6" height="3.5" rx="1" fill="#f2b632"/>`;
function puff(layer,x,y,big){ const c=document.createElementNS(NS,"circle"), dx=8+Math.random()*30, r0=big?7:5, r1=big?23:15, up=big?125:80;
  c.setAttribute("fill","#f1f3f5"); c.setAttribute("stroke","#868e96"); c.setAttribute("stroke-width","1.5"); layer.appendChild(c);
  return tw(big?1150:820,(e,p)=>{ c.setAttribute("cx",(x+dx*e).toFixed(1)); c.setAttribute("cy",(y-up*e).toFixed(1)); c.setAttribute("r",(r0+(r1-r0)*e).toFixed(1)); c.setAttribute("opacity",((1-p)*.9).toFixed(2)) },E.out).then(()=>c.remove(),e=>{ c.remove(); throw e }) }
function bottle(a,t){ const b=a.inn.querySelector(".kbot")||acc(a,"kbot",BOT); b.setAttribute("transform",`translate(${(-40+15.6*t).toFixed(1)} ${(34-30*t).toFixed(1)}) rotate(${(110*t).toFixed(0)})`) }
async function swig(a){ await tw(140,e=>bottle(a,e),E.out); bg(fl(a,"gurkšt",-40,560)); await wait(220); await tw(120,e=>bottle(a,1-e),E.io) }
async function smoke(a,layer){ const c=document.createElementNS(NS,"g"); c.innerHTML=CIG;
  try{ await walk(a,a.x+6,a.y+46,210); bottle(a,0); const fy=a.y+70*a.s+6, tx0=a.x+38*a.s, ty0=a.y+20*a.s;
    for(let n=0;n<3;n++){ a.inn.insertBefore(c,a.anc); bg(fl(a,"🚬 "+(n+1),-56,700));
      for(let k=0;k<4;k++){ bg(puff(layer,tx0,ty0,k%2===0)); await wait(105) }
      c.remove();
      const b=document.createElementNS(NS,"g"), bx=a.x-24+n*26, x0=a.x+40, y0=a.y+22;
      b.innerHTML=`<rect x="-13" y="-4" width="26" height="8" rx="2.5" fill="#fff" stroke="#868e96" stroke-width="1"/><rect x="5" y="-4" width="8" height="8" rx="2.5" fill="#ff6b00"/>`; layer.appendChild(b);
      await tw(150,e=>b.setAttribute("transform",`translate(${(x0+(bx-x0)*e).toFixed(1)} ${(y0+(fy-y0)*e*e).toFixed(1)}) rotate(${(200*e).toFixed(0)})`),E.lin);
      bg(puff(layer,bx,fy-8));
      const stomp=tw(220,(e,p)=>rock(a,9*Math.sin(p*Math.PI),-30*Math.sin(p*Math.PI)),E.lin).then(()=>{ rock(a,0,0); S.pat();
        b.innerHTML=`<ellipse rx="16" ry="4" fill="#adb5bd" stroke="#495057" stroke-width="1"/><ellipse cx="6" rx="5" ry="2.4" fill="#495057"/>`; b.setAttribute("transform",`translate(${bx} ${fy})`); bg(fl(a,"TREPT!",-30,520)) });
      await Promise.all([stomp,swig(a)]) }
  } finally { c.remove(); rock(a,0,0); if(a.inn.querySelector(".kbot")) bottle(a,0) } }

/* ================= ĮŽANGA. LEGENDOS SUGRĮŽIMAS (0:00–0:20) ================= */
const PROG=[[45,[69,72,76]],[41,[65,69,72]],[48,[67,72,76]],[43,[67,71,74]]];
function beatIntro(i,t,n){ const [b,ch]=PROG[n%4]; if(i%4===0) S.kick(t,.8); if(i%8===4) S.snare(t); if(i%4===2) S.hat(t,.1); else if(i%2===1) S.hat(t,.04);
  if(i%2===0) S.bass(t,i%8===6?b+12:b,.15,.2); S.lead(t,ch[[0,1,2,1][i%4]]+(i>=8?12:0),.09,.05) }
function beatHero(i,t,n){ const [b,ch]=PROG[n%4]; if(i===0) S.kick(t,.9); if(i===8) S.snare(t,.3); if(i%4===0){ S.bass(t,b,.42,.2); S.lead(t,ch[(i/4)%3]+12,.5,.05,"triangle") } if(i%4===2) S.hat(t,.05) }
function introCards(){ const sky=`<rect width="1080" height="1350" fill="#58b4f5"/>`;
  return [
`<g>${sky}${cloud(820,470,1)}${cloud(240,520,.7)}<rect y="870" width="1080" height="480" fill="#86c260"/><rect y="900" width="1080" height="170" fill="#5d6470"/><g class="strk"><path d="M0 985 H1800" stroke="#fffdf8" stroke-width="8" stroke-dasharray="60 40"/></g>
<path d="M30 690 h130 M-10 750 h160 M50 810 h100" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/><g class="roll" transform="translate(200 620) scale(1.7)">${vanSvg()}</g>
${tx("1 DIENA",170,"#F7C948",330)}${tx("Lietuva → Lenkija → Berlynas",46,"#fff",410)}</g>`,
`<g><rect width="1080" height="1350" fill="#F7C948"/>${CREW.map((p,k)=>face(p,200+(k%3)*340,600+Math.floor(k/3)*330,82)).join("")}
<g transform="rotate(-4 540 300)">${tx("HA HA HA!",180,"#fff",330)}</g></g>`,
`<g>${sky}<rect y="880" width="1080" height="470" fill="#86c260"/>${[[330,790,120],[470,740,140],[620,760,150],[760,800,120],[400,850,110],[560,860,120],[700,870,100]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${["#2b8a3e","#37a04b","#2f9443"][i%3]}"/>`).join("")}
<ellipse cx="540" cy="1010" rx="330" ry="52" fill="#f3df63" stroke="#c9b23a" stroke-width="5"/><ellipse cx="450" cy="996" rx="90" ry="10" fill="#fff" opacity=".55"/>
${tx("STOJAM!",190,"#fff",330)}${tx("9 balos · 27 Modės cigaretės",44,"#fff",410)}</g>`,
`<g><rect width="1080" height="1350" fill="#0E1430"/><polyline points="140,1000 230,900 330,930 420,800 520,820 600,700 700,720 780,610 870,620 940,520" fill="none" stroke="#F7C948" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 22"/>
${[[140,1000],[230,900],[330,930],[420,800],[520,820],[600,700],[700,720],[780,610],[870,620],[940,520]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#fffdf8" stroke="#d9480f" stroke-width="6"/>`).join("")}
${tx("2 DIENA",170,"#F7C948",330)}${tx("Berlynas → Miunchenas · ~660 km",46,"#fff",410)}</g>`,
`<g><rect width="1080" height="1350" fill="#6a4426"/><rect y="960" width="1080" height="400" fill="#d39a58"/>${[250,540,830].map((x,k)=>`<g transform="translate(${x} ${990-(k===1?60:0)}) rotate(${(k-1)*9}) scale(${k===1?3.6:3.1})">${mugSvg()}</g>`).join("")}
${tx("PROST!",200,"#fff8e1",340)}${tx("ir viena karka Miunchene",46,"#fff",420)}</g>`];
}
async function sIntro(){ mute=true; await enter("",true);
  bg((async()=>{ await music(128,3,beatIntro); S.crash(); await music(128,5,beatHero) })());
  const cards=introCards(), times=[0,1.2,2.3,3.3,4.25];
  for(let k=0;k<cards.length;k++){ await T(times[k]); stage.innerHTML=cards[k]; bg(flash(.7,30,200)); const g=stage.firstElementChild;
    bg(tw(1300,e=>{ const z=1+.07*e; g.setAttribute("transform",`translate(${(540*(1-z)).toFixed(1)} ${(600*(1-z)).toFixed(1)}) scale(${z.toFixed(3)})`) },E.lin)) }
  await T(5.2); bg(flash(.95,40,420)); LA.length=0;
  stage.innerHTML=`<g id="hz"><defs><linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2459"/><stop offset=".42" stop-color="#f08a5d"/><stop offset=".58" stop-color="#ffd36b"/></linearGradient></defs>
<rect x="-100" y="-100" width="1280" height="1550" fill="url(#hSky)"/>${stars(14,300)}
<g transform="translate(540 770)"><g class="rays">${rays(14,270,620,"#fff3bf",.22,46)}</g><circle r="250" fill="#fff3bf"/></g>
<path d="M-100 770 L80 640 L220 730 L360 610 L470 700 V780 H-100 Z M600 780 V700 L720 630 L860 720 L990 610 L1180 760 V780 Z" fill="#3a2f5e" opacity=".8"/>
<rect x="-100" y="762" width="1280" height="700" fill="#20253d"/><path d="M430 762 L160 1350 M650 762 L920 1350" stroke="#fffdf8" stroke-width="6" opacity=".25"/>
<g transform="translate(155 470) scale(1.75)">${vanSvg()}</g><g id="hL"></g>
${Array.from({length:16},(_,i)=>`<g transform="translate(${(i*211+90)%1080} ${420+(i*137)%560})"><circle class="drift" r="${3+i%3}" fill="#fff3bf" opacity=".55" style="animation-delay:${-(i%7)}s"/></g>`).join("")}</g>`;
  topL.innerHTML=`<rect id="hb1" y="-100" width="1080" height="100" fill="#05070f"/><rect id="hb2" y="1350" width="1080" height="100" fill="#05070f"/>`;
  const L=$("k3Svg").querySelector("#hL"), hz=q("#hz"), as=CREW.map((p,k)=>mk(p,L,150+k*156,935,1.5)), G=mk(GHOST,L,885,395,1.5);
  bg(tw(700,e=>{ q("#hb1").setAttribute("y",-100+100*e); q("#hb2").setAttribute("y",1350-100*e) },E.out));
  bg(tw(9700,e=>{ const z=1+.1*e; hz.setAttribute("transform",`translate(${(540*(1-z)).toFixed(1)} ${(760*(1-z)).toFixed(1)}) scale(${z.toFixed(3)})`) },E.lin));
  as.forEach((a,k)=>bg(tw(9700,(e,p)=>rock(a,Math.sin(p*5+k)*2.2,0),E.lin)));
  const call=async(t,html,x,y)=>{ await T(t); S.pop(); bg(popIn(html,x,y)) };
  bg(call(6.1,tx("6 draugai",58,"#F7C948"),540,838));
  bg(call(7.1,tx("+ 1 dvasia",46,"#d0ebff"),872,300));
  bg(call(8.1,tx("1 legendinis „šaraniukas“",46,"#fff",0,null,"start"),56,222));
  bg(call(9.1,tx("+ stogo bagažinė",46,"#F7C948",0,null,"start")+`<path d="M190 22 Q250 110 330 196" fill="none" stroke="#F7C948" stroke-width="7" stroke-linecap="round"/><path d="M308 186 L334 200 L326 172" fill="none" stroke="#F7C948" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,56,290));
  bg((async()=>{ await T(10.2); bg(haha(540,800,"HAAA… HAAA… HAAA…",0,"",true)); await T(12.6); bg(haha(420,800,"CHAAA… CHAAA…",0,"",true)); bg(say(G,"Uuuuuu…",1800)) })());
  await T(13.4); mute=true; await T(14.6); await tw(900,e=>fade.setAttribute("opacity",e.toFixed(2)),E.lin);
  scn++; S.cut(); stage.innerHTML=`<rect width="1080" height="1350" fill="#05070f"/>`; topL.innerHTML=""; bubL.innerHTML=""; haL.innerHTML=""; LA.length=0; fade.setAttribute("opacity",0);
  await T(16.2); S.boom(); bg(shake(350,16)); await slam(tx("3 DIENA.",200,"#fff",0,"bf"),540,610);
  await T(17.5); S.boom(); S.crash(); bg(shake(350,16)); await slam(tx("MIUNCHENAS.",136,"#fff",0,"bf"),540,770);
  const u=put(`<rect x="-260" y="0" width="520" height="12" rx="6" fill="#F7C948"/>`,540,820); bg(tw(500,e=>u.firstChild.setAttribute("transform",`scale(${e.toFixed(3)} 1)`),E.out));
  await T(18.5); const sub=put(tx("Šimtas milijonų, ultrų žvilgsnis",38,"#9FA7C6",0,"")+tx("ir Modesto triumfas",38,"#9FA7C6",50,""),540,910); sub.setAttribute("opacity",0); bg(fadeIn(sub,500));
  await T(20) }

/* ================= 1 SCENA. RYTAS PO AUDROS (0:20–0:40) ================= */
function hotelBg(){ let win=""; for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=92+c*124, y=420+r*118; if(r===3&&(c===1||c===2)) continue;
    win+=`<rect x="${x}" y="${y}" width="84" height="88" rx="6" fill="${(r*4+c)%3===0?"#ffe8a3":"#a5d8ff"}" stroke="#8a6d4b" stroke-width="4"/><path d="M${x+42} ${y} v88 M${x} ${y+44} h84" stroke="#8a6d4b" stroke-width="3"/>${(r+c)%2?`<path d="M${x+4} ${y+4} q22 30 0 60 z M${x+80} ${y+4} q-22 30 0 60 z" fill="#fff" opacity=".85"/>`:""}` }
  return `<defs><linearGradient id="s1Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset=".72" stop-color="#ffe9c9"/></linearGradient></defs>
<rect width="1080" height="1350" fill="url(#s1Sky)"/><g transform="translate(872 318)"><g class="rays">${rays(12,112,196,"#ffd43b",.6)}</g><circle r="98" fill="#ffe066"/></g>${cloud(700,170,.9)}${cloud(250,210,.6)}
<g transform="translate(0 130)">${MUNCHEN}</g><rect y="1010" width="1080" height="340" fill="#cfc8b6"/><path d="M0 1010 H1080" stroke="#a8a08c" stroke-width="5"/><rect y="1100" width="1080" height="250" fill="#5d6470"/>
<path d="M36 334 H624 L596 282 H64 Z" fill="#b5533c" stroke="#7d3626" stroke-width="4"/><rect x="56" y="330" width="548" height="682" fill="#f3d9b1" stroke="#8a6d4b" stroke-width="5"/>
<rect x="150" y="346" width="360" height="56" rx="10" fill="#c92a2a" stroke="#7d1a1a" stroke-width="3"/><text class="bf" x="330" y="388" text-anchor="middle" font-size="42" fill="#fff">HOTEL ★★★</text>${win}
<rect x="232" y="800" width="196" height="212" rx="8" fill="#5c3a21" stroke="#3a2412" stroke-width="5"/><path d="M330 804 V1010" stroke="#3a2412" stroke-width="5"/><circle cx="318" cy="910" r="5" fill="#ffd43b"/><circle cx="342" cy="910" r="5" fill="#ffd43b"/>
<rect id="s1D" x="238" y="806" width="184" height="204" fill="#1b1f33" opacity="0"/>
<path d="M206 800 H454 L476 756 H184 Z" fill="#e03131" stroke="#7d1a1a" stroke-width="3"/><path d="M236 756 L250 800 M296 756 L302 800 M364 756 L358 800 M424 756 L410 800" stroke="#fff" stroke-width="12"/>` }
const FBHTML=()=>`<rect width="1080" height="1350" fill="#2b1055"/>
<g transform="translate(540 -60)">${[["#ff6bcb",-.9],["#74c0fc",-.3],["#ffd43b",-.6],["#69db7c",0]].map(([c,d],k)=>`<g transform="rotate(${-36+k*24})"><g class="sway" style="animation-delay:${d}s"><path d="M-36 0 L-190 1500 H190 L36 0 Z" fill="${c}" opacity=".2"/></g></g>`).join("")}</g>
<path d="M540 0 V190" stroke="#adb5bd" stroke-width="5"/><g transform="translate(540 262)"><circle r="76" fill="#dee2e6" stroke="#868e96" stroke-width="4"/><path d="M-76 0 H76 M-66 -38 H66 M-66 38 H66 M0 -76 V76 M-38 -66 V66 M38 -66 V66" stroke="#868e96" stroke-width="3"/><g class="rays2">${rays(8,92,136,"#fff",.75,7)}</g></g>
${[100,980].map(x=>`<g transform="translate(${x} 850)"><rect x="-92" y="-190" width="184" height="352" rx="14" fill="#111" stroke="#343a40" stroke-width="5"/><g transform="translate(0 -90)"><circle class="pulse" r="50" fill="#343a40" stroke="#868e96" stroke-width="5"/></g><g transform="translate(0 60)"><circle class="pulse" r="72" fill="#343a40" stroke="#868e96" stroke-width="5"/></g></g>`).join("")}
<rect y="1012" width="1080" height="340" fill="#1a0b33"/>
<text class="bf" x="56" y="196" font-size="62" fill="#fff">◀◀ VAKAR NAKTĮ</text><circle class="blink" cx="920" cy="174" r="14" fill="#ff3b3b"/><text x="946" y="190" font-size="40" fill="#fff">REC</text><g id="fbL"></g>`;
const TYREL=["Ratai yra. Visi keturi.","Padangos apvalios. Tinka.","2,2 baro. Iš akies.","Ale patikrinau","Laikys iki Lietuvos"];
async function s1(){ await enter(hotelBg()); const L=el(""), ord=["Simonas","Thūlė","Deksnys","Kvedaravičius","Vacys","Modė"], A={}, X=[466,566,666,766,866,972];
  loop(()=>S.bird(),600,1700);
  const G=mk(GHOST,L,150,560,1.2); show(G,false); shades(G);
  ord.forEach(p=>{ A[p]=mk(p,L,330,935,.8); show(A[p],false); shades(A[p]); cup(A[p]) }); const as=ord.map(p=>A[p]);
  q("#s1D").setAttribute("opacity",1);
  await Promise.all(as.map((a,k)=>wait(250+k*210).then(async()=>{ show(a,true); S.pop(); await hop(a,X[k],919,90,430,1.3); await tw(160,(e,p)=>rock(a,0,Math.sin(p*Math.PI)*7),E.lin); rock(a,0,0) })));
  q("#s1D").setAttribute("opacity",0); show(G,true); G.el.setAttribute("opacity",0); bg(tw(600,e=>G.el.setAttribute("opacity",e.toFixed(2)))); bg(floatTo(G,150,700,900));
  bg(say(A["Deksnys"],"Labas rytas!",1200)); await T(2.5); bg(say(G,"Aš nemiegojau. Aš dvasia.",1500));
  /* trumpas kadras atgal: praėjusi naktis */
  await T(3.5); S.whoosh(); bg(flash(.9,50,260)); as.concat(G).forEach(a=>a.mute=true);
  const fb=el(FBHTML()), fL=fb.querySelector("#fbL"), ps=CREW.map((p,k)=>{ const a=mk(p,fL,170+k*148,880,1.35); a.w.classList.add("jmp"); a.w.style.animationDelay=(-k*.11)+"s"; mugUp(a); return a });
  bg(music(144,3,(i,t)=>{ if(i%4===0) S.kick(t,.95); if(i%4===2) S.bass(t,45,.12,.24); if(i%8===4) S.clap(t,.14); if(i%2===1) S.hat(t,.04) }));
  loop(()=>bg(floaty(R(160,920),R(520,700),rnd(["BUM BUM!","♪","♫","UNC UNC","PROST!","♬"]),-90,800,"n")),330,520);
  bg(say(ps[3],"Už Miuncheną!",1300)); await T(5.9); bg(say(ps[4],"Dar po vieną!",1300)); fxBurst(540,700,"🍻",6);
  await T(8.5); S.whoosh(1); bg(flash(.9,50,260)); scn++; ps.forEach(a=>{ const i=LA.indexOf(a); if(i>=0) LA.splice(i,1) }); fb.remove(); as.concat(G).forEach(a=>a.mute=false); loop(()=>S.bird(),600,1700);
  bg(wait(350).then(()=>smoke(A["Modė"],L)));
  /* organizmas persikrauna greičiau nei programuotojo kompiuteris */
  await T(9.3); const pn=await popIn(`${panel(820,170)}<text id="s1T" x="-370" y="-28" font-size="36" fill="#F4F1EA">ORGANIZMAS: perkraunama…</text><rect x="-370" y="6" width="540" height="46" rx="10" fill="#1E2850"/><rect id="s1B" x="-370" y="6" width="0" height="46" rx="10" fill="#F7C948"/><text id="s1P" class="bf num" x="370" y="46" text-anchor="end" font-size="54" fill="#F7C948">0 %</text>`,540,210);
  let lastB=-1; await tw(3000,e=>{ const v=Math.round(e*100); q("#s1B").setAttribute("width",(540*e).toFixed(1)); q("#s1P").textContent=v+" %"; const st=Math.floor(v/10); if(st!==lastB){ lastB=st; S.beep(64+st*2) } },E.io);
  q("#s1B").setAttribute("fill","#51cf66"); q("#s1P").setAttribute("fill","#51cf66"); q("#s1T").textContent="JĖGOS ATSTATYTOS ✔"; S.ding(); fxBurst(540,210,"🔋",6); hopAll(as);
  await T(14.4); S.pop(); const pin=await popIn(`${panel(820,96,"#51cf66")}${tx("📍 Pirmas taškas: mašinų rojus",44,"#F4F1EA",16,"bf")}`,540,372);
  await T(16.3); bg(say(A["Vacys"],"Varom žiūrėt mašinų!",1400));
  await T(17.2); bg(floatTo(G,1400,640,2400,E.inn)); await Promise.all(as.map((a,k)=>wait((5-k)*110).then(()=>walk(a,a.x+900,a.y,1900))));
  await T(20) }

/* ================= 2 SCENA. ŠIMTO MILIJONŲ PASAULIS (0:40–1:15) ================= */
const CX=i=>760+i*600, XSH=CX(SHOW.length)+140;
function exhibit(cx,inner,name,gold,pw){ pw=pw||380;
  return `<path d="M${cx-46} 186 L${cx-250} 800 H${cx+250} L${cx+46} 186 Z" fill="#fff" opacity="${gold?.13:.07}"/><circle cx="${cx}" cy="190" r="16" fill="#ffe59a"/>
<ellipse cx="${cx}" cy="800" rx="${gold?330:290}" ry="34" fill="${gold?"#5c4a14":"#161a29"}" stroke="${gold?"#F7C948":"#b9975b"}" stroke-width="4"/>${inner}
<rect x="${cx-pw/2}" y="842" width="${pw}" height="58" rx="10" fill="#d4a843" stroke="#8a6d1f" stroke-width="3"/><text class="bf" x="${cx}" y="883" text-anchor="middle" font-size="34" fill="#1f2328">${esc(name)}</text>` }
function hallHtml(){ const Wd=XSH+900; let s=`<rect x="-200" width="${Wd+400}" height="1350" fill="#232838"/>`;
  for(let x=-100;x<Wd;x+=600) s+=`<path d="M${x+60} 700 V380 Q${x+60} 250 ${x+300} 250 Q${x+540} 250 ${x+540} 380 V700 Z" fill="#141829" stroke="#3a4157" stroke-width="6"/><path d="M${x+300} 250 V700 M${x+60} 470 H${x+540}" stroke="#3a4157" stroke-width="4"/>
<path d="M${x} 150 L${x+300} 96 L${x+600} 150" fill="none" stroke="#3a4157" stroke-width="8"/><path d="M${x+150} 124 V180 M${x+450} 124 V180 M${x+300} 96 V180" stroke="#3a4157" stroke-width="5"/>`;
  s+=`<rect x="-200" y="176" width="${Wd+400}" height="10" fill="#3a4157"/><rect x="-200" y="800" width="${Wd+400}" height="550" fill="#30364b"/><rect x="-200" y="800" width="${Wd+400}" height="14" fill="#454d68"/>`;
  SHOW.forEach(([type,name],i)=>{ const cx=CX(i); s+=exhibit(cx,`<g transform="translate(${cx-225} 594) scale(1.5)">${CARS[type]}</g>`,name) });
  s+=exhibit(XSH,`<g transform="translate(${XSH-286} 570)"><g id="s2J"><g transform="scale(1.3)">${vanSvg()}</g></g></g>
<g transform="translate(${XSH} 470)">${tx("NEĮKAINOJAMAS",58,"#F7C948")}</g>
${[-340,340].map(dx=>`<rect x="${XSH+dx-7}" y="700" width="14" height="110" rx="5" fill="#d4a843"/><circle cx="${XSH+dx}" cy="694" r="13" fill="#F7C948"/>`).join("")}`,"VW SHARAN · su stogo bagažine",true,580);
  return `<g id="s2W">${s}</g>` }
function grooveS2(i,t){ const B=[38,38,45,41,43,43,41,36][(i>>1)%8]; if(i%2===0) S.bass(t,B,.2,.15); if(i%4===2) S.hat(t,.06); if(i%8===4) S.clap(t,.07);
  if(i===0||i===10) [62,65,69,72].forEach(m=>S.pluck(t,m,.5,.035)) }
async function s2(){ await enter(hallHtml()); const Wd=q("#s2W"), camX=x=>Wd.setAttribute("transform",`translate(${(-x).toFixed(1)} 0)`);
  const L=el("",topL), as=CREW.map((p,k)=>{ const a=mk(p,L,128+k*118,1000,1.2); mouth(a,"o"); return a }), G=mk(GHOST,L,900,996,1.15);
  const doors=el(`<g id="s2L"><rect x="-20" width="560" height="1350" fill="#2a2f40"/><rect x="36" y="110" width="450" height="1130" rx="10" fill="none" stroke="#454d68" stroke-width="8"/><rect x="500" y="560" width="22" height="230" rx="10" fill="#d4a843"/><text class="bf" x="486" y="520" text-anchor="end" font-size="104" fill="#d4a843">MOTOR</text></g>
<g id="s2R"><rect x="540" width="560" height="1350" fill="#2a2f40"/><rect x="594" y="110" width="450" height="1130" rx="10" fill="none" stroke="#454d68" stroke-width="8"/><rect x="558" y="560" width="22" height="230" rx="10" fill="#d4a843"/><text class="bf" x="594" y="520" font-size="104" fill="#d4a843">WORLD</text></g>`,topL);
  bg(wait(300).then(()=>music(100,14,grooveS2)));
  await T(.7); S.thunk(); bg(flash(.35,200,900)); await tw(1700,e=>{ q("#s2L").setAttribute("transform",`translate(${(-580*e).toFixed(1)} 0)`); q("#s2R").setAttribute("transform",`translate(${(580*e).toFixed(1)} 0)`) },E.io); doors.remove();
  /* kamera lėtai slysta per spindinčius kėbulus */
  const X1=CX(SHOW.length-1)-540+100;
  as.forEach((a,k)=>bg(bob(a,24700,k*.9)));
  bg(tw(22800,e=>camX(X1*e),E.lin).then(()=>tw(1700,e=>camX(X1+(XSH-540-X1)*e),p=>1-(1-p)*(1-p))));
  const my=scn; bg((async()=>{ await wait(1500); while(my===scn&&filmT()-SC[2].t0<24){ const a=rnd(as); phone(a,true); await wait(350); S.click(); bg(flash(.3,30,160)); const [x,y]=sxy(a.anc); fxBurst(x+40,y-10,"📸",2); await wait(420); phone(a,false); await wait(R(1300,2100)) } })());
  bg((async()=>{ await T(6.3); bg(say(as[0],"Pakelčiau.",1300)); await T(9.6); bg(say(as[5],"Užsakau du.",1300));
    await T(11.2); S.vroom(); bg(floaty(600,560,"VRUMMM!",-90,1100,"",64)); await T(19.6); bg(say(as[1],"Vokiška inžinerija. Pritariu.",1700)); await T(22.6); bg(say(as[2],"Jaunystėj BMW buvo vienas",1600)) })());
  /* titrai */
  await T(13.3); const t1=put(`${tx("Kaina: iki",54,"#fff",-78)}<text id="s2N" class="bf ol num" text-anchor="middle" font-size="108" fill="#F7C948" y="34">0 €</text>`,540,330); t1.setAttribute("opacity",0); bg(fadeIn(t1,200));
  let lt=0; await tw(1400,e=>{ q("#s2N").textContent=sp(1e8*e)+" €."; if(vt-lt>90){ lt=vt; S.tick(1) } },E.inn); S.ding(); fxBurst(540,330,"💶",8);
  await T(15.8); S.pop(); const t2=await popIn(`${tx("Mūsų „šaraniukas“ su bagažine:",44,"#fff",0)}${tx("neįkainojamas.",80,"#F7C948",86)}`,540,470); bg(say(G,"Aš tokį turėjau. Sapne, uuuu…",1900));
  await T(21.6); bg(fadeOut(t1,400)); bg(fadeOut(t2,400));
  /* o gale: tas, kuris vis tiek praktiškesnis */
  await T(27.2); S.tada(); as.forEach(a=>mouth(a,null)); hopAll(as); fxBurst(540,560,"✨",9); fxBurst(300,640,"✨",4); fxBurst(790,640,"✨",4);
  await T(28.7); const k=as.filter(a=>a.p!=="Modė")[Math.floor(Math.random()*5)], x0=k.x, y0=k.y; L.appendChild(k.el); await walk(k,196,800,620);
  for(let n=0;n<2;n++){ await tw(130,e=>rock(k,-14*e,0),E.out); await tw(90,e=>{ setPos(k,196+34*e,800); rock(k,-14+30*e,0) },E.inn); S.thunk(); bg(floaty(372,720,"BUM!",-60,520)); fxBurst(372,760,"💥",2);
    bg(tw(260,(e,p)=>q("#s2J").setAttribute("transform",`translate(0 ${(-Math.sin(p*Math.PI)*6).toFixed(1)}) rotate(${(Math.sin(p*Math.PI)*1.2).toFixed(2)} 286 216)`),E.lin)); await tw(150,e=>{ setPos(k,230-34*e,800); rock(k,16-16*e,0) },E.out) }
  rock(k,0,0); bg(say(k,rnd(TYREL),1500)); await wait(900); await walk(k,x0,y0,620);
  await T(32.6); bg(say(G,"Vienintelis su stogo bagažine, uuuu…",2000));
  await T(35) }

/* ================= 3 SCENA. UŽSISPYRĘS UBERIS IR ULTRŲ „BANAS“ (1:15–1:55) ================= */
function nightBg(id,ar){ return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".6" stop-color="#27356e"/></linearGradient></defs>
<rect x="-400" y="-300" width="1880" height="1950" fill="url(#${id})"/>${stars(26,420)}${ar||""}
<rect x="-400" y="800" width="1880" height="850" fill="#2a2f45"/><path d="M-400 800 H1480" stroke="#454d68" stroke-width="6"/>
${[84,996].map(x=>`<path d="M${x-60} 344 L${x-190} 800 H${x+190} L${x+60} 344 Z" fill="#fff8d6" opacity=".06"/><rect x="${x-7}" y="330" width="14" height="472" fill="#454d68"/><rect x="${x-60}" y="300" width="120" height="44" rx="8" fill="#343a40"/>${[-40,-14,12,38].map(d=>`<circle cx="${x+d}" cy="322" r="10" fill="#fff8d6"/>`).join("")}`).join("")}` }
const DUSK=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3478"/><stop offset=".62" stop-color="#f08a5d"/><stop offset=".8" stop-color="#ffc078"/></linearGradient></defs><rect width="1080" height="1350" fill="url(#${id})"/>`;
function phoneHtml(){ let st=""; for(let k=0;k<7;k++) st+=`<path d="M${300+k*82} 440 l-60 350" stroke="#fff" stroke-width="12"/><path d="M280 ${470+k*52} l520 -34" stroke="#fff" stroke-width="10"/>`;
  return `${DUSK("s3D2")}<g transform="translate(0 250)" style="--x:0"><g fill="#2b2450" opacity=".85"><rect x="-10" y="700" width="1100" height="420"/><rect x="40" y="560" width="120" height="200"/><rect x="880" y="520" width="150" height="240"/><path d="M880 520 L955 450 L1030 520 Z"/></g></g>
<rect x="250" y="150" width="580" height="950" rx="64" fill="#111" stroke="#343a40" stroke-width="6"/><rect x="270" y="176" width="540" height="898" rx="44" fill="#f8f9fa"/>
<rect x="270" y="176" width="540" height="150" rx="44" fill="#111"/><rect x="270" y="262" width="540" height="64" fill="#111"/><rect x="470" y="190" width="140" height="26" rx="13" fill="#2b2f3a"/>
<text class="bf" x="306" y="300" font-size="54" fill="#fff">Uber</text><text x="776" y="296" text-anchor="end" font-size="26" fill="#adb5bd">kelionė užsakyta</text>
<rect x="294" y="344" width="492" height="86" rx="16" fill="#fff" stroke="#dee2e6" stroke-width="3"/><text x="316" y="378" font-size="23" fill="#868e96">Kur važiuojam:</text><text x="316" y="412" font-size="28" fill="#1f2328">🏟️ Bayern – Köln rungtynės</text>
<clipPath id="s3Mc"><rect x="294" y="446" width="492" height="330" rx="16"/></clipPath><g clip-path="url(#s3Mc)"><rect x="294" y="446" width="492" height="330" fill="#dfe6ec"/>${st}<polyline id="s3Tr" points="" fill="none" stroke="#111" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>
<text x="716" y="512" text-anchor="middle" font-size="46">🏟️</text><text x="346" y="752" text-anchor="middle" font-size="42">📍</text>
<g id="s3Car"><circle r="24" fill="#111" stroke="#fff" stroke-width="4"/><text y="10" text-anchor="middle" font-size="26">🚗</text></g></g>
<text x="540" y="826" text-anchor="middle" font-size="28" fill="#868e96">Vairuotojas atvyks po</text><text id="s3Eta" class="bf" x="540" y="942" text-anchor="middle" font-size="124" fill="#1f2328">5 min</text>
<text id="s3St" x="540" y="1000" text-anchor="middle" font-size="27" fill="#d9480f">Vairuotojas pakeliui…</text><rect x="470" y="1044" width="140" height="8" rx="4" fill="#ced4da"/>
<g transform="translate(904 254)"><g id="s3Bd"><circle r="130" fill="#c92a2a" stroke="#fff" stroke-width="8"/><text y="-52" text-anchor="middle" font-size="24" fill="#ffc9c9">LAUKIAM JAU</text><text id="s3W" class="bf num" y="30" text-anchor="middle" font-size="76" fill="#fff">0 min</text><text y="78" text-anchor="middle" font-size="40">⏱️</text></g></g><g id="s3P"></g>` }
async function s3(){ const ticks=Array.from({length:12},(_,i)=>`<rect transform="rotate(${i*30})" x="-7" y="-286" width="14" height="${i%3?34:56}" rx="6" fill="#1f2328"/>`).join("");
  await enter(`<defs><linearGradient id="s3D1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b4f5"/><stop offset=".75" stop-color="#d2ecff"/></linearGradient></defs><rect width="1080" height="1350" fill="url(#s3D1)"/>
<g id="s3Dk" opacity="0">${DUSK("s3D")}</g><g transform="translate(0 250)">${MUNCHEN}</g><rect y="1130" width="1080" height="230" fill="#5d6470"/>
<g transform="translate(540 600)"><circle r="322" fill="#1f2328"/><circle r="298" fill="#fffdf8"/>${ticks}<g id="s3H"><rect x="-12" y="-176" width="24" height="200" rx="12" fill="#1f2328"/></g><g id="s3M"><rect x="-8" y="-264" width="16" height="296" rx="8" fill="#d9480f"/></g><circle r="22" fill="#1f2328"/></g>`);
  /* laikrodžio rodyklės sukasi greičiau */
  const my0=scn; bg((async()=>{ let d=150; while(my0===scn){ S.tick(); await wait(d); d=Math.max(45,d*.93) } })());
  await tw(3000,e=>{ q("#s3H").setAttribute("transform",`rotate(${(90+120*e).toFixed(1)})`); q("#s3M").setAttribute("transform",`rotate(${(1440*e).toFixed(1)})`); q("#s3Dk").setAttribute("opacity",e.toFixed(2)) },E.inn);
  /* telefonas: 5 min, kurios niekaip nesibaigia */
  await T(3.3); scn++; S.whoosh(1); bg(flash(.6,40,220)); stage.innerHTML=phoneHtml(); LA.length=0;
  const P=q("#s3P"), bs={}; [["Simonas",128,470],["Deksnys",128,700],["Thūlė",128,930],["Modė",952,520],["Kvedaravičius",952,740],["Vacys",952,960]].forEach(([p,x,y])=>{ bs[p]=mk(p,P,x,y,1.6,{bust:1}) });
  const Gp=mk(GHOST,P,128,262,1.05), car=q("#s3Car"), trail=[];
  const carAt=t=>{ const k=Math.max(0,(t-.88)/.12), x=540+190*Math.cos(Math.PI*5*t+1)*(1-.3*t), y=612+118*Math.sin(Math.PI*7*t); return [x+(380-x)*k,y+(716-y)*k] };
  S.ding(); bg(tw(11600,(e,p)=>{ const [x,y]=carAt(p); car.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)})`); if(!trail.length||Math.hypot(x-trail[trail.length-1][0],y-trail[trail.length-1][1])>14){ trail.push([x,y]); q("#s3Tr").setAttribute("points",trail.map(a=>a[0].toFixed(0)+","+a[1].toFixed(0)).join(" ")) } },E.lin));
  const STT=["Vairuotojas pakeliui…","Vairuotojas apsisuko…","Vairuotojas vėl apsisuko…","Vairuotojas ieško kelio…","Vairuotojas spiriojasi…","Vairuotojas jau beveik…"];
  loop(()=>{ const n=q("#s3St"); if(n) n.textContent=STT[Math.min(STT.length-1,Math.floor((filmT()-SC[3].t0-3.4)/1.9))] },400);
  bg((async()=>{ await T(6.4); bg(say(bs["Kvedaravičius"],"Kur tas Uberis?!",1400)); await T(9); bg(say(bs["Vacys"],"Pristatymas per 5 min. Aha.",1600)); await T(11.6); bg(say(bs["Thūlė"],"Pėsčiomis jau būtume ten",1600)); await T(13.4); bg(say(Gp,"Aš nuskrisčiau, uuuu…",1500)) })());
  await T(5.2); let big=null, lastM=-1, lt=0; const marks={10:"10 min…",20:"20 min…",35:"35 min!"};
  await tw(9700,e=>{ const m=Math.round(35*e); if(m!==lastM){ lastM=m; q("#s3W").textContent=m+" min"; if(marks[m]){ if(big) big.remove(); S.pop(); bg(slam(tx(marks[m],m===35?150:124,m===35?"#ff6b6b":"#F7C948"),540,640,-6).then(g=>{ big=g })) ; anim(q("#s3Bd"),"kpk") } }
    if(vt-lt>Math.max(110,420-300*e)){ lt=vt; S.tick(m%2) } },E.lin);
  await T(15.3); if(big) big.remove(); q("#s3Eta").textContent="Atvyko!"; q("#s3Eta").setAttribute("fill","#2f9e44"); q("#s3St").textContent="Pagaliau. Tik pusvalandžiu vėliau."; S.honk(); hopAll(Object.values(bs)); fxBurst(540,900,"🚗",5);
  /* prie stadiono: be bilietų, ir iškart ultrų „stop“ */
  await T(17.3); await tw(170,e=>fade.setAttribute("opacity",e.toFixed(2)),E.lin); scn++; S.cut(); LA.length=0; bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML="";
  stage.innerHTML=`<g id="s3Z">${nightBg("s3N",arena(540,800,1,"a3"))}<g id="s3U" transform="translate(-620 789)"><g transform="scale(1.7)">${CARS.suv}</g></g><g id="s3L"></g></g>`; bg(tw(230,e=>fade.setAttribute("opacity",(1-e).toFixed(2)),E.lin));
  const Z=q("#s3Z"), L=q("#s3L"), U=q("#s3U"), ord=["Simonas","Thūlė","Deksnys","Vacys","Modė","Kvedaravičius"], X=[220,326,432,538,644,776], A={}; cam=[540,675,1];
  ord.forEach(p=>{ A[p]=mk(p,L,330,950,.8); show(A[p],false) }); const as=ord.map(p=>A[p]), K=A["Kvedaravičius"], G=mk(GHOST,L,-300,560,1.2);
  U.classList.add("roll"); await tw(1300,e=>U.setAttribute("transform",`translate(${(-620+680*e).toFixed(1)} 789)`),E.out); U.classList.remove("roll"); S.thunk(); bg(floatTo(G,170,590,900));
  await Promise.all(as.map((a,k)=>wait(k*190).then(async()=>{ show(a,true); S.pop(); await hop(a,X[k],919,84,420,1.3) })));
  await T(21.1); U.classList.add("roll"); S.honk(); bg(tw(1200,e=>U.setAttribute("transform",`translate(${(60-900*e).toFixed(1)} 789)`),E.inn));
  await T(21.6); S.pop(); const chip=await popIn(`${panel(520,112)}${tx("🎟️ Bilietų: 0",62,"#F7C948",22,"bf")}`,540,206); bg(say(A["Deksnys"],"Bilietų nėra. Planas yra.",1700));
  await T(23.4); S.doom(); const us=[mk("u",L,1290,912,1.4,{html:ULTRA(1,true),key:"ultra"}),mk("u",L,1400,930,1.4,{html:ULTRA(2),key:"ultra"}),mk("u",L,1350,890,1.36,{html:ULTRA(4),key:"ultra"})];
  L.insertBefore(us[2].el,us[0].el); await Promise.all([walk(us[0],896,912,2600),wait(200).then(()=>walk(us[1],982,932,2600)),wait(350).then(()=>walk(us[2],944,884,2500))]);
  await T(26.6); us[0].inn.querySelector(".upalm").style.display=""; anim(us[0].w,"kpk"); S.alarm(); bg(say(us[0],"STOP!",1500,"de")); mouth(K,"o"); bg(fl(K,"?!",-50,900));
  as.slice(0,5).forEach((a,k)=>bg(wait(150+k*60).then(()=>walk(a,a.x-46,a.y,300))));
  /* stop-kadras ir spaudas */
  await T(28.3); mute=true; bubL.innerHTML=""; stage.classList.add("frz"); S.scratch(); bg(flash(.85,40,300)); bg(fadeOut(chip,200));
  el(`<rect width="1080" height="1350" fill="#1c2b6b" opacity=".2"/><path d="M40 190 V130 H100 M980 130 H1040 V190 M1040 1040 V1100 H980 M100 1100 H40 V1040" fill="none" stroke="#fff" stroke-width="8" opacity=".85"/>
<g transform="translate(64 170)"><rect x="0" y="0" width="330" height="62" rx="14" fill="#0E1430" opacity=".9"/><text x="20" y="43" font-size="32" fill="#fff">⏸ STOP-KADRAS</text></g>`,topL);
  await camTo([835,862,1.62],340,E.out,Z);
  await T(29.6); S.boom(1); bg(shake(450,22)); fxBurst(540,470,"💥",7);
  await slam(`<rect x="-430" y="-158" width="860" height="316" rx="30" fill="#e03131" opacity=".12"/><rect x="-430" y="-158" width="860" height="316" rx="30" fill="none" stroke="#e03131" stroke-width="18"/><rect x="-406" y="-134" width="812" height="268" rx="16" fill="none" stroke="#e03131" stroke-width="5"/>
<text class="bf olw" y="-8" text-anchor="middle" font-size="156" fill="#e03131">BANNED</text><text class="bf olw" y="108" text-anchor="middle" font-size="106" fill="#e03131">BY ULTRAS</text>`,540,440,-10);
  bg(wait(700).then(()=>music(92,3,(i,t,n)=>{ const m=[45,null,48,null,47,null,43,null][i/2]; if(i%2===0&&m!=null) S.pluck(t,m+(n===2?-2:0),.26,.15); if(i%8===4) S.hat(t,.05); if(i===0) S.bass(t,33,.5,.14) })));
  await T(32); S.pop(); await popIn(`${panel(760,88,"#e03131")}${tx("⏱ Užblokuotas per 5 sekundes",40,"#fff",14,"bf")}`,540,985);
  await T(34); bg(haha(190,760)); bg(wait(200).then(()=>haha(300,700))); bg(wait(420).then(()=>haha(140,660)));
  await T(37); bg(haha(230,740)); bg(wait(220).then(()=>haha(120,690)));
  await T(40) }

/* ================= 4 SCENA. URAGANAS IR BILIETŲ MEDŽIOKLĖ (1:55–2:35) ================= */
const hms=s=>{ s=Math.max(0,Math.round(s)); return String(Math.floor(s/3600)).padStart(2,"0")+":"+String(Math.floor(s/60)%60).padStart(2,"0")+":"+String(s%60).padStart(2,"0") };
function fly(layer,em){ const t=document.createElementNS(NS,"text"), y=R(420,960), r=R(200,700); t.setAttribute("font-size","58"); t.setAttribute("text-anchor","middle"); t.textContent=em; layer.appendChild(t);
  return tw(R(1100,1700),(e,p)=>t.setAttribute("transform",`translate(${(1200-1500*p).toFixed(1)} ${(y+Math.sin(p*9)*40).toFixed(1)}) rotate(${(-r*p).toFixed(0)})`),E.lin).then(()=>t.remove(),e=>{ t.remove(); throw e }) }
const BUY=[["Kvedaravičius","187 €"],["Modė","128 €"],["Thūlė","138 €"]];   // tikros sumos: po 2 bilietus, iš viso 453 €, po 75,50 € kiekvienam
function huntHtml(){ const own=["Kvedaravičius","Modė","Thūlė","Simonas","Deksnys","Vacys"];
  const card=(k)=>`<g transform="translate(${44+(k%3)*336} ${272+Math.floor(k/3)*322})"><rect width="320" height="306" rx="30" fill="#111" stroke="#454d68" stroke-width="4"/><rect x="12" y="12" width="296" height="282" rx="20" fill="#f8f9fa"/>
<rect x="12" y="12" width="296" height="58" rx="20" fill="#1f2937"/><rect x="12" y="44" width="296" height="26" fill="#1f2937"/><text x="30" y="52" font-size="28" fill="#fff">${(k+Math.floor(k/3))%2?"StubHub":"viagogo"}</text>
<g transform="translate(276 41)"><g class="rays2" id="s4s${k}"><path d="M-11 0 A11 11 0 1 1 0 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g>${face(own[k],64,124,30)}
<text x="114" y="112" font-size="21" fill="#868e96">Bayern – Köln</text><text id="s4q${k}" x="114" y="142" font-size="21" fill="#868e96">ieškoma…</text>
<text id="s4p${k}" class="bf num" x="196" y="222" text-anchor="middle" font-size="58" fill="#1f2328">… €</text>
<rect id="s4b${k}" x="28" y="240" width="264" height="42" rx="12" fill="#adb5bd"/><text id="s4t${k}" x="160" y="269" text-anchor="middle" font-size="22" fill="#fff">↻ ATNAUJINAMA</text></g>`;
  const arc=(a0,a1,c)=>{ const pt=a=>[(798+120*Math.cos(a*Math.PI/180)).toFixed(1),(1086-120*Math.sin(a*Math.PI/180)).toFixed(1)]; const [x0,y0]=pt(a0),[x1,y1]=pt(a1); return `<path d="M${x0} ${y0} A120 120 0 0 1 ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="28"/>` };
  return `<rect width="1080" height="1350" fill="#070a18" opacity=".88"/>${own.map((_,k)=>card(k)).join("")}
<rect x="44" y="916" width="476" height="190" rx="22" fill="#0E1430" stroke="#454d68" stroke-width="3"/><text x="66" y="952" font-size="24" fill="#9FA7C6">BILIETŲ KAINOS</text><text x="494" y="954" text-anchor="end" font-size="30">📉</text>
<path d="M70 1088 H496 M70 968 V1088" stroke="#454d68" stroke-width="3" fill="none"/><polyline id="s4G" points="" fill="none" stroke="#51cf66" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="560" y="916" width="476" height="190" rx="22" fill="#0E1430" stroke="#454d68" stroke-width="3"/><text x="582" y="952" font-size="24" fill="#9FA7C6">ADRENALINAS</text><text x="1014" y="954" text-anchor="end" font-size="30">🚀</text>
${arc(180,122,"#51cf66")}${arc(118,62,"#fcc419")}${arc(58,0,"#e03131")}<g transform="translate(798 1086)"><g id="s4N"><path d="M-7 0 L0 -112 L7 0 Z" fill="#fff"/></g><circle r="13" fill="#fff"/></g>
<rect id="s4V" x="14" y="14" width="1052" height="1322" fill="none" stroke="#e03131" stroke-width="30" opacity="0"/>` }
async function s4(){ let ws=""; for(let i=0;i<13;i++) ws+=`<g transform="translate(0 ${400+i*46})"><path class="wind" d="M0 0 h${120+(i*67)%170}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45" style="animation-duration:${(.55+(i%4)*.13).toFixed(2)}s;animation-delay:${(-i*.21).toFixed(2)}s"/></g>`;
  await enter(`${nightBg("s4N0",arena(540,800,1,"a4"))}<g id="s4F"></g><g id="s4L"></g><g>${ws}</g>`);
  const L=q("#s4L"), F=q("#s4F"), ord=["Simonas","Thūlė","Deksnys","Vacys","Modė","Kvedaravičius"], A={}, wnd=S.wind();
  ord.forEach((p,k)=>{ const a=A[p]=mk(p,L,300+k*96,919,1.3); a.w.classList.add("shiver"); rock(a,7,0) }); const as=ord.map(p=>A[p]), G=mk(GHOST,L,850,600,1.2);
  loop(()=>bg(fly(F,rnd(["🍂","🧢","🧣","📰","🥤","🍃","🎩","🍂"]))),500,1000);
  loop(()=>bg(floaty(R(200,900),R(520,760),rnd(["ŠŠŠŠŠ","ūūūžžž","ŠŠVILPT","BRRR"]),-40,900,"n")),900,1500);
  const ghostBlow=async()=>{ bg(say(G,"Uuuu… pučia!",900)); await wait(700); await tw(900,(e,p)=>{ setPos(G,850-1300*e,600-140*e); rock(G,-360*p,0) },E.inn); rock(G,0,0); setPos(G,1400,560); await wait(1300); await floatTo(G,850,600,900,E.out) };
  bg((async()=>{ await T(1.2); await ghostBlow(); await T(7.4); await ghostBlow() })());
  bg((async()=>{ await T(1.9); bg(say(A["Simonas"],"BRRR! Aš su maikute!",1500)); await T(5.4); bg(say(A["Thūlė"],"Karatistai nešąla. BRRR.",1600)); await T(6.8); bg(fl(A["Deksnys"],"trin trin",-40,800)); bg(fl(A["Vacys"],"trin trin",-40,800));
    await T(8.6); bg(say(A["Modė"],"Net neprisidegu!",1500)); bg(fl(A["Modė"],"čirkšt… pfff",-30,900)) })());
  /* atgalinis laikmatis */
  await T(4); S.pop(); const cd=await popIn(`${panel(640,150)}${tx("Iki rungtynių:",30,"#9FA7C6",-32,"")}<text id="s4C" class="bf num" y="48" text-anchor="middle" font-size="80" fill="#F7C948">02:00:00</text>`,540,190);
  const c0=vt; bg(tw(35400,(e,p)=>{ const n=q("#s4C"); if(n) n.textContent=hms(7200-(vt-c0)/1000*150) },E.lin));
  /* šeši ekranai: Viagogo ir StubHub */
  await T(11.6); S.whoosh(1); const ov=el(huntHtml(),topL); topL.appendChild(cd); ov.setAttribute("opacity",0); bg(fadeIn(ov,300)); as.concat(G).forEach(a=>a.mute=true); bedVol(wnd,.5);
  const done=new Set(), GP=[[70,972],[104,984],[138,978],[172,1000],[206,994],[240,1016],[274,1008],[308,1030],[342,1024],[376,1046],[410,1040],[444,1062],[478,1072],[494,1082]];
  loop(()=>{ const e=Math.min(1,(filmT()-SC[4].t0-12)/18); for(let k=0;k<6;k++) if(!done.has(k)){ const n=q("#s4p"+k); if(n) n.textContent=Math.round(310-170*e+R(-22,22))+" €" } S.tick(1) },130);
  bg(tw(17600,e=>{ const n=Math.max(2,Math.round(e*GP.length)); q("#s4G").setAttribute("points",GP.slice(0,n).map(a=>a.join(",")).join(" ")); q("#s4N").setAttribute("transform",`rotate(${(-82+160*e+Math.sin(vt/45)*(2+5*e)).toFixed(1)})`) },E.lin));
  const my=scn; bg((async()=>{ let d=820; while(my===scn&&filmT()-SC[4].t0<32.6){ S.heart(.45+.4*(820-d)/500); bg(tw(260,(e,p)=>{ const n=q("#s4V"); if(n) n.setAttribute("opacity",(.75*Math.sin(p*Math.PI)).toFixed(2)) },E.lin)); bg(floaty(R(430,650),900,rnd(["DUM-DUM","dum dum"]),-30,420,"r",30)); await wait(d); d=Math.max(310,d*.93) } })());
  for(let k=0;k<3;k++){ await T(30.1+k*.8); done.add(k); q("#s4p"+k).textContent=BUY[k][1]; q("#s4q"+k).textContent="2 bilietai"; q("#s4b"+k).setAttribute("fill","#2f9e44"); q("#s4t"+k).textContent="NUPIRKTA ✔"; q("#s4s"+k).style.display="none"; S.ding(); fxBurst(204+k*336,430,"🎟️",5) }
  await T(32.4); for(let k=3;k<6;k++){ done.add(k); q("#s4p"+k).textContent="✔"; q("#s4p"+k).setAttribute("fill","#2f9e44"); q("#s4q"+k).textContent="bilietą turi"; q("#s4b"+k).setAttribute("fill","#2f9e44"); q("#s4t"+k).textContent="TURIM!"; q("#s4s"+k).style.display="none" }
  /* pavyko */
  await T(33); scn++; S.fanfare(); bg(fadeOut(ov,350)); as.concat(G).forEach(a=>a.mute=false); as.forEach(a=>{ ticket(a); rock(a,0,0) });
  loop(()=>bg(fly(F,rnd(["🍂","🎟️","🧣","🍃"]))),600,1100); loop(()=>hopAll(as),1100);
  bg(slam(tx("BILIETAI",128,"#F7C948"),540,430).then(()=>slam(tx("NUPIRKTI!",128,"#F7C948"),540,560))); fxBurst(540,500,"🎉",10); bg(wait(500).then(()=>fxBurst(300,620,"🎟️",6)));
  await T(35.4); S.pop(); await popIn(`${panel(800,88,"#51cf66")}${tx("6 bilietai · 453 € · po 75,50 €",40,"#fff",14,"bf")}`,540,690);
  await T(35.9); bg(floatTo(G,930,905,700)); await T(36.8); bg(say(G,"Man bilieto nereikia, uuuu…",1800)); await T(38.6); bg(say(A["Kvedaravičius"],"Varom į vidų!",1300));
  await T(40) }

/* ================= 5 SCENA. DIDYSIS APSISUKIMAS: KELNO SVEČIŲ SEKTORIUS (2:35–3:20) ================= */
function march(i,t){ if(i%4===0) S.kick(t,.5); if([0,2,3,4,6,7,8,10,11,12,13,14,15].includes(i)) S.snare(t,i%4===0?.14:.07); if(i%8===0) S.bass(t,43,.3,.14); if(i%8===4) S.bass(t,38,.3,.14) }
const TICKET=`<rect x="-380" y="-150" width="760" height="300" rx="22" fill="#fff8e1" stroke="#b8860b" stroke-width="6"/><path d="M160 -150 V150" stroke="#b8860b" stroke-width="4" stroke-dasharray="10 10"/>
<text x="-350" y="-96" font-size="28" fill="#868e96">BUNDESLIGA · MIUNCHENAS</text><text class="bf" x="-350" y="-32" font-size="64" fill="#1f2328">BAYERN – KÖLN</text>
<rect x="-356" y="0" width="496" height="78" rx="10" fill="#e03131"/><text class="bf" x="-338" y="56" font-size="47" fill="#fff">GÄSTEBLOCK · KÖLN</text><rect class="blink" x="-364" y="-8" width="512" height="94" rx="14" fill="none" stroke="#e03131" stroke-width="6"/>
<text x="-350" y="124" font-size="29" fill="#1f2328">Svečių (Kelno ultrų) sektorius</text>
<g transform="translate(196 -112)">${[0,10,16,28,36,42,54,62,74,82,96,104,116,124,136,146].map((x,i)=>`<rect x="${x}" width="${i%3?5:8}" height="150" fill="#1f2328"/>`).join("")}</g><text x="270" y="124" text-anchor="middle" font-size="62">🐐</text>`;
const ROUTE=[[560,800],[450,836],[352,812],[262,900],[150,1030],[84,860],[60,600],[112,380],[262,224],[500,150],[716,198],[850,330]];
function mapHtml(){ let grid="", barbs=""; for(let i=1;i<12;i++) grid+=`M${i*90} 0 V1350 `; for(let i=1;i<15;i++) grid+=`M0 ${i*90} H1080 `;
  const fences=[[[352,880],[300,770],[262,640],[272,500]],[[660,872],[806,800],[884,676],[892,540]]];
  fences.forEach(f=>{ for(let i=1;i<f.length;i++){ const [x0,y0]=f[i-1],[x1,y1]=f[i], n=Math.round(Math.hypot(x1-x0,y1-y0)/30); for(let k=0;k<=n;k++){ const x=x0+(x1-x0)*k/n, y=y0+(y1-y0)*k/n; barbs+=`<path d="M${(x-7).toFixed(0)} ${(y-7).toFixed(0)} l14 14 M${(x+7).toFixed(0)} ${(y-7).toFixed(0)} l-14 14" stroke="#e9ecef" stroke-width="3"/>` } } });
  const rp="M"+ROUTE.map(p=>p.join(" ")).join(" L");
  return `<rect width="1080" height="1350" fill="#18233a"/><path d="${grid}" stroke="#203050" stroke-width="2" fill="none"/>
<ellipse cx="560" cy="600" rx="430" ry="360" fill="none" stroke="#24365a" stroke-width="54"/><path d="M262 900 L150 1030 L60 1130" stroke="#24365a" stroke-width="54" fill="none" stroke-linecap="round"/>
<ellipse cx="560" cy="600" rx="250" ry="190" fill="#c92a2a" stroke="#ffa8a8" stroke-width="8"/><ellipse cx="560" cy="600" rx="196" ry="140" fill="#7d1a1a"/>
<rect x="452" y="532" width="216" height="136" rx="8" fill="#2f9e44" stroke="#fff" stroke-width="3"/><path d="M560 532 V668" stroke="#fff" stroke-width="3"/><circle cx="560" cy="600" r="24" fill="none" stroke="#fff" stroke-width="3"/>
${fences.map(f=>`<polyline points="${f.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#adb5bd" stroke-width="5"/>`).join("")}${barbs}<text x="300" y="470" text-anchor="middle" font-size="24" fill="#ced4da">spygliuotos tvoros</text>
<path d="${rp}" fill="none" stroke="#0b1226" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path id="s5R" d="${rp}" fill="none" stroke="#F7C948" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 9999"/>
<g transform="translate(560 800)"><circle r="20" fill="#e03131" stroke="#fff" stroke-width="5"/>${tx("Bayern įėjimas",28,"#fff",-34,"ol")}</g>
<g transform="translate(150 1030)"><rect x="-28" y="-28" width="56" height="56" rx="9" fill="#1c5fd6" stroke="#fff" stroke-width="4"/><text class="bf" y="17" text-anchor="middle" font-size="46" fill="#fff">U</text>${tx("Stotis",30,"#fff",12,"ol","start",44)}</g>
<g transform="translate(850 330)"><circle r="30" fill="#fff" stroke="#e03131" stroke-width="8"/><text y="13" text-anchor="middle" font-size="34">🐐</text>${tx("Svečių vartai · KÖLN",30,"#fff",-52,"ol")}</g>
<g id="s5X" transform="translate(340 806)" opacity="0"><circle r="30" fill="#e03131"/><path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>
<g id="s5M"><circle r="31" fill="#F7C948" stroke="#1f2328" stroke-width="5"/><text class="bf" y="13" text-anchor="middle" font-size="36" fill="#1f2328">6</text><text x="30" y="-22" font-size="36">👻</text></g>
${tx("DIDYSIS APSISUKIMAS",66,"#F7C948",176,"bf ol","middle",540)}
<g transform="translate(900 1030)">${panel(300,92)}<text id="s5T" class="bf num" y="18" text-anchor="middle" font-size="50" fill="#F7C948">⏱ 0 min</text></g>` }
const POLE=()=>{ let br=""; for(let r=0;r<9;r++) br+=`<path d="M0 ${530+r*60} H1080" stroke="#2e3550" stroke-width="3"/>`+Array.from({length:8},(_,c)=>`<path d="M${c*150+(r%2)*75} ${530+r*60} v60" stroke="#2e3550" stroke-width="3"/>`).join("");
  let coil=""; for(let x=-20;x<1100;x+=44) coil+=`<circle cx="${x}" cy="452" r="22" fill="none" stroke="#868e96" stroke-width="3"/>`;
  return `<rect width="1080" height="1350" fill="#101633"/>${stars(18,330)}<ellipse cx="900" cy="470" rx="420" ry="200" fill="#e03131" opacity=".16"/>
<rect y="470" width="1080" height="542" fill="#3a4157"/>${br}${coil}<rect y="1010" width="1080" height="340" fill="#2a2f45"/><path d="M0 1010 H1080" stroke="#454d68" stroke-width="6"/>
${sticker(210,650,30)}${sticker(318,760,22)}${sticker(900,620,34)}${sticker(990,780,24)}${sticker(790,720,20)}
<path d="M480 290 L330 1010 H890 L740 290 Z" fill="#fff8d6" opacity=".08"/><rect x="598" y="250" width="24" height="762" fill="#868e96" stroke="#495057" stroke-width="3"/><path d="M610 256 Q610 200 560 200 H520" fill="none" stroke="#868e96" stroke-width="12" stroke-linecap="round"/><rect x="470" y="188" width="80" height="26" rx="10" fill="#495057"/><ellipse cx="510" cy="216" rx="34" ry="9" fill="#fff8d6"/>
${sticker(610,770,24)}<g id="s5S">${sticker(610,876,31)}</g>${sticker(610,960,20)}<g id="s5F"></g><g id="s5C"></g>` };
const ARM=(col,sk,dir)=>`<path d="M${30*dir} 26 L${61*dir} -17" stroke="${col}" stroke-width="12" stroke-linecap="round"/><circle cx="${63*dir}" cy="-21" r="8.5" fill="${sk}"/>`;
async function patPole(a,dir,col,sk){ const g=acc(a,"xarm",ARM(col,sk,dir));
  for(let n=0;n<3;n++){ S.pat(); bg(floaty(610+R(-30,30),800,n===1?"glost glost":"♥",-70,700,"r",n===1?32:46)); await tw(340,(e,p)=>{ g.setAttribute("transform",`rotate(${(Math.sin(p*Math.PI)*14*dir).toFixed(1)} ${30*dir} 26)`); rock(a,Math.sin(p*Math.PI)*3*dir,0) },E.lin) }
  rock(a,0,0); acc(a,"xarm",null) }
async function s5(){ await enter(`${nightBg("s5N",arena(240,800,.92,"a5"))}
<g transform="translate(900 0)"><rect x="-176" y="560" width="44" height="452" fill="#454d68" stroke="#1f2328" stroke-width="4"/><rect x="132" y="560" width="44" height="452" fill="#454d68" stroke="#1f2328" stroke-width="4"/>
<rect x="-132" y="600" width="264" height="412" fill="#141829"/><path d="M-66 600 V1012 M0 600 V1012 M66 600 V1012" stroke="#454d68" stroke-width="8"/><path d="M-132 840 H132" stroke="#e03131" stroke-width="10"/>
<rect x="-206" y="440" width="412" height="130" rx="14" fill="#c92a2a" stroke="#fff" stroke-width="6"/><text class="bf" x="0" y="504" text-anchor="middle" font-size="62" fill="#fff">EINGANG</text><text x="0" y="548" text-anchor="middle" font-size="32" fill="#ffc9c9">FC BAYERN →</text></g><g id="s5L"></g>`);
  const L=q("#s5L"), ord=["Simonas","Thūlė","Deksnys","Vacys","Modė","Kvedaravičius"], A={}; ord.forEach((p,k)=>{ A[p]=mk(p,L,-640+k*100,919,1.3) }); const as=ord.map(p=>A[p]), G=mk(GHOST,L,-700,600,1.2);
  bg(music(112,5,march));
  /* žygiuojam link įėjimo */
  bg(floatTo(G,70,600,2800)); await Promise.all(as.map((a,k)=>walk(a,130+k*100,919,2700+k*40)));
  await T(3.4); S.pop(); const tk=await popIn(TICKET,540,330,-4);
  await T(4.6); as.forEach((a,k)=>{ mouth(a,"o"); bg(wait(k*70).then(()=>fl(a,"?!",-50,900))) }); S.boing();
  await T(5.5); bg(say(A["Deksnys"],"Čia ne tie vartai.",1500)); await T(6.3); bg(say(A["Kvedaravičius"],"Mes sėdim su Kelnu!",1500));
  /* ...ir apsisukam 180 laipsnių */
  await T(7.3); S.whoosh(); bg(slam(tx("↩ 180°",150,"#F7C948"),540,690).then(g=>wait(1100).then(()=>fadeOut(g,300))));
  await Promise.all(as.map((a,k)=>wait(k*70).then(()=>tw(380,(e,p)=>rock(a,0,0,Math.cos(p*Math.PI*2)),E.lin).then(()=>{ rock(a,0,0); mouth(a,null) }))));
  ["Modė","Thūlė","Vacys"].forEach(p=>{ anim(A[p].w,"kpk"); bg(fl(A[p],"Jėėė!",-60,1000)) }); ["Simonas","Deksnys","Kvedaravičius"].forEach(p=>bg(fl(A[p],"Ufff…",-60,1000,"g")));
  await T(8.8); bg(fadeOut(tk,300)); bg(floatTo(G,-400,600,2200,E.inn)); await Promise.all(as.map((a,k)=>wait(k*90).then(()=>walk(a,a.x-900,919,2100))));
  /* žemėlapis: didžiulis lankas aplink stadioną */
  await T(11.4); scn++; S.cut(); S.whoosh(1); bg(flash(.6,40,220)); bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML=""; LA.length=0; stage.innerHTML=mapHtml();
  const Rp=q("#s5R"), len=Rp.getTotalLength(), M=q("#s5M"), cum=[0]; for(let i=1;i<ROUTE.length;i++) cum.push(cum[i-1]+Math.hypot(ROUTE[i][0]-ROUTE[i-1][0],ROUTE[i][1]-ROUTE[i-1][1]));
  const at=d=>{ const p=Rp.getPointAtLength(d); M.setAttribute("transform",`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); Rp.setAttribute("stroke-dasharray",`${d.toFixed(1)} 9999`); q("#s5T").textContent="⏱ "+Math.round(30*d/len)+" min" };
  const go=(d0,d1,ms)=>tw(ms,e=>at(d0+(d1-d0)*e),E.io); at(0);
  bg(music(112,7,(i,t,n)=>{ if(i%4===0) S.pluck(t,[57,60,64,67][(i/4+n)%4],.22,.17); if(i%8===0) S.bass(t,[45,45,41,43][n%4],.3,.16); if(i%8===4) S.hat(t,.07); if(i===0) S.tom(t,.3) }));
  await T(12); await go(0,cum[2],2100); q("#s5X").setAttribute("opacity",1); anim(q("#s5X"),"kpk"); S.boing(); bg(sayAt(352,770,"Tvora!",1000)); await wait(1000);
  await go(cum[2],cum[4],2500); S.ding(); fxBurst(150,1010,"🚇",4); bg(sayAt(170,990,"Vėl prie stoties…",1100)); await wait(900);
  await T(18.6); await go(cum[4],len,7600); S.tada(); fxBurst(850,330,"🎉",8); anim(M,"kpk"); bg(sayAt(850,290,"Svečių vartai!",1400));
  /* fanų kultūra: lipdukas ant stulpo */
  await T(28); scn++; S.cut(); S.whoosh(1); bg(flash(.6,40,220)); bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML=""; LA.length=0; stage.innerHTML=POLE();
  const C=q("#s5C"), F=q("#s5F"), X2=[70,160,250,340,430,514], as2=ord.map((p,k)=>{ const a=mk(p,C,X2[k],930,1.15); mouth(a,"o"); return a }), G2=mk(GHOST,C,300,640,1.1), Mo=as2[4];
  bg(music(96,10,(i,t,n)=>{ if(i%8===0){ S.pluck(t,[57,60,64,60][n%4],.5,.15); S.bass(t,[45,48,40,48][n%4],.5,.12) } if(i%8===4) S.pluck(t,[64,67,69,67][n%4],.4,.11) }));
  await T(28.9); S.pop(); await popIn(`${panel(940,128)}${tx("Fanų kultūra:",30,"#9FA7C6",-18,"")}${tx("lipduką („liuduką“) būtina paglostyti",40,"#fff",34,"bf")}`,540,206);
  const fans=[0,1,2,3].map(j=>mk("f",F,1220+j*40,905,1.35,{html:fan(j*3+1,{legs:1,calm:1}),key:"fan"}));
  const visit=async(f,j,stay)=>{ await walk(f,698,905,1100); await patPole(f,-1,j%2?"#f1f3f5":"#e03131",FSK[(j*3+1)%6]); if(stay) return; bg(walk(f,-240,905,2300)) };
  bg((async()=>{ await T(32.6); bg(say(as2[2],"Jie glosto lipdukus?!",1600)); await T(36); bg(say(G2,"Šventa vieta, uuuu…",1600)) })());
  await T(29.6); await visit(fans[0],0); await T(32.4); await visit(fans[1],1); await T(35.2); await visit(fans[2],2);
  await T(38); await walk(fans[3],780,905,900);
  await T(39.2); C.appendChild(Mo.el); mouth(Mo,null); await walk(Mo,524,922,700); await patPole(Mo,1,"#2b3a55",SKIN["Modė"]); fxBurst(610,860,"🐐",5); S.ding();
  bg(say(fans[3],"Sehr gut! 👍",1700,"de")); await T(42.4); bg(say(Mo,"Prisijaukinau.",1500)); as2.forEach(a=>mouth(a,null)); hopAll(as2);
  await T(45) }

/* ================= 6 SCENA. ULTRŲ ZONA, „STORAS RAUDONASIS“ IR SIMO SUDRAUSMINIMAS (3:20–4:05) ================= */
const ROWS=5, rowY=r=>478+r*92, rowS=r=>.82+r*.085;
function standHtml(o){ o=o||{}; let s=`<rect width="1080" height="1350" fill="#4a0d0d"/><rect width="1080" height="304" fill="#1b1022"/><rect y="296" width="1080" height="14" fill="#2b1a33"/>
${[200,540,880].map(x=>`<rect x="${x-70}" y="150" width="140" height="40" rx="8" fill="#343a40"/>${[-45,-15,15,45].map(d=>`<circle cx="${x+d}" cy="170" r="10" fill="#fff8d6"/>`).join("")}`).join("")}
${o.nobanner?"":`<rect x="80" y="328" width="920" height="88" rx="6" fill="#fff" stroke="#e03131" stroke-width="8"/><text class="bf" x="540" y="390" text-anchor="middle" font-size="52" fill="#e03131">1. FC KÖLN · SVEČIŲ SEKTORIUS</text>`}`;
  for(let r=0;r<ROWS;r++){ const y=rowY(r), k=rowS(r), step=86*k; s+=`<rect y="${(y+24*k).toFixed(0)}" width="1080" height="700" fill="${r%2?"#5c1212":"#521010"}"/>`;
    for(let i=0,x=(r%2)*step/2+18;x<1080;i++,x+=step){ if(o.skip&&o.skip(x,r)) continue;
      s+=`<g class="ka" data-p="fan" transform="translate(${x.toFixed(0)} ${y}) scale(${k.toFixed(2)})"><g${o.calm?"":` class="jmp" style="animation-delay:-${(((i*7+r*3)%11)/20).toFixed(2)}s"`}>${fan(i+r*13,{arms:!o.calm&&(i+r)%3===0,calm:o.calm})}</g></g>` } }
  s+=`<rect y="${rowY(ROWS)+30}" width="1080" height="700" fill="#3d0c0c"/>`;
  if(!o.calm) s+=[150,560,960].map((x,k)=>`<g transform="translate(${x} 1010)"><g class="wave" style="animation-delay:${-k*.4}s"><rect x="-6" y="-730" width="12" height="730" fill="#868e96"/><path d="M6 -726 h250 v156 h-250 z" fill="#e03131"/><path d="M6 -674 h250 v52 h-250 z" fill="#fff"/></g></g>`).join("")+
    [[160,520,"#fff"],[700,460,"#ff8787"],[930,640,"#fff"],[420,700,"#ff8787"]].map(([x,y,c],k)=>`<g transform="translate(${x} ${y})"><g class="drift" style="animation-delay:${-k*1.7}s"><circle r="100" fill="${c}" opacity=".12"/><circle cx="70" cy="-34" r="76" fill="${c}" opacity=".1"/></g></g>`).join("");
  return s }
const RAIL=`<rect y="1008" width="1080" height="16" fill="#adb5bd"/>${Array.from({length:19},(_,i)=>`<rect x="${i*60+4}" y="1024" width="8" height="90" fill="#868e96"/>`).join("")}<rect y="1108" width="1080" height="250" fill="#22060a"/>
<rect x="40" y="1030" width="330" height="74" fill="#fff" stroke="#e03131" stroke-width="6"/><text class="bf" x="205" y="1084" text-anchor="middle" font-size="46" fill="#e03131">KÖLLE 🐐</text>`;
function pitchHtml(){ let dots="", pl=""; for(let r=0;r<6;r++) for(let i=0;i<44;i++) dots+=`<circle cx="${i*25+(r%2)*12+6}" cy="${318+r*34}" r="9" fill="${(i*3+r)%4===0?"#fff":(i+r)%3?"#e03131":"#ffc9c9"}"/>`;
  [[200,760,1],[330,900,0],[470,720,1],[620,980,0],[700,780,1],[820,880,0],[900,700,0],[560,860,1]].forEach(([x,y,red])=>{ pl+=`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="40" rx="20" ry="6" fill="rgba(0,0,0,.25)"/><rect x="-11" y="4" width="22" height="26" rx="6" fill="${red?"#e03131":"#f8f9fa"}"/><rect x="-10" y="28" width="8" height="12" fill="#f0c49c"/><rect x="2" y="28" width="8" height="12" fill="#f0c49c"/><circle cy="-6" r="11" fill="#f0c49c"/></g>` });
  return `<rect width="1080" height="1350" fill="#0b1030"/>${stars(12,200)}${[160,920].map(x=>`<path d="M${x-80} 150 L${x-330} 1100 H${x+330} L${x+80} 150 Z" fill="#fff8d6" opacity=".07"/><rect x="${x-90}" y="110" width="180" height="50" rx="8" fill="#343a40"/>${[-60,-20,20,60].map(d=>`<circle cx="${x+d}" cy="135" r="12" fill="#fff8d6"/>`).join("")}`).join("")}
<rect y="290" width="1080" height="250" fill="#3d0f0f"/>${dots}<rect y="524" width="1080" height="40" fill="#1c5fd6"/>${[0,1,2,3,4,5].map(i=>`<rect x="${i*180+10}" y="530" width="160" height="28" rx="4" fill="${i%2?"#fff":"#ffd43b"}" opacity=".85"/>`).join("")}
<rect y="564" width="1080" height="800" fill="#2f9e44"/>${[0,2,4].map(i=>`<rect x="${i*216}" y="564" width="216" height="800" fill="#37b24d"/>`).join("")}
<path d="M540 564 V1350 M0 600 H1080" stroke="#fff" stroke-width="6" opacity=".85"/><ellipse cx="540" cy="900" rx="170" ry="96" fill="none" stroke="#fff" stroke-width="6" opacity=".85"/><path d="M1080 700 H860 V1100 H1080" fill="none" stroke="#fff" stroke-width="6" opacity=".85"/>
${pl}<g id="s6Ball"><circle r="13" fill="#fff" stroke="#1f2328" stroke-width="3"/></g>
<g transform="translate(540 206)">${panel(640,128)}${tx("BAYERN – KÖLN",58,"#fff",4,"bf")}${tx("1 kėlinys · mes Kelno sektoriuje",28,"#F7C948",44,"")}</g>` }
function drums(i,t,n){ if([0,4,8,10,12].includes(i)) S.tom(t,.5); if(n%2&&[0,4,8,10,12].includes(i)) S.clap(t,.12); if(i===14&&n%2) S.chant(.2) }
async function s6(){ const skip=(x,r)=>(r>=3&&Math.abs(x-250)<176);
  await enter(`<g id="s6Z"><g id="s6W"><g>${pitchHtml()}</g><g transform="translate(1080 0)">${standHtml({skip})}<g id="s6C"></g><g transform="translate(250 806)"><g id="s6B" opacity="0"><path id="s6Bp" d="M0 0 L1000 -120 L1000 120 Z" fill="#ffe066" opacity=".24"/></g></g><g id="s6R"></g>${RAIL}</g></g></g>`);
  const Wd=q("#s6W"), Z=q("#s6Z"), C=q("#s6C"), ord=["Vacys","Deksnys","Thūlė","Simonas","Modė","Kvedaravičius"], A={}; cam=[540,675,1];
  ord.forEach((p,k)=>{ A[p]=mk(p,C,540+k*92,928,1.25) }); const as=ord.map(p=>A[p]), Si=A["Simonas"], G=mk(GHOST,C,1010,700,1.05), red=mk("red",q("#s6R"),250,800,2.3,{html:RED(),key:"red"});
  const crowd=S.crowd(.2); bg(music(120,22,drums));
  loop(()=>bg(floaty(R(140,940),R(470,860),rnd(["KÖLLE!","EFFZEH!","♪","SCHALALA!","♫","BUM BUM","ALLEZ!"]),-80,900,"n")),700,1200);
  const ball=q("#s6Ball"); bg(tw(9000,(e,p)=>ball.setAttribute("transform",`translate(${(300+500*p+Math.sin(p*14)*80).toFixed(1)} ${(880+Math.sin(p*9)*120).toFixed(1)})`),E.lin));
  /* kamera nuo aikštės lėtai pasisuka į tribūną */
  await T(4.2); await tw(4000,e=>Wd.setAttribute("transform",`translate(${(-1080*e).toFixed(1)} 0)`),E.io);
  bg((async()=>{ await T(8.6); bg(say(A["Modė"],"Va čia tai atmosfera!",1500)) })());
  /* jis visiškai nežiūri į aikštę: žvilgsnis skenuoja publiką */
  const B=q("#s6B"), Bp=q("#s6Bp"), rp=red.inn.querySelector(".rp"); let ang=-95;
  const aim=a=>{ ang=a; B.setAttribute("transform",`rotate(${a.toFixed(1)})`); const r=a*Math.PI/180; rp.setAttribute("transform",`translate(${(Math.cos(r)*3.4).toFixed(2)} ${(Math.sin(r)*2.2).toFixed(2)})`) };
  const sweep=(to,ms)=>{ const a0=ang; return tw(ms,e=>aim(a0+(to-a0)*e)) };
  await T(9.3); aim(-95); bg(fadeIn(B,400)); S.pop();
  const lab=await popIn(`${panel(660,320)}${tx("„Storas raudonasis“",60,"#F7C948",-88,"bf")}
<text x="-296" y="-28" font-size="34" fill="#fff">Aikštė: <tspan fill="#ff8787">0 %</tspan> dėmesio</text><rect x="-296" y="-12" width="592" height="24" rx="12" fill="#1E2850" stroke="#454d68" stroke-width="2"/>
<text x="-296" y="64" font-size="34" fill="#fff">Tvarka tribūnoje: <tspan id="s6O" fill="#51cf66">0 %</tspan></text><rect x="-296" y="80" width="592" height="24" rx="12" fill="#1E2850" stroke="#454d68" stroke-width="2"/><rect id="s6Ob" x="-296" y="80" width="0" height="24" rx="12" fill="#51cf66"/>`,370,274);
  const arr=el(`<path d="M250 440 Q210 560 244 668" fill="none" stroke="#F7C948" stroke-width="9" stroke-linecap="round"/><path d="M222 646 L246 676 L264 642" fill="none" stroke="#F7C948" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,topL);
  bg(tw(1500,e=>{ q("#s6O").textContent=Math.round(100*e)+" %"; q("#s6Ob").setAttribute("width",(592*e).toFixed(0)) },E.out));
  await sweep(-18,2400); await sweep(-72,1900); await sweep(4,2400); await sweep(-44,1900); await sweep(-28,1200);
  /* ...ir akys sustoja ties Simu */
  const sa=Math.atan2(Si.y-806,Si.x-250)*180/Math.PI;
  await T(20.2); await sweep(sa,1900); Bp.setAttribute("fill","#ff6b6b"); Bp.setAttribute("opacity",".38"); Bp.setAttribute("d","M0 0 L1000 -70 L1000 70 Z");
  mute=true; scn++; bedVol(crowd,.12,.15); S.alarm(); bg(wait(250).then(()=>S.doom())); bg(fl(Si,"!",-50,900,"r",70)); bg(fadeOut(lab,300)); bg(fadeOut(arr,300));
  const dim=el(`<path fill-rule="evenodd" d="M0 0H1080V1350H0Z M40 800 a210 210 0 1 0 420 0 a210 210 0 1 0 -420 0 Z M${Si.x-112} ${Si.y-18} a112 112 0 1 0 224 0 a112 112 0 1 0 -224 0 Z" fill="#05070f" opacity=".66"/>`,topL); dim.setAttribute("opacity",0); bg(fadeIn(dim,350));
  await T(23.3); red.inn.querySelector(".rcross").style.display="none"; red.inn.querySelector(".rpoint").style.display=""; anim(red.w,"kpk"); bg(say(red,"✋ NEIN!!!",1700,"de")); bg(shake(300,8));
  await T(24.3); mouth(Si,"sad"); Si.mute=true; bg(fl(Si,"💧",40,900)); bg(tw(500,e=>setPos(Si,Si.x,Si.y+6*e,1.25-.13*e)));
  rock(A["Thūlė"],-6,0); rock(A["Modė"],6,0);
  await T(25.4); bg(say(red,"⚠️ ĮSPĖJIMAS!",1900,"de")); await T(27.4); bg(fl(Si,"…",-40,1200,"n",60));
  /* stop-kadras ties Simu */
  await T(29); bubL.innerHTML=""; stage.classList.add("frz"); S.scratch(); bg(flash(.85,40,300)); bg(fadeOut(dim,250)); B.setAttribute("opacity",0);
  await camTo([Si.x-116,Si.y-128,2.1],360,E.out,Z);
  const pn=put(`${panel(520,470,"#e03131")}${tx("STATUSAS:",32,"#9FA7C6",-180,"")}<g id="s6St" opacity="0"><rect x="-232" y="-152" width="464" height="92" rx="12" fill="none" stroke="#e03131" stroke-width="7"/>${tx("SUDRAUSMINTAS",51,"#ff6b6b",-88,"bf")}</g>
${tx("Vidinis pasitenkinimas:",31,"#fff",0,"")}<text id="s6V" class="bf num" y="112" text-anchor="middle" font-size="100" fill="#51cf66">+100 %</text>
<rect x="-224" y="150" width="448" height="30" rx="15" fill="#1E2850" stroke="#454d68" stroke-width="2"/><rect id="s6Vb" x="0" y="150" width="224" height="30" fill="#51cf66"/><path d="M0 140 V190" stroke="#fff" stroke-width="5"/>`,296,600);
  pn.setAttribute("opacity",0); await fadeIn(pn,250);
  await T(29.9); S.boom(.8); bg(shake(300,14)); q("#s6St").setAttribute("opacity",1); anim(q("#s6St"),"kpk"); bg(popIn(`${panel(230,70,"#e03131")}${tx("SIMAS ▼",40,"#fff",14,"bf")}`,787,842));
  await T(31.2); S.trombone(); await tw(2900,e=>{ const v=Math.round(100-200*e), n=q("#s6V"), b=q("#s6Vb"), c=v>0?"#51cf66":"#ff6b6b"; n.textContent=(v>0?"+":v<0?"−":"")+Math.abs(v)+" %"; n.setAttribute("fill",c);
    b.setAttribute("fill",c); b.setAttribute("x",v>=0?0:(224*v/100).toFixed(1)); b.setAttribute("width",(224*Math.abs(v)/100).toFixed(1)) },E.io);
  bg(shake(250,8)); fxBurst(296,700,"📉",5);
  /* gyvenimas tribūnoje tęsiasi, tik jau be šypsenos */
  await T(41); bg(fadeOut(pn,300)); stage.classList.remove("frz"); bedVol(crowd,1,.5); bg(music(120,2,drums)); await camTo([540,675,1],450,E.io,Z); mute=false;
  red.inn.querySelector(".rpoint").style.display="none"; red.inn.querySelector(".rcross").style.display=""; rock(A["Thūlė"],0,0); rock(A["Modė"],0,0);
  await T(42.2); bg(say(A["Kvedaravičius"],"Bent jau neužbanino.",1700)); bg(wait(500).then(()=>haha(A["Modė"].x,820,"hi hi hi!"))); bg(wait(800).then(()=>haha(A["Vacys"].x,820,"hi hi hi!")));
  await T(45) }

/* ================= 7 SCENA. TAKTINIS ATSITRAUKIMAS IR MODESTO SOLO ŠOU (4:05–4:55) ================= */
const NOTES_A=[60,60,64,67,69,67,64,null], NOTES_B=[65,65,69,67,64,62,60,null];
function chantSong(i,t,n){ if([0,4,8,10,12].includes(i)) S.tom(t,.5); if(i%4===2) S.clap(t,.1); if(i%2===0){ const m=(n%2?NOTES_B:NOTES_A)[i/2]; if(m!=null) S.voice(t,m,.2,.06) } }
const METRO_A=[69,72,76,75,76,72,69,null,68,71,76,74,72,71,69,null];
const chip=(k,label)=>{ const g=put(`<rect x="0" y="-34" width="${Math.round(label.length*21.5+218)}" height="68" rx="16" fill="#0E1430" opacity=".92" stroke="#F7C948" stroke-width="3"/><text x="22" y="12" font-size="32" fill="#F7C948">▶▶ ${k}/4 · ${esc(label)}</text>`,36,160); return g };
async function shot(html){ S.whoosh(1); bg(flash(.8,30,200)); bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML=""; LA.length=0; stage.innerHTML=html; stage.removeAttribute("transform"); return q("#sL") }
async function s7(){ const skip=(x,r)=>(r>=3&&Math.abs(x-250)<176);
  await enter(`${standHtml({skip,calm:1})}<g transform="translate(940 640)"><rect x="-124" y="-42" width="248" height="84" rx="12" fill="#2f9e44" stroke="#fff" stroke-width="6"/><text class="bf" y="15" text-anchor="middle" font-size="42" fill="#fff">AUSGANG →</text></g><g id="s7C"></g><g id="s7R"></g>${RAIL}`);
  const C=q("#s7C"), ord=["Vacys","Deksnys","Thūlė","Simonas","Modė","Kvedaravičius"], A={}; ord.forEach((p,k)=>{ A[p]=mk(p,C,540+k*92,928,1.25) });
  const Si=A["Simonas"], Mo=A["Modė"], G=mk(GHOST,C,1010,700,1.05), red=mk("red",q("#s7R"),250,800,2.3,{html:RED(),key:"red"}); mouth(Si,"sad"); Si.mute=true; setPos(Si,Si.x,Si.y+6,1.12);
  red.inn.querySelector(".rp").setAttribute("transform","translate(3.2 .6)"); const mur=S.murmur();
  await T(.6); S.pop(); const pz=await popIn(`${panel(460,96)}${tx("⏸ PERTRAUKA",52,"#F7C948",18,"bf")}`,540,206);
  await T(1.6); bg(fl(Si,"…",-40,1300,"n",60));
  await T(2.3); S.pop(); const ls=await popIn(`${panel(900,310)}<text class="bf" x="-410" y="-82" font-size="58" fill="#F7C948">Priežastys:</text>
<text id="s7a" x="-410" y="2" font-size="42" fill="#fff" opacity="0">1. „Storo raudonojo“ įspėjimas Simui.</text><text id="s7b" x="-410" y="88" font-size="42" fill="#fff" opacity="0">2. Baimė vėl laukti Uberio.</text>`,540,470);
  await T(3.6); S.ding(); q("#s7a").setAttribute("opacity",1); anim(q("#s7a"),"kpk");
  await T(4.6); bg(say(Si,"Aš einu.",1100)); await wait(700); bg(walk(Si,1260,934,2300));
  await T(7); S.ding(); q("#s7b").setAttribute("opacity",1); anim(q("#s7b"),"kpk");
  await T(7.8); bg(say(A["Kvedaravičius"],"Uberio lauksim iki ryto!",1500)); ["Kvedaravičius","Thūlė","Deksnys","Vacys"].forEach((p,k)=>bg(wait(500+k*330).then(()=>walk(A[p],1270,928,1900+k*120))));
  await T(10.2); await floatTo(G,930,690,700); await T(11.2); bg(say(Mo,"Aš lieku!",1400)); anim(Mo.w,"kpk"); bg(floatTo(G,Mo.x+86,700,800)); await T(12.4); bg(say(G,"Aš irgi. Čia įdomiau, uuuu…",1100));
  /* staigus perėjimas: vienas iš lietuvių liko stovėti */
  await T(13.5); scn++; S.cut(); S.whoosh(1); S.boom(.8); bg(flash(.95,30,320)); bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML=""; LA.length=0;
  stage.innerHTML=`${standHtml({nobanner:1})}<rect width="1080" height="1350" fill="#0b0614" opacity=".62"/><g transform="translate(540 790)"><circle r="330" fill="#ffd43b" opacity=".16"/><g class="rays">${rays(16,170,1000,"#ffd43b",.17,56)}</g><circle r="230" fill="#ffe066" opacity=".2"/></g><g id="sL"></g>`;
  const hero=mk("Modė",q("#sL"),540,820,3); S.pad([60,64,67,72],3.2,.035); S.timp(); bg(music(120,1,drums));
  await T(14.2); S.boom(.7); bg(shake(260,14)); await slam(tx("MODĖ –",132,"#F7C948"),540,262);
  await T(14.8); S.tom(0,.7); await slam(tx("PASKUTINIS",106,"#fff"),540,376);
  await T(15.3); S.tom(0,.7); S.crash(); await slam(tx("MOHIKANAS",106,"#fff"),540,486); fxBurst(540,560,"✨",10);
  /* greitas montažas: geriausias vakarėlis su ultromis */
  const BG=()=>`${standHtml({nobanner:1})}<rect width="1080" height="1350" fill="#0b0614" opacity=".42"/>`;
  await T(16.2); scn++; S.cut(); const crowd=S.crowd(.3); bg(music(140,12,chantSong));
  let L=await shot(`${BG()}<g id="swG"><path d="M300 824 Q430 760 540 830 Q650 760 780 824" fill="none" stroke="#e03131" stroke-width="30" stroke-linecap="round"/><g id="sL"></g></g>`); chip(1,"APSIKABINIMAS SU ULTROMIS");
  let fa=mk("f",L,318,790,2.4,{html:fan(4,{legs:1}),key:"fan"}), mo=mk("Modė",L,540,790,2.4), fb=mk("f",L,762,790,2.4,{html:fan(9,{legs:1}),key:"fan"}); scarf(mo);
  loop(()=>bg(floaty(R(200,880),R(430,560),rnd(["♪ SCHALALA ♪","♫ OHOHOOO ♫","♪ KÖLLE ♪","♬"]),-90,900,"n",46)),520,760);
  bg(tw(5100,(e,p)=>q("#swG").setAttribute("transform",`rotate(${(Math.sin(p*5100/470)*5).toFixed(2)} 540 1040)`),E.lin));
  await T(17.6); bg(say(fa,"Du bist einer von uns!",1900,"de")); await T(19.6); bg(say(mo,"Schalala! Ir aš taip manau.",1600));
  await T(21.4); L=await shot(`${BG()}<g id="sL"></g>`); chip(2,"VOKIŠKOS DAINOS"); mo=mk("Modė",L,540,850,3.9); scarf(mo);
  const cnt=put(`${panel(700,110)}<text x="-322" y="16" font-size="36" fill="#fff">Išmoktos vokiškos dainos:</text><text id="s7n" class="bf num" x="322" y="24" text-anchor="end" font-size="76" fill="#F7C948">0</text>`,540,320);
  loop(()=>{ mouth(mo,mo._s?null:"sing"); mo._s=!mo._s },240); loop(()=>bg(floaty(540+R(-60,60),640,rnd(["♪","♫","EFFZEH!","♬","KÖLLE!","♪ LA LA ♪"]),-170,1000,"n",50)),300,460);
  for(let k=1;k<=3;k++){ await T(21.4+k*1.25); q("#s7n").textContent=k; anim(q("#s7n"),"kpk"); S.ding(); fxBurst(850,320,"🎵",3) }
  await T(26.2); L=await shot(`${BG()}<g id="sL"></g>`); chip(3,"TRIBŪNŲ PASISTUMDYMAI");
  const fs=[150,350,730,930].map((x,k)=>mk("f",L,x,800,2,{html:fan(k*5+2,{legs:1,arms:k%2}),key:"fan"})); mo=mk("Modė",L,540,800,2); scarf(mo); mouth(mo,"sing");
  bg(tw(5000,(e,p)=>{ const ph=p*5000/1300*2*Math.PI; setPos(mo,540+110*Math.sin(ph),800-Math.abs(Math.sin(ph*2))*26); rock(mo,Math.sin(ph)*16,0) },E.lin));
  loop(()=>{ const right=Math.sin((vt-sc0-26200)/1300*2*Math.PI)>0, f=right?fs[2]:fs[1], g=right?fs[3]:fs[0]; S.tom(0,.7); bg(shake(180,9)); bg(floaty(right?700:380,640,rnd(["BUM!","STUMT!","OI!","OPA!"]),-90,600,"",58));
    [f,g].forEach((a,k)=>bg(wait(k*80).then(()=>tw(420,(e,p)=>rock(a,Math.sin(p*Math.PI)*(right?14:-14)/(k+1),0),E.lin)))) },650);
  await T(31.2); L=await shot(`${BG()}<g id="sC"></g><g id="sL"></g>`); const ch4=chip(4,"KRIKŠTAS SKRAIDANČIU ALUMI"); mo=mk("Modė",L,540,820,2.7); scarf(mo); const cupL=q("#sC");
  const cupFly=(layer,toMo)=>{ const g=document.createElementNS(NS,"g"), left=Math.random()<.5, x0=left?-80:1160, x1=toMo?540:(left?1160:-80), y0=R(700,1000), top=R(260,420); g.innerHTML=CUPB; layer.appendChild(g);
    return tw(toMo?900:R(1100,1500),(e,p)=>{ const x=x0+(x1-x0)*p, y=toMo?(y0+(660-y0)*p-Math.sin(p*Math.PI)*380):(y0-Math.sin(p*Math.PI)*(y0-top)); g.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(p*(left?540:-540)).toFixed(0)}) scale(2.3)`);
      if(Math.random()<.25) bg(floaty(x,y,"💧",70,420,"n",30)) },E.lin).then(()=>g.remove(),e=>{ g.remove(); throw e }) };
  loop(()=>bg(cupFly(cupL)),300,520);
  await T(32); await cupFly(L,true); S.splash(); bg(shake(300,14)); wet(mo); happyEyes(mo); fxBurst(540,640,"🍺",9); fxBurst(540,700,"💦",8); bg(floaty(540,520,"PLIŪPT!",-110,1300,"",96)); anim(mo.w,"kpk");
  await T(33.6); bg(say(mo,"Pakrikštytas!",1600)); loop(()=>anim(mo.w,"kpk"),900);
  await T(34.4); S.ding(); fxBurst(300,160,"✔️",4);
  /* naktinis metro: šlapias nuo alaus, bet laimingas */
  await T(36.5); await tw(220,e=>fade.setAttribute("opacity",e.toFixed(2)),E.lin); scn++; S.cut(); bubL.innerHTML=""; haL.innerHTML=""; topL.innerHTML=""; LA.length=0; stage.removeAttribute("transform");
  const win=(x,k)=>`<clipPath id="s7w${k}"><rect x="${x}" y="290" width="300" height="330" rx="26"/></clipPath><rect x="${x}" y="290" width="300" height="330" rx="26" fill="#0b1030"/><g clip-path="url(#s7w${k})"><g class="strk" style="animation-duration:${.34+k*.05}s">${[0,1,2,3].map(i=>`<rect x="${x-100+i*300}" y="${350+((i+k)%3)*80}" width="170" height="10" rx="5" fill="#ffe59a" opacity=".85"/><rect x="${x+40+i*300}" y="${420+((i+k)%2)*120}" width="90" height="6" rx="3" fill="#fff" opacity=".5"/>`).join("")}</g></g><rect x="${x}" y="290" width="300" height="330" rx="26" fill="none" stroke="#868e96" stroke-width="9"/>`;
  stage.innerHTML=`<g id="s7M"><rect x="-20" y="-20" width="1120" height="1390" fill="#dfe3ea"/><rect x="-20" y="96" width="1120" height="132" fill="#1c5fd6"/><path d="M90 186 H990" stroke="#fff" stroke-width="6"/>${[90,270,450,630,810,990].map((x,i)=>`<circle cx="${x}" cy="186" r="${i===5?16:11}" fill="${i===5?"#F7C948":"#fff"}" stroke="#1c5fd6" stroke-width="4"/>`).join("")}
<text x="90" y="150" font-size="30" fill="#fff">U-Bahn · Stadionas</text><text x="990" y="150" text-anchor="end" font-size="30" fill="#F7C948">→ Viešbutis</text>
${win(50,0)}${win(390,1)}${win(730,2)}<path d="M-20 258 H1100" stroke="#adb5bd" stroke-width="14"/>${[150,370,710,930].map((x,k)=>`<g transform="translate(${x} 258)"><g class="sway" style="animation-delay:${-k*.3}s"><path d="M0 0 V66" stroke="#868e96" stroke-width="8"/><rect x="-24" y="66" width="48" height="46" rx="14" fill="none" stroke="#f1f3f5" stroke-width="10"/></g></g>`).join("")}
<rect x="-20" y="640" width="1120" height="380" fill="#c9ced8"/><rect x="60" y="690" width="960" height="210" rx="26" fill="#1c5fd6" stroke="#123f96" stroke-width="6"/>${[140,300,460,620,780,940].map(x=>`<path d="M${x} 712 V880" stroke="#3b7be6" stroke-width="10" opacity=".5"/>`).join("")}
<rect x="-20" y="1012" width="1120" height="360" fill="#6c7280"/><ellipse cx="560" cy="1056" rx="190" ry="24" fill="#f2b632" opacity=".85"/><ellipse cx="500" cy="1050" rx="60" ry="6" fill="#fff" opacity=".5"/><g id="sL"></g>
<rect x="36" y="884" width="1008" height="74" rx="20" fill="#1a54c4" stroke="#123f96" stroke-width="6"/></g>`;
  L=q("#sL"); mo=mk("Modė",L,540,784,2.3); scarf(mo); wet(mo); happyEyes(mo); const G2=mk(GHOST,L,846,760,1.75); fade.setAttribute("opacity",0); bg(flash(.25,10,300));
  const train=S.train(); loop(()=>S.clack(),900); bg(music(96,5,(i,t,n)=>{ if(i%2===0){ const m=METRO_A[(i/2+(n%2)*8)%16]; if(m!=null) S.pluck(t,m,.24,.11) } if(i===0) S.pluck(t,45,.5,.12); if(i===8) S.pluck(t,40,.5,.12) }));
  bg(tw(13400,(e,p)=>q("#s7M").setAttribute("transform",`translate(${(Math.sin(p*90)*2).toFixed(1)} ${(Math.sin(p*141)*3).toFixed(1)})`),E.lin));
  loop(()=>bg(fl(mo,rnd(["♪ schalala…","♫","♪ effzeh…","♬"]),-90,1300,"n",42)),1500,2100); loop(()=>bg(floaty(540+R(-110,110),930,"💧",110,700,"n",30)),500,800);
  await T(38.6); bg(say(mo,"Geriausias vakaras!",1700)); await T(41); bg(say(G2,"Viską mačiau. Bet nutylėsiu, uuuu…",2300));
  /* ...bet tuos nuotykius spauda nutyli */
  await T(44.4); S.whoosh(1); const np=put(`<rect x="-400" y="-300" width="800" height="600" fill="#f4f1e6" stroke="#1f2328" stroke-width="6"/><text class="bf" y="-196" text-anchor="middle" font-size="100" fill="#1f2328">SPAUDA</text><path d="M-360 -166 H360 M-360 -156 H360" stroke="#1f2328" stroke-width="3"/>
<text y="-124" text-anchor="middle" font-size="24" fill="#495057">Miunchenas · naktinė laida · kaina: neįkainojama</text><text class="bf" y="-58" text-anchor="middle" font-size="46" fill="#1f2328">MODĖS NUOTYKIAI METRO:</text>
${[[-30,700],[26,640],[82,690],[138,560],[194,620],[250,380]].map(([y,w])=>`<rect x="-350" y="${y}" width="${w}" height="34" fill="#111"/>`).join("")}
<g transform="translate(170 196) rotate(-12)"><rect x="-190" y="-52" width="380" height="104" rx="12" fill="#f4f1e6" stroke="#e03131" stroke-width="8"/><text class="bf" y="22" text-anchor="middle" font-size="64" fill="#e03131">NUTYLIMA</text></g>`,540,600);
  await tw(800,e=>{ np.firstChild.setAttribute("transform",`rotate(${(720*(1-e)-5).toFixed(1)}) scale(${(.08+.92*e).toFixed(3)})`) },E.out); S.boom(.5); S.ding(); bg(shake(200,8));
  await T(47.6); bg(haha(250,1040,"he he he…")); await T(50) }

/* ---------- pabaigos kortelė ---------- */
function endCard(){ playing=false; ended=true; clearStage(); stage.innerHTML=`<rect width="${W}" height="${H}" fill="#0E1430"/>`; cap(""); S.tada(); setTimeout(()=>S.run(false),1600);
  cover.innerHTML=`<div class="kc-k">3 DIENOS PABAIGA</div><div class="kc-t sm">Modė – paskutinis mohikanas 🍺</div>
<div class="kc-list"><span>🏎️ iki 100 000 000 €</span><span>🚕 Uberis: 35 min vietoj 5</span><span>🚫 1 ultrų banas</span><span>🌬️ 1 uraganas</span><span>🎟️ 6 bilietai Kelno sektoriuje</span><span>🐐 daug paglostytų lipdukų</span><span>😤 1 sudrausminimas</span><span>🍺 1 alaus krikštas</span><span>👻 1 dvasia</span></div>
<div class="kc-s">Tolesnius nuotykius spauda nutyli. 🤫</div>
<button type="button" class="kc-play" data-go="1">🔁 Žiūrėti dar kartą</button>`;
  cover.hidden=false; lastSec=-1; clock(); ui(); svg.classList.add("kp") }

/* ---------- eiga ---------- */
const RUN=[sIntro,s1,s2,s3,s4,s5,s6,s7];
async function main(from){ bg(laughLoop()); try{
    for(let i=from;i<NSC;i++){ sc=i; sc0=vt; $("k3Sc").textContent=SC[i].k.toUpperCase(); ui(); cap(""); bg(voLoop(i)); await RUN[i](); await T(SC[i].t1-SC[i].t0) }
    endCard();
  }catch(e){ if(e!==CANCEL) console.error(e) } }
function go(i){ cancel(); S.init(); started=true; ended=false; cover.hidden=true; fade.setAttribute("opacity",0); flashEl.setAttribute("opacity",0); playing=true; lastSec=-1; ui(); kick(); main(i) }
function ui(){ $("k3Play").textContent=!started||ended?"▶ Paleisti":playing?"⏸ Pauzė":"▶ Tęsti"; $("k3Snd").textContent=S.on()?"🔊 Garsas":"🔇 Be garso";
  $("k3Chips").querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-current",started&&!ended&&i===sc?"true":"false")) }

/* ---------- valdymas ir bakstelėjimai ---------- */
$("k3Chips").innerHTML=SC.map((s,i)=>`<button type="button" class="ghost" data-i="${i}" title="${esc(s.n)}" aria-label="${esc(s.k+": "+s.n)}">${i?i:"Įž."}</button>`).join("");
$("k3Chips").addEventListener("click",e=>{ const b=e.target.closest("button"); if(b) go(+b.dataset.i) });
svg.addEventListener("click",e=>{ const g=e.target.closest(".ka"); if(!g) return; const a=g._a, key=g.dataset.p, [x,top,w]=sxy(a?a.anc:g); if(a) anim(a.w,"kpk");
  const b=bubble(x,top-(a?w*.42:8),rnd(LINES[key]||LINES.fan),key===GHOST?"g":LINES[key]&&CREW.includes(key)?"":"de"); setTimeout(()=>b.remove(),1500) });
cover.addEventListener("click",e=>{ const b=e.target.closest("[data-go]"); if(!b) return; if(b.dataset.snd!=null) S.set(b.dataset.snd==="1"); go(0) });
$("k3Play").onclick=()=>{ if(!started||ended) return go(0); playing=!playing; ui(); kick() };
$("k3Next").onclick=()=>{ if(!started||ended) return go(0); if(sc>=NSC-1){ cancel(); clearStage(); endCard(); return } go(sc+1) };
$("k3Restart").onclick=()=>go(0);
$("k3Snd").onclick=()=>{ S.set(!S.on()); ui() };

/* ---------- dydis ir matomumas ---------- */
function size(){ const w=box.clientWidth; if(w) box.style.setProperty("--u",(w/W)+"px") }
size(); if("ResizeObserver" in window) new ResizeObserver(size).observe(box); else addEventListener("resize",size);
let inView=true; const vis=()=>{ visible=inView&&!document.hidden; kick() };
if("IntersectionObserver" in window) new IntersectionObserver(es=>es.forEach(en=>{ inView=en.isIntersecting; vis() }),{threshold:.05}).observe(box);
document.addEventListener("visibilitychange",vis);
stage.innerHTML=`<rect width="${W}" height="${H}" fill="#0E1430"/>`; clock(); ui();
window.kinas3={go,time:filmT,peak:()=>S.peak(),snd:()=>S.state(),state:()=>({sc,playing,ended,started,tweens:tweens.size})};

})();
