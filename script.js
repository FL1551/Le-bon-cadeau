{
/* Réglages : collez ici vos identifiants d'affiliation */
const AFF={amazonTag:'leboncadeau0e-21',fnacAwin:'',dartyAwin:''};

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
 drone:'<rect x="18" y="20" width="12" height="8" rx="3" fill="#fff"/><path d="M18 22L9 14M30 22l9-8M18 26l-9 8M30 26l9 8" stroke="#fff" stroke-width="3"/><circle cx="9" cy="14" r="4" fill="#fff"/><circle cx="39" cy="14" r="4" fill="#fff"/><circle cx="9" cy="34" r="4" fill="#fff"/><circle cx="39" cy="34" r="4" fill="#fff"/>'
};

/* t = étiquettes : budgets (b20…b200), profils, occasions */
/* Les produits et les pages sont dans data/produits.json et data/pages.json */
let P=[];
const PG={};

const LEGAL={
 transparence:'<h2>Transparence et affiliation</h2><p>Le Bon Cadeau est financé par l\'affiliation. Quand vous cliquez sur un lien vers Amazon, la Fnac, Darty, Boulanger ou d\'autres boutiques puis achetez un produit, nous pouvons toucher une commission. Le prix que vous payez reste le même.</p><p>En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises.</p><p>Aucune marque ne paie pour apparaître dans nos sélections, et les commissions n\'influencent pas nos choix.</p>',
 methode:'<h2>Notre méthode</h2><p>Nous retenons des produits disponibles chez au moins deux grandes enseignes, bien notés par un grand nombre d\'acheteurs, et adaptés à la personne qui va les recevoir. Les sélections sont revues chaque mois et avant chaque grande fête. Nous ne publions ni avis inventés ni notes fictives.</p>',
 mentions:'<h2>Mentions légales</h2><h3>Éditeur</h3><p>Le site leboncadeau.net est édité par un particulier, à titre non professionnel. Conformément à l\'article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l\'économie numérique (LCEN), l\'éditeur a choisi de préserver son anonymat ; ses informations d\'identification ont été communiquées à l\'hébergeur.</p><p>Contact : <strong>__EMAIL__</strong></p><h3>Hébergeur</h3><p>Cloudflare, Inc.<br>101 Townsend St, San Francisco, CA 94107, États-Unis<br>Téléphone : +1 (650) 319-8930</p><h3>Affiliation</h3><p>Le Bon Cadeau participe au Programme Partenaires d\'Amazon EU, un programme d\'affiliation conçu pour permettre à des sites de percevoir une rémunération grâce à la création de liens vers Amazon.fr. Le site peut aussi participer à d\'autres programmes d\'affiliation. Ces commissions n\'entraînent aucun surcoût pour l\'acheteur. <a href="#transparence">En savoir plus</a></p><h3>Données personnelles et cookies</h3><p>Ce site ne demande la création d\'aucun compte, ne collecte aucune donnée personnelle et ne dépose aucun cookie. Les polices de caractères sont hébergées sur le site lui-même. Lorsque vous cliquez sur un lien vers une boutique (Amazon, Fnac, Darty…), vous quittez le site : la boutique applique alors sa propre politique de confidentialité et de cookies.</p><h3>Propriété intellectuelle</h3><p>Les textes et illustrations de ce site sont la propriété de leur auteur. Les noms de marques et d\'enseignes cités appartiennent à leurs propriétaires respectifs.</p><h3>Prix et disponibilité</h3><p>Les prix indiqués sont des fourchettes indicatives. Le prix et la disponibilité affichés par la boutique au moment de l\'achat font foi.</p>'
};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amz=q=>'https://www.amazon.fr/s?k='+encodeURIComponent(q)+(AFF.amazonTag?'&tag='+encodeURIComponent(AFF.amazonTag):'');
const fnac=q=>'https://www.fnac.com/SearchResult/ResultList.aspx?Search='+encodeURIComponent(q);
const darty=q=>'https://www.darty.com/nav/recherche?text='+encodeURIComponent(q);
const L=(u,t,c)=>'<a class="btn'+(c?' '+c:'')+'" href="'+esc(u)+'" target="_blank" rel="sponsored nofollow noopener">'+t+'</a>';
const card=x=>'<article class="card"><div class="ic"><svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">'+(I[x.ic]||I.maison)+'</svg></div>'+(x.b?'<span class="badge">'+esc(x.b)+'</span>':'')+'<h3>'+esc(x.n)+'</h3><div class="price">'+esc(x.p)+'</div><p>'+esc(x.w)+'</p><div class="shops">'+L(amz(x.q),'Voir sur Amazon')+L(fnac(x.q),'Fnac','o')+(/\b(tech|maison)\b/.test(x.t)?L(darty(x.q),'Darty','o'):'')+'</div></article>';

const $=id=>document.getElementById(id);
$('btiles').innerHTML=[['budget-20','20 €'],['budget-30','30 €'],['budget-50','50 €'],['budget-100','100 €'],['budget-200','200 €']].map(([h,v])=>'<a class="tile" href="#'+h+'">Moins de<span>'+v+'</span></a>').join('');
$('utiles').innerHTML=[['tech','High-tech'],['maison','Maison et cuisine'],['beaute','Beauté et bien-être'],['sport','Sport et plein air'],['jeux','Jeux et loisirs'],['gourmand','Gourmand'],['voyage','Voyage'],['nature','Nature et jardin'],['animaux','Animaux'],['ecolo','Écolo'],['personnalise','Personnalisé'],['original','Original']].map(([h,v])=>'<a class="tile" href="#'+h+'">'+v+'</a>').join('');
$('ptiles').innerHTML=[['homme','Homme'],['femme','Femme'],['ado','Ado'],['gamer','Gamer'],['enfant','Enfant'],['grands-parents','Grands-parents'],['teletravail','Télétravail'],['secret-santa','Secret Santa'],['saint-valentin','Saint-Valentin'],['derniere-minute','Dernière minute']].map(([h,v])=>'<a class="tile" href="#'+h+'">'+v+'</a>').join('');

let CUR=PG.accueil,B='';
const BUD=[['','Tous les prix'],['b20','− 20 €'],['b30','− 30 €'],['b50','− 50 €'],['b100','− 100 €'],['b200','− 200 €']];
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function draw(){
 const q=norm($('q').value.trim());
 const r=P.filter(x=>{const t=x.t.split(' ');return t.includes(CUR.f)&&(!B||t.includes(B))&&(!q||norm(x.n+' '+x.w).includes(q))});
 $('grid').innerHTML=r.length?r.map(card).join(''):'<p class="empty">Aucune idée ne correspond. Essayez un autre mot ou un autre budget.</p>';
 $('tips').innerHTML=CUR.c&&CUR.c.length?'<h3>Nos conseils pour bien choisir</h3><ul>'+CUR.c.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'';$('tips').hidden=!(CUR.c&&CUR.c.length);
 $('count').textContent=r.length+(r.length>1?' idées':' idée');
 $('chips').innerHTML=BUD.map(([k,v])=>'<button type="button" data-b="'+k+'" aria-pressed="'+(k===B)+'">'+v+'</button>').join('');
}
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;B=b.dataset.b;draw();});
$('q').addEventListener('input',draw);
function route(){
 const k=(location.hash||'#accueil').slice(1);
 document.body.classList.toggle('inner',k!=='accueil');
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+k));
 if(LEGAL[k]){$('legal').innerHTML=LEGAL[k];$('legal').hidden=false;$('list').hidden=true;$('home').hidden=true;$('ptitle').textContent='Le Bon Cadeau';$('pintro').textContent='Qui nous sommes et comment le site fonctionne.';}
 else{
  const g=PG[k]||PG.accueil;
  $('legal').hidden=true;$('list').hidden=false;$('home').hidden=k!=='accueil'&&!!PG[k];
  $('ptitle').textContent=g.h;$('pintro').textContent=g.i;$('ltitle').textContent=g.l;
  CUR=g;B='';$('q').value='';draw();
  document.title=(k==='accueil'?'Le Bon Cadeau – Idées cadeaux pour tous les budgets':g.h+' – Le Bon Cadeau');
 }
 if(location.hash&&location.hash!=='#accueil')window.scrollTo({top:0});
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
  const d=window.DATA||{produits:await get("data/produits.json"),pages:await get("data/pages.json")};
  P=d.produits.map(x=>({n:x.nom,ic:x.icone,p:x.prix,q:x.recherche,w:x.pourquoi,t:x.tags.join(" "),b:x.badge||''})).sort((a,b)=>(b.b?1:0)-(a.b?1:0));
  for(const [k,v] of Object.entries(d.pages))PG[k]={h:v.titre,i:v.intro,f:v.filtre,l:v.sousTitre,c:v.conseils||[]};
  CUR=PG.accueil;addEventListener("hashchange",route);route();
 }catch(e){$("grid").innerHTML="<p class=\"empty\">Les idées n'ont pas pu se charger. Rechargez la page.</p>";}
})();
}
