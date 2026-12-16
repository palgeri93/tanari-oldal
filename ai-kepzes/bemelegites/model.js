// One articulated pose in world coordinates, projected through two orthographic cameras.
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const mul=(a,s)=>a.map(v=>v*s);
const norm=a=>Math.hypot(...a);
const unit=a=>mul(a,1/(norm(a)||1));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
function kneeBetween(hip,ankle){const delta=add(ankle,mul(hip,-1)),distance=norm(delta),direction=unit(delta);const candidate=[0,0,1],bend=unit(add(candidate,mul(direction,-dot(candidate,direction))));return add(add(hip,mul(delta,.5)),mul(bend,Math.sqrt(Math.max(0,65**2-(distance/2)**2))));}
export function pose(id,phase){
 const t=phase*Math.PI*2,s=Math.sin(t),a=Math.max(0,s),b=Math.max(0,-s),pulse=(1-Math.cos(t))*.5;
 let shift=[0,0,0],lean=0,raise=0;
 if(id==='step')shift=[-s*5,0,0];
 if(id==='heels'){raise=pulse*10;shift=[0,-raise,0];}
 if(id==='bend'){shift=[0,pulse*17,-pulse*15];lean=pulse*17;}
 const p={};p.pelvis=add([0,190,0],shift);p.chest=add([0,116,lean],shift);p.neck=add([0,96,lean*1.25],shift);p.head=add([0,69,lean*1.25],shift);
 for(const [side,v]of [['L',-1],['R',1]]){
  let shoulder=add([v*34,112,lean],shift),hip=add([v*18,190,0],shift),ankle=[v*24,314,0],elbow,wrist;
  if(id==='shoulders')shoulder=add(shoulder,[0,-6*Math.sin(t),8*Math.cos(t)]);
  if(id==='march'||id==='knee'){const lift=v<0?a:b;ankle[1]-=lift*(id==='knee'?49:22);ankle[2]+=lift*(id==='knee'?39:17);const swing=v*s*(id==='knee'?.25:.45);elbow=add(shoulder,[v*4,Math.cos(swing)*49,Math.sin(swing)*49]);wrist=add(elbow,[v*3,Math.cos(swing-.4)*44,Math.sin(swing-.4)*44]);}
  else if(id==='reach'){const reach=(v<0?a:b)*2.95;elbow=add(shoulder,[v*Math.sin(reach)*50,Math.cos(reach)*50,0]);wrist=add(elbow,[v*Math.sin(reach)*46,Math.cos(reach)*46,0]);}
  else if(id==='arms'){elbow=add(shoulder,[v*48,0,0]);wrist=add(elbow,[v*44,Math.sin(t)*12,Math.cos(t)*12]);}
  else if(id==='bend'){elbow=add(shoulder,[v*3,7,48]);wrist=add(elbow,[v*2,4,43]);}
  else{elbow=add(shoulder,[v*6,50,0]);wrist=add(elbow,[v*4,45,2]);}
  if(id==='step')ankle[0]+=v*(v<0?a:b)*25;
  if(id==='heels')ankle[1]-=raise;
  p['shoulder'+side]=shoulder;p['elbow'+side]=elbow;p['wrist'+side]=wrist;p['hip'+side]=hip;p['knee'+side]=kneeBetween(hip,ankle);p['ankle'+side]=ankle;p['toe'+side]=add(ankle,[v*5,id==='heels'?raise+4:4,18]);
 }
 return p;
}
const NS='http://www.w3.org/2000/svg';
function el(tag,attrs){const n=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;}
export function createModel(svg,view){
 const project=p=>[160+(view==='front'?p[0]:p[2])*1.15,p[1]+24];
 svg.append(el('ellipse',{cx:160,cy:348,rx:view==='front'?72:65,ry:8,fill:'#193b3a0c'}));
 svg.append(el('path',{d:'M45 342 H275',stroke:'#9caf9b','stroke-width':1}));
 const bones=[];
 function bone(a,b,color,width=8){const node=el('line',{stroke:color,'stroke-width':width,'stroke-linecap':'round'});svg.append(node);bones.push({node,a,b});}
 const sides=view==='side'?['L','R']:['L','R'];
 for(const side of sides){const color=side==='L'?(view==='side'?'#9eb6ab':'#b27935'):'#22685c';bone('hip'+side,'knee'+side,color,9);bone('knee'+side,'ankle'+side,color,8);bone('ankle'+side,'toe'+side,color,7);}
 bone('pelvis','chest','#193b3a',13);bone('chest','neck','#193b3a',9);bone('neck','head','#193b3a',7);bone('hipL','hipR','#193b3a',11);bone('shoulderL','shoulderR','#193b3a',10);
 for(const side of sides){const color=side==='L'?(view==='side'?'#9eb6ab':'#b27935'):'#22685c';bone('shoulder'+side,'elbow'+side,color);bone('elbow'+side,'wrist'+side,color,7);}
 const joints=['shoulderL','shoulderR','elbowL','elbowR','hipL','hipR','kneeL','kneeR'].map(name=>{const node=el('circle',{r:3.2,fill:'#f7f5e9',stroke:'#50695c','stroke-width':1});svg.append(node);return{name,node};});
 const head=el('circle',{r:20,fill:'#f2dfb6',stroke:'#193b3a','stroke-width':4});svg.append(head);
 const face=el('path',{fill:'none',stroke:'#193b3a','stroke-width':2,'stroke-linecap':'round'});svg.append(face);
 return function draw(p){for(const bone of bones){const a=project(p[bone.a]),b=project(p[bone.b]);bone.node.setAttribute('x1',a[0]);bone.node.setAttribute('y1',a[1]);bone.node.setAttribute('x2',b[0]);bone.node.setAttribute('y2',b[1]);}for(const j of joints){const point=project(p[j.name]);j.node.setAttribute('cx',point[0]);j.node.setAttribute('cy',point[1]);}const[x,y]=project(p.head);head.setAttribute('cx',x);head.setAttribute('cy',y);face.setAttribute('d',view==='front'?`M${x-7} ${y-3}h.1 M${x+7} ${y-3}h.1 M${x-5} ${y+7}q5 4 10 0`:`M${x+8} ${y-4}h.1 M${x+18} ${y-2}l7 5-7 2 M${x+9} ${y+10}h6`);};
}
