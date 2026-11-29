// Finder - menu.js : menu ☰ réparé, outils administrateur dans Profil, aperçu visiteur
(function(){
if(window.__finderMenu)return;window.__finderMenu=1;
const q=s=>document.querySelector(s);
const css=document.createElement("style");
css.textContent=`
#side #acc{position:static!important;inset:auto!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important;background:none!important;overflow:visible!important;z-index:auto!important;display:block!important;animation:none!important}
#side #acc[hidden]{display:none!important}
html.apercu #landing[hidden]{display:block!important}
#apbar{position:fixed;left:10px;right:10px;top:calc(8px + env(safe-area-inset-top));z-index:60;background:#12212B;color:#fff;border-radius:14px;padding:10px 14px;font-size:.88rem;display:none;align-items:center;gap:10px}
html.apercu #apbar{display:flex}
#apbar b{flex:1}
#apbar button{border:0;border-radius:10px;padding:8px 12px;background:#fff;color:#12212B;font-weight:800;cursor:pointer}
`;
document.head.appendChild(css);
document.body.insertAdjacentHTML("beforeend",'<div id="apbar"><b>👁 Aperçu visiteur</b><button type="button" data-apercu="off">Quitter</button></div>');
/* Le bloc « Mon compte » ne peut plus être supprimé par un ancien fichier */
function guard(){
const a=document.getElementById("acc");
if(a&&a.tagName==="DIV"&&!a.__g){
a.__g=1;
try{Object.defineProperty(a,"open",{value:true,configurable:true})}catch(e){}
}
}
/* Catégories d'abord, puis Mon compte, puis l'aide */
function reorder(){
guard();
const a=q("#side #acc"),c=q("#cats");
if(!a||!c)return;
if(c.nextElementSibling!==a)c.after(a);
}
[200,1200,3500].forEach(t=>setTimeout(reorder,t));
try{sb.auth.onAuthStateChange(()=>setTimeout(reorder,600))}catch(e){}
/* Plus de bouton Connexion / Déconnexion en haut sur téléphone */
function authBtn(){
if(window.innerWidth>=900)return;
document.querySelectorAll("header button,.top button,#auth").forEach(b=>{
const t=(b.textContent||"").trim();
if(b.id==="auth"||t==="Déconnexion"||t==="Connexion")b.style.setProperty("display","none","important");
});
}
[300,1500,3500].forEach(t=>setTimeout(authBtn,t));
try{sb.auth.onAuthStateChange(()=>setTimeout(authBtn,500))}catch(e){}
const hd=q("header")||q(".top");
if(hd){let tm;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(authBtn,200)}).observe(hd,{childList:true,characterData:true,subtree:true})}
/* Outils administrateur dans Profil */
function hubTools(){
const h=document.getElementById("hubc");
if(!h)return;
const admin=typeof me!=="undefined"&&me&&me.admin===true;
if(!admin){h.querySelectorAll("[data-tool]").forEach(x=>x.remove());return}
if(h.querySelector("[data-tool]"))return;
const mod=h.querySelector('[data-id="bmod"]');
if(!mod)return;
const row=(ic,l,at)=>'<button class="hrow" data-tool="1" '+at+'><i>'+ic+'</i><span>'+l+'</span><em>›</em></button>';
const dash=document.getElementById("bdash");
mod.insertAdjacentHTML("afterend",(dash?row("📊","Tableau de bord",'data-id="bdash"'):"")+row("📈","Entonnoir d’inscription",'data-fun="1"')+row("👁","Aperçu visiteur",'data-apercu="on"'));
}
const hc=document.getElementById("hubc");
if(hc)new MutationObserver(hubTools).observe(hc,{childList:true});
document.addEventListener("click",e=>{
const t=e.target.closest("[data-apercu]");
if(t){
e.preventDefault();
const on=t.dataset.apercu==="off"?false:!document.documentElement.classList.contains("apercu");
document.documentElement.classList.toggle("apercu",on);
const h=q("#dhub");if(h&&h.open)h.close();
if(on)window.scrollTo({top:0,behavior:"smooth"});
return;
}
const f=e.target.closest("#hubc [data-fun]");
if(f){const h=q("#dhub");if(h&&h.open)h.close()}
},true);
})();
// FIN DU FICHIER