function compact(a){
 const rs=GLOW.rs,lk=rs%180?129:128,EG=[1011,1292];
 const join=(list,P,K)=>{const G=new Map,out=[];
  for(const o of list){const k=Object.entries(o).filter(e=>e[0]!=P&&e[0]!=K).join(";");G.has(k)?G.get(k).push(o):G.set(k,[o])}
  for(const g of G.values()){g.sort((p,q)=>p[P]-q[P]);let c=g[0];
   for(let i=1;i<g.length;i++){const n=g[i],s=c[P]-c[K]*15,ce=c[P]+c[K]*15,gap=n[P]-n[K]*15-ce,e=Math.max(ce,n[P]+n[K]*15);
    if(gap<=.05&&gap>=-1.05&&e-s<=540){c[P]=+((s+e)/2).toFixed(2);c[K]=+((e-s)/30).toFixed(3)}else{out.push(c);c=n}}
   out.push(c)}
  return out};
 const rect=[],h=[],v=[],rest=[];
 for(const o of a){const r=o[6]||0;
  if(o[1]==207&&r%90==0){if(r%180){const t=o[128];o[128]=o[129];o[129]=t}delete o[6];rect.push(o)}
  else if(EG.includes(o[1]))(((r-rs+360)%180)?v:h).push(o);
  else rest.push(o)}
 return[...join(join(rect,2,128),3,129),...join(h,2,lk),...join(v,3,lk),...rest]}
function applyLayers(a){return a.filter(o=>{const L=LAY[o[GK]||"detail"];if(!L.on)return false;if(L.z!=null)o[24]=L.z;if(L.o)o[25]=(+o[25]||0)+L.o;return true})}
