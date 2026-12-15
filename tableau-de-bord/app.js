(()=>{
const $=id=>document.getElementById(id);
let MDP='',J=7,T=null;
try{MDP=sessionStorage.getItem('lbc-mdp')||''}catch(e){}
const nf=n=>new Intl.NumberFormat('fr-FR').format(Math.round(n||0));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NOMS={'/':'Accueil',mobile:'Téléphone',desktop:'Ordinateur',laptop:'Ordinateur portable',tablet:'Tablette',budget:'Budget',pour:'Pour qui'};
const PAYS={FR:'France',BE:'Belgique',CH:'Suisse',CA:'Canada',LU:'Luxembourg',US:'États-Unis',DE:'Allemagne',ES:'Espagne',IT:'Italie',GB:'Royaume-Uni',MA:'Maroc'};
const joli=(s,type)=>{s=String(s||'');if(type==='pays')return PAYS[s]||s;if(type==='pages'){s=s.replace(/^\/idees-cadeaux\//,'').replace(/^\/guides\//,'Guide : ').replace(/\/$/,'').replace(/\?.*$/,'')||'/';s=NOMS[s]||NOMS['/'+s]||s.replace(/-/g,' ');return s.charAt(0).toUpperCase()+s.slice(1);}if(type==='sources')return s?s.replace(/^www\./,''):'Accès direct';if(type==='filtres')return ({b20:'Moins de 20 €',b30:'Moins de 30 €',b50:'Moins de 50 €',b100:'Moins de 100 €',b200:'Moins de 200 €',grandsparents:'Grands-parents',tech:'High-tech',perso:'Personnalisé',tous:'Tous les prix'})[s]||s.charAt(0).toUpperCase()+s.slice(1);return NOMS[s]||s;};
function liste(id,items,type){const el=$(id);if(!items||!items.length){el.innerHTML='<p class="vide">Pas encore de données sur cette période.</p>';return;}const max=Math.max(...items.map(x=>x.n),1);el.innerHTML=items.map(x=>'<div class="row"><span class="lab">'+esc(joli(x.nom,type))+'</span><span class="n">'+nf(x.n)+'</span><span class="bar"><i style="width:'+Math.max(3,x.n/max*100)+'%"></i></span></div>').join('');}
function courbe(pts){const el=$('courbe');if(!pts||!pts.length){el.innerHTML='<p class="vide">Pas encore de données.</p>';return;}const W=600,H=200,P=30,max=Math.max(...pts.map(p=>p.n),1),bw=(W-P)/pts.length;
 const lab=t=>{const d=new Date(String(t).replace(' ','T'));return isNaN(d)?'':(J===1?d.getHours()+'h':d.getDate()+'/'+(d.getMonth()+1));};
 const step=Math.ceil(pts.length/8);
 el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Visites par '+(J===1?'heure':'jour')+'">'+pts.map((p,i)=>{const h=(H-P-8)*p.n/max,x=P+i*bw+bw*0.15;return '<rect x="'+x.toFixed(1)+'" y="'+(H-P-h).toFixed(1)+'" width="'+(bw*0.7).toFixed(1)+'" height="'+Math.max(h,1).toFixed(1)+'" rx="3" fill="#0f3d2e"><title>'+esc(lab(p.t))+' : '+p.n+'</title></rect>'+(i%step===0?'<text x="'+(x+bw*0.35).toFixed(1)+'" y="'+(H-6)+'" font-size="18" text-anchor="middle" fill="#55655e">'+lab(p.t)+'</text>':'');}).join('')+'<text x="2" y="16" font-size="18" fill="#55655e">'+nf(max)+'</text></svg>';}
async function charger(){
 try{
  const r=await fetch('/api/stats?jours='+J,{headers:{'x-mot-de-passe':MDP},cache:'no-store'});
  if(r.status===401){deco('Mot de passe incorrect.');return;}
  const d=await r.json();
  if(!r.ok){deco(d.message||'Le tableau de bord n\'est pas encore configuré.');return;}
  $('login').hidden=true;$('app').hidden=false;
  if(d.enLigne!==null){$('live').hidden=false;$('enligne').textContent=nf(d.enLigne);}
  $('k-clics').textContent=nf(d.clicsAmazon);$('k-visiteurs').textContent=nf(d.visiteurs);$('k-vues').textContent=nf(d.pagesVues);
  $('k-taux').textContent=d.visites?Math.round(d.clicsAmazon/d.visites*100)+' %':'–';
  $('k-ppv').textContent=d.visites?(d.pagesVues/d.visites).toFixed(1).replace('.',','):'–';
  const s=d.visites?Math.round(d.dureeTotale/d.visites):0;$('k-temps').textContent=d.visites?(s>=60?Math.floor(s/60)+' min '+String(s%60).padStart(2,'0'):s+' s'):'–';
  $('t-courbe').textContent='Visites par '+(J===1?'heure':'jour');courbe(d.courbe);
  liste('l-produits',d.produits);liste('l-pages',d.pages,'pages');liste('l-sources',d.sources,'sources');liste('l-filtres',d.filtres,'filtres');liste('l-recherches',d.recherches);liste('l-appareils',d.appareils);liste('l-pays',d.pays,'pays');
  $('maj').textContent='Dernière mise à jour : '+new Date(d.maj).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+(d.erreurs&&d.erreurs.length?' · Données partielles ('+d.erreurs.length+')':'');
 }catch(e){$('maj').textContent='Connexion impossible, nouvel essai dans une minute.';}
}
function deco(msg){MDP='';try{sessionStorage.removeItem('lbc-mdp')}catch(e){}$('app').hidden=true;$('login').hidden=false;$('err').textContent=msg;clearInterval(T);}
function periode(j){J=j;document.querySelectorAll('.per button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.j===J)));charger();}
document.querySelector('.per').addEventListener('click',e=>{const b=e.target.closest('button');if(b)periode(+b.dataset.j);});
$('login').addEventListener('submit',e=>{e.preventDefault();MDP=$('mdp').value;try{sessionStorage.setItem('lbc-mdp',MDP)}catch(x){}$('err').textContent='';periode(J);clearInterval(T);T=setInterval(charger,60000);});
if(MDP){periode(J);T=setInterval(charger,60000);}else{document.querySelectorAll('.per button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.j===J)));}
})();
