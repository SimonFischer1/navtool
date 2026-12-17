(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TOOLS=[
 {id:"simulator",name:"SIMULATOR",path:"/simulator/",d:"Steuern üben: Ruder, Kompass, Telegraf",full:true,isNew:true,note:"Komplett offline (am besten im Querformat)",kw:"simulator steuern ruder rudern telegraf kreiselkompass üben handrad rate of turn training"},
 {id:"map",name:"MAP",path:"/map/",d:"Karte, Routing & Seezeichen",full:false,note:"Besuchte Kartenausschnitte offline; Suche und neue Kacheln brauchen Internet",kw:"karte routing seekarte position tonnen osm"},
 {id:"sailingapp",name:"SEGELN",path:"/sailingapp/",d:"Routen, Logbuch, Ankerwache & Crew",full:false,isNew:true,note:"Routen, Logbuch, Checklisten und Excel-Sicherung offline; neue Kartenkacheln brauchen Internet",kw:"segeln sailing routenplanung route tour logbuch anker ankerwache crew checkliste proviant wartung excel reise bordapotheke"},
 {id:"navtext",name:"NAVTEXT",path:"/navtext/",d:"Furuno NX-700 Simulator & Stationen",full:true,note:"Komplett offline",kw:"navtex nx-700 simulator stationen meldungen funk warnung furuno"},
 {id:"inmarsat",name:"INMARSAT-C",path:"/inmarsat/",d:"Furuno FELCOM 15 Simulator",full:true,note:"Komplett offline",kw:"inmarsat felcom furuno satellit seenotruf telex simulator"},
 {id:"radar",name:"RADAR",path:"/radar/",d:"Furuno FAR-2228 NXT BB Simulator mit AIS",full:true,isNew:true,note:"Komplett offline",kw:"radar ppi ais cpa tcpa ebl vrm parallel index furuno far ziele tonnen"},
 {id:"colreg",name:"COLREG",path:"/colreg/",d:"KVR, Schallsignale, Lichter, Tonnen",full:true,note:"Regeln, Signale und Situationsgrafiken offline",kw:"kvr regeln schallsignal signale lichter tonnen iala ausweichen kreuzen überholen"},
 {id:"weather",name:"WEATHER",path:"/weather/",d:"Wolkenatlas, Radar, Wind, Isobaren",full:false,note:"Wolkenatlas mit Bildern offline; Radar, Wind und Isobaren brauchen Internet",kw:"wetter wolken cumulus cirrus wind radar isobaren luftdruck fronten strömung"},
 {id:"quiz",name:"QUIZ",path:"/quiz/",d:"Karteikarten & Zufallsfragen",full:true,isNew:true,note:"Komplett offline",kw:"quiz lernen karteikarten fragen prüfung üben test"},
 {id:"calc",name:"CALC",path:"/calc/",d:"Navigation, Kompassfehler & Schiffstheorie",full:true,note:"Komplett offline",kw:"rechner rechenblatt navigation schiffstheorie kompass deviation schwerpunkt stabilität gyro"}];
const COL={radar:"#30b350",sailingapp:"#7cf2b6",inmarsat:"#e8476a",simulator:"#ff9f0a",map:"#26d57e",navtext:"#9b59d6",colreg:"#877d97",weather:"#ff5a4f",calc:"#0a84ff",quiz:"#7cf2b6"};
const DN={simulator:"Steering",map:"Karte & Route",sailingapp:"Segeln",navtext:"NAVTEX",inmarsat:"Inmarsat-C",radar:"Radar",colreg:"COLREG",weather:"Wetter",calc:"Rechner",quiz:"Quiz"};
const CATS=[{t:{de:"Navigation",en:"Navigation",fil:"Nabigasyon"},ids:["map","sailingapp"]},{t:{de:"Kalkulation",en:"Calculation",fil:"Kalkulasyon"},ids:["calc"]},{t:{de:"Simulatoren",en:"Simulators",fil:"Mga Simulator"},ids:["simulator","radar","navtext","inmarsat"]},{t:{de:"Wetter",en:"Weather",fil:"Panahon"},ids:["weather"]},{t:{de:"Regeln & Seemannschaft",en:"Rules & seamanship",fil:"Mga Alituntunin"},ids:["colreg","quiz"]}];
const TOPICS=[["Routenplanung & Reise","sailingapp","","route reise tour planen wegpunkt segeln"],["Logbuch","sailingapp","","logbuch position eintragen track"],["Ankerwache","sailingapp","","anker ankeralarm ankerwache alarm"],["Kompassfehler / Gyro Error","calc","gyro","kompasserror kompassfehler gyro kreiselfehler azimut sonne deviation missweisung"],["Backbord- und Steuerbordtonnen","colreg","buoys","backbord steuerbord tonne tonnen kardinal iala seezeichen"],["Lichterführung","colreg","lights","lichter positionslichter topplicht seitenlicht"],["Schallsignale","colreg","sounds","schallsignale nebelsignal nebelhorn"],["Was muss ich jetzt tun?","colreg","scenarios","ausweichen kreuzen überholen gegenkurs nebel situation"],["Knoten","colreg","knots","knoten palstek webleinenstek achtknoten"],["Wolken (Kumulus, Cirrus …)","weather","cloudPanel","wolken kumulus cumulus cirrus stratus wolkenatlas"],["Strömungen (Karibikstrom …)","weather","currentPanel","strömung karibikstrom golfstrom humboldt"],["Windberechnung","weather","wind","wind wahrer wind scheinbarer wind beaufort"],["Luftdruck & Isobaren","weather","pressure","luftdruck isobaren hoch tief"],["Karte & Route","map","","karte route routing"],["NAVTEXT Stationen","navtext","","navtex station"],["Simulator: Steuern üben","simulator","","simulator ruder telegraf steuern"]];
const L=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(_){return null}},S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const by=id=>TOOLS.find(t=>t.id===id);
let ready=false,busy=false,cfg=L("nt-cfg"),view="home";const BUILD="2026-12-v22";
const offOn=t=>!cfg||!cfg.app||!cfg.app.offline||cfg.app.offline[t.id]!==false;
const mst=id=>{const m=cfg&&cfg.modules&&cfg.modules.find(x=>x.id===id);return !m?"aktiv":!m.enabled?"aus":m.status};
const user=()=>{const u=window.NT&&NT.user&&NT.user();return u?((u.user_metadata&&u.user_metadata.name)||String(u.email||"").split("@")[0]):null};
const TT=o=>(window.NT&&NT.T)?NT.T(o):o.de,esc=x=>String(x==null?"":x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}

/* ---------- Symbole ---------- */
const SV=(p,c)=>`<svg viewBox="0 0 24 24" class="${c||""}" aria-hidden="true">${p}</svg>`;
const P={heart:'<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/>',
 pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
 auto:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
 dl:'<path d="M12 4v11M7.500 10.500L12 15l4.500-4.500M5 20h14"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.200"/>',
 ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16 9.500"/>'};

/* ---------- Titelbilder (eigene Illustrationen, alles offline) ---------- */
let AU=0;
function ticks(n,r1,r2,cx,cy){let s="";for(let i=0;i<n;i++){const a=i*2*Math.PI/n,l=i%9===0?r1-8:r1;s+=`M${(cx+Math.sin(a)*r2).toFixed(1)} ${(cy-Math.cos(a)*r2).toFixed(1)}L${(cx+Math.sin(a)*l).toFixed(1)} ${(cy-Math.cos(a)*l).toFixed(1)}`}return s}
const ART={
 map:u=>`<defs><linearGradient id="${u}" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#3b86e0"/><stop offset="1" stop-color="#0a2a66"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><path d="M0 60H300M0 120H300M0 180H300M0 240H300M0 300H300M60 0V380M120 0V380M180 0V380M240 0V380" stroke="#fff" stroke-opacity=".12"/><path d="M-10 255c40-30 70-10 110-40s60-70 120-60 70 40 100 20V380H-10z" fill="#1c5db4" opacity=".6"/><path d="M-10 300c50-20 90 0 130-25s90-30 190-5V380H-10z" fill="#0f3f86" opacity=".7"/><path d="M40 300C90 240 120 270 160 210S230 140 262 100" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="1 10" stroke-linecap="round"/><circle cx="262" cy="100" r="15" fill="#fff"/><circle cx="262" cy="100" r="5.5" fill="#2f7bd9"/><circle cx="40" cy="300" r="8" fill="#fff" opacity=".9"/>`,
 sailingapp:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3f94"/><stop offset=".5" stop-color="#9a5aa0"/><stop offset=".66" stop-color="#f3a27a"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27508f"/><stop offset="1" stop-color="#071a3d"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><circle cx="150" cy="238" r="46" fill="#ffe0b8" opacity=".95"/><rect y="244" width="300" height="140" fill="url(#${u}s)"/><path d="M104 244h92" stroke="#ffd9b0" stroke-width="3" opacity=".6"/><path d="M118 252h64M128 262h44" stroke="#ffd9b0" stroke-width="2.5" opacity=".4" stroke-linecap="round"/><path d="M150 150v90" stroke="#fff" stroke-width="3"/><path d="M154 156c24 22 34 50 34 76h-34z" fill="#fff"/><path d="M146 168c-16 20-24 40-24 64h24z" fill="#fff" opacity=".85"/><path d="M110 240h82l-12 18h-58z" fill="#0b1f4a"/><path d="M0 300q37-12 75 0t75 0 75 0 75 0V380H0z" fill="#0a2759" opacity=".8"/>`,
 navtext:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b7aa8"/><stop offset="1" stop-color="#06203d"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><g fill="none" stroke="#bff0ff"><circle cx="150" cy="170" r="40" stroke-opacity=".7" stroke-width="2.5"/><circle cx="150" cy="170" r="75" stroke-opacity=".45" stroke-width="2.5"/><circle cx="150" cy="170" r="112" stroke-opacity=".28" stroke-width="2.5"/><circle cx="150" cy="170" r="150" stroke-opacity=".16" stroke-width="2.5"/></g><path d="M150 170L120 330M150 170l30 160M132 250h36M126 290h48" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="150" cy="170" r="8" fill="#fff"/><path d="M0 330q37-12 75 0t75 0 75 0 75 0V380H0z" fill="#04152e"/>`,
 inmarsat:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02081f"/><stop offset="1" stop-color="#0b2a66"/></linearGradient><radialGradient id="${u}e" cx=".5" cy=".12" r=".9"><stop offset="0" stop-color="#58a6ff"/><stop offset=".5" stop-color="#1c5db4"/><stop offset="1" stop-color="#0a2a66"/></radialGradient></defs><rect width="300" height="380" fill="url(#${u})"/><g fill="#fff"><circle cx="40" cy="50" r="1.5"/><circle cx="90" cy="110" r="1"/><circle cx="250" cy="60" r="1.5"/><circle cx="210" cy="140" r="1"/><circle cx="60" cy="200" r="1"/><circle cx="270" cy="210" r="1.2"/><circle cx="130" cy="40" r="1"/></g><circle cx="150" cy="560" r="290" fill="url(#${u}e)"/><g transform="rotate(-24 150 130)"><rect x="132" y="112" width="36" height="36" rx="6" fill="#e9eef8"/><rect x="62" y="119" width="62" height="22" rx="3" fill="#4c87e6"/><rect x="176" y="119" width="62" height="22" rx="3" fill="#4c87e6"/></g><g fill="none" stroke="#9fd0ff" stroke-width="3" stroke-linecap="round"><path d="M132 176q18 14 36 0" stroke-opacity=".9"/><path d="M118 192q32 26 64 0" stroke-opacity=".6"/><path d="M104 208q46 38 92 0" stroke-opacity=".35"/></g>`,
 radar:u=>`<defs><radialGradient id="${u}" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#0f3b4a"/><stop offset="1" stop-color="#031018"/></radialGradient><linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5ee6a8" stop-opacity="0"/><stop offset="1" stop-color="#5ee6a8" stop-opacity=".55"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><g fill="none" stroke="#5ee6a8" stroke-opacity=".38"><circle cx="150" cy="190" r="48"/><circle cx="150" cy="190" r="96"/><circle cx="150" cy="190" r="144"/><path d="M150 40V340M0 190H300"/></g><path d="M150 190L150 46A144 144 0 0 1 252 88z" fill="url(#${u}w)"/><path d="M150 190V46" stroke="#9bffd2" stroke-width="2.5"/><g fill="#9bffd2"><circle cx="205" cy="120" r="5"/><circle cx="104" cy="236" r="4"/><circle cx="196" cy="262" r="3.5"/></g>`,
 colreg:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2260"/><stop offset="1" stop-color="#020a22"/></linearGradient><radialGradient id="${u}r"><stop offset="0" stop-color="#ff5d5d"/><stop offset=".25" stop-color="#ff4040" stop-opacity=".6"/><stop offset="1" stop-color="#ff4040" stop-opacity="0"/></radialGradient><radialGradient id="${u}g"><stop offset="0" stop-color="#4dffa0"/><stop offset=".25" stop-color="#25e07f" stop-opacity=".6"/><stop offset="1" stop-color="#25e07f" stop-opacity="0"/></radialGradient><radialGradient id="${u}w"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="300" height="380" fill="url(#${u})"/><circle cx="104" cy="250" r="60" fill="url(#${u}r)"/><circle cx="196" cy="250" r="60" fill="url(#${u}g)"/><circle cx="150" cy="190" r="54" fill="url(#${u}w)"/><path d="M104 252h92l-14 36H118z" fill="#050f2c"/><path d="M146 190h8v62h-8z" fill="#050f2c"/><circle cx="104" cy="250" r="6" fill="#ff7a7a"/><circle cx="196" cy="250" r="6" fill="#7dffb8"/><circle cx="150" cy="190" r="5" fill="#fff"/><path d="M0 300q37-10 75 0t75 0 75 0 75 0V380H0z" fill="#030d28"/>`,
 quiz:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f6cf0"/><stop offset="1" stop-color="#1b2a78"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><rect x="62" y="82" width="170" height="220" rx="26" fill="#fff" opacity=".14" transform="rotate(-10 150 190)"/><rect x="72" y="76" width="170" height="220" rx="26" fill="#fff" opacity=".22" transform="rotate(6 150 190)"/><rect x="66" y="70" width="170" height="220" rx="26" fill="#fff"/><text x="151" y="228" text-anchor="middle" font-family="-apple-system,Helvetica,Arial" font-weight="800" font-size="150" fill="#2c3fb0">?</text>`,
 calc:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a74d4"/><stop offset="1" stop-color="#0b2a5e"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><circle cx="150" cy="190" r="118" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><circle cx="150" cy="190" r="86" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".3"/><path d="${ticks(72,112,118,150,190)}" stroke="#fff" stroke-opacity=".85" stroke-width="2" fill="none"/><path d="M150 108l14 82h-28z" fill="#fff"/><path d="M150 272l-14-82h28z" fill="#fff" opacity=".35"/><circle cx="150" cy="190" r="7" fill="#0b2a5e" stroke="#fff" stroke-width="3"/><text x="150" y="82" text-anchor="middle" font-family="-apple-system,Helvetica,Arial" font-weight="800" font-size="20" fill="#fff">N</text>`,
 simulator:u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fa3b8"/><stop offset="1" stop-color="#0a2c5e"/></linearGradient></defs><rect width="300" height="380" fill="url(#${u})"/><g fill="none" stroke="#fff" stroke-linecap="round"><circle cx="150" cy="190" r="86" stroke-width="16" stroke-opacity=".95"/><circle cx="150" cy="190" r="26" stroke-width="12"/><path d="M150 164V74M150 216v90M124 190H34M176 190h90M132 172L68 108M168 208l64 64M168 172l64-64M132 208l-64 64" stroke-width="9"/></g><path d="M0 330q37-12 75 0t75 0 75 0 75 0V380H0z" fill="#051a3d" opacity=".7"/>`};
function art(id){if(id==="weather")return`<img src="/pic/weather/cumulus2.jpeg" alt="" loading="lazy" decoding="async">`;const u="a"+(++AU),f=ART[id]||ART.map;return`<svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f(u)}</svg>`}

/* ---------- Texte ---------- */
const DESC={
 map:"Seekarte mit Routenplanung, Positionsanzeige und Seezeichen. Besuchte Kartenausschnitte stehen dir auch ohne Netz zur Verfügung. Suche und neue Kartenkacheln brauchen Internet.",
 sailingapp:"Plane Routen und Touren, führe dein Logbuch, stelle die Ankerwache ein und behalte Crew, Checklisten, Proviant und Wartung im Blick. Deine Daten kannst du als Excel sichern.",
 weather:"Der Wolkenatlas zeigt dir die Wolkenarten mit Bildern. Dazu kommen Radar, Wind und Isobaren für die Wetterlage. Radar, Wind und Isobaren brauchen Internet.",
 calc:"Das Rechenblatt für Navigation, Kompassfehler und Schiffstheorie: Besteckrechnung, Stromdreieck, Gyro Error, Variation und Deviation, Windrechner und mehr.",
 colreg:"Die Kollisionsverhütungsregeln im Überblick: Lichterführung, Schallsignale, Tonnen und Situationsgrafiken. Alles läuft komplett offline.",
 quiz:"Lerne mit Karteikarten zum Umdrehen oder starte Zufallsfragen zu allen Themen von NavTool. Alles läuft komplett offline.",
 radar:"Simulator des Furuno FAR-2228 NXT BB mit AIS. Übe den Umgang mit Zielen, EBL, VRM, CPA/TCPA und Parallel-Index.",
 navtext:"Furuno NX-700 Simulator mit Stationen und Meldungen. So übst du den Umgang mit dem NAVTEX-Empfänger.",
 inmarsat:"Furuno FELCOM 15 Simulator für Inmarsat-C. Übe Telex, Seenotruf und die Bedienung des Geräts.",
 simulator:"Steuern üben mit Ruder, Kreiselkompass, Rate of Turn und Maschinentelegraf. Am besten im Querformat."};
const STAT={aktiv:"Aktiv",aus:"Nicht verfügbar",wartung:"Wartung",planung:"In Planung",stoerung:"Störung"};
const catOf=id=>CATS.find(c=>c.ids.includes(id));
const ORDER=["map","sailingapp","weather","calc","colreg","quiz","radar","navtext","inmarsat","simulator"];

/* ---------- Favoriten (Browser-Speicher + Cookie) ---------- */
const favCookie=()=>{try{const m=document.cookie.match(/(?:^|; )nt-fav=([^;]*)/);return m?JSON.parse(decodeURIComponent(m[1])):null}catch(_){return null}};
const favs=()=>{const a=L("nt-fav");if(Array.isArray(a))return a;const c=favCookie();return Array.isArray(c)?c:[]};
const setFavs=f=>{S("nt-fav",f);try{document.cookie="nt-fav="+encodeURIComponent(JSON.stringify(f))+"; max-age=31536000; path=/; SameSite=Lax"}catch(_){}try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}};
function toggleFav(id){const f=favs(),i=f.indexOf(id);i<0?f.push(id):f.splice(i,1);setFavs(f);$$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle("on",i<0);b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")});if(view==="fav")renderFav()}

/* ---------- Karten & Zeilen ---------- */
function card(t){const st=mst(t.id),bad=st!=="aktiv",on=favs().includes(t.id),e=document.createElement("div");e.className="card"+(bad?" off":"");e.tabIndex=0;e.setAttribute("role","button");
 e.innerHTML=`<div class="art">${art(t.id)}</div>${t.isNew?'<span class="new">NEU</span>':""}<button class="heart${on?" on":""}" data-fav="${t.id}" type="button" aria-label="Favorit">${SV(P.heart)}</button><div class="info"><b>${DN[t.id]||t.name}</b><div class="sub">${SV(P.pin)}<span>${t.d}</span><em>${bad?(STAT[st]||""):t.full?"Offline":"Teils"}</em></div></div>`;
 e.querySelector(".heart").onclick=ev=>{ev.stopPropagation();toggleFav(t.id)};
 e.onclick=()=>{if(bad&&st!=="stoerung")return toast((DN[t.id]||t.name)+" ist gerade nicht verfügbar.");openDetail(t.id)};
 e.onkeydown=ev=>{if(ev.key==="Enter")e.click()};return e}
function row(t,small,go,lead){const b=document.createElement("button");b.type="button";b.className="row"+(lead?" res":"");
 b.innerHTML=`<span class="th">${art(t.id)}</span><span class="rt">${lead?`<small>${lead}</small>`:""}<b>${small[0]}</b><small>${small[1]}</small></span>${SV(P.chev,"chev")}`;b.onclick=go;return b}

/* ---------- Start ---------- */
let cat=-1,offOnly=false;
function chips(){const c=$("#chips");c.innerHTML="";[{t:{de:"Alle",en:"All",fil:"Lahat"}}].concat(CATS).forEach((x,i)=>{const b=document.createElement("button");b.type="button";b.className="chip"+(cat===i-1?" on":"");b.textContent=TT(x.t);b.onclick=()=>{cat=i-1;chips();rail(true)};c.append(b)})}
function rail(reset){const r=$("#rail");let ids=cat<0?ORDER:CATS[cat].ids;let ts=ids.map(by).filter(Boolean);if(offOnly)ts=ts.filter(t=>t.full);r.innerHTML="";ts.forEach(t=>r.append(card(t)));if(!ts.length)r.innerHTML='<p class="none" style="width:100%">Für diese Auswahl gibt es nichts.</p>';if(reset)r.scrollLeft=0}
function topics(){const b=$("#topics");b.className="rows";b.innerHTML="";TOPICS.slice(0,8).forEach(x=>{const t=by(x[1]);if(!t)return;b.append(row(t,[x[0],DN[t.id]||t.name],()=>openTool(x[1],x[2])))})}
function resume(q){const id=L("nt-last"),t=id&&by(id),b=$("#resume");b.innerHTML="";if(!t||q||mst(id)!=="aktiv")return;b.append(row(t,[DN[t.id]||t.name,t.d],()=>openTool(t.id),"Weitermachen"))}
const match=(t,q)=>(t.name+" "+(DN[t.id]||"")+" "+t.d+" "+t.kw).toLowerCase().includes(q);
function render(){const q=$("#q").value.trim().toLowerCase(),res=$("#results");
 if(q){$("#browse").hidden=true;res.hidden=false;res.className="rows";res.innerHTML="";const hits=TOOLS.filter(t=>match(t,q)),tp=TOPICS.filter(x=>(x[0]+" "+x[3]).toLowerCase().includes(q)).slice(0,6);
  hits.forEach(t=>res.append(row(t,[DN[t.id]||t.name,t.d],()=>openDetail(t.id))));tp.forEach(x=>{const t=by(x[1]);if(t)res.append(row(t,[x[0],DN[t.id]||t.name],()=>openTool(x[1],x[2])))});$("#none").hidden=hits.length>0||tp.length>0}
 else{$("#browse").hidden=false;res.hidden=true;$("#none").hidden=true;chips();rail();topics()}
 resume(q)}
function renderFav(){const f=favs(),g=$("#favgrid");g.innerHTML="";const ts=f.map(by).filter(Boolean);ts.forEach(t=>g.append(card(t)));$("#favnone").hidden=ts.length>0}
$("#q").addEventListener("input",render);
$("#q").addEventListener("keydown",e=>{if(e.key==="Enter")e.target.blur()});
$("#flt").onclick=()=>{offOnly=!offOnly;$("#flt").setAttribute("aria-pressed",offOnly);rail(true);toast(offOnly?"Nur komplett offline nutzbare Bereiche":"Alle Bereiche")};
$("#all").onclick=()=>{const r=$("#rail"),g=r.classList.toggle("grid");$("#all").textContent=g?"Weniger":"Alle ansehen";if(!g)r.scrollLeft=0};

/* ---------- Hell / Dunkel ---------- */
const mq=matchMedia("(prefers-color-scheme: dark)");
const themeMode=()=>localStorage.getItem("nt-theme")||"auto";
function applyTheme(){const m=themeMode(),d=m==="dark"||(m==="auto"&&mq.matches);document.documentElement.dataset.theme=d?"dark":"light";const tc=document.querySelector("meta[name=theme-color]");if(tc)tc.content=d?"#000000":"#ffffff";$("#theme").innerHTML=SV(d?P.moon:P.sun)}
function setTheme(m){try{localStorage.setItem("nt-theme",m)}catch(_){}applyTheme();if(view==="me")themeCard()}
$("#theme").onclick=()=>{const d=document.documentElement.dataset.theme==="dark";setTheme(d?"light":"dark")};
mq.addEventListener&&mq.addEventListener("change",()=>{if(themeMode()==="auto")applyTheme()});
function themeCard(){const m=themeMode();$("#themecard").innerHTML=`<h3>Darstellung</h3><p class="mu">Dunkel nutzt ein tiefes Schwarz. „Automatisch“ folgt deinem Gerät.</p><div class="seg">${[["light","Hell",P.sun],["dark","Dunkel",P.moon],["auto","Auto",P.auto]].map(x=>`<button type="button" data-m="${x[0]}" class="${m===x[0]?"on":""}">${SV(x[2])}${x[1]}</button>`).join("")}</div>`;$$("#themecard [data-m]").forEach(b=>b.onclick=()=>setTheme(b.dataset.m))}

/* ---------- Begrüßung, Avatar ---------- */
function hello(){const h=new Date().getHours(),G={n:{de:"Gute Nacht",en:"Good night",fil:"Magandang gabi"},m:{de:"Moin",en:"Good morning",fil:"Magandang umaga"},t:{de:"Guten Tag",en:"Good day",fil:"Magandang araw"},a:{de:"Guten Abend",en:"Good evening",fil:"Magandang gabi"}},g=TT(h<5?G.n:h<11?G.m:h<17?G.t:h<22?G.a:G.n),u=user();$("#hi").textContent=g+(u?", "+u:"")+" 👋";const av=$("#avatar");av.innerHTML=u?esc(u.trim().charAt(0).toUpperCase()):'<img src="/pic/allgemein/icon-192.png" alt="">'}
$("#avatar").onclick=()=>show("me");

/* ---------- Navigation: Tabs, Detail, Werkzeug ---------- */
const detail=$("#detail"),viewer=$("#viewer"),frame=$("#frame");
const isOpen=el=>el.classList.contains("open");
const lock=()=>document.body.classList.toggle("lock",isOpen(detail)||isOpen(viewer));
function openDetail(id,fromPop){const t=by(id);if(!t)return;const on=favs().includes(id),cs=catOf(id),st=mst(id);
 const topicsFor=TOPICS.filter(x=>x[1]===id);
 detail.innerHTML=`<div class="dwrap"><div class="dh"><div class="art">${art(id)}</div><button class="rb2 l" id="dback" type="button" aria-label="Zurück">${SV(P.back)}</button><button class="rb2 r${on?" on":""}" data-fav="${id}" type="button" aria-label="Favorit">${SV(P.heart)}</button><div class="info"><b>${DN[id]||t.name}</b><div class="sub">${SV(P.pin)}<span>${t.d}</span></div></div></div>
 <div class="dbody"><div class="dtabs"><button class="on" data-k="ov" type="button">Überblick</button><button data-k="de" type="button">Details</button></div>
 <div class="dk" id="k-ov"><div class="stats"><span class="stat"><i>${SV(P.dl)}</i>${t.full?"Komplett offline":"Teils offline"}</span><span class="stat"><i>${SV(P.tag)}</i>${cs?TT(cs.t):"NavTool"}</span><span class="stat"><i>${SV(P.ok)}</i>${t.isNew&&st==="aktiv"?"Neu":(STAT[st]||"Aktiv")}</span></div><p class="dtxt">${DESC[id]||t.d}</p></div>
 <div class="dk" id="k-de" hidden><p class="dtxt">${esc(t.note)}</p>${topicsFor.length?`<div class="tp"><h4>Direkt zu</h4>${topicsFor.map((x,i)=>`<button type="button" data-t="${i}">${esc(x[0])}</button>`).join("")}</div>`:""}</div></div>
 <div class="cta"><button class="go" id="dgo" type="button">Öffnen ${SV(P.send)}</button></div></div>`;
 $("#dback").onclick=popTop;detail.querySelector(".rb2.r").onclick=()=>toggleFav(id);
 $$("#detail .dtabs button").forEach(b=>b.onclick=()=>{$$("#detail .dtabs button").forEach(x=>x.classList.toggle("on",x===b));$("#k-ov").hidden=b.dataset.k!=="ov";$("#k-de").hidden=b.dataset.k!=="de"});
 $$("#detail .tp button").forEach(b=>b.onclick=()=>{const x=topicsFor[+b.dataset.t];openTool(x[1],x[2])});
 $("#dgo").onclick=()=>{if(id==="map"){closeAll();show("map")}else openTool(id)};
 detail.scrollTop=0;detail.classList.add("open");detail.setAttribute("aria-hidden","false");if(!fromPop)history.pushState({d:id},"","#d/"+id);lock()}
function closeDetailUI(){detail.classList.remove("open");detail.setAttribute("aria-hidden","true");lock()}
function openViewer(title,path,fromPop){$("#vtitle").textContent=title;frame.src=path;viewer.classList.add("open");viewer.setAttribute("aria-hidden","false");if(!fromPop)history.pushState({t:path},"","#t");lock()}
function closeViewerUI(){viewer.classList.remove("open");viewer.setAttribute("aria-hidden","true");lock();setTimeout(()=>{if(!isOpen(viewer))frame.src="about:blank"},520);setTimeout(()=>{hello();render();if(view==="me")acct()},60)}
function histBack(){const s=history.state;if(!s||!(s.d||s.t))return;const k=JSON.stringify(s);history.back();setTimeout(()=>{if(JSON.stringify(history.state)===k){try{history.replaceState({},"",location.pathname)}catch(_){}}},450)}
function popTop(){isOpen(viewer)?closeViewerUI():closeDetailUI();histBack()}
function closeAll(){const n=(isOpen(viewer)?1:0)+(isOpen(detail)?1:0);if(!n)return;closeViewerUI();closeDetailUI();if(history.state&&(history.state.d||history.state.t)){const k=JSON.stringify(history.state);history.go(-n);setTimeout(()=>{if(JSON.stringify(history.state)===k){try{history.replaceState({},"",location.pathname)}catch(_){}}},450)}}
addEventListener("popstate",e=>{const s=e.state||{};if(!s.t&&isOpen(viewer))closeViewerUI();if(!s.d&&!s.t&&isOpen(detail))closeDetailUI()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&(isOpen(viewer)||isOpen(detail)))popTop()});
$("#back").onclick=popTop;
function openTool(id,hash){const t=by(id);if(!t)return;S("nt-last",id);if(id==="map"&&!hash){closeAll();return show("map")}
 if(id==="simulator"&&innerWidth<600&&innerHeight>innerWidth)toast("Tipp: Für den Simulator das Gerät quer drehen");
 openViewer(DN[id]||t.name,t.path+(hash?"#"+hash:""))}
function openPage(title,path){openViewer(title,path)}
/* Wischen vom linken Rand = zurück (wie iOS) */
function swipe(layer,zone,edgeOnly){let sx=0,sy=0,dx=0,on=false,lk=null,t0=0;
 zone.addEventListener("touchstart",e=>{const t=e.touches[0];if(edgeOnly&&t.clientX>26)return;sx=t.clientX;sy=t.clientY;dx=0;on=true;lk=null;t0=Date.now()},{passive:true});
 zone.addEventListener("touchmove",e=>{if(!on)return;const t=e.touches[0],x=t.clientX-sx,y=t.clientY-sy;if(lk===null&&(Math.abs(x)>8||Math.abs(y)>8))lk=Math.abs(x)>Math.abs(y);if(!lk)return;dx=Math.max(0,x);layer.classList.add("drag");layer.style.transform="translateX("+dx+"px)"},{passive:true});
 const end=()=>{if(!on)return;on=false;if(!lk||!dx){layer.classList.remove("drag");layer.style.transform="";return}
  const fast=dx/Math.max(1,Date.now()-t0)>.55,w=innerWidth;layer.classList.remove("drag");layer.classList.add("snap");
  if(dx>w*.33||fast){layer.style.transform="translateX(100%)";setTimeout(()=>{layer.classList.add("drag");layer.classList.remove("snap");const top=layer===viewer;top?closeViewerUI():closeDetailUI();layer.style.transform="";void layer.offsetWidth;layer.classList.remove("drag");histBack()},300)}
  else{layer.style.transform="translateX(0)";setTimeout(()=>{layer.classList.remove("snap");layer.style.transform=""},420)}};
 zone.addEventListener("touchend",end);zone.addEventListener("touchcancel",end)}
swipe(viewer,viewer.querySelector(".edge"),false);swipe(detail,detail,true);

/* Tabs */
const TABT={map:"/map/"};
const tabs=()=>$$("#tabbar button").filter(b=>!b.hidden);
function pane(id){let p=document.querySelector('.pane[data-id="'+id+'"]');if(!p){p=document.createElement("div");p.className="pane";p.dataset.id=id;p.hidden=true;const f=document.createElement("iframe");f.title=DN[id]||id;f.src=TABT[id];p.append(f);document.body.append(p)}return p}
function show(v){if(isOpen(viewer)||isOpen(detail))closeAll();view=v;$$(".view").forEach(x=>x.hidden=x.id!=="v-"+v);const tp=!!TABT[v];$$(".pane").forEach(p=>p.hidden=true);if(tp){pane(v).hidden=false;S("nt-last",v)}document.body.classList.toggle("pane-open",tp);tabs().forEach(b=>b.classList.toggle("on",b.dataset.v===v));
 if(v==="fav")renderFav();if(v==="me"){acct();themeCard();info()}if(v==="home"){hello();render()}scrollTo({top:0})}
$$("#tabbar button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v===view&&!isOpen(detail)&&!isOpen(viewer))return TABT[v]?null:scrollTo({top:0,behavior:"smooth"});show(v)});

/* Konto (gemeinsame Anmeldung für ganz navtool.de) und Sprache */
function acct(){
 const box=$("#acc"),lb=$("#langcard");if(!box)return;
 const u=window.NT&&NT.user&&NT.user(),n=user();
 box.innerHTML=u?`<h3>${TT({de:"Angemeldet",en:"Signed in",fil:"Naka-sign in"})}</h3><p class="mu"><b>${esc(n)}</b><br>${esc(u.email)}</p><p class="mu">${TT({de:"Reisen, Crew, Favoriten und Kalkulationen sind auf jedem Gerät da.",en:"Trips, crew, favourites and calculations are available on every device.",fil:"Nasa bawat device ang mga biyahe, crew, paborito at kalkulasyon."})}</p><div class="acrow"><button class="bt pri" id="a-dash" type="button">Dashboard</button><button class="bt" id="a-out" type="button">${TT({de:"Abmelden",en:"Sign out",fil:"Mag-sign out"})}</button></div>`
  :`<h3>${TT({de:"Anmelden",en:"Sign in",fil:"Mag-sign in"})}</h3><p class="mu">${TT({de:"Mit deinem NavTool-Konto sind Reisen der SailingApp, Crew, Favoriten und Kalkulationen auf allen Geräten verfügbar.",en:"With your NavTool account, SailingApp trips, crew, favourites and calculations are available on all devices.",fil:"Sa iyong NavTool account, magagamit sa lahat ng device ang mga biyahe ng SailingApp, crew, paborito at kalkulasyon."})}</p><div class="acrow"><button class="bt pri" id="a-in" type="button">${TT({de:"Anmelden",en:"Sign in",fil:"Mag-sign in"})}</button><button class="bt" id="a-reg" type="button">${TT({de:"Registrieren",en:"Register",fil:"Magparehistro"})}</button></div>`;
 const g=id=>box.querySelector(id);
 if(u){g("#a-dash").onclick=()=>openPage(TT({de:"KONTO",en:"ACCOUNT",fil:"ACCOUNT"}),"/konto/");g("#a-out").onclick=()=>{try{const k=Object.keys(localStorage).find(x=>/^sb-.*-auth-token$/.test(x));const s=k&&JSON.parse(localStorage.getItem(k));if(s&&window.NT_SB)fetch(NT_SB.url+"/auth/v1/logout",{method:"POST",headers:{apikey:NT_SB.key,Authorization:"Bearer "+s.access_token}}).catch(()=>{});if(k)localStorage.removeItem(k);localStorage.removeItem("nt-admin")}catch(_){}hello();acct()}}
 else{g("#a-in").onclick=()=>openPage(TT({de:"ANMELDEN",en:"SIGN IN",fil:"MAG-SIGN IN"}),"/konto/?m=login");g("#a-reg").onclick=()=>openPage(TT({de:"REGISTRIEREN",en:"REGISTER",fil:"MAGPAREHISTRO"}),"/konto/?m=register")}
 const cur=(window.NT&&NT.lang)||"de",more=((window.NT&&NT.langs)||[]);
 lb.innerHTML=`<h3>${TT({de:"Sprache",en:"Language",fil:"Wika"})}</h3><div class="acrow" translate="no">${[["de","Deutsch"],["en","English"],["fil","Filipino"]].map(x=>`<button type="button" class="bt lg${cur===x[0]?" sel":""}" data-l="${x[0]}">${x[1]}</button>`).join("")}</div><label class="mu lsel" translate="no">${TT({de:"Weitere Sprachen",en:"More languages",fil:"Iba pang wika"})}<select id="a-more"><option value="">…</option>${more.map(m=>`<option value="${m[0]}"${cur===m[0]?" selected":""}>${m[1]}</option>`).join("")}</select></label><p class="mu">${TT({de:"Weitere Sprachen werden maschinell übersetzt und brauchen Internet. Deutsch, Englisch und Filipino laufen auch offline.",en:"Other languages are machine-translated and need internet. German, English and Filipino also work offline.",fil:"Awtomatikong isinasalin ang iba pang wika at kailangan ng internet. Gumagana rin offline ang German, English at Filipino."})}</p>`;
 lb.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{if(b.dataset.l!==cur)NT.setLang(b.dataset.l)});
 const sel=lb.querySelector("#a-more");sel.onchange=()=>{if(sel.value)NT.setLang(sel.value)};
}

/* Konfiguration aus dem Admin-Tool */
function applyCfg(){const a=cfg&&cfg.app;if(!a)return;const map={home:"home",fav:"favorites",me:"profile"};
 $$("#tabbar button").forEach(b=>{const k=map[b.dataset.v];b.hidden=k&&a.tabs&&a.tabs[k]===false});
 if(tabs().length&&!tabs().some(b=>b.dataset.v===view))view=tabs()[0].dataset.v;
 $("#ver").textContent=a.version||"2.5";$("#anote").textContent=a.note||"Keine neuen Hinweise.";render();show(view)}
fetch("/data/config.json?"+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(j=>{cfg=j;S("nt-cfg",j);applyCfg()}).catch(()=>{});
/* Offline-Status */
function net(){document.documentElement.dataset.net=navigator.onLine?"on":"off"}
addEventListener("online",net);addEventListener("offline",net);
async function count(){try{let n=0;for(const k of await caches.keys())n+=(await(await caches.open(k)).keys()).length;return n}catch(_){return 0}}
async function info(){
 const n=await count(),sw=("serviceWorker"in navigator)&&!!navigator.serviceWorker.controller,t=L("nt-updated");
 ready=n>40&&sw;net();
 const st=$("#state");st.textContent=ready?"Bereit":"Fehlt";st.className="state "+(ready?"ok":"no");
 $("#offText").textContent=ready?`${n} Dateien gespeichert – NAVTOOL läuft auch ohne Netz.`:"Lade das Offline-Paket einmal mit Internet, dann funktioniert alles auch unterwegs.";
 if(!busy){$("#bar").style.width=ready?"100%":"0%";const b=$("#prep");b.textContent=ready?"Inhalte aktualisieren":"Alle Inhalte laden"}
 $("#stamp").textContent=t?"Zuletzt aktualisiert: "+new Intl.DateTimeFormat("de-DE",{dateStyle:"medium",timeStyle:"short"}).format(new Date(t)):"";
 const ol=$("#offList");ol.innerHTML="";TOOLS.forEach(x=>{const li=document.createElement("li");li.innerHTML=`<span>${DN[x.id]||x.name}</span><em>${x.note}</em>`;ol.append(li)});
 $("#inst").hidden=standalone}
const bar=p=>{$("#bar").style.width=Math.round(p)+"%"};
async function prep(silent){
 const b=$("#prep");
 if(!navigator.onLine){$("#offText").textContent="Du bist offline. Verbinde dich mit dem Internet, um zu laden oder zu aktualisieren.";return}
 busy=true;b.disabled=true;b.textContent="Lade …";bar(2);
 try{
  const reg=await navigator.serviceWorker.register("/sw.js");await reg.update().catch(()=>{});
  const sw=(await navigator.serviceWorker.ready).active;
  /* 1) alle Dateien neu laden (Seiten, Skripte, Wolkenbilder …) */
  await new Promise(res=>{const h=e=>{const d=e.data||{};if(d.type==="progress")bar(d.done/d.total*70);if(d.type==="done"){navigator.serviceWorker.removeEventListener("message",h);res()}};
   navigator.serviceWorker.addEventListener("message",h);(navigator.serviceWorker.controller||sw).postMessage({type:"refresh"});setTimeout(res,90000)});
  /* 2) jedes Werkzeug einmal unsichtbar öffnen: Schriften, Karten-Bibliothek, COLREG-Bilder landen im Speicher */
  let i=0;
  for(const t of TOOLS.filter(offOn)){await new Promise(r=>{const f=document.createElement("iframe");f.style.cssText="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none";f.src=t.path;f.onload=()=>setTimeout(()=>{f.remove();r()},1800);setTimeout(()=>{f.remove();r()},10000);document.body.append(f)});bar(70+ ++i/TOOLS.length*30)}
  S("nt-updated",Date.now());S("nt-build",BUILD);if(silent)toast("Alle Inhalte sind jetzt offline verfügbar")
 }catch(_){$("#offText").textContent="Das hat nicht geklappt. Prüfe deine Verbindung und versuche es noch einmal."}
 busy=false;b.disabled=false;info()}
$("#prep").onclick=()=>prep(false);
$(".off").id="off";
if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").then(()=>navigator.serviceWorker.ready).then(()=>setTimeout(()=>{info();if(navigator.onLine&&L("nt-build")!==BUILD&&!busy){toast("Neue Inhalte werden geladen …");prep(true)}},2500)).catch(()=>{});

/* Start */
applyTheme();hello();net();addEventListener("online",net);addEventListener("offline",net);
const h0=location.hash.replace(/^#/,"");
if(h0){history.replaceState({},"",location.pathname);const m=h0.match(/^([dt])\/(.+)$/);const id=m?m[2]:h0;if(by(id)){if(m&&m[1]==="d")openDetail(id,false);else if(!m||m[1]==="t"){if(by(id))openTool(id)}}}
applyCfg();render();info();show(view);
})();
