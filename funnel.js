// Finder - funnel.js : suivi anonyme du parcours d'inscription + tableau « Entonnoir » pour les administrateurs
(function(){
if(window.__finderFunnel)return;window.__finderFunnel=1;
const q=s=>document.querySelector(s);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}}};
const noTrack=(()=>{try{return navigator.doNotTrack==="1"||/bot|crawl|spider|facebookexternalhit|whatsapp|preview|lighthouse|headless|pingdom|slurp/i.test(navigator.userAgent)}catch(e){return false}})();
function trace(type,ref,meta){
if(noTrack)return;
const vid=LS.get("finder_vid"),sid=LS.get("finder_sid");
if(!vid||!sid)return;
let pays="";
try{const c=JSON.parse(LS.get("finder_pays")||"null");if(c)pays=c.c||""}catch(e){}
try{sb.rpc("tracer_evenement",{p_sid:sid,p_vid:vid,p_type:type,p_ref:ref||null,p_meta:meta||null,p_pays:pays||null}).then(()=>{},()=>{})}catch(e){}
}
window.FinderTrace=trace;
/* Boutons d'inscription de l'accueil */
document.addEventListener("click",e=>{
const t=e.target;
const a=t.closest("#landing [data-l]");
if(a){const v=a.dataset.l;trace("cta",null,v==="buy"?"acheter":v==="sell"?"vendre":"compte")}
const en=t.closest("#landing [data-e]");
if(en)trace("cta",null,en.dataset.e==="vendre"?"vendre":"acheter");
if(t.closest("#lbar .go"))trace("cta",null,"compte");
},true);
/* Étapes de la création de compte */
let wiz=false,seen=new Set(),done=false;
new MutationObserver(()=>{
const d=q("#dreg");
if(d&&!wiz){
wiz=true;
trace("insc_ouverte");
const s=d.querySelector("#rgs");
const chk=()=>{
const tx=s?s.textContent:"";
const m=/Étape (\d+) sur/.exec(tx);
if(m&&!seen.has(m[1])){seen.add(m[1]);trace("insc_etape",null,m[1])}
if(/Terminé/.test(tx)&&!done){done=true;trace("insc_terminee")}
};
if(s){new MutationObserver(chk).observe(s,{childList:true,characterData:true,subtree:true});chk()}
}
if(!d&&wiz){wiz=false;seen=new Set();done=false}
}).observe(document.body,{childList:true});
/* Tableau pour les administrateurs */
const css=document.createElement("style");
css.textContent=`
#dfun{width:min(96vw,560px)}
.fnp{display:flex;gap:6px;margin:8px 0}
.fnp button{border:1.5px solid #E2EBEB;background:#fff;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer}
.fnp button.on{background:linear-gradient(135deg,#00A39A,#007782);color:#fff;border-color:transparent}
.fn{display:grid;grid-template-columns:minmax(120px,42%) 1fr auto;gap:8px;align-items:center;margin:6px 0;font-size:.85rem}
.fn i{background:#E8F6F5;border-radius:99px;height:10px;display:block;overflow:hidden}
.fn u{display:block;height:100%;background:linear-gradient(90deg,#00A39A,#007782)}
.fn small{color:#6A7B84}
.fnw{background:#FFF3C4;border-radius:12px;padding:10px;margin:10px 0;font-size:.88rem}
.fnh{margin:14px 0 4px;font-size:1rem}
`;
document.head.appendChild(css);
const LAB=["","Nom","Prénoms","Date de naissance","Lieu de naissance","Téléphone","E-mail","Ville","Nom affiché","Mot de passe","Acheter ou vendre","Récapitulatif"];
const pct=(a,b)=>b>0?Math.round(a/b*100)+" %":"–";
function bars(rows){
const mx=Math.max(1,...rows.map(r=>r[1]));
return rows.map(r=>'<div class="fn"><span>'+E(r[0])+'</span><i><u style="width:'+Math.round(r[1]/mx*100)+'%"></u></i><b>'+r[1]+(r[2]?' <small>'+r[2]+"</small>":"")+"</b></div>").join("");
}
async function openFun(days){
days=days||30;
let d=q("#dfun");
if(!d){
document.body.insertAdjacentHTML("beforeend",'<dialog id="dfun" data-vx="1"><h2>📈 Entonnoir d’inscription</h2><div class="fnp"><button type="button" data-fd="7">7 jours</button><button type="button" data-fd="30">30 jours</button><button type="button" data-fd="90">90 jours</button></div><div id="fnc"></div><div class="row"><button type="button" id="fnx">Fermer</button></div></dialog>');
d=q("#dfun");
q("#fnx").onclick=()=>d.close();
d.addEventListener("click",e=>{const b=e.target.closest("[data-fd]");if(b)openFun(+b.dataset.fd)});
}
d.querySelectorAll("[data-fd]").forEach(b=>b.classList.toggle("on",+b.dataset.fd===days));
if(!d.open)d.showModal();
const box=q("#fnc");
box.innerHTML='<p class="meta">Chargement…</p>';
const r=await sb.rpc("agg_entonnoir",{p_from:new Date(Date.now()-days*864e5).toISOString(),p_to:new Date().toISOString()});
if(r.error||!r.data){box.innerHTML='<p class="err">Accès refusé ou erreur. As-tu exécuté le bloc SQL « entonnoir » ?</p>';return}
const x=r.data,et={};
(x.etapes||[]).forEach(s=>{et[s.n]=s.c});
const rows=[["Visiteurs",x.visiteurs],["Création de compte ouverte",x.ouverte,pct(x.ouverte,x.visiteurs)]];
let prev=x.ouverte,worst=null;
for(let n=1;n<=11;n++){
const c=et[n]||0;
rows.push(["Étape "+n+" · "+LAB[n],c,pct(c,x.ouverte)]);
if(prev>0){const drop=Math.round((prev-c)/prev*100);if(!worst||drop>worst.drop)worst={n,drop}}
prev=c;
}
rows.push(["Compte créé",x.terminee,pct(x.terminee,x.ouverte)]);
const w=worst&&worst.drop>0?'<div class="fnw">⚠️ Là où le plus de personnes abandonnent : <b>étape '+worst.n+' ('+E(LAB[worst.n])+')</b>, avec '+worst.drop+' % de perte par rapport à l’étape précédente.</div>':"";
box.innerHTML='<h3 class="fnh">Parcours de création de compte</h3>'+bars(rows)+w+'<h3 class="fnh">Clics sur les boutons d’inscription</h3>'+bars([["Je veux acheter",x.acheter],["Je veux vendre",x.vendre],["Créer mon compte",x.compte],["Arrivés par un lien de parrainage",x.ref]])+'<h3 class="fnh">Activation des nouveaux comptes</h3>'+bars([["Comptes créés",x.comptes],["Ont publié une annonce",x.avec_annonce,pct(x.avec_annonce,x.comptes)],["Ont écrit un message",x.avec_message,pct(x.avec_message,x.comptes)],["Ont une commande",x.avec_commande,pct(x.avec_commande,x.comptes)]])+'<p class="meta">Mesures anonymes. Les comptes comptés ici sont ceux créés avec le nouveau parcours guidé.</p>';
}
async function addBtn(){
const box=q("#dmc");
if(!box||box.querySelector("[data-fun]"))return;
box.insertAdjacentHTML("afterbegin",'<p><button type="button" class="sbtn" data-fun="1">📈 Entonnoir d’inscription</button></p>');
}
const M0=window.openMod;
if(typeof M0==="function"){
window.openMod=async function(){
const r=await M0.apply(this,arguments);
try{await addBtn()}catch(e){}
return r;
};
}
document.addEventListener("click",e=>{if(e.target.closest("[data-fun]"))openFun(30)});
/* Politique de confidentialité */
setTimeout(()=>{
const pv=q("#dpriv");
if(!pv||pv.dataset.lgf)return;
pv.dataset.lgf="1";
const h=[...pv.querySelectorAll("h3")].find(x=>x.textContent.trim().startsWith("1."));
const u=h&&h.nextElementSibling&&h.nextElementSibling.tagName==="UL"?h.nextElementSibling:null;
if(u)u.insertAdjacentHTML("beforeend","<li><b>Étapes d’inscription</b> : de façon anonyme, Finder note les étapes de création de compte atteintes et les boutons d’inscription touchés, pour améliorer le parcours. Aucune information personnelle n’est associée à ces mesures.</li>");
},1600);
})();
// FIN DU FICHIER
