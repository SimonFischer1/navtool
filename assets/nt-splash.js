/* NAVTOOL · Start-Animation. data-mode="site" (Wortmarke groß) oder "app" (App-Icon N, dann Wortmarke) */
(function(){
var s=document.currentScript,app=s&&s.dataset.mode==='app',K=app?'nt-sp-app':'nt-sp-site';
try{if(sessionStorage.getItem(K))return;sessionStorage.setItem(K,'1')}catch(_){}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,T=rm?500:(app?2900:3300);
var css='#ntsp{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 46%,#14231f 0,#08050c 62%);display:grid;place-items:center;overflow:hidden;transition:opacity .7s ease,transform .7s cubic-bezier(.5,0,.2,1);cursor:pointer}'
+'#ntsp.out{opacity:0;transform:scale(1.18);pointer-events:none}'
+'#ntsp:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(124,242,182,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(124,242,182,.045) 1px,transparent 1px);background-size:42px 42px;-webkit-mask:radial-gradient(circle,#000 10%,transparent 70%);mask:radial-gradient(circle,#000 10%,transparent 70%);animation:spg 3s ease both}'
+'#ntsp .rd{position:absolute;width:min(92vmin,640px);aspect-ratio:1;border-radius:50%}'
+'#ntsp .sw{background:conic-gradient(from 0deg,rgba(124,242,182,0) 0 70%,rgba(124,242,182,.34) 100%);animation:sps 2.2s linear infinite,spi 1s ease both;-webkit-mask:radial-gradient(circle,transparent 0 6%,#000 7%);mask:radial-gradient(circle,transparent 0 6%,#000 7%)}'
+'#ntsp .rg{border:1.5px solid rgba(124,242,182,.55);opacity:0;animation:spr 2.6s cubic-bezier(.2,.6,.3,1) infinite}#ntsp .r2{animation-delay:.85s}#ntsp .r3{animation-delay:1.7s}'
+'#ntsp svg.cp{position:absolute;width:min(70vmin,470px);aspect-ratio:1;fill:none;stroke:#7cf2b6;stroke-width:1.2;opacity:.75;animation:spk 2.6s ease both,spi .6s ease both}'
+'#ntsp svg.cp circle{stroke-dasharray:1000;stroke-dashoffset:1000;animation:spd 1.8s .1s ease forwards}#ntsp svg.cp .tk{stroke-dasharray:6 7;stroke-dashoffset:300;animation:spd2 2.2s ease forwards}'
+'#ntsp .st{position:relative;display:grid;place-items:center;gap:22px}'
+'#ntsp .ic{position:absolute;width:min(30vmin,170px);border-radius:22%;box-shadow:0 0 0 1px rgba(124,242,182,.4),0 24px 80px rgba(124,242,182,.28);animation:spp .9s cubic-bezier(.3,1.5,.5,1) both,spo .6s 1.45s ease forwards}'
+'#ntsp .wm{position:relative;width:min(76vw,'+(app?'440':'760')+'px);animation:spw 1s '+(app?'1.5':'.55')+'s cubic-bezier(.2,.8,.2,1) both}'
+'#ntsp .wm img{width:100%;display:block;clip-path:inset(0 100% 0 0);animation:spc 1.15s '+(app?'1.55':'.6')+'s cubic-bezier(.65,0,.2,1) forwards;filter:drop-shadow(0 0 28px rgba(124,242,182,.35))}'
+'#ntsp .wm i{position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,#7cf2b6 50%,transparent 62%) 140% 0/260% 100%;-webkit-mask:url(/pic/allgemein/logo.svg) center/contain no-repeat;mask:url(/pic/allgemein/logo.svg) center/contain no-repeat;animation:spsh 1.3s '+(app?'2.2':'1.5')+'s ease forwards}'
+'#ntsp .tg{position:relative;color:#7cf2b6;font:800 clamp(10px,2.4vmin,13px)/1 system-ui,sans-serif;letter-spacing:.9em;text-transform:uppercase;opacity:0;animation:spt 1.2s '+(app?'2s':'1.8s')+' ease forwards}'
+'@keyframes spi{from{opacity:0}}@keyframes sps{to{transform:rotate(360deg)}}@keyframes spg{from{opacity:0;transform:scale(.8)}}'
+'@keyframes spr{0%{transform:scale(.12);opacity:.9}100%{transform:scale(1);opacity:0}}@keyframes spk{from{transform:rotate(-40deg) scale(.7)}to{transform:rotate(0) scale(1)}}'
+'@keyframes spd{to{stroke-dashoffset:0}}@keyframes spd2{to{stroke-dashoffset:0}}'
+'@keyframes spp{from{transform:scale(.2) rotate(-25deg);opacity:0}}@keyframes spo{to{transform:scale(.55) translateY(-30%);opacity:0}}'
+'@keyframes spw{from{transform:translateY(14px) scale(.96)}}@keyframes spc{to{clip-path:inset(0 0 0 0)}}@keyframes spsh{from{background-position:140% 0}to{background-position:-40% 0}}'
+'@keyframes spt{from{letter-spacing:.2em;opacity:0}to{letter-spacing:.9em;opacity:.9}}'
+'@media(max-width:520px){#ntsp .tg{letter-spacing:.5em}@keyframes spt{from{letter-spacing:.1em;opacity:0}to{letter-spacing:.5em;opacity:.9}}}'
+'@media(prefers-reduced-motion:reduce){#ntsp *{animation-duration:.01s!important;animation-delay:0s!important}}';
var ticks='';for(var i=0;i<72;i++){}
var d=document.createElement('div');d.id='ntsp';d.setAttribute('role','presentation');
d.innerHTML='<style>'+css+'</style><div class="rd sw"></div><div class="rd rg"></div><div class="rd rg r2"></div><div class="rd rg r3"></div>'
+'<svg class="cp" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97"/><circle class="tk" cx="100" cy="100" r="90" stroke-width="9" stroke-opacity=".5"/><circle cx="100" cy="100" r="78" stroke-opacity=".4"/><path d="M100 3v14M100 183v14M3 100h14M183 100h14" stroke-width="2.4"/></svg>'
+'<div class="st">'+(app?'<img class="ic" src="/pic/allgemein/icon-512.png" alt="">':'')+'<div class="wm"><img src="/pic/allgemein/logo.svg" alt="NavTool"><i></i></div><div class="tg">Navigate · Explore · Safe</div></div>';
function go(){if(!d.parentNode)return;d.classList.add('out');setTimeout(function(){d.remove();document.documentElement.style.overflow=''},720)}
function start(){document.documentElement.style.overflow='hidden';document.body.appendChild(d);d.onclick=go;setTimeout(go,T)}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
