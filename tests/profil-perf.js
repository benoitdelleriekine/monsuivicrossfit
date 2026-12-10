/* Profil de performance (repères Praxis) : notes, radar, lecture des priorités, portes d'accès, saisie. */
const {boot}=require('./_boot.js');
let ko=0;const T=(n,c,x)=>{if(!c)ko++;console.log(`  ${c?'✓':'✗'} ${n}${x!=null?'  ('+x+')':''}`)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return iso(d)};
const store={};
const R=boot(store);const S=R.S,K=global.window.KPI;
const act=(a,v)=>R.fire('click',{target:{closest:sel=>sel==='[data-act]'?{dataset:{act:a,v},getAttribute:n=>n==='data-v'?v:null}:null}});
const set=(w,r,extra)=>Object.assign({weight:w,reps:r,diff:0},extra||{});
const ses=(date,entries,metcons)=>({id:'s'+date+Math.random(),date,entries:entries.map(([id,sets])=>({id:id+date,movementId:id,sets})),metcons:metcons||[],feel:3,note:''});

console.log('\n═══ Échelle des niveaux ═══\n');
T('sous Int : part du repère (100 / 130 → 0,77)',Math.abs(K.pfScore(100,[130,170,205],false)-100/130)<1e-9);
T('Int pile : 1',K.pfScore(130,[130,170,205],false)===1);
T('à mi-chemin Int → Rx : 1,5',K.pfScore(150,[130,170,205],false)===1.5);
T('au-delà d\'Élite : plafonné à 3',K.pfScore(300,[130,170,205],false)===3);
T('temps : plus court = mieux (7:00 au rameur = Rx)',K.pfScore(420,[450,420,400],true)===2);
T('temps plus lent que Int : 7:30 / 8:20 = 0,9',Math.abs(K.pfScore(500,[450,420,400],true)-0.9)<1e-9);
T('Rx = Élite (weighted pull-up homme) : atteindre Rx vaut Élite',K.pfScore(123,[102.5,123,123],false)===3);
T('repère Int seul : plafonné à 1',K.pfScore(100,[91],false)===1);
T('repère Int à 0 (BMU femme) : la première rép = Int',K.pfScore(1,[0,5,30],false)>=1);
T('rayon : Int au milieu, Rx aux 3/4, Élite au bord',K.pfRad(1)===.5&&K.pfRad(2)===.75&&K.pfRad(3)===1&&K.pfRad(.5)===.25);
T('saisie d\'un temps : 7:30, 7,30, 7.30',[["7:30"],["7,30"],["7.30"]].every(([s])=>K.pfParse({k:'t'},s)===450));
T('saisie d\'un temps : 1:02:05 et « 25 » minutes',K.pfParse({k:'t'},'1:02:05')===3725&&K.pfParse({k:'t'},'25')===1500);
T('saisie refusée : 7:75, texte, zéro',K.pfParse({k:'t'},'7:75')==null&&K.pfParse({k:'kg'},'abc')==null&&K.pfParse({k:'kg'},'0')==null);
T('saisie d\'une charge avec virgule',K.pfParse({k:'kg'},'42,5')===42.5);

console.log('\n═══ Sans profil ni données ═══\n');
let D=K.pfData();
T('aucun test : rien de compté, pas de plantage',D.tested===0&&D.overall==null);
T('aucune porte bloquante sans poids de corps (critères inconnus)',D.gates.every(g=>g.its.every(x=>x.st!=='ko')));
const page0=R.HOST&&1;let html0='';try{S.tab='progres';S.ps='perf';R.render();html0=R.doc.getElementById('app').innerHTML}catch(e){html0='ERR '+e.message}
T('page affichée sans profil, avec l\'invitation à le compléter',/Complète ton profil/.test(html0)&&/Profil de performance/.test(html0),html0.slice(0,60));

console.log('\n═══ Chiffres du rapport Praxis (homme, 82 kg) ═══\n');
S.profile={sex:'m',age:36,bw:82,name:'Benoît'};
S.sessions=[
 ses(ago(120),[['back-squat',[set(90,1)]],['snatch',[set(40,1)]]]),
 ses(ago(20),[['back-squat',[set(100,1,{diff:0})]],['front-squat',[set(75,1)]],['deadlift',[set(125,1)]],['strict-press',[set(45,1)]],['bench',[set(75,1)]],['thruster',[set(40,1)]]]),
 ses(ago(10),[['snatch',[set(42.5,1)]],['clean-jerk',[set(55,1)]],['power-clean',[set(45,1)]],['power-snatch',[set(42,1)]],
  ['pull-up',[set(8,1),set(0,4,{level:6}),set(0,12,{level:5})]],['t2b',[set(0,6,{level:1})]]],
  [{id:'m1',name:'Fran',format:'fortime',rx:true,items:[],res:{mode:'time',secs:355}}])
];
S.updatedAt=Date.now();K.reset();D=K.pfData();
const r=id=>D.R[id];
T('back squat : 1 rép sans réserve = 1RM de 100 kg',r('back-squat').v===100,r('back-squat').v);
T('weighted pull-up : poids de corps inclus (82 + 8 = 90)',r('wpu').v===90,r('wpu').v);
T('strict pull-ups : seules les séries « Strict » comptent (4, pas 12)',r('spu').v===4);
T('toes-to-bar à l\'échelle « Knees to chest » : pas compté comme T2B',r('t2b').v==null);
T('Fran RX en 5:55, depuis le metcon',r('fran').v===355);
T('repères homme : back squat 130 / 170 / 205',r('back-squat').lv.join()==='130,170,205');
T('weighted pull-up : repères calculés sur 82 kg (102,5 / 123)',r('wpu').lv.join()==='102.5,123,123',r('wpu').lv.join());
T('objectif choisi automatiquement : Int',D.goal===0&&D.auto);
T('force : note sous Int, entre 0,6 et 0,85',D.axes[0].sc>.6&&D.axes[0].sc<.85,D.axes[0].sc.toFixed(3));
T('haltéro : note sous Int',D.axes[1].sc>.4&&D.axes[1].sc<.7,D.axes[1].sc.toFixed(3));
T('gym stricte : 4 / 8 = 0,5',Math.abs(D.axes[2].sc-.5)<1e-9);
T('moteur et gym dynamique : à tester (pas comptés comme 0)',D.axes[3].sc==null&&D.axes[4].sc==null);
T('niveau global = moyenne des axes testés seulement',Math.abs(D.overall-(D.axes[0].sc+D.axes[1].sc+D.axes[2].sc)/3)<1e-9);
T('il y a 3 mois : squat 90 et arraché 40 seulement',r('back-squat').pv===90&&r('snatch').pv===40);
T('statut : écart pour le thruster (40 / 78)',r('thruster').st==='gap');
T('statut : écart pour le weighted pull-up (90 / 102,5 = 88 %, à moins de 10 %)',r('wpu').st==='gap',r('wpu').st);
T('compteurs cohérents avec les critères testés',D.cnt.met+D.cnt.close+D.cnt.gap===D.tested,JSON.stringify(D.cnt)+' '+D.tested);
const L=D.lecture.L;
T('lecture : trois priorités au plus, P1 en tête',L.length<=3&&L[0].lab==='P1');
T('priorités classées de la plus éloignée de l\'objectif à la plus proche',L.every((x,i)=>!i||L[i-1].p<=x.p));
T('P1 = force des jambes, lue sur le squat ; tirage juste derrière (4 strict pull-ups sur 8)',L[0].id==='jambes'&&L[1].id==='tirage'&&/Strict Pull-Ups/.test(L[1].ev)&&/1,10 × PdC/.test(L[1].ev),L.map(x=>x.lab+' '+x.t).join(', '));
const jb=D.lecture.all.find(x=>x.id==='jambes');
T('force des jambes lue sur le squat (1,22 × PdC, ligne Int 1,40), pas sur le thruster',jb&&/^Back Squat à 1,22 × PdC \(ligne Int 1,40\)/.test(jb.ev),jb&&jb.ev);
const tc=D.lecture.all.find(x=>x.id==='tech');
T('technique d\'haltéro repérée par le % du squat, avec la réserve vidéo',tc&&/(Arraché|Épaulé-jeté) à \d+ % de ton squat \(ligne Int (50|65) %\)/.test(tc.ev)&&/vidéo/.test(tc.ev),tc&&tc.ev);
T('domaines jamais testés signalés à part',D.lecture.unk.includes('moteur'));
const gate=id=>D.gates.find(g=>g.id===id);
T('porte C2B : weighted pull-up visé 109,1 kg, pas atteint',gate('c2b')&&gate('c2b').its.find(x=>x.id==='g-wpu').need===109.1&&gate('c2b').its.find(x=>x.id==='g-wpu').st==='ko');
T('porte HSPU strict : press 70 % du PdC (57,4 kg), pas atteint',gate('shspu')&&gate('shspu').its[0].need===57.4&&gate('shspu').its[0].st==='ko');
T('porte T2B : renvoie au programme skill TTB',gate('t2b')&&gate('t2b').skill==='ttb');

T('pourcentage sous Int arrondi vers le bas (99,6 % → 99 %)',K.pfLvTxt(.996)==='99 % du niveau Int');
console.log('\n═══ Saisie à la main ═══\n');
R.doc.getElementById('pfin-row2k').value='7:20';act('pflog','row2k');
D=K.pfData();
T('Row 2 000 m noté 7:20 : rangé en secondes dans S.tests',S.tests['kpi:row2k']&&S.tests['kpi:row2k'][0].v===440);
T('moteur : axe renseigné, au-delà de Int',D.axes[4].sc>1&&D.axes[4].sc<2,D.axes[4].sc);
T('le test est sauvegardé (localStorage)',/kpi:row2k/.test(Object.values(store).join('')));
R.doc.getElementById('pfin-back-squat').value='95';act('pflog','back-squat');D=K.pfData();
T('une saisie plus faible ne remplace pas la séance',D.R['back-squat'].v===100&&D.R['back-squat'].val.man===false);
R.doc.getElementById('pfin-back-squat').value='110';act('pflog','back-squat');D=K.pfData();
T('une saisie plus forte prend le dessus (110, notée à la main)',D.R['back-squat'].v===110&&D.R['back-squat'].val.man===true);
act('pfunlog','back-squat');D=K.pfData();
T('« Supprimer le dernier test » retire 110',D.R['back-squat'].v===100&&S.tests['kpi:back-squat'].length===1);
R.doc.getElementById('pfin-g-tuck').value='5';act('pflog','g-tuck');D=K.pfData();
T('porte BMU : 5 tuck lever raises cochés',D.gates.find(g=>g.id==='bmu').its.find(x=>x.id==='g-tuck').st==='ok');
R.doc.getElementById('pfin-c2b-g-c2bs').value='2';R.fire('click',{target:{closest:sel=>sel==='[data-act]'?{dataset:{act:'pflog',v:'g-c2bs',i:'pfin-c2b-g-c2bs'}}:null}});
T('critère partagé (C2B et RMU) : saisi une fois, vu dans les deux portes',S.tests['kpi:g-c2bs'][0].v===2&&K.pfData().gates.filter(g=>g.its.some(x=>x.id==='g-c2bs'&&x.v===2)).length===2);
R.doc.getElementById('pfin-du').value='35';act('pflog','du');D=K.pfData();
T('règle 1 (la force d\'abord) : 35 double-unders sur 50 ne passent pas devant la force des jambes',D.lecture.L[0].id==='jambes'&&D.lecture.all.find(x=>x.id==='corde'),D.lecture.L.map(x=>x.t).join(', '));
const before=JSON.stringify(S.tests);R.doc.getElementById('pfin-row5k').value='abc';
global.alert=()=>{};act('pflog','row5k');
T('saisie invalide : rien n\'est enregistré',JSON.stringify(S.tests)===before);

console.log('\n═══ Objectif, acquis et femme ═══\n');
act('pfgoal','1');D=K.pfData();
T('objectif Rx choisi : cible du squat = 170',D.goal===1&&!D.auto&&D.R['back-squat'].t===170);
T('critère au repère Int seul : cible Int conservée (bench 91)',D.R['bench'].t===91);
act('pfgoal','1');D=K.pfData();
T('re-toucher Rx : retour au choix automatique',D.auto&&D.goal===0);
S.sessions.push(ses(ago(2),[['c2b',[set(0,3,{level:1})]]]));S.updatedAt=Date.now()+1;D=K.pfData();
T('C2B fait en kipping : la porte C2B disparaît (skill acquis)',!D.gates.find(g=>g.id==='c2b'));
S.profile={sex:'f',age:34,bw:65,name:'Fanny'};D=K.pfData();
T('profil femme : back squat 88 / 115 / 140',D.R['back-squat'].lv.join()==='88,115,140');
T('profil femme : weighted pull-up 1,10 × 65 = 71,5',D.R['wpu'].lv[0]===71.5);
T('profil femme : bench sans repère publié, non compté',D.R['bench'].lv==null&&D.total===D.rows.filter(x=>x.K.ax!=='sport'&&x.lv).length);

console.log('\n═══ Affichage ═══\n');
S.profile={sex:'m',age:36,bw:82,name:'Benoît'};
S.tab='progres';S.ps=null;R.render();const home=R.doc.getElementById('app').innerHTML;
T('accueil Progrès : la carte « Profil athlète » n\'y est plus',!/Profil athlète/.test(home));
S.tab='profil';S.ps=null;S.profTab=null;R.render();const prof=R.doc.getElementById('app').innerHTML;
T('onglet Profil : espace Athlète par défaut, radar et priorités',/aria-pressed="true">Athlète/.test(prof)&&/Radar de performance/.test(prof)&&/Tes priorités/.test(prof)&&!/id="pn"/.test(prof));
T('Explorer : recherche et une seule carte « Mes mouvements et records »',/data-act="mqgo"/.test(home)&&/class="x-big x-wide" data-act="psub" data-v="mouvements"/.test(home)&&!/data-act="records"/.test(home));
S.tab='progres';act('mqgo');T('« Chercher un mouvement » ouvre Mes mouvements, recherche vide',S.ps==='mouvements'&&S.mq==='');
S.tab='profil';act('goprog','mouvements');T('raccourci « Mes mouvements et records » depuis le profil',S.tab==='progres'&&S.ps==='mouvements'&&!S.records);
act('records');T('ancienne entrée « Records » : redirigée vers Mes mouvements',S.ps==='mouvements'&&!S.records);
{const pg=R.doc.getElementById('app').innerHTML;T('Mes mouvements : bandeau des records en tête et tri « Records »',/Records et premières fois/.test(pg)&&/data-act="msort" data-v="rec"/.test(pg));}
act('fiche','back-squat');{const f=R.doc.getElementById('app').innerHTML;T('fiche : date du record et progression des records',/Record du /.test(f)&&/Mes records · \d/.test(f),(f.match(/Mes records · \d+/)||[])[0]);}
act('fclose');
act('proftab','set');T('« Modifier » : onglet Profil, espace Réglages (champs du profil)',S.tab==='profil'&&/id="pn"/.test(R.doc.getElementById('app').innerHTML));
act('proftab','ath');
act('psub','perf');T('la page s\'ouvre dans l\'onglet Profil, retour « ‹ Profil »',S.tab==='profil'&&/‹ Profil/.test(R.doc.getElementById('app').innerHTML));const page=R.doc.getElementById('app').innerHTML;
T('page : radar, lecture, sections et portes',/Radar de performance/.test(page)&&/Lecture de ton profil/.test(page)&&/Portes d'accès/.test(page)&&/Gymnastique stricte/.test(page));
T('page : aucune valeur « NaN » ni « undefined »',!/NaN|undefined/.test(page));
act('pfopen','spu');const p2=R.doc.getElementById('app').innerHTML;
T('ouvrir un critère affiche la saisie',/id="pfin-spu"/.test(p2));
act('pfsec','force');const p3=R.doc.getElementById('app').innerHTML;
T('replier « Force »',!/id="pf-back-squat"/.test(p3)&&/id="pf-snatch"/.test(p3));
act('pfopen','g:rmu:g-c2bs');const p4=R.doc.getElementById('app').innerHTML;
T('saisie ouverte dans une seule porte, identifiant unique',(p4.match(/id="pfin-rmu-g-c2bs"/g)||[]).length===1&&!/id="pfin-c2b-g-c2bs"/.test(p4));
T('texte SVG du radar ≥ 12 px',[...page.matchAll(/font-size="([\d.]+)"/g)].every(m=>+m[1]>=12));

console.log(ko?`\n${ko} échec(s)`:'\nAucune erreur.');process.exitCode=ko?1:0;
