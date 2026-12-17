/* NAVTOOL · Kurzer Start-Gruß
   data-mode="site": großes Logo, insgesamt max. 1,5 s
   data-mode="app" : kleines Logo (N) + großes Logo, insgesamt max. 2 s
   Läuft pro Sitzung nur einmal, Tippen überspringt. */
(function(){
var s=document.currentScript,app=s&&s.dataset.mode==='app',K=app?'nt-sp-app':'nt-sp-site';
try{if(sessionStorage.getItem(K))return;sessionStorage.setItem(K,'1')}catch(_){}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var T=rm?400:(app?2000:1500);          /* Gesamtdauer inkl. Ausblenden (ms) */
var F=rm?150:300;                        /* Dauer des Ausblendens (ms) */
var css='#ntsp{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;'
+'background:radial-gradient(circle at 50% 46%,#14231f 0,#08050c 62%);cursor:pointer;'
+'animation:spo '+F+'ms ease '+(T-F)+'ms forwards}'
+'#ntsp .st{display:grid;justify-items:center;gap:'+(app?'clamp(18px,4vmin,30px)':'0')+'}'
+'#ntsp .ic{width:min(22vmin,120px);aspect-ratio:1;border-radius:22%;display:block;'
+'box-shadow:0 0 0 1px rgba(124,242,182,.4),0 18px 60px rgba(124,242,182,.25);'
+'animation:spp .45s cubic-bezier(.2,1.4,.4,1) both}'
+'#ntsp .wm{width:min(80vw,'+(app?'460':'720')+'px);display:block;'
+'filter:drop-shadow(0 0 26px rgba(124,242,182,.32));'
+'animation:spp .5s cubic-bezier(.2,1.3,.4,1) '+(app?'.18s':'0s')+' both}'
+'@keyframes spp{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}'
+'@keyframes spo{to{opacity:0;visibility:hidden}}'
+'@media(prefers-reduced-motion:reduce){#ntsp .ic,#ntsp .wm{animation:none}}';
var d=document.createElement('div');d.id='ntsp';d.setAttribute('role','presentation');
d.innerHTML='<style>'+css+'</style><div class="st">'
+(app?'<img class="ic" src="/pic/allgemein/icon-512.png" alt="">':'')
+'<img class="wm" src="/pic/allgemein/logo.svg" alt="NavTool"></div>';
function kill(){if(d.parentNode)d.parentNode.removeChild(d)}
/* sofort einhängen (noch vor <body>), damit nichts vorher aufblitzt */
(document.body||document.documentElement).appendChild(d);
d.onclick=function(){d.style.transition='opacity .15s';d.style.opacity='0';setTimeout(kill,160)};
setTimeout(kill,T+50);
})();
