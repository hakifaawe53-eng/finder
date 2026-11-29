// Finder - menufix.js v3 : menu ☰ avec son aspect d'origine (version propre)
(function(){
if(window.__finderMenuFix)return;window.__finderMenuFix=1;
const css=document.createElement("style");
css.textContent=`
#ov{background:rgba(0,0,0,.4)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
body.menu #vxf,body.menu #gtask{display:none!important}
button{-webkit-tap-highlight-color:transparent}
`;
document.head.appendChild(css);
})();
// FIN DU FICHIER