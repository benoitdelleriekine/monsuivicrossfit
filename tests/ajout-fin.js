/* Séance en direct : ajouter un exercice une fois tous les exercices prévus terminés. */
const {boot}=require('./_boot.js');
let ko=0;const T=(n,c,x)=>{if(!c)ko++;console.log(`  ${c?'✓':'✗'} ${n}${x!=null?'  ('+x+')':''}`)};
const clone=o=>JSON.parse(JSON.stringify(o));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const now=new Date();now.setHours(12);const dow=(now.getDay()+6)%7,mon=new Date(now);mon.setDate(now.getDate()-dow-14);
function setup(progs){const R=boot({});R.S.profile={sex:'m',age:36,bw:81,name:'B'};R.S.planif={programs:progs,deleted:[]};
 const E=R.PLAN.engine,click=(a,attrs)=>R.fire('click',{target:{closest:sel=>sel==='[data-a]'?{getAttribute:n=>Object.assign({'data-a':a},attrs||{})[n]||null,dataset:{},parentNode:null}:null}});return{R,E,click}}
const finish=(E,click)=>{const U=E.ui();for(let i=0;i<12&&!U.run.end;i++){U.run.d={kg:60,reps:8,rpe:8};click('run-set');if(!U.run.end&&!U.run.add&&E.findInst(U.run.key).g.items[U.run.exI]&&false)break}};
const mu=clone(require('./_programme.json').find(q=>q.kind==='muscu'));mu.id='mu';mu.start=iso(mon);
mu.blocks=[{goal:'hyp',weeks:8,end:'deload',custom:{s:4,r:8,p0:70,inc:2.5,rpe:8}}];
mu.sessions=[{id:'s1',name:'Force',day:dow,dur:45,exercises:[{id:'dc',name:'Développé couché',mode:'kg',sets:2,reps:8,startKg:60,incKg:2.5},{id:'rw',name:'Rowing barre',mode:'kg',sets:2,reps:10,startKg:50,incKg:2.5}]},
 {id:'s2',name:'Jambes',day:(dow+3)%7,dur:45,exercises:[{id:'sq',name:'Squat',mode:'kg',sets:3,reps:5,startKg:80,incKg:2.5}]}];mu.logs={};

console.log('\n═══ Programme de musculation ═══\n');
let {R,E,click}=setup([clone(mu)]);let x0=E.instancesOn(now).find(x=>x.p.id==='mu');
click('run-open',{'data-key':x0.key});let U=E.ui();finish(E,click);
T('tous les exercices prévus faits : écran de fin',U.run.end===true);
click('run-add');T('« + » : écran d\'ajout',U.run.add===true&&!U.run.end);
U.run.newEx='Hip thrust';click('run-addname');let x=E.findInst(x0.key);
T('nouvel exercice ajouté et ouvert',x.g.items.length===3&&x.g.items[U.run.exI].name==='Hip thrust'&&!U.run.add&&!U.run.end);
U.run.d={kg:80,reps:10,rpe:8};click('run-set');x=E.findInst(x0.key);
T('on peut y noter des séries',((x.log||{}).ex||{})[x.g.items[2].id]&&x.g.items.length===3);
click('run-add');U.run.newEx='Squat';click('run-addname');x=E.findInst(x0.key);
T('exercice d\'une autre séance du programme : celui du programme (« Squat », charges du plan)',x.g.items.some(i=>i.name==='Squat')&&x.g.items.length===4,x.g.items.map(i=>i.name).join(', '));

console.log('\n═══ Exercice retiré puis remis ═══\n');
({R,E,click}=setup([clone(mu)]));x0=E.instancesOn(now).find(x=>x.p.id==='mu');
click('run-open',{'data-key':x0.key});U=E.ui();U.run.exI=1;click('run-rm');x=E.findInst(x0.key);
T('Rowing retiré de la séance',x.g.items.length===1);
U.run.exI=0;finish(E,click);T('séance « finie »',U.run.end===true);
click('run-add');U.run.newEx='Rowing barre';click('run-addname');x=E.findInst(x0.key);
T('le ré-ajouter le remet dans la séance (avant : rien ne se passait)',x.g.items.length===2&&x.g.items[U.run.exI].name==='Rowing barre'&&!U.run.add);
T('pas de doublon caché dans les ajouts',!R.S.planif.programs[0].overrides[x0.w+'|s1|+add']);

console.log('\n═══ Activité fixe avec exercices (type HSR) ═══\n');
const fx={id:'hsr',kind:'fixe',name:'HSR coude',start:iso(mon),color:'#7FE0C9',weeks:12,logs:{},overrides:{},fixed:[{id:'f1',name:'HSR',day:dow,dur:20,rpe:5,note:'',exercises:[{id:'z1',name:'Zottman Curl',mode:'plan',steps:[{w:1,sets:2,reps:10,kg:4,rpe:7}],rest:'60 s'}]}]};
({R,E,click}=setup([fx]));x0=E.instancesOn(now).find(x=>x.p.id==='hsr');
click('run-open',{'data-key':x0.key});U=E.ui();finish(E,click);click('run-add');U.run.newEx='Curl marteau';click('run-addname');x=E.findInst(x0.key);
T('exercice ajouté à une séance d\'activité fixe terminée',x.g.items.length===2&&!U.run.add,x.g.items.map(i=>i.name).join(', '));

console.log('\n═══ Fin de séance : bouton, doublon, nom reconnu ═══\n');
({R,E,click}=setup([clone(mu)]));x0=E.instancesOn(now).find(x=>x.p.id==='mu');click('run-open',{'data-key':x0.key});U=E.ui();finish(E,click);
const endH=E.runEndHtml?E.runEndHtml(E.findInst(x0.key)):'';
T('écran de fin : bouton « Ajouter un exercice »',!E.runEndHtml||/data-a="run-add"[^>]*>.*Ajouter un exercice/.test(endH));
click('run-add');U.run.newEx='Développé couché';click('run-addname');x=E.findInst(x0.key);
T('nom d\'un exercice déjà fait : on l\'ouvre avec une série de plus prête',x.g.items.length===2&&x.g.items[U.run.exI].id==='dc'&&U.run.more==='dc');
({R,E,click}=setup([clone(mu)]));x0=E.instancesOn(now).find(x=>x.p.id==='mu');click('run-open',{'data-key':x0.key});U=E.ui();U.run.exI=1;click('run-rm');U.run.exI=0;finish(E,click);
click('run-add');U.run.newEx='rowing barre';click('run-addname');x=E.findInst(x0.key);
T('exercice retiré remis même tapé en minuscules',x.g.items.length===2&&x.g.items[U.run.exI].name==='Rowing barre');
const sk=setup([]);sk.click('sk-open',{'data-id':'ttb'});const SU=sk.E.ui();SU.ska=SU.ska||{A:1,B:5,place:'avant'};SU.ska.A=dow;SU.ska.B=(dow+3)%7;SU.ska.start=iso(mon);sk.click('sk-activate');
const xs=sk.E.instancesOn(now).find(z=>z.p.skill);if(xs){sk.click('run-open',{'data-key':xs.key});finish(sk.E,sk.click);const n0=sk.E.findInst(xs.key).g.items.length;sk.click('run-add');SU.run.newEx='Pompes';sk.click('run-addname');
 T('séance skill terminée : ajout possible',sk.E.findInst(xs.key).g.items.length===n0+1);}
console.log(ko?`\n${ko} échec(s)`:'\nAucune erreur.');process.exit(ko?1:0);
