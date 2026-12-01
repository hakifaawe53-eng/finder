// Finder - parrain.js v2 : parrainage par WhatsApp (code, lien, aperçu avec logo, suivi, avantages)
(function(){
if(window.__finderParrain)return;window.__finderParrain=1;
const q=s=>document.querySelector(s);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const RK="finder_ref";
const css=document.createElement("style");
css.textContent=`
#refbn{background:linear-gradient(135deg,#FFF3C4,#FFE08A);border-radius:16px;padding:12px 14px;margin:0 0 12px;display:flex;align-items:center;gap:10px;font-size:.92rem}
#refbn b{flex:1}
#refbn button{border:0;border-radius:12px;padding:10px 12px;background:#007782;color:#fff;font-weight:800;cursor:pointer;white-space:nowrap}
#dinv{width:min(94vw,460px)}
.icode{background:#EEF8F7;border-radius:16px;padding:14px;text-align:center;margin:10px 0}
.icode small{display:block;color:#5B6B73;margin-bottom:4px}
.icode b{font-size:1.6rem;letter-spacing:.12em;color:#005961}
.ist{display:flex;gap:8px;margin:10px 0}
.ist div{flex:1;background:#F4FAFA;border-radius:14px;padding:10px;text-align:center}
.ist b{display:block;font-size:1.25rem}
.ist small{color:#5B6B73}
.ibtns{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.ibtns button{border:0;border-radius:14px;padding:14px;font-weight:800;font-size:1rem;cursor:pointer}
.ibtns .wa{background:#25D366;color:#fff}
.ibtns .oth{background:#EEF8F7;color:#005961}
.ilist{font-size:.9rem;margin-top:8px}
.ilist p{display:flex;justify-content:space-between;gap:8px;margin:0;padding:7px 0;border-bottom:1px solid #E6EEEE}
.ilv{background:#FFF3C4;border-radius:12px;padding:10px;margin:8px 0;font-size:.9rem}
`;
document.head.appendChild(css);
/* Message d'invitation (avec le code quand on en a un) */
function inviteText(link,code){
let t="👋 Salut ! Je t’invite sur *Finder*, la plateforme d’achat et de vente d’occasion en Côte d’Ivoire.\n\n✅ Argent protégé jusqu’à la réception\n✅ Vendeurs vérifiés\n✅ Zéro commission pour les vendeurs\n";
if(code)t+="\n🎁 Mon code de parrainage : *"+code+"*\n";
t+="\nInscris-toi ici 👉 "+link;
return t;
}
const wa=txt=>window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank");
let IMG=null;
function loadImg(){
if(IMG)return;
fetch("/og-image.jpg").then(r=>r.blob()).then(b=>{IMG=new File([b],"Finder.jpg",{type:"image/jpeg"})}).catch(()=>{});
}
/* Lien de parrainage reçu */
let fresh=false;
try{
const u=new URL(location.href);
const c=(u.searchParams.get("ref")||"").trim().toUpperCase();
if(/^[A-Z0-9]{4,12}$/.test(c)){
LS.set(RK,JSON.stringify({c,t:Date.now()}));
fresh=true;
u.searchParams.delete("ref");
history.replaceState(null,"",u.pathname+(u.search||"")+u.hash);
}
}catch(e){}
function getRef(){try{const r=JSON.parse(LS.get(RK)||"null");if(r&&Date.now()-r.t<30*864e5)return r.c}catch(e){}return null}
if(fresh)setTimeout(()=>{if(window.FinderTrace)window.FinderTrace("cta",null,"ref")},3500);
const isOut=()=>typeof user==="undefined"||!user;
async function banner(){
const c=getRef(),main=q("main"),old=q("#refbn");
if(!c||!isOut()||!main){if(old)old.remove();return}
if(old)return;
let nom=null;
try{const r=await sb.rpc("info_parrain",{p_code:c});nom=r.data}catch(e){}
if(!nom){LS.del(RK);return}
if(q("#refbn"))return;
main.insertAdjacentHTML("afterbegin",'<div id="refbn"><b>🎁 '+E(nom)+' vous invite sur Finder. Créez votre compte gratuit !</b><button type="button">Créer mon compte</button></div>');
q("#refbn button").onclick=()=>{window.__regPreMode="";const s=q("#su");if(s)s.click()};
}
let att=false;
async function attach(){
const c=getRef();
if(!c||att||isOut())return;
att=true;
try{
const r=await sb.rpc("rattacher_parrain",{p_code:c});
if(r.data==="ok"&&typeof showToast==="function")showToast("🎁 Bienvenue ! Vous avez été invité par un ami.","notif");
LS.del(RK);
const b=q("#refbn");if(b)b.remove();
}catch(e){att=false}
}
try{sb.auth.onAuthStateChange((ev,s)=>{if(s&&s.user)setTimeout(attach,1800);setTimeout(banner,700)})}catch(e){}
setTimeout(banner,1500);
setTimeout(attach,3500);
/* Fenêtre « Inviter mes amis » */
document.body.insertAdjacentHTML("beforeend",'<dialog id="dinv" data-vx="1"><div class="whd"><button type="button" class="bk" data-x aria-label="Retour">←</button><h2>Inviter mes amis</h2></div><p class="meta">Le message part avec votre code et le logo Finder. Quand un ami invité publie sa première annonce ou fait son premier achat, vous gagnez tous les deux un avantage.</p><div id="invc"></div></dialog>');
const di=q("#dinv");
di.querySelector("[data-x]").onclick=()=>di.close();
function niveau(n){
if(n>=10)return"🥇 Super ambassadeur";
if(n>=3)return"🥈 Ambassadeur";
if(n>=1)return"🥉 Invitateur";
return"Invitez votre premier ami";
}
async function openInv(){
if(isOut()){const d=q("#da");if(d)d.showModal();return}
if(!di.open)di.showModal();
loadImg();
const box=q("#invc");
box.innerHTML='<p class="meta">Chargement…</p>';
const r=await sb.rpc("mes_parrainages");
if(r.error||!r.data){box.innerHTML='<p class="err">Impossible de charger. As-tu exécuté les blocs SQL de parrainage ?</p>';return}
const d=r.data;
const link=location.origin+"/?ref="+d.code;
const txt=inviteText(link,d.code);
box.innerHTML='<div class="icode"><small>Votre code</small><b>'+E(d.code)+'</b></div><div class="ist"><div><b>'+d.total+'</b><small>invités</small></div><div><b>'+d.actifs+'</b><small>actifs</small></div><div><b>'+d.avantages+'</b><small>avantages</small></div></div><div class="ilv">'+niveau(d.actifs)+'</div><div class="ibtns"><button type="button" class="wa" data-i="wa">💬 Partager sur WhatsApp</button><button type="button" class="oth" data-i="img">🖼️ Partager avec l’image Finder</button><button type="button" class="oth" data-i="cp">📋 Copier mon lien</button>'+(navigator.share?'<button type="button" class="oth" data-i="sh">📤 Autres applications…</button>':"")+'</div><p class="meta">🎁 Avantage : frais de protection offerts sur un achat, pour vous et pour votre ami. Utilisable dès l’ouverture des paiements réels.</p>'+((d.filleuls||[]).length?'<div class="ilist"><b>Vos amis invités</b>'+d.filleuls.map(x=>"<p><span>"+E(x.nom)+"</span><span>"+(x.statut==="actif"?"✅ actif":"⏳ inscrit")+"</span></p>").join("")+"</div>":"");
box.onclick=async e=>{
const b=e.target.closest("[data-i]");
if(!b)return;
const a=b.dataset.i;
if(a==="wa")wa(txt);
else if(a==="img"){
if(IMG&&navigator.canShare&&navigator.canShare({files:[IMG]})){
try{await navigator.share({files:[IMG],text:txt});return}
catch(x){if(x&&x.name==="AbortError")return}
}
wa(txt);
}else if(a==="cp"){
try{await navigator.clipboard.writeText(link);b.textContent="✓ Lien copié"}catch(x){prompt("Copiez ce lien :",link)}
}else if(a==="sh"){
try{await navigator.share({title:"Finder",text:txt})}catch(x){}
}
};
}
/* Ligne « Inviter mes amis » dans Profil */
function inject(){
const h=q("#hubc");
if(!h||h.querySelector("[data-parrain]"))return;
const lg=h.querySelector('[data-id="auth"]');
if(lg)lg.insertAdjacentHTML("beforebegin",'<button class="hrow" data-parrain="1"><i>🎁</i><span>Inviter mes amis</span><em>›</em></button>');
}
const hc=q("#hubc");
if(hc)new MutationObserver(inject).observe(hc,{childList:true});
document.addEventListener("click",e=>{
if(!e.target.closest("[data-parrain]"))return;
e.preventDefault();
const h=q("#dhub");if(h&&h.open)h.close();
openInv();
});
/* « Inviter des amis » du menu ☰ : même fenêtre, avec le code */
document.addEventListener("click",e=>{
const b=e.target.closest("#side button");
if(!b||!/Inviter des amis/i.test(b.textContent))return;
e.preventDefault();e.stopImmediatePropagation();
document.body.classList.remove("menu");
if(isOut())wa(inviteText(location.origin+"/",""));
else openInv();
},true);
/* Politique de confidentialité */
setTimeout(()=>{
const pv=q("#dpriv");
if(!pv||pv.dataset.lgp)return;
pv.dataset.lgp="1";
const h=[...pv.querySelectorAll("h3")].find(x=>x.textContent.trim().startsWith("1."));
const u=h&&h.nextElementSibling&&h.nextElementSibling.tagName==="UL"?h.nextElementSibling:null;
if(u)u.insertAdjacentHTML("beforeend","<li><b>Parrainage</b> : si vous invitez des amis ou si vous êtes invité, Finder enregistre le lien entre les deux comptes (code de parrainage, nom affiché, date) pour attribuer les avantages.</li>");
},1700);
})();
// FIN DU FICHIER
