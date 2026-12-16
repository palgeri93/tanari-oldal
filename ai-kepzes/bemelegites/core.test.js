import test from'node:test';
import assert from'node:assert/strict';
import{DEFAULT_PLAN,makeTimeline,totalSeconds,advance,sanitizePlan}from'./core.js';
import{pose}from'./model.js';
test('one exercise has preparation and no trailing transition',()=>{const p=DEFAULT_PLAN().map((x,i)=>({...x,enabled:i===0}));const t=makeTimeline(p,5);assert.deepEqual(t.map(x=>x.kind),['ready','exercise']);assert.equal(totalSeconds(t),65);assert.deepEqual(makeTimeline(p.map(x=>({...x,enabled:false})),5),[]);});
test('clock carries fractional time through preparation and rest and finishes exactly',()=>{const p=DEFAULT_PLAN().map((x,i)=>({...x,enabled:i<2,seconds:15}));const t=makeTimeline(p,5);assert.equal(totalSeconds(t),40);assert.deepEqual(advance(t,0,5,21),{cursor:2,remaining:4,done:false});assert.deepEqual(advance(t,0,5,40),{cursor:4,remaining:0,done:true});});
test('saved plan rejects duplicate exercises and unsafe durations',()=>{const p=DEFAULT_PLAN();p[1].id=p[0].id;assert.deepEqual(sanitizePlan(p),DEFAULT_PLAN());const q=DEFAULT_PLAN();q[0].seconds=-100;assert.equal(sanitizePlan(q)[0].seconds,30);});
test('every projected pose has finite joints and articulated legs keep their lengths',()=>{for(const e of DEFAULT_PLAN())for(let i=0;i<100;i++){const p=pose(e.id,i/100);assert.ok(Object.values(p).flat().every(Number.isFinite));for(const side of['L','R'])for(const[a,b]of [['hip','knee'],['knee','ankle']])assert.ok(Math.abs(Math.hypot(...p[a+side].map((v,j)=>v-p[b+side][j]))-65)<.01,`${e.id} ${side} ${i}`);}});
