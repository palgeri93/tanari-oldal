export const TYPES=[
 ['alany','Alany','subject','A'],['allitmany','Állítmány','predicate','Á'],['targy','Tárgy','object','T'],
 ...[['hely','Helyhatározó'],['ido','Időhatározó'],['idotartam','Időtartam-határozó'],['szam','Számhatározó (gyakoriság)'],['mod','Módhatározó'],['allapot','Állapothatározó'],['eszkoz','Eszközhatározó'],['tars','Társhatározó'],['ok','Okhatározó'],['cel','Célhatározó'],['reszes','Részeshatározó'],['eredet','Eredethatározó'],['eredmeny','Eredményhatározó'],['fokmertek','Fok- és mértékhatározó'],['hasonlito','Hasonlító határozó'],['tekintet','Tekintethatározó'],['allando','Állandó határozó (vonzat)'],['szamallapot','Számállapot-határozó'],['kornyulmeny','Körülményhatározó'],['feltetel','Feltételhatározó'],['megengedo','Megengedő határozó']].map(([id,label])=>['h_'+id,label,'adverb','H'+({hely:'hely',ido:'idő',idotartam:'tart',szam:'szám',mod:'mód',allapot:'áll',eszkoz:'e',tars:'t',ok:'ok',cel:'cél',reszes:'r',eredet:'er',eredmeny:'eredm',fokmertek:'f-m',hasonlito:'has',tekintet:'tek',allando:'v',szamallapot:'száll',kornyulmeny:'kör',feltetel:'felt',megengedo:'meg'}[id])]),
 ...[['minoseg','Minőségjelző'],['mennyiseg','Mennyiségjelző'],['birtokos','Birtokos jelző'],['kijelolo','Kijelölő jelző'],['ertelmezo','Értelmező jelző']].map(([id,label])=>['j_'+id,label,'attribute','J'+({minoseg:'min',mennyiseg:'menny',birtokos:'b',kijelolo:'kij',ertelmezo:'ért'}[id])])
];
export const typeById=id=>TYPES.find(t=>t[0]===id);
export const normalize=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function resolveType(s){const n=normalize(s);return TYPES.find(t=>normalize(t[0])===n||normalize(t[1])===n)?.[0]??null;}
export function tokens(s){return String(s).trim().split(/\s+/).filter(Boolean);}
export function validateRows(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error('A táblázat nem tartalmaz adatsort.');
 if(rows.length>5000)throw Error('Legfeljebb 5000 megoldókulcssor importálható.');
 const bank=new Map();
 rows.forEach((row,i)=>{const line=i+2;const id=String(row.mondat_id??'').trim(),sentence=String(row.mondat??'').trim(),start=Number(row.kezdet),end=Number(row.veg),type=resolveType(row.tipus);
  if(!id||!sentence||sentence.length>500||!type||!Number.isInteger(start)||!Number.isInteger(end)||start<1||end<start||end>tokens(sentence).length)throw Error(`${line}. sor: ellenőrizd a mondat_id, mondat, kezdet, veg és tipus mezőket. A szóhatárok 1-től számozódnak.`);
  if(!bank.has(id))bank.set(id,{id,sentence,key:[],note:String(row.megjegyzes??'').slice(0,1000)});
  const q=bank.get(id);if(q.sentence!==sentence)throw Error(`${line}. sor: azonos mondat_id mellett eltérő mondat szerepel.`);
  if(q.key.some(k=>start<=k.end&&end>=k.start))throw Error(`${line}. sor: egymást átfedő mondatrészek a megoldókulcsban.`);
  q.key.push({start,end,type,explanation:String(row.magyarazat??'').slice(0,1000)});
 });
 return [...bank.values()].map(q=>({...q,key:q.key.sort((a,b)=>a.start-b.start)}));
}
export function gradeSentence(key,marks){const correct=key.filter(k=>marks.some(m=>m.start===k.start&&m.end===k.end&&m.type===k.type));return {correct:correct.length,total:key.length,extra:marks.filter(m=>!key.some(k=>k.start===m.start&&k.end===m.end&&k.type===m.type)),missing:key.filter(k=>!correct.includes(k)),perfect:correct.length===key.length&&marks.length===key.length};}
export function safeLoad(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
export function safeSave(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
export const randomInt=(min,max,rng=Math.random)=>Math.floor(rng()*(max-min+1))+min;
export function mathProblem(config,rng=Math.random){const {mode,table,max,op}=config;const a=mode==='table'?(table==='all'?randomInt(1,11,rng):Number(table)):randomInt(-max,max,rng),b=mode==='table'?randomInt(1,20,rng):randomInt(-max,max,rng),operation=mode==='table'?'*':op==='mixed'?['+','-','*'][randomInt(0,2,rng)]:op;return {a,b,op:operation,answer:operation==='+'?a+b:operation==='-'?a-b:a*b};}
export const ELEMENTS={H:{name:'Hidrogén',valence:1,color:'#f5f5f0',ink:'#34424b'},O:{name:'Oxigén',valence:2,color:'#e97678',ink:'#551b2b'},C:{name:'Szén',valence:4,color:'#425668',ink:'#fff'},N:{name:'Nitrogén',valence:3,color:'#7da7de',ink:'#102d58'},Cl:{name:'Klór',valence:1,color:'#9ecf96',ink:'#234923'},S:{name:'Kén',valence:2,color:'#ead467',ink:'#5d4b14'}};
export function formula(atoms){const count={};atoms.forEach(a=>count[a.el]=(count[a.el]??0)+1);let keys=Object.keys(count).sort((a,b)=>count.C?((a==='C'?-2:a==='H'?-1:0)-(b==='C'?-2:b==='H'?-1:0)||a.localeCompare(b)):a.localeCompare(b));if(keys.length===2&&count.H&&count.N)keys=['N','H'];if(keys.length===2&&count.H&&count.Cl)keys=['H','Cl'];return keys.map(k=>k+(count[k]>1?count[k]:'' )).join('');}
export function usedValence(id,bonds){return bonds.filter(b=>b.a===id||b.b===id).reduce((n,b)=>n+b.order,0);}
export function isConnected(atoms,bonds){if(!atoms.length)return false;const seen=new Set([atoms[0].id]),queue=[atoms[0].id];for(let i=0;i<queue.length;i++)for(const b of bonds){const next=b.a===queue[i]?b.b:b.b===queue[i]?b.a:null;if(next!==null&&!seen.has(next)){seen.add(next);queue.push(next);}}return seen.size===atoms.length;}
export function graphMatches(atoms,bonds,target){
 if(atoms.length!==target.atoms.length||bonds.length!==target.bonds.length)return false;
 const edge=(list,a,b)=>list.find(e=>(e.a===a&&e.b===b)||(e.a===b&&e.b===a))?.order??0;
 const map=new Map(),used=new Set();
 function search(i){if(i===atoms.length)return true;for(let j=0;j<target.atoms.length;j++){if(used.has(j)||atoms[i].el!==target.atoms[j])continue;let ok=true;for(let k=0;k<i;k++)if(edge(bonds,atoms[i].id,atoms[k].id)!==edge(target.bonds,j,map.get(k))){ok=false;break;}if(!ok)continue;map.set(i,j);used.add(j);if(search(i+1))return true;used.delete(j);map.delete(i);}return false;}
 return search(0);
}
const molecule=(id,name,atoms,bonds,hint)=>({id,name,atoms:atoms.split(','),bonds:bonds.map(([a,b,order])=>({a,b,order})),hint});
export const MOLECULES=[
 molecule('water','Víz','O,H,H',[[0,1,1],[0,2,1]],'Az oxigén két egyszeres kötéssel kapcsolódik két hidrogénhez.'),
 molecule('hydrogen','Hidrogén','H,H',[[0,1,1]],'Két hidrogénatom között egy egyszeres kötés van.'),
 molecule('oxygen','Oxigén','O,O',[[0,1,2]],'Két oxigénatomot kettős kötés kapcsol össze.'),
 molecule('nitrogen','Nitrogén','N,N',[[0,1,3]],'Két nitrogénatom között hármas kötés van.'),
 molecule('co2','Szén-dioxid','C,O,O',[[0,1,2],[0,2,2]],'Középen a szén; mindkét oxigénhez kettős kötés vezet.'),
 molecule('methane','Metán','C,H,H,H,H',[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],'A szén négy hidrogénhez kapcsolódik, egyszeres kötésekkel.'),
 molecule('ammonia','Ammónia','N,H,H,H',[[0,1,1],[0,2,1],[0,3,1]],'A nitrogén három egyszeres kötést alakít ki hidrogénekkel.'),
 molecule('hcl','Hidrogén-klorid','H,Cl',[[0,1,1]],'Egy hidrogént és egy klórt kapcsolj össze.'),
 molecule('h2s','Kén-hidrogén','S,H,H',[[0,1,1],[0,2,1]],'A kénhez két hidrogén kapcsolódik egyszeres kötéssel.'),
 molecule('ethane','Etán','C,C,H,H,H,H,H,H',[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]],'A két szén között egyszeres kötés van. Mindkét szénhez három hidrogén tartozik.'),
 molecule('ethene','Etén','C,C,H,H,H,H',[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],'A két szén között kettős kötés van. Mindkettőhöz két hidrogén kapcsolódik.'),
 molecule('ethyne','Etin','C,C,H,H',[[0,1,3],[0,2,1],[1,3,1]],'A szénatomok között hármas kötés van, a széleken egy-egy hidrogénnel.')
];
