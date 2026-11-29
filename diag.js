// Finder - diag.js v3 : diagnostic réservé aux administrateurs (bouton 🛠)
(function(){
if(window.__finderDiag)return;window.__finderDiag=1;
const css=document.createElement("style");
css.textContent=`
#diagb{position:fixed;right:10px;bottom:calc(150px + env(safe-area-inset-bottom));z-index:57;width:44px;height:44px;border-radius:50%;border:0;background:#12212B;color:#fff;font-size:1.3rem;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}
#diagb:not([data-ok]){display:none!important}
#diagp{position:fixed;inset:0;z-index:3500;background:#fff;overflow:auto;padding:16px}
#diagp pre{white-space:pre-wrap;word-break:break-word;font-size:.82rem;line-height:1.5;margin:10px 0}
#diagp button{border:0;border-radius:12px;padding:12px 16px;background:#007782;color:#fff;font-weight:800;margin-right:8px}
`;
document.head.appendChild(css);
document.body.insertAdjacentHTML("beforeend",'<button type="button" id="diagb" aria-label="Diagnostic">🛠</button>');
const btn=document.getElementById("diagb");
async function isAdmin(){
try{
if(typeof me!=="undefined"&&me&&me.admin===true)return true;
if(typeof user==="undefined"||!user)return false;
const r=await sb.rpc("est_admin");
return r.data===true;
}catch(e){return false}
}
async function sync(){
if(await isAdmin())btn.setAttribute("data-ok","1");
else{btn.removeAttribute("data-ok");const p=document.getElementById("diagp");if(p)p.remove()}
}
[1200,3500].forEach(t=>setTimeout(sync,t));
try{sb.auth.onAuthStateChange(()=>setTimeout(sync,900))}catch(e){}
const ok=b=>b?"✔":"✘";
async function db(name,fn){
try{const r=await fn();return(r&&r.error?"✘ ":"✔ ")+name+(r&&r.error?" · "+String(r.error.message||r.error.code||"erreur").slice(0,70):"")}
catch(e){return"✘ "+name+" · erreur"}
}
async function txt(f){
try{const r=await fetch("/"+f+"?d="+Date.now(),{cache:"no-store"});return{ok:r.ok,s:r.status,t:await r.text()}}
catch(e){return{ok:false,s:0,t:""}}
}
async function report(){
const L=[];
const u=typeof user!=="undefined"&&user;
L.push("Connecté : "+(u?"oui":"non")+" · mode : "+(typeof acct!=="undefined"?acct:"?")+" · administrateur : "+(typeof me!=="undefined"&&me&&me.admin?"oui":"non"));
const ld=document.getElementById("landing");
L.push("Bloc d’accueil visiteur : "+ok(!!ld)+(ld?" · caché : "+(ld.hidden?"oui":"non"):""));
const ac=document.getElementById("acc"),cs=document.getElementById("cats");
L.push("Menu « Mon compte » présent : "+ok(!!ac)+" · après les catégories : "+ok(!!(ac&&cs&&cs.nextElementSibling===ac)));
L.push("Bouton Tableau de bord présent : "+ok(!!document.getElementById("bdash")));
L.push("");
L.push("Scripts démarrés :");
[["tel","__finderTel"],["inscription","__finderInscription"],["kyc","__finderKyc"],["voix","__finderVoix"],["voixfina","__finderVoixFina"],["accueil","__finderAccueil"],["accueilfix","__finderAccueilFix"],["landing","__finderLanding"],["reco","__finderReco"],["landing2","__finderLanding2"],["activation","__finderActiv"],["search","__finderSearch"],["profil","__finderProfil"],["pop","__finderPop"],["funnel","__finderFunnel"],["parrain","__finderParrain"],["menu","__finderMenu"]].forEach(x=>L.push(ok(window[x[1]])+" "+x[0]+".js"));
L.push("");
L.push("Fichiers sur le site :");
const app=await txt("app.js");
L.push((app.ok?"✔ ":"✘ ")+"app.js · statut "+app.s);
for(const f of ["landing","reco","landing2","activation","kyc","profil","pop","funnel","parrain","menu","accueilfix","search"]){
const c=app.t.split(f+".js").length-1;
const r=await txt(f+".js");
const code=/^\s*(\/\/|\(|\/\*)/.test(r.t);
L.push((r.ok&&code?"✔ ":"✘ ")+f+".js · statut "+r.s+(r.ok&&!code?" · pas du code":"")+" · appelé par app.js : "+(c===1?"1 fois":c===0?"JAMAIS":c+" fois"));
}
const mf=await txt("menufix.js"),ai=await txt("accueil.js");
L.push("");
L.push("Anciens fichiers :");
L.push((/#acc:not/.test(mf.t)?"⚠️ menufix.js : ANCIENNE version, à remplacer":"✔ menufix.js : à jour"));
L.push((/#fina/.test(ai.t)?"✔ accueil.js : à jour":"⚠️ accueil.js : ANCIENNE version, à remplacer"));
L.push("");
L.push("Base de données :");
L.push(await db("popularité (bloc 1)",()=>sb.rpc("popularite_annonces",{p_ids:[]})));
L.push(await db("entonnoir (bloc 2)",()=>sb.rpc("agg_entonnoir",{p_from:new Date(Date.now()-864e5).toISOString(),p_to:new Date().toISOString()})));
L.push(await db("parrainage (blocs 3 à 5)",()=>sb.rpc("info_parrain",{p_code:"TEST"})));
if(u)L.push(await db("mon parrainage",()=>sb.rpc("mes_parrainages")));
return L.join("\n");
}
btn.onclick=async()=>{
if(!(await isAdmin()))return;
let p=document.getElementById("diagp");
if(p)p.remove();
document.body.insertAdjacentHTML("beforeend",'<div id="diagp"><b>Diagnostic Finder (administrateur)</b><pre>Analyse en cours…</pre><button type="button" id="diagx">Fermer</button></div>');
document.getElementById("diagx").onclick=()=>document.getElementById("diagp").remove();
const t=await report();
const pre=document.querySelector("#diagp pre");
if(pre)pre.textContent=t;
};
})();
// FIN DU FICHIER
