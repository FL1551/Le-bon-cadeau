{
/* Réglages : collez ici vos identifiants d'affiliation */
const AFF={amazonTag:'leboncadeau0e-21',awinId:'3187555',fnac:{mid:'12665',actif:false},darty:{mid:'7735',actif:false},fnacspectacles:{mid:'12494',actif:false},billetreduc:{mid:'20796',actif:false}};
/* Boutons Fnac et Darty masqués tant que « actif » vaut false. Pour les afficher une fois le programme accepté sur Awin : vérifier « mid » (identifiant annonceur) et passer « actif » à true */

const I={
 casque:'<path d="M8 26a16 16 0 0 1 32 0" fill="none" stroke="#fff" stroke-width="4"/><rect x="5" y="24" width="9" height="14" rx="3" fill="#fff"/><rect x="34" y="24" width="9" height="14" rx="3" fill="#fff"/>',
 son:'<rect x="14" y="8" width="20" height="32" rx="6" fill="#fff"/><circle cx="24" cy="28" r="6" fill="#0f3d2e"/><circle cx="24" cy="15" r="2.5" fill="#0f3d2e"/>',
 montre:'<rect x="15" y="12" width="18" height="24" rx="6" fill="#fff"/><rect x="19" y="4" width="10" height="8" fill="#fff"/><rect x="19" y="36" width="10" height="8" fill="#fff"/>',
 batt:'<rect x="10" y="14" width="26" height="20" rx="4" fill="#fff"/><rect x="36" y="20" width="4" height="8" fill="#fff"/><path d="M24 17l-5 8h5l-2 6 6-9h-5z" fill="#0f3d2e"/>',
 photo:'<rect x="8" y="14" width="32" height="24" rx="5" fill="#fff"/><circle cx="24" cy="26" r="7" fill="#0f3d2e"/><rect x="14" y="9" width="10" height="6" rx="2" fill="#fff"/>',
 lampe:'<circle cx="24" cy="20" r="11" fill="#f2c14e"/><rect x="19" y="31" width="10" height="8" rx="2" fill="#fff"/>',
 jeu:'<path d="M10 18h28a6 6 0 0 1 6 7l-2 9a4 4 0 0 1-7 1l-3-4H16l-3 4a4 4 0 0 1-7-1l-2-9a6 6 0 0 1 6-7z" fill="#fff"/>',
 livre:'<rect x="13" y="7" width="22" height="34" rx="4" fill="#fff"/><rect x="17" y="12" width="14" height="20" fill="#0f3d2e"/>',
 cam:'<circle cx="24" cy="20" r="11" fill="#fff"/><circle cx="24" cy="20" r="5" fill="#0f3d2e"/><rect x="17" y="34" width="14" height="5" rx="2" fill="#fff"/>',
 maison:'<path d="M8 24L24 10l16 14v16H8z" fill="#fff"/><rect x="20" y="28" width="8" height="12" fill="#0f3d2e"/>',
 tasse:'<path d="M10 16h22v14a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill="#fff"/><path d="M32 19h3a5 5 0 0 1 0 10h-3" fill="none" stroke="#fff" stroke-width="3"/><path d="M16 6c0 4 4 4 4 8M23 6c0 4 4 4 4 8" stroke="#f2c14e" stroke-width="2" fill="none"/>',
 de:'<rect x="9" y="9" width="30" height="30" rx="7" fill="#fff"/><g fill="#0f3d2e"><circle cx="17" cy="17" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="31" cy="31" r="3"/></g>',
 flacon:'<rect x="14" y="16" width="20" height="24" rx="6" fill="#fff"/><rect x="19" y="8" width="10" height="9" rx="2" fill="#f2c14e"/>',
 gourde:'<rect x="16" y="12" width="16" height="30" rx="7" fill="#fff"/><rect x="19" y="5" width="10" height="8" rx="2" fill="#f2c14e"/>',
 plaid:'<path d="M8 12h32v20l-6 6H8z" fill="#fff"/><path d="M8 20h32M8 28h32M18 12v26M28 12v26" stroke="#e23b3b" stroke-width="2"/>',
 plante:'<path d="M14 30h20l-3 12H17z" fill="#c9971c"/><path d="M24 30V16M24 22c-6 0-10-4-10-10 6 0 10 4 10 10zM24 18c0-6 4-10 10-10 0 6-4 10-10 10z" fill="#fff" stroke="#fff" stroke-width="2"/>',
 patte:'<circle cx="24" cy="31" r="8" fill="#fff"/><circle cx="13" cy="21" r="4" fill="#fff"/><circle cx="35" cy="21" r="4" fill="#fff"/><circle cx="19" cy="13" r="4" fill="#fff"/><circle cx="29" cy="13" r="4" fill="#fff"/>',
 valise:'<rect x="8" y="16" width="32" height="24" rx="5" fill="#fff"/><path d="M18 16v-5h12v5" fill="none" stroke="#fff" stroke-width="3"/><path d="M8 26h32" stroke="#0f3d2e" stroke-width="2"/>',
 coeur:'<path d="M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z" fill="#fff"/>',
 crayon:'<path d="M10 38l4-12 18-18 8 8-18 18z" fill="#fff"/><path d="M10 38l4-12 8 8z" fill="#f2c14e"/>',
 velo:'<circle cx="13" cy="32" r="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="35" cy="32" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M13 32l8-14h10l4 14M21 18l-3-6h-4" fill="none" stroke="#fff" stroke-width="3"/>',
 haltere:'<rect x="6" y="18" width="6" height="12" rx="2" fill="#fff"/><rect x="36" y="18" width="6" height="12" rx="2" fill="#fff"/><rect x="12" y="14" width="5" height="20" rx="2" fill="#fff"/><rect x="31" y="14" width="5" height="20" rx="2" fill="#fff"/><rect x="17" y="22" width="14" height="4" fill="#fff"/>',
 tshirt:'<path d="M17 8l-10 6 4 8 4-2v20h18V20l4 2 4-8-10-6c-1 3-4 5-7 5s-6-2-7-5z" fill="#fff"/>',
 brosse:'<rect x="21" y="16" width="6" height="26" rx="3" fill="#fff"/><rect x="19" y="6" width="10" height="12" rx="3" fill="#fff"/><path d="M21 8h6M21 11h6M21 14h6" stroke="#0f3d2e" stroke-width="1.5"/>',
 drone:'<rect x="18" y="20" width="12" height="8" rx="3" fill="#fff"/><path d="M18 22L9 14M30 22l9-8M18 26l-9 8M30 26l9 8" stroke="#fff" stroke-width="3"/><circle cx="9" cy="14" r="4" fill="#fff"/><circle cx="39" cy="14" r="4" fill="#fff"/><circle cx="9" cy="34" r="4" fill="#fff"/><circle cx="39" cy="34" r="4" fill="#fff"/>'
};

/* t = étiquettes : budgets (b20…b200), profils, occasions */
/* Les produits et les pages sont dans data/produits.json et data/pages.json */
let P=[];
const PG={};

const LEGAL={
 transparence:'<h2>Transparence et affiliation</h2><p>Le Bon Cadeau est financé par l\'affiliation. Quand vous cliquez sur un lien vers Amazon ou une autre boutique partenaire puis achetez un produit, nous pouvons toucher une commission. Le prix que vous payez reste le même.</p><p>En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises.</p><p>Aucune marque ne paie pour apparaître dans nos sélections, et les commissions n\'influencent pas nos choix.</p>',
 methode:'<h2>Notre méthode</h2><p>Nous retenons des produits parmi les mieux notés par un grand nombre d\'acheteurs, les plus populaires et au meilleur rapport qualité-prix, adaptés à la personne qui va les recevoir. Les sélections sont enrichies chaque semaine et revues avant chaque grande fête. Nous ne publions ni avis inventés ni notes fictives.</p>',
 mentions:'<h2>Mentions légales</h2><h3>1. Éditeur du site</h3><p>Le présent site, accessible à l\'adresse : https://leboncadeau.net, est édité par :</p><ul><li>Créateur : Florentin Leclercq</li><li>Statut : particulier, éditeur à titre non professionnel</li><li>Adresse : Warmeriville (France)</li><li>Email : <a href="mailto:leboncadeu@gmail.com">leboncadeu@gmail.com</a></li><li>Directeur de la publication : Florentin Leclercq</li><li>Webmaster : Florentin Leclercq</li></ul><h3>2. Hébergement</h3><p>Le site est hébergé par :</p><ul><li>Netlify, Inc.</li><li>Adresse : 101 2nd Street, San Francisco, CA 94105, États-Unis</li><li>Site : https://www.netlify.com</li></ul><h3>3. Propriété intellectuelle</h3><p>L\'ensemble des textes, illustrations et éléments graphiques de ce site est la propriété de son éditeur, sauf mention contraire. Toute reproduction, totale ou partielle, sans autorisation préalable est interdite. Les noms de marques et d\'enseignes cités appartiennent à leurs propriétaires respectifs.</p><h3>4. Responsabilité</h3><p>Les informations publiées sur ce site sont fournies à titre indicatif, pour aider au choix d\'un cadeau. L\'éditeur s\'efforce de les tenir à jour mais ne peut garantir leur exactitude ni leur exhaustivité.</p><p>Les produits présentés sont vendus par des boutiques tierces (Amazon…). L\'éditeur n\'est ni vendeur ni revendeur : la commande, le paiement, la livraison, le service après-vente et les garanties relèvent exclusivement de la boutique choisie.</p><p>L\'éditeur ne peut être tenu responsable du contenu des sites vers lesquels pointent les liens, ni d\'une indisponibilité temporaire du site.</p><h3>5. Liens d\'affiliation</h3><p>Le Bon Cadeau participe au Programme Partenaires d\'Amazon EU, un programme d\'affiliation conçu pour permettre à des sites de percevoir une rémunération grâce à la création de liens vers Amazon.fr. Le site peut aussi participer à d\'autres programmes d\'affiliation. Ces commissions n\'entraînent aucun surcoût pour l\'acheteur. <a href="/transparence/">En savoir plus</a></p><h3>6. Données personnelles</h3><p>Le traitement des données personnelles est régi par le Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 (RGPD) et la loi n° 78-17 du 6 janvier 1978 modifiée relative à l\'informatique, aux fichiers et aux libertés.</p><p>Le site ne demande la création d\'aucun compte, ne contient aucun formulaire, ne dépose aucun cookie et ne collecte aucune donnée permettant de vous identifier.</p><p>Pour connaître la fréquentation du site et savoir quelles idées intéressent les visiteurs, nous utilisons Umami, un outil de mesure d\'audience sans cookie. Il produit uniquement des statistiques anonymes et agrégées (pages consultées, clics sur les liens vers les boutiques, site de provenance, type d\'appareil, pays), sans identifier les visiteurs ni les suivre d\'un site à l\'autre. Les adresses IP ne sont pas conservées.</p><p>Les polices de caractères sont hébergées sur le site lui-même. Pour assurer la sécurité et le bon fonctionnement du service, l\'hébergeur peut enregistrer des données techniques de connexion, comme l\'adresse IP, selon sa propre politique de confidentialité.</p><p>Lorsque vous cliquez sur un lien vers une boutique, vous quittez le site : la boutique applique alors sa propre politique de confidentialité et de cookies.</p><p>Pour toute question ou pour exercer vos droits, écrivez à leboncadeu@gmail.com. Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).</p><h3>7. Prix et disponibilité</h3><p>Les prix indiqués sont des fourchettes indicatives. Le prix et la disponibilité affichés par la boutique au moment de l\'achat font foi.</p><h3>8. Droit applicable</h3><p>Le site est soumis au droit français.</p><p>En cas de litige et à défaut de résolution amiable, les tribunaux français seront seuls compétents.</p>'
};

const LEGP={mentions:'/mentions-legales/',transparence:'/transparence/',methode:'/notre-methode/'};
const PATH=k=>k==='accueil'?'/':(LEGP[k]||'/idees-cadeaux/'+k+'/');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amz=q=>'https://www.amazon.fr/s?k='+encodeURIComponent(q)+(AFF.amazonTag?'&tag='+encodeURIComponent(AFF.amazonTag):'');
const amzP=a=>'https://www.amazon.fr/dp/'+a+'?tag='+encodeURIComponent(AFF.amazonTag);
const awin=(m,u)=>m.actif?'https://www.awin1.com/cread.php?awinmid='+m.mid+'&awinaffid='+AFF.awinId+'&ued='+encodeURIComponent(u):u;
const lienP=x=>AFF[x.pr]&&AFF[x.pr].mid?awin(AFF[x.pr],x.li):x.li;
const fnac=q=>awin(AFF.fnac,'https://www.fnac.com/SearchResult/ResultList.aspx?Search='+encodeURIComponent(q));
const darty=q=>awin(AFF.darty,'https://www.darty.com/nav/recherche?text='+encodeURIComponent(q));
const L=(u,t,c)=>'<a class="btn'+(c?' '+c:'')+'" href="'+esc(u)+'" target="_blank" rel="sponsored nofollow noopener">'+t+'</a>';
const card=x=>'<article class="card"><div class="ic"><svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">'+(I[x.ic]||I.maison)+'</svg></div>'+(x.b?'<span class="badge">'+esc(x.b)+'</span>':'')+'<h3>'+esc(x.n)+'</h3>'+(x.m?'<div class="pick">Notre choix : '+esc(x.m)+'</div>':'')+'<div class="price">'+esc(x.p)+'</div><p>'+esc(x.w)+'</p><div class="shops">'+(x.li?L(lienP(x),'Voir sur '+esc(x.bo)):x.a?L(amzP(x.a),'Voir le produit sur Amazon'):L(amz(x.q),'Voir les modèles sur Amazon'))+(AFF.fnac.actif?L(fnac(x.q),'Fnac','o'):'')+(AFF.darty.actif&&/\b(tech|maison)\b/.test(x.t)?L(darty(x.q),'Darty','o'):'')+'</div></article>';

const $=id=>document.getElementById(id);
const mesure=(n,d)=>{try{if(window.umami&&umami.track)umami.track(n,d)}catch(e){}};
let CUR=PG.accueil,B='',SP=new Set(),SU=new Set(),SHOW=12,UMORE=false;
const POUR=[['homme','Homme'],['femme','Femme'],['ado','Ado'],['enfant','Enfant'],['grandsparents','Grands-parents']];
const UNIV=[['tech','High-tech'],['maison','Maison'],['beaute','Beauté'],['sport','Sport'],['jeux','Jeux'],['gourmand','Gourmand'],['mode','Mode'],['livres','Livres'],['voyage','Voyage'],['perso','Personnalisé'],['original','Original'],['nature','Nature'],['ecolo','Écolo'],['animaux','Animaux']];
const BUD=[['','Tous les prix'],['b20','− 20 €'],['b30','− 30 €'],['b50','− 50 €'],['b100','− 100 €'],['b200','− 200 €']];
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const chip=(g,k,v,on)=>'<button type="button" data-g="'+g+'" data-v="'+k+'" aria-pressed="'+on+'">'+v+'</button>';
const qs=document.querySelector.bind(document);
function filtres(){
 const f=CUR.f||'tous';
 qs('#fg-pour').hidden=POUR.some(([k])=>k===f);
 qs('#fg-budget').hidden=BUD.some(([k])=>k&&k===f);
 const uHide=UNIV.some(([k])=>k===f);
 qs('#affiner').hidden=uHide;
 if(f==='tous')qs('#affiner').open=true;
 qs('[data-g=pour]').innerHTML=POUR.map(([k,v])=>chip('pour',k,v,SP.has(k))).join('');
 qs('[data-g=budget]').innerHTML=BUD.map(([k,v])=>chip('budget',k,v,k===B)).join('');
 const uv=UMORE?UNIV:UNIV.slice(0,8).concat(UNIV.slice(8).filter(([k])=>SU.has(k)));
 qs('[data-g=univers]').innerHTML=uv.map(([k,v])=>chip('univers',k,v,SU.has(k))).join('')+(UMORE?'':'<button type="button" class="plus" data-g="plus">+ autres</button>');
}
function etat(){
 const p=new URLSearchParams();
 if(SP.size)p.set('pour',[...SP].join(','));if(B)p.set('budget',B);if(SU.size)p.set('univers',[...SU].join(','));
 const q=$('q').value.trim();if(q)p.set('q',q);
 const u=location.pathname+(p.toString()?'?'+p.toString():'')+location.hash;
 try{history.replaceState(null,'',u)}catch(e){}
}
function lireEtat(){
 const p=new URLSearchParams(location.search);
 SP=new Set((p.get('pour')||'').split(',').filter(k=>POUR.some(x=>x[0]===k)));
 SU=new Set((p.get('univers')||'').split(',').filter(k=>UNIV.some(x=>x[0]===k)));
 B=BUD.some(x=>x[0]===p.get('budget'))?p.get('budget'):'';
 $('q').value=p.get('q')||'';
 if(SU.size)qs('#affiner').open=true;
}
function draw(keep){
 if(!keep)SHOW=12;
 const q=norm($('q').value.trim()),f=CUR.f||'tous';
 const r=P.filter(x=>{const t=x.t.split(' ');return (f==='tous'||t.includes(f))&&(!B||t.includes(B))&&(!SP.size||t.some(k=>SP.has(k)))&&(!SU.size||t.some(k=>SU.has(k)))&&(!q||norm(x.n+' '+x.w+' '+x.m).includes(q))});
 $('grid').innerHTML=r.length?r.slice(0,SHOW).map(card).join(''):'<p class="empty">Aucune idée ne correspond à tous ces critères. Retirez un filtre pour voir plus d\'idées.</p>';
 $('count').textContent=r.length+(r.length>1?' idées':' idée');
 const reste=r.length-SHOW;$('more').hidden=reste<=0;$('more').textContent='Voir plus d\'idées ('+Math.max(reste,0)+')';
 $('reset').hidden=!(SP.size||SU.size||B||q);
 $('tips').innerHTML=CUR.c&&CUR.c.length?'<h3>Nos conseils pour bien choisir</h3><ul>'+CUR.c.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'';$('tips').hidden=!(CUR.c&&CUR.c.length);
 filtres();etat();
}
qs('.finder').addEventListener('click',e=>{const b=e.target.closest('button[data-g]');if(!b)return;const g=b.dataset.g,v=b.dataset.v;
 if(g==='plus'){UMORE=true;filtres();return;}
 if(g==='budget')B=v;else{const S=g==='pour'?SP:SU;S.has(v)?S.delete(v):S.add(v);}
 mesure('filtre',{groupe:g,valeur:v||'tous',page:location.pathname});
 draw();});
$('q').addEventListener('input',()=>draw());
$('q').addEventListener('change',()=>{const q=$('q').value.trim();if(q.length>=3)mesure('recherche',{texte:q.slice(0,40).toLowerCase(),page:location.pathname});});
/* Mesure d'audience sans cookie (Umami) : clics vers les boutiques */
document.addEventListener('click',e=>{const a=e.target.closest('a[rel~=sponsored]');if(!a)return;const c=a.closest('article');const n=c&&c.querySelector('h3')?c.querySelector('h3').textContent.trim():'';const amz=/amazon\./.test(a.href);mesure(amz?'clic-amazon':'clic-boutique',{produit:n.slice(0,60),page:location.pathname});});
$('more').addEventListener('click',()=>{SHOW+=12;draw(true);mesure('voir-plus',{page:location.pathname});});
$('reset').addEventListener('click',()=>{SP.clear();SU.clear();B='';$('q').value='';draw();});
function route(){
 const k=document.body.dataset.page||'accueil';
 if(k==='guide'||k==='guides')return;
 document.body.classList.toggle('inner',k!=='accueil');
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')===PATH(k)));
 if(LEGAL[k]){$('legal').innerHTML=LEGAL[k];$('legal').hidden=false;$('list').hidden=true;$('home').hidden=true;}
 else{
  const g=PG[k]||PG.accueil;
  $('legal').hidden=true;$('list').hidden=false;$('home').hidden=k!=='accueil';
  CUR=g;lireEtat();draw();
 }
}


/* Menu latéral */
const dr=$('drawer'),mb=$('menu');
function menu(o){document.body.classList.toggle('open',o);dr.inert=!o;mb.setAttribute('aria-expanded',o);if(o)$('close').focus();else mb.focus({preventScroll:true});}
mb.addEventListener('click',()=>menu(true));
$('close').addEventListener('click',()=>menu(false));
$('veil').addEventListener('click',()=>menu(false));
dr.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open'))menu(false)});

/* Chargement des données (window.DATA sert seulement pour l'aperçu hors ligne) */
(async()=>{
 try{
  const get=async f=>{const r=await fetch(f,{cache:"no-cache"});if(!r.ok)throw new Error(f);return r.json()};
  const d=window.DATA||{produits:await get("/data/produits.json"),pages:await get("/data/pages.json")};
  P=d.produits.map(x=>({n:x.nom,ic:x.icone,p:x.prix,q:x.recherche,w:x.pourquoi,t:x.tags.join(" "),b:x.badge||'',a:x.asin||'',m:x.modele||'',li:x.lien||'',bo:x.boutique||'',pr:x.prog||''})).sort((a,b)=>(b.b?1:0)-(a.b?1:0));
  for(const [k,v] of Object.entries(d.pages))PG[k]={h:v.titre,i:v.intro,f:v.filtre,l:v.sousTitre,c:v.conseils||[]};
  CUR=PG.accueil;
  /* Anciennes adresses en #rubrique : redirection vers la vraie page */
  const hk=location.hash.slice(1);if(hk&&hk!=="accueil"&&(PG[hk]||LEGAL[hk])){location.replace(PATH(hk));return;}
  route();
 }catch(e){$("grid").innerHTML="<p class=\"empty\">Les idées n'ont pas pu se charger. Rechargez la page.</p>";}
})();
}
