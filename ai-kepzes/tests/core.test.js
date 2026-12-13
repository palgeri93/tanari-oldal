import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,validateRows,gradeSentence,mathProblem,MOLECULES,ELEMENTS,graphMatches,usedValence,formula} from '../core.js';
import {BUILTIN} from '../mondatelemzo/sentences.js';
test('all built-in keys have valid word ranges, supported types and no overlap',()=>{
 const rows=BUILTIN.flatMap(q=>q.key.map(k=>({mondat_id:q.id,mondat:q.sentence,kezdet:k.start,veg:k.end,tipus:k.type})));
 assert.equal(validateRows(rows).length,22);assert.equal(new Set(TYPES.map(t=>t[0])).size,TYPES.length);
 for(const q of BUILTIN){assert.ok(gradeSentence(q.key,q.key).perfect);assert.ok(!gradeSentence(q.key,[]).perfect);}
});
test('import accepts Hungarian names and rejects partial, conflicting or overlapping keys atomically',()=>{
 const row={mondat_id:'t1',mondat:'Péter a kertben labdázik.',kezdet:1,veg:1,tipus:'Alany'};
 assert.equal(validateRows([row])[0].key[0].type,'alany');
 for(const change of [{kezdet:0},{veg:99},{tipus:'ismeretlen'},{mondat:''},{kezdet:1.5}])assert.throws(()=>validateRows([{...row,...change}]));
 assert.throws(()=>validateRows([row,{...row,tipus:'targy'}]),/átfedő/);
 assert.throws(()=>validateRows([row,{...row,mondat:'Másik mondat.',kezdet:2,veg:2}]),/eltérő/);
});
test('wrong word boundaries, missing parts, extras and wrong types are not accepted',()=>{
 const key=[{start:2,end:3,type:'h_hely'}];
 assert.ok(!gradeSentence(key,[{start:2,end:2,type:'h_hely'}]).perfect);
 assert.equal(gradeSentence(key,[{start:2,end:3,type:'alany'}]).correct,0);
 assert.ok(!gradeSentence(key,[...key,{start:1,end:1,type:'alany'}]).perfect);
});
test('tables cover the full 11 × 20 endpoint; whole-number operations keep signed operands',()=>{
 assert.deepEqual(mathProblem({mode:'table',table:'all'},()=>.99999),{a:11,b:20,op:'*',answer:220});
 assert.deepEqual(mathProblem({mode:'table',table:'11'},()=>0),{a:11,b:1,op:'*',answer:11});
 for(const op of ['+','-','*']){const p=mathProblem({mode:'integer',max:100,op},()=>0);assert.equal(p.a,-100);assert.equal(p.b,-100);assert.equal(p.answer,op==='+'?-200:op==='-'?0:10000);}
 for(let i=0;i<1000;i++){const p=mathProblem({mode:'table',table:'all'});assert.ok(p.a>=1&&p.a<=11&&p.b>=1&&p.b<=20);}
});
test('molecules are recognized independently of atom IDs, placement and insertion order',()=>{
 for(const m of MOLECULES){const atoms=m.atoms.map((el,i)=>({id:100+i,el})).reverse(),bonds=m.bonds.map(b=>({a:100+b.a,b:100+b.b,order:b.order}));assert.ok(graphMatches(atoms,bonds,m),m.name);for(const a of atoms)assert.equal(usedValence(a.id,bonds),ELEMENTS[a.el].valence,m.name);}
});
test('molecular checking rejects right atom counts with wrong bonds or disconnected atoms',()=>{
 const water=MOLECULES[0];assert.ok(!graphMatches([{id:1,el:'O'},{id:2,el:'H'},{id:3,el:'H'}],[{a:1,b:2,order:1},{a:2,b:3,order:1}],water));
 const oxygen=MOLECULES.find(m=>m.id==='oxygen');assert.ok(!graphMatches([{id:1,el:'O'},{id:2,el:'O'}],[{a:1,b:2,order:1}],oxygen));
 assert.equal(formula([{el:'O'},{el:'H'},{el:'H'}]),'H2O');
 assert.equal(formula([{el:'Cl'},{el:'H'}]),'HCl');
 assert.equal(formula([{el:'H'},{el:'N'},{el:'H'},{el:'H'}]),'NH3');
});
