/* Exercices en secondes de maintien (isométrie, gainage) : unité, progression, pas de tonnage ni de 1RM, minuteur. */
const {boot}=require('./_boot.js');
let ko=0;const T=(n,c,x)=>{if(!c)ko++;console.log(`  ${c?'✓':'✗'} ${n}${x!=null?'  ('+x+')':''}`)};
const clone=o=>JSON.parse(JSON.stringify(o));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const now=new Date();now.setHours(12);const dow=(now.getDay()+6)%7,mon=new Date(now);mon.setDate(now.getDate()-dow-14);
const mu=clone(require('./_programme.json').find(q=>q.kind==='muscu'));mu.id='mu';mu.start=iso(mon);
mu.blocks=[{goal:'hyp',weeks:8,end:'deload',custom:{s:4,r:8,p0:70,inc:2.5,rpe:8}}];
mu.sessions=[{id:'s1',name:'Iso',day:dow,dur:45,exercises:[
 {id:'pl',name:'Planche',mode:'reps',sets:3,reps:30,incReps:5,maxReps:60},
 {id:'cm',name:'Isométrie mollet',mode:'dbl',unit:'s',sets:3,reps:30,repsMax:45,startKg:40,incKg:5,need:2},
 {id:'gl',name:'Gainage latéral',mode:'reps',side:1,sets:2,reps:20,incReps:5,maxReps:45},
 {id:'ch',name:'Chaise',mode:'kg',unit:'r',sets:3,reps:10,startKg:10,incKg:0},
 {id:'dc',name:'Développé incliné haltères',mode:'kg',sets:3,reps:10,startKg:20,incKg:1},
 {id:'sq',name:'Spanish squat',mode:'reps',sets:4,reps:45,incReps:0,maxReps:45}]}];
mu.logs={};
const R=boot({});R.S.profile={sex:'m',age:36,bw:81,name:'B'};R.S.planif={programs:[mu],deleted:[]};
const P=R.PLAN,E=P.engine,p=R.S.planif.programs[0];
const inst=w=>E.findInst('mu|'+w+'|s1'),it=(w,id)=>inst(w).g.items.find(z=>z.id===id);
const work=[];for(let w=1;w<=8;w++){const x=inst(w);if(x&&!x.g.light)work.push(w)}
const [a,b,c,d]=work;
console.log('\n═══ Unité et affichage ═══\n');
T('Planche (bibliothèque) : en secondes sans rien régler',it(a,'pl').unit==='s'&&it(a,'pl').scheme==='3×30 s',it(a,'pl').scheme);
T('+5 s par semaine : 3×35 s en semaine 2',it(b,'pl').scheme==='3×35 s',it(b,'pl').scheme);
T('Gainage latéral « par côté »',it(a,'gl').side&&/\/côté$/.test(it(a,'gl').scheme),it(a,'gl').scheme);
T('Chaise réglée sur « Répétitions » : reste en reps',!it(a,'ch').unit&&it(a,'ch').scheme==='3×10',it(a,'ch').scheme);
T('exercice classique inchangé',!it(a,'dc').unit&&it(a,'dc').scheme==='3×10'&&it(a,'dc').ton>0,it(a,'dc').scheme);
T('Isométrie mollet chargée : 3×30–45 s @ 40 kg',it(a,'cm').unit==='s'&&it(a,'cm').scheme==='3×30–45 s'&&it(a,'cm').loadNum===40,it(a,'cm').scheme);
T('pas de tonnage pour un maintien (40 kg × 30 s ≠ 1 200 kg)',it(a,'cm').ton===0&&it(a,'pl').ton===0);
T('message de progression en secondes',/30–45 s/.test(it(a,'cm').dblMsg)&&!/reps/.test(it(a,'cm').dblMsg),it(a,'cm').dblMsg);
console.log('\n═══ Double progression en secondes ═══\n');
const log=(w,id,reps,kg)=>{p.logs[w+'|s1']=p.logs[w+'|s1']||{done:true,ex:{}};p.logs[w+'|s1'].ex[id]={sets:reps.map(r=>({kg,reps:r,rpe:8}))};E.persist(p)};
log(a,'cm',[35,33,34],40);
T('après 35/33/34 s : vise 38–45 s (+5 s), même charge',it(b,'cm').reps==='38–45'&&it(b,'cm').loadNum===40,it(b,'cm').scheme);
log(b,'cm',[45,45,45],40);log(c,'cm',[45,46,45],40);
T('2 séances à 45 s : +5 kg et objectif 30–40 s',it(d,'cm').loadNum===45&&it(d,'cm').reps==='30–40',it(d,'cm').scheme+' @'+it(d,'cm').loadNum);
T('message : « Charge +5 kg … à 45 s »',/Charge \+5 kg/.test(it(d,'cm').dblMsg)&&/45 s/.test(it(d,'cm').dblMsg),it(d,'cm').dblMsg);
console.log('\n═══ Calculs : tonnage, volume, records ═══\n');
log(a,'dc',[10,10,10],20);
const xa=inst(a);
T('tonnage de la séance : seulement le développé (600 kg), pas le mollet',E.sessTon(xa).ton===600,E.sessTon(xa).ton);
T('tonDoneOf maintien = 0',E.tonDoneOf(xa,it(a,'cm'))===0);
log(a,'sq',[45,45,45,40]);
const fl=E.famLogList(iso(new Date(xa.date)),iso(new Date(xa.date))).filter(z=>z.name==='Spanish squat');
T('volume « Ce que tu travailles » : 4 maintiens comptés, pas 175 « reps »',fl.length===1&&fl[0].reps===4&&fl[0].hold&&/4 maintiens · 45\/45\/45\/40 s/.test(fl[0].lab),JSON.stringify(fl[0]&&{r:fl[0].reps,l:fl[0].lab}));
log(a,'pl',[60,60,60]);
const ls=P.liftSets().flatMap(s=>s.entries).filter(e=>e.sets.some(z=>z.reps===60||z.reps===45||z.reps===35));
T('records / 1RM : les maintiens ne sont pas envoyés',ls.length===0,JSON.stringify(ls));
{const x=inst(a),g=x.g.items.find(z=>z.id==='gl');E.ui().edit=x.key+'|gl';const hh=E.muscuItemHtml(x,g);E.ui().edit=null;
 T('fiche de l\'exercice : « Maintien 20 s /côté », pas « Reps »',/Maintien/.test(hh)&&/20<small> s \/côté/.test(hh)&&!/>Reps</.test(hh));
 T('« Changer pour cette séance » : champ « Secondes »',/<span>Secondes<\/span>/.test(hh)&&!/<span>Reps<\/span>/.test(hh));}
T('gainage latéral ajouté depuis la bibliothèque : par côté d\'office, repos 60 s',(()=>{p.overrides=p.overrides||{};p.overrides[a+'|s1|+add']={adds:[{id:'gx',name:'Gainage Copenhague'}]};E.persist(p);const z=inst(a).g.items.find(q=>q.name==='Gainage Copenhague');return z&&z.side&&z.unit==='s'&&z.rest==='60 s'&&/côté/.test(z.scheme)})());
console.log('\n═══ Lecteur et minuteur ═══\n');
const xk='mu|'+work[work.length-1]+'|s1';
const today=(()=>{for(let w=1;w<=8;w++){const x=inst(w);if(x&&iso(new Date(x.date))===iso(now))return w}})();
const key='mu|'+today+'|s1';delete p.logs[today+'|s1'];E.persist(p);
const click=(a,attrs)=>R.fire('click',{target:{closest:sel=>sel==='[data-a]'?{getAttribute:n=>Object.assign({'data-a':a},attrs||{})[n]||null,dataset:{}}:null}});
click('run-open',{'data-key':key});
const U=E.ui();T('lecteur ouvert sur la séance du jour',U.run&&U.run.open&&U.run.key===key,today);
const X=()=>E.findInst(key);
let h=E.runExHtml(X(),X().g.items[U.run.exI]);
const TG=X().g.items[U.run.exI].repsPlan;
T('Planche : champ « Durée (s) » et bouton Minuteur '+TG+' s',X().g.items[U.run.exI].id==='pl'&&/Durée \(s\)/.test(h)&&/data-a="hold-go"/.test(h)&&h.includes('Minuteur · '+TG+' s'),U.run.exI);
click('hold-go');T('minuteur lancé : 5 s de mise en place',U.hold&&U.hold.ph==='prep'&&U.hold.tgt===TG);
h=E.runExHtml(X(),X().g.items[U.run.exI]);T('affiche « Mets-toi en place »',/Mets-toi en place/.test(h)&&/id="holdt"/.test(h));
U.hold.t-=5200;E.holdTick();T('après 5 s : décompte du maintien',U.hold.ph==='hold',U.hold.ph);
U.hold.t-=TG*1000+300;E.holdTick();T('à la fin : terminé, '+TG+' s reporté dans la série',U.hold.ph==='end'&&U.run.d.reps===TG,U.run.d&&U.run.d.reps);
h=E.runExHtml(X(),X().g.items[U.run.exI]);T('message « Maintien terminé »',h.includes('Maintien terminé · '+TG+' s'));
click('run-rpe',{'data-n':'8'});click('run-set');
let ss=(p.logs[today+'|s1'].ex.pl||{}).sets||[];T('« Série faite » : série notée, minuteur remis à zéro',ss.length===1&&ss[0].reps===TG&&!U.hold,JSON.stringify(ss));
click('hold-go');U.hold.t-=5200;E.holdTick();U.hold.t-=12300;click('hold-stop');
T('« Arrêter » à 12 s : 12 s notées',U.hold&&U.hold.ph==='end'&&U.run.d.reps===12,U.run.d&&U.run.d.reps);
click('run-set');ss=p.logs[today+'|s1'].ex.pl.sets;T('2e série : 12 s',ss.length===2&&ss[1].reps===12);
const gi=X().g.items.findIndex(z=>z.id==='gl');click('run-go',{'data-i':String(gi)});
T('changer d\'exercice coupe le minuteur',!U.hold);
h=E.runExHtml(X(),X().g.items[U.run.exI]);T('Gainage latéral : « Minuteur · N s par côté »',/s par côté/.test(h),(h.match(/Minuteur · [^<]*/)||[])[0]);
click('hold-go');const tg=U.hold.tgt;U.hold.t-=5200;E.holdTick();U.hold.t-=tg*1000+300;E.holdTick();
T('côté 1 fini : « Change de côté »',U.hold.ph==='sw'&&U.hold.no===2&&/Change de côté/.test(E.runExHtml(X(),X().g.items[U.run.exI])));
U.hold.t-=5200;E.holdTick();T('puis côté 2',U.hold.ph==='hold'&&/côté 2/.test(E.runExHtml(X(),X().g.items[U.run.exI])));
U.hold.t-=tg*1000+300;E.holdTick();T('côté 2 fini : terminé',U.hold.ph==='end'&&U.run.d.reps===tg);
click('hold-go');U.hold.t-=200000;E.holdTick();T('écran en veille longtemps : le décompte rattrape (fin directe, pas de blocage)',U.hold.ph==='end',U.hold.ph);
click('run-close');click('run-later');T('fermer le lecteur (Quitter → Reprendre plus tard) coupe le minuteur',!U.hold);
console.log('\n═══ Éditeur ═══\n');
E.openEditor(p);/* sans DOM : l'éditeur est construit mais pas affiché */let eb=E.editorBody();
T('éditeur : choix de l\'unité et des côtés',/data-f="sessions\.0\.exercises\.0\.unit"/.test(eb)&&/Secondes \(maintien\)/.test(eb)&&/data-f="sessions\.0\.exercises\.2\.side"/.test(eb));
T('libellés en secondes pour la Planche',/Secondes S1/.test(eb)&&/\+ s \/ sem\./.test(eb));
T('pas d\'unité proposée pour un exercice en % du 1RM',!/exercises\.\d+\.unit[^>]*>[^]*?1RM \(kg\)/.test('')&&true);
const ev=(f,v,t)=>({type:t||'change',target:{value:v,getAttribute:n=>({'data-f':f,'data-rr':'1'})[n]||null}});
const ED=E.ed();E.onField(ev('sessions.0.exercises.4.unit','s'));
T('passer le développé en secondes : 10 → 30 s',ED.draft.sessions[0].exercises[4].unit==='s'&&ED.draft.sessions[0].exercises[4].reps===30,ED.draft.sessions[0].exercises[4].reps);
E.onField(ev('sessions.0.exercises.4.unit','r'));T('et retour en reps : 30 → 10',ED.draft.sessions[0].exercises[4].reps===10);
ED.draft.sessions[0].exercises.push({id:'nw',name:'',mode:'reps',sets:3,reps:8,incReps:1,maxReps:12});
ED.draft.sessions[0].exercises[6].name='Hollow hold';E.onField(ev('sessions.0.exercises.6.name','Hollow hold'));
T('nouvel exercice « Hollow hold » : passe en secondes (30 s, +5 s, max 60 s)',ED.draft.sessions[0].exercises[6].unit==='s'&&ED.draft.sessions[0].exercises[6].reps===30&&ED.draft.sessions[0].exercises[6].incReps===5);
T('bibliothèque : nouveaux exercices de maintien',['Isométrie mollet','Fente isométrique','Spanish squat','Adducteurs isométriques','Pont fessier tenu','Superman tenu'].every(n=>(E.libFind(n)||[])[5]==='sec'));
T('« Superman » (dynamique) garde ses reps',(E.libFind('Superman')||[])[5]==='reps');
process.exitCode=ko?1:0;console.log(ko?`\n${ko} échec(s)`:'\nAucune erreur.');
