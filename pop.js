// Finder - pop.js : popularité des annonces, étiquette « Populaire », performance des annonces du vendeur
(function(){
if(window.__finderPop)return;window.__finderPop=1;
const q=s=>document.querySelector(s);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=document.createElement("style");
css.textContent=`
.tagh{background:#FFE7D6;color:#B4400A}
#perfbox{background:#fff;border:1px solid #E2EBEB;border-radius:18px;padding:6px 14px;margin:0 0 14px}
#perfbox summary{font-weight:800;padding:10px 0;cursor:pointer}
.pfr{border-top:1px solid #E6EEEE;padding:10px 0;font-size:.9rem}
.pfr b{display:block}
.pfr .st{color:#5B6B73;font-size:.85rem;margin:2px 0}
.pfr .tp{background:#F4FAFA;border-radius:10px;padding:8px 10px;margin-top:4px;font-size:.85rem}
`;
document.head.appendChild(css);
const POP={},POPT={};
window.FinderPrefetch=async function(L){
const need=L.map(i=>i.id).filter(id=>!POP[id]||Date.now()-(POPT[id]||0)>300000).slice(0,200);
if(!need.length)return;
const r=await sb.rpc("popularite_annonces",{p_ids:need});
const d=r.data||{};
need.forEach(id=>{POP[id]=d[id]||{v:0,f:0,c:0};POPT[id]=Date.now()});
};
window.FinderBoost=function(i){
const p=POP[i.id];
if(!p)return 0;
const raw=p.v+3*p.f+5*p.c;
let b=Math.min(8,Math.log2(1+raw)*1.6);
if(p.v>=30&&p.c===0)b-=2;
return b;
};
const hot=p=>p&&(p.v>=20||p.f>=3||p.c>=2);
async function tagGrid(grid){
const cards=[...grid.querySelectorAll(".card")];
if(!cards.length||typeof items==="undefined")return;
const L=cards.map(c=>items.find(x=>x.id===c.dataset.id)).filter(Boolean);
try{await window.FinderPrefetch(L)}catch(e){return}
cards.forEach(c=>{
if(c.dataset.hot)return;
c.dataset.hot="1";
if(hot(POP[c.dataset.id])&&!c.querySelector(".tag"))c.insertAdjacentHTML("afterbegin",'<span class="tag tagh">🔥 Populaire</span>');
});
}
function watch(sel,fn){
let n=0;
const iv=setInterval(()=>{
const g=q(sel);
if(g){
clearInterval(iv);
let tm;
const run=()=>{clearTimeout(tm);tm=setTimeout(()=>fn(g),400)};
new MutationObserver(run).observe(g,{childList:true});
run();
}else if(++n>40)clearInterval(iv);
},500);
}
watch("#grid",tagGrid);
watch("#srgrid",tagGrid);
/* Performance des annonces du vendeur */
function tip(x){
const age=(Date.now()-new Date(x.cree))/864e5;
if(x.c>0)return"💬 Des acheteurs vous ont écrit : répondez vite pour conclure la vente.";
if(x.v30>=20&&x.c===0)return"👀 Beaucoup de vues mais aucun message : essayez de baisser un peu le prix (environ 10 %) ou d’ajouter des photos.";
if(x.f>=3&&x.c===0)return"❤️ Plusieurs personnes aiment cette annonce : une petite promotion peut les décider.";
if(x.v30<5&&age>=5)return"🔍 Peu de vues : ajoutez des photos, mettez la marque et le modèle dans le titre, et partagez l’annonce sur WhatsApp.";
if(age<3)return"🆕 Annonce récente : les premières vues arrivent généralement dans les premiers jours.";
return"👍 Rien à signaler pour le moment.";
}
async function perf(){
const old=q("#perfbox"),grid=q("#grid");
const mine=typeof mode!=="undefined"&&mode==="mine";
if(!mine||typeof user==="undefined"||!user||!grid){if(old)old.remove();return}
const r=await sb.rpc("mes_stats_annonces");
const L=r.data||[];
const cur=q("#perfbox");
if(cur)cur.remove();
if(!L.length||!(typeof mode!=="undefined"&&mode==="mine"))return;
const tot=L.reduce((a,x)=>({v:a.v+x.v30,f:a.f+x.f,c:a.c+x.c}),{v:0,f:0,c:0});
grid.insertAdjacentHTML("beforebegin",'<details id="perfbox" open><summary>📊 Performance de vos annonces</summary><p class="meta">👁 '+tot.v+' vues en 30 jours · ❤ '+tot.f+' favoris · 💬 '+tot.c+' contact'+(tot.c>1?"s":"")+'</p>'+L.map(x=>'<div class="pfr"><b>'+E(x.titre)+'</b><div class="st">👁 '+x.v7+' cette semaine · '+x.v30+' en 30 jours · ❤ '+x.f+' · 💬 '+x.c+'</div><div class="tp">'+tip(x)+"</div></div>").join("")+"</details>");
}
let tm2;
const sched=()=>{clearTimeout(tm2);tm2=setTimeout(()=>{perf().catch(()=>{})},500)};
const g=q("#grid"),sect=q("#sect");
if(g)new MutationObserver(sched).observe(g,{childList:true});
if(sect)new MutationObserver(sched).observe(sect,{childList:true,characterData:true,subtree:true});
})();
// FIN DU FICHIER
