/* Ajouter une séance sans programme du même type (ou sans aucun programme) : « Aucun · hors programme ». */
const {boot}=require('./_boot.js');
let ko=0;const T=(n,c,x)=>{if(!c)ko++;console.log(`  ${c?'✓':'✗'} ${n}${x!=null?'  ('+x+')':''}`)};
const clone=o=>JSON.parse(JSON.stringify(o));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const now=new Date();now.setHours(12);const tom=new Date(now);tom.setDate(now.getDate()+1);
const course=clone(require('./_programme.json').find(q=>q.kind==='course'));course.id='run1';course.name='🏃';
function setup(progs){const R=boot({});R.S.profile={sex:'m',age:36,bw:81,name:'B'};R.S.planif={programs:progs,deleted:[]};
 const P=R.PLAN,E=P.engine;const click=(a,attrs)=>R.fire('click',{target:{closest:sel=>sel==='[data-a]'?{getAttribute:n=>Object.assign({'data-a':a},attrs||{})[n]||null,dataset:{}}:null}});return{R,P,E,click}}

console.log('\n═══ Seulement un programme de course ═══\n');
let {R,P,E,click}=setup([clone(course)]);
P.add(iso(tom),'muscu');let U=E.ui();
T('muscu demandé, pas de programme muscu : « hors programme » proposé par défaut',U.xf.pid==='__hors');
let h=E.xfHtml();
T('liste : le programme de course (nom + type) et « Aucun · hors programme » sélectionné',/🏃 · Course à pied<\/option>/.test(h)&&/value="__hors" selected>Aucun · hors programme/.test(h));
T('explication pour une séance hors programme',/Séance hors programme/.test(h));
click('xf-kind',{'data-k':'course'});T('passer en Course : le programme de course reprend la main',U.xf.pid==='run1');
click('xf-kind',{'data-k':'muscu'});T('retour en Muscu : hors programme',U.xf.pid==='__hors');
U.xf.name='Haut du corps';U.xf.ex=[{id:'xe1',ref:null,name:'Développé couché',lib:null}];
click('xf-save');
const progs=R.S.planif.programs,H=progs.find(q=>q.hors);
T('enregistré : programme technique « Hors programme » créé',!!H&&H.kind==='fixe'&&progs.length===2);
T('la séance muscu y est, à réaliser demain, avec son exercice',H.extras.length===1&&H.extras[0].kind==='muscu'&&H.extras[0].todo===1&&H.extras[0].date===iso(tom)&&H.extras[0].exercises[0].name==='Développé couché');
T('le programme de course n\'est pas touché',!(progs.find(q=>q.id==='run1').extras||[]).length);
const day=E.instancesOn(tom);T('la séance apparaît dans la semaine, demain',day.some(x=>x.p.hors&&x.s.name==='Haut du corps'),day.map(x=>x.s.name||x.g&&x.g.title).join(', '));
const ph=E.programsHtml();T('« Mes programmes » : le conteneur technique n\'apparaît pas',!/Hors programme/.test(ph)&&/plist/.test(ph));
P.add(iso(tom),'muscu');click('xf-save');
T('deuxième séance hors programme : même conteneur réutilisé',R.S.planif.programs.filter(q=>q.hors).length===1&&H.extras.length===2);
const x=day.find(z=>z.p.hors);click('x-edit',{'data-key':x.key});
T('modifier une séance hors programme : « Aucun » reste sélectionné',E.ui().xf.pid==='__hors');
click('xf-cancel');

console.log('\n═══ Aucun programme ═══\n');
({R,P,E,click}=setup([]));
P.add(iso(now),'muscu');U=E.ui();
T('formulaire disponible même sans programme',U.xf&&U.xf.pid==='__hors'&&/Ajouter une séance/.test(E.xfHtml()));
U.xf.todo=0;U.xf.rpe=7;click('xf-save');
const H2=R.S.planif.programs.find(q=>q.hors);
T('séance faite enregistrée hors programme',H2&&H2.extras.length===1&&!H2.extras[0].todo);
const lg=Object.values(H2.logs||{})[0];T('marquée comme faite, RPE 7',lg&&lg.done&&lg.rpe===7);
console.log('\n═══ Records ═══\n');
{const x2=E.instancesOn(new Date()).find(z=>z.p.hors);const H3=x2.p;
 H3.extras[0].exercises=[{id:'xe9',ref:null,name:'Back squat',lib:null}];
 const lk=Object.keys(H3.logs)[0];H3.logs[lk].ex={xe9:{sets:[{kg:100,reps:3,rpe:8}]}};E.persist(H3);
 const ls=P.liftSets();T('les séries d\'une séance hors programme nourrissent les records',ls.some(s=>(s.entries||[]).some(e=>e.movementId==='back-squat'&&e.sets[0].weight===100)),JSON.stringify(ls).slice(0,120));}
console.log(ko?`\n${ko} échec(s)`:'\nAucune erreur.');process.exitCode=ko?1:0;
