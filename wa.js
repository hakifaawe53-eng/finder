// Finder - wa.js : messagerie au style WhatsApp
(function(){
if(window.__finderWA)return;window.__finderWA=1;
const q=s=>document.querySelector(s);
const dm=q("#dm"),mb=q("#mb"),mf=q("#mf"),mi=q("#mi");
if(!dm||!mb||!mf||!mi)return;
const SVG="<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160' fill='none' stroke='#CFC6B8' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round' opacity='.55'><circle cx='28' cy='30' r='8'/><path d='M90 24l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z'/><path d='M130 40c-6-9-18-3-12 6 3 4 12 10 12 10s9-6 12-10c6-9-6-15-12-6z'/><path d='M20 90q8-10 16 0t16 0'/><rect x='84' y='84' width='18' height='14' rx='3'/><path d='M120 100l8 8M128 100l-8 8'/><circle cx='50' cy='134' r='3'/><path d='M96 130h24M96 138h16'/></svg>";
const WALL='url("data:image/svg+xml,'+encodeURIComponent(SVG)+'")';
const css=document.createElement("style");
css.textContent=`
#dm{background:#EFEAE2}
#dm #mb{background:#EFEAE2 ${WALL};padding:10px 10px 6px;gap:2px}
.chh{background:#008069;color:#fff;border-bottom:0;box-shadow:0 1px 3px rgba(0,0,0,.25);gap:8px;padding:calc(8px + env(safe-area-inset-top)) 8px 8px}
.chh .chb,.chh .chk{color:#fff}
.chh .chb{font-size:1.9rem;padding:0 6px 0 2px}
.chh .cav{background:#D9FDD3;color:#008069;width:40px;height:40px;flex:0 0 40px}
.chi b{color:#fff;font-size:1.02rem}
.chi .chs,.chi #mst,.chi #mst *{color:rgba(255,255,255,.88)!important;font-size:.76rem}
.chc{background:#fff;border-bottom:0;margin:6px 8px 2px;border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,.12);padding:6px 8px}
.chc img,.cth0{width:40px;height:40px;flex:0 0 40px;border-radius:8px}
.chc .sbtn.pri{background:#008069;border-color:#008069}
.chcb span{color:#008069}
.wanote{align-self:center;max-width:92%;background:#FFEECD;color:#54656F;border-radius:8px;padding:7px 11px;font-size:.78rem;line-height:1.35;text-align:center;box-shadow:0 1px 1px rgba(11,20,26,.1);margin:4px 0 8px}
.dsep span{background:#fff;color:#54656F;border-radius:8px;padding:5px 12px;font-size:.72rem;text-transform:uppercase;box-shadow:0 1px 1px rgba(11,20,26,.13)}
#mb .b{position:relative;max-width:80%;padding:6px 8px 7px 9px;border-radius:8px;background:#fff;color:#111B21;font-size:.95rem;line-height:1.3;box-shadow:0 1px .5px rgba(11,20,26,.13);margin:0}
#mb .b.me{background:#D9FDD3;color:#111B21}
#mb .b.first{margin-top:6px}
#mb .b.first:not(.me){border-top-left-radius:0}
#mb .b.first.me{border-top-right-radius:0}
#mb .b.first:not(.me)::before{content:"";position:absolute;top:0;left:-7px;width:8px;height:13px;background:#fff;clip-path:polygon(100% 0,0 0,100% 100%)}
#mb .b.first.me::before{content:"";position:absolute;top:0;right:-7px;width:8px;height:13px;background:#D9FDD3;clip-path:polygon(0 0,100% 0,0 100%)}
#mb .b .bm{position:absolute;right:7px;bottom:3px;margin:0;opacity:1;color:#667781;font-size:.68rem;display:flex;align-items:center;gap:3px}
#mb .b .tk{color:#8696A0}
#mb .b .tk.rd{color:#53BDEB}
.wsp{display:inline-block;width:64px;height:1px}
.wsp.o{width:38px}
#mb .b.bimg{padding:3px}
#mb .b.bimg img,#mb .b.bimg video{border-radius:6px;max-height:320px}
#mb .b.bimg::after{content:"";position:absolute;left:3px;right:3px;bottom:3px;height:34px;border-radius:0 0 6px 6px;background:linear-gradient(transparent,rgba(0,0,0,.38));pointer-events:none}
#mb .b.bimg .bm{color:#fff;right:9px;bottom:7px;z-index:2;text-shadow:0 0 3px rgba(0,0,0,.7)}
#mb .b.bimg .tk{color:#fff}
#mb .b.bimg .tk.rd{color:#7FD6FF}
.bvoc{min-width:240px}
.wav{display:flex;align-items:center;gap:6px;padding:2px 0 14px}
.wpl{width:34px;height:34px;flex:0 0 34px;border:0;border-radius:50%;background:none;color:#54656F;font-size:1.25rem;cursor:pointer;padding:0}
.wbr{flex:1;min-width:0}
.wbs{display:flex;align-items:center;gap:2px;height:26px;cursor:pointer}
.wbs i{display:block;width:3px;flex:0 0 3px;border-radius:2px;background:#B4C0C7}
.b.me .wbs i{background:#9DC9A3}
.wbs i.on{background:#34B7F1}
.wdu{font-size:.68rem;color:#667781}
.wsp2{border:0;background:rgba(11,20,26,.08);color:#54656F;border-radius:999px;padding:4px 8px;font-size:.72rem;font-weight:700;cursor:pointer}
#chq{background:transparent;padding:4px 8px}
#chq button{background:#fff;border:0;color:#008069;box-shadow:0 1px 1px rgba(11,20,26,.14)}
#dm #mf{background:transparent;border-top:0;padding:4px 6px calc(6px + env(safe-area-inset-bottom));gap:6px}
.wapill{flex:1;min-width:0;display:flex;align-items:center;background:#fff;border-radius:24px;padding:2px 4px 2px 6px;box-shadow:0 1px 1px rgba(11,20,26,.14)}
.wapill #mi{flex:1;min-width:0;background:transparent;border:0;border-radius:0;padding:11px 6px;font-size:1rem}
.wapill button{flex:0 0 auto;border:0;background:none;color:#54656F;font-size:1.3rem;width:38px;height:38px;border-radius:50%;padding:0;cursor:pointer}
#dm #msnd{background:#00A884;width:48px;height:48px;flex:0 0 48px}
#waem{position:absolute;left:8px;right:8px;bottom:calc(66px + env(safe-area-inset-bottom));background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.22);padding:10px;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;z-index:6}
#waem[hidden]{display:none}
#waem button{border:0;background:none;font-size:1.5rem;padding:4px;border-radius:8px;cursor:pointer}
#chs{border-radius:18px;padding:18px 12px;gap:14px 8px}
#chs button{background:none;gap:6px;font-size:.78rem;color:#54656F;padding:0}
#chs button i{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem}
#chs button:nth-child(1) i{background:#EC407A}
#chs button:nth-child(2) i{background:#7E57C2}
#chs button:nth-child(3) i{background:#EF5350}
#chs button:nth-child(4) i{background:#FB8C00}
#chs button:nth-child(5) i{background:#26A69A}
#chs button:nth-child(6) i{background:#00A884}
#di .whd{background:#008069;color:#fff}
#di .whd h2,#di .whd .bk{color:#fff}
.chrow{padding:10px 14px;gap:12px}
.chrow .cav{width:50px;height:50px;flex:0 0 50px;background:#DFE5E7;color:#008069}
.chrow .cl1 b{font-size:1.02rem;color:#111B21}
.chrow .cl1 small{color:#667781}
.chrow.nl .cl1 small{color:#25D366;font-weight:700}
.chrow .cl2{color:#667781;font-size:.75rem}
.chrow .cl2::before{content:"🏷️ "}
.chrow .cl3{color:#667781}
.chrow.nl .cl3{color:#111B21;font-weight:600}
.chrow .cth{width:38px;height:38px;flex:0 0 38px}
.chrow .dot{background:#25D366;color:#fff;min-width:22px;height:22px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;padding:0 6px}
`;
document.head.appendChild(css);
/* Barre de saisie en capsule */
const chp=q("#chp"),snd=q("#msnd");
if(!q(".wapill")){
const pill=document.createElement("div");
pill.className="wapill";
const emo=document.createElement("button");
emo.type="button";emo.id="waemb";emo.textContent="😊";emo.setAttribute("aria-label","Emojis");
const cam=document.createElement("button");
cam.type="button";cam.id="wacam";cam.textContent="📷";cam.setAttribute("aria-label","Photo");
mf.insertBefore(pill,mf.firstChild);
pill.appendChild(emo);
pill.appendChild(mi);
if(chp){chp.textContent="📎";pill.appendChild(chp)}
pill.appendChild(cam);
cam.onclick=()=>{const t=q('.ctools [data-ct="photo"]');if(t)t.click()};
const camSync=()=>{cam.style.display=mi.value.trim()?"none":""};
mi.addEventListener("input",camSync);
mf.addEventListener("submit",()=>setTimeout(camSync,120));
}
mi.placeholder="Message";
/* Emojis */
const EM=["😀","😂","🤣","😊","😍","😘","😎","🤔","😢","😭","😡","👍","👎","🙏","👏","💪","🔥","❤️","💯","✅","❌","👌","🤝","💰","🛒","📱","👗","👟","🏠","🚗","🎁","⭐","😉","🙂","😅","🤗","😴","🥳","😇","🤩"];
mf.insertAdjacentHTML("beforebegin",'<div id="waem" hidden>'+EM.map(e=>'<button type="button">'+e+"</button>").join("")+"</div>");
const em=q("#waem");
q("#waemb").onclick=e=>{e.stopPropagation();const s=q("#chs");if(s)s.hidden=true;em.hidden=!em.hidden};
em.addEventListener("click",e=>{
const b=e.target.closest("button");
if(!b)return;
const s=mi.selectionStart==null?mi.value.length:mi.selectionStart,en=mi.selectionEnd==null?s:mi.selectionEnd;
mi.setRangeText(b.textContent,s,en,"end");
mi.dispatchEvent(new Event("input",{bubbles:true}));
});
if(chp)chp.addEventListener("click",()=>{em.hidden=true});
dm.addEventListener("click",e=>{if(!e.target.closest("#waem,#waemb"))em.hidden=true});
/* Messages vocaux façon WhatsApp */
function voice(b){
const au=b.querySelector("audio");
if(!au||b.querySelector(".wav"))return;
const raw=b.textContent;
[...b.childNodes].forEach(n=>{if(n.nodeType===3&&/vocal/i.test(n.nodeValue))n.nodeValue=""});
au.style.display="none";au.controls=false;
b.classList.add("bvoc");
const sp0=b.querySelector(".wsp");if(sp0)sp0.remove();
let h=0;
String(au.currentSrc||au.src||"x").split("").forEach(c=>{h=(h*31+c.charCodeAt(0))>>>0});
let bars="";
for(let i=0;i<30;i++){const v=Math.abs(Math.sin((i+1)*1.3+h%97))*.75+.25;bars+='<i style="height:'+Math.round(6+v*18)+'px"></i>'}
const m=/(\d+:\d{2})/.exec(raw);
b.insertAdjacentHTML("afterbegin",'<div class="wav"><button type="button" class="wpl" aria-label="Lire">▶</button><div class="wbr"><div class="wbs">'+bars+'</div><span class="wdu">'+(m?m[1]:"0:00")+'</span></div><button type="button" class="wsp2">1×</button></div>');
const pl=b.querySelector(".wpl"),bs=b.querySelector(".wbs"),du=b.querySelector(".wdu"),sp=b.querySelector(".wsp2"),bi=[...bs.children];
const fmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
pl.onclick=()=>{
document.querySelectorAll("#mb audio").forEach(a=>{if(a!==au)a.pause()});
if(au.paused)au.play().catch(()=>{});else au.pause();
};
au.addEventListener("play",()=>{pl.textContent="⏸"});
au.addEventListener("pause",()=>{pl.textContent="▶"});
au.addEventListener("loadedmetadata",()=>{if(isFinite(au.duration)&&au.duration>0)du.textContent=fmt(au.duration)});
au.addEventListener("timeupdate",()=>{
const d=au.duration||0,f=d?au.currentTime/d:0;
bi.forEach((x,k)=>x.classList.toggle("on",k<f*bi.length));
du.textContent=fmt(au.currentTime);
});
au.addEventListener("ended",()=>{
au.currentTime=0;
bi.forEach(x=>x.classList.remove("on"));
pl.textContent="▶";
if(isFinite(au.duration)&&au.duration>0)du.textContent=fmt(au.duration);
});
bs.onclick=e=>{
const r=bs.getBoundingClientRect(),d=au.duration;
if(d&&isFinite(d))au.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*d;
};
sp.onclick=()=>{
const r=au.playbackRate===1?1.5:au.playbackRate===1.5?2:1;
au.playbackRate=r;
sp.textContent=(r===1?"1":r===1.5?"1,5":"2")+"×";
};
}
/* Regroupement des bulles, pointes, espace pour l'heure, message de sécurité */
function wa(){
const bs=[...mb.querySelectorAll(":scope>.b")];
bs.forEach(b=>{
const p=b.previousElementSibling;
const first=!p||!p.classList.contains("b")||p.classList.contains("me")!==b.classList.contains("me");
b.classList.toggle("first",first);
if(!b.querySelector(".bm"))return;
voice(b);
if(b.dataset.wa)return;
b.dataset.wa="1";
if(!b.classList.contains("bimg")&&!b.classList.contains("bvoc")){
const sp=document.createElement("span");
sp.className="wsp"+(b.classList.contains("me")?"":" o");
b.insertBefore(sp,b.querySelector(".bm"));
}
});
if(bs.length&&!mb.querySelector(".wanote"))mb.insertAdjacentHTML("afterbegin",'<div class="wanote">🔒 Pour payer en sécurité, utilisez Finder : votre argent n’est remis au vendeur qu’après votre vérification de l’article. Ne payez jamais en dehors de Finder.</div>');
}
let tm;
new MutationObserver(()=>{
clearTimeout(tm);
tm=setTimeout(()=>{
const near=mb.scrollHeight-mb.scrollTop-mb.clientHeight<220;
wa();
if(near)mb.scrollTop=mb.scrollHeight;
},60);
}).observe(mb,{childList:true,subtree:true});
})();
// FIN DU FICHIER
