const BLOCKS=new Set;"1-7,69-83,90-96,116-122,160-169,175,207-213,247-261,263-275,467-472,476-482,485-491,641-650,653-659,661,722,734,738,752-759,807-825,890,1086,1140-1153,1162-1186,1191-1197,1202-1210,1220-1227,2895,2943-2960".split(",").forEach(x=>{const[a,b]=x.split("-").map(Number);for(let i=a;i<=(b||a);i++)BLOCKS.add(i)});
const FAKE={8:1889,216:1889,177:1889,39:1890,217:1890,178:1890,103:1891,218:1891,179:1891,392:1892,458:1892};
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
function parseLevel(input){
 let txt=input.trim();if(!txt)throw"Load a level file or paste a level string first.";
 let wrap=false,first=null;
 if(txt.startsWith("H4sI")){try{first=new TextDecoder().decode(gzx(u8(txt.replace(/\s+/g,"")),0))}catch(e){throw"That doesn’t look like a level string."}
  if(first.startsWith("<")){txt=first;first=null;wrap=true}}
 const xm=txt.match(/<k>k4<\/k>\s*<s>([^<]*)<\/s>/),xml=xm?txt:null;if(xm)txt=xm[1];
 txt=txt.replace(/\s+/g,"");
 let raw;try{raw=first!=null?first:txt.startsWith("H4sI")?new TextDecoder().decode(gzx(u8(txt),0)):txt}catch(e){throw"That doesn’t look like a level string."}
 const parts=raw.split(";"),head=parts[0];
 if(!/^k[AS]\d+,/.test(head))throw"That doesn’t look like a level string.";
 const objs=parts.slice(1).filter(Boolean).map(p=>{const a=p.split(","),o={};for(let i=0;i+1<a.length;i+=2)o[a[i]]=a[i+1];return o});
 return{head,objs,xml,wrap};
}

// Auto fill in: empty cells fully enclosed by blocks/slopes (touching at least one slope) become blocks
let FILL=true;
function autoFill(objs,grid){
 const solid=new Set(grid.keys()),sl=new Set();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 const mark=(px,py,isSl)=>{const cx=Math.floor(px/30),cy=Math.floor(py/30),k=cx+","+cy;solid.add(k);if(isSl)sl.add(k);x0=Math.min(x0,cx);x1=Math.max(x1,cx);y0=Math.min(y0,cy);y1=Math.max(y1,cy)};
 for(const k of grid.keys()){const[a,b]=k.split(",").map(Number);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
 for(const o of objs){const id=+o[1],isSl=SLOPES.has(id)||id in SSL;if(!isSl&&!SPIKES.has(id)&&!SAWS.has(id)&&!(id in ORBS))continue;
  const x=+o[2],y=+o[3];
  if(isSl&&(WIDE.has(id)||id==1718)){const v=Math.round((+o[6]||0)/90)%2!=0;mark(v?x:x-15,v?y-15:y,1);mark(v?x:x+15,v?y+15:y,1)}else mark(x,y,isSl)}
 if(!sl.size)return[];
 x0--;y0--;x1++;y1++;if((x1-x0+1)*(y1-y0+1)>3e6)return[];
 const D=[[1,0],[-1,0],[0,1],[0,-1]],seen=new Set([x0+","+y0]),q=[[x0,y0]];
 while(q.length){const[a,b]=q.pop();for(const[da,db]of D){const na=a+da,nb=b+db;if(na<x0||na>x1||nb<y0||nb>y1)continue;const k=na+","+nb;if(seen.has(k)||solid.has(k))continue;seen.add(k);q.push([na,nb])}}
 const out=[],done=new Set;
 for(let a=x0;a<=x1;a++)for(let b=y0;b<=y1;b++){const k=a+","+b;if(seen.has(k)||solid.has(k)||done.has(k))continue;
  const comp=[],st=[[a,b]];done.add(k);let touch=false;
  while(st.length){const[p,r]=st.pop();comp.push([p,r]);for(const[da,db]of D){const nk=(p+da)+","+(r+db);if(sl.has(nk))touch=true;if(solid.has(nk)||seen.has(nk)||done.has(nk))continue;done.add(nk);st.push([p+da,r+db])}}
  if(touch&&comp.length<=1500)for(const c of comp){grid.set(c[0]+","+c[1],c);out.push(c)}}
 return out;
}

// layout lines: thin outline traced around the kept hitbox blocks, merged into long runs
function layoutLines(g,base){
 const out=tagged();GRP="edge";
 const L=(x,y,w,h)=>out.push({1:207,2:+x.toFixed(1),3:+y.toFixed(1),121:1,21:base+4,22:base+4,24:3,25:60,128:+(w/30).toFixed(3),129:+(h/30).toFixed(3)});
 const has=(a,b)=>g.has(a+","+b),cs=[...g.values()];
 for(let d=0;d<4;d++){const hz=d%2==0,m=new Map;
  for(const[a,b]of cs){if(has(a+DV[d][0],b+DV[d][1]))continue;const k=hz?b:a,v=m.get(k)||[];v.push(hz?a:b);m.set(k,v)}
  for(const[k,v]of m){v.sort((p,q)=>p-q);let s=v[0],pv=s;for(let i=1;i<=v.length;i++){if(v[i]===pv+1){pv=v[i];continue}
   const mid=(s+pv)/2*30+15,len=(pv-s+1)*30,off=k*30+15+DV[d][hz?1:0]*14;hz?L(mid,off,len,2.5):L(off,mid,2.5,len);s=v[i];pv=s}}}
 return out}

// Pure conversion: level string in, new level string out.
function convertLevel(input,th,opts,tick){
 opts=opts||{};
 let{head,objs,xml,wrap}=parseLevel(input);
 const cats={};for(const o of objs){const c=classify(+o[1]);if(c)cats[c]=(cats[c]||0)+1}const held=objs.filter(o=>!onCat(+o[1]));objs=objs.filter(o=>onCat(+o[1]));
 const grid=new Map,src=new Set;
 for(const o of objs){if(!BLOCKS.has(+o[1]))continue;const cx=Math.floor(o[2]/30),cy=Math.floor(o[3]/30);grid.set(cx+","+cy,[cx,cy]);src.add(o)}
 const fillC=opts.fill?autoFill(objs,grid):[];
 if(!grid.size&&!objs.some(o=>classify(+o[1])))throw"No decorable objects found in that level.";
 if(grid.size>80000)throw grid.size+" blocks is too many (limit 80,000). Use a smaller level or section.";
 let PL=null;if(opts.merge){let ax=1e9,bx=-1e9;for(const c of grid.values()){ax=Math.min(ax,c[0]);bx=Math.max(bx,c[0])}if(ax<=bx){PL=mgPlan(ax,bx);if(PL)th=PL.D[0]}}
 const used=new Set;for(const o of objs)[o[21],o[22]].forEach(v=>v&&used.add(+v));
 for(const m of head.matchAll(/_6_(\d+)/g))used.add(+m[1]);
 const SPAN=PL?15*PL.D.length:15;let base=10;while(Array.from({length:SPAN},(_,i)=>base+i).some(c=>used.has(c)))base+=10;
 if(PL){if(base+SPAN-1>999)throw mgChanMsg(PL.D.length,SPAN);PL.base=base}
 const pal=curPal(th),cfg=TH[th][2],sp=cfg.s||[1889,1,4,.8,{}];
 if(tick)tick("Building deco for "+grid.size+" blocks…");
 SLC=slopeCells(objs);const old=theme;theme=th;const add=applyLayers(PL?mgBlocks(PL,grid,null,0):build(grid,base,0));theme=old;
 // spikes and slopes: recolor the originals, then add the theme's own spike/slope geometry
 let ns=0,nl=0,nw=0,no=0;
 for(const o of objs){const id=+o[1],_k=PL?PL.of(o):0,B=base+15*_k,S=PL?(TH[PL.D[_k]][2].s||[1889,1,4,.8,{}]):sp;
  if(SPIKES.has(id)){o[21]=B+S[1];o[22]=B+S[1];ns++}
  else if(SLOPES.has(id)){o[21]=B;o[22]=B+1;nl++}
  else if(SAWS.has(id)){o[21]=B+S[1];o[22]=B+2;nw++}
  else if(id in ORBS)no++;
  else if(id in SSL)nl++}
 let lay=[];if(opts.keep){for(const o of src){o[21]=base+12;o[22]=base+12}lay=applyLayers(layoutLines(grid,base));if(PL)for(const o of lay){const _k=PL.core(Math.floor(o[2]/30),Math.floor(o[3]/30));o[21]=o[22]=base+15*_k+4}} // hitbox stays, look is hidden (channel with 0 opacity)
 const extra=applyLayers(PL?mgHaz(PL,objs,null,0):hazardDeco(objs,base,0,cfg,null));let bgo=[];if(opts.bg!==false){let ax=1e9,bx=-1e9,ay=1e9,by=-1e9;for(const k of grid.keys()){const[cx,cy]=k.split(",").map(Number);ax=Math.min(ax,cx);bx=Math.max(bx,cx);ay=Math.min(ay,cy);by=Math.max(by,cy)}
 if(ax<=bx)bgo=applyLayers(PL?mgBgObjs(PL,ax*30-90,bx*30+120,(ay-1)*30,Math.min(420,Math.max(300,(by-ay+3)*30)),opts.bgd||.6):bgDeco(BGK[TH[th][0]]||"planet",base,ax*30-90,bx*30+120,(ay-1)*30,Math.min(420,Math.max(300,(by-ay+3)*30)),opts.bgd||.6,th))}
 const L1=opts.elay||1;for(const o of add.concat(extra,lay))o[20]=L1;for(const o of bgo)o[20]=L1+1;for(const o of objs)if(!+o[20])o[20]=L1;
 // background triggers (they only touch the background color channel, never gameplay)
 const tr=[],pre=PRE[opts.pre||"Calm"],spd=Math.max(.5,Math.min(2,opts.spd||1));
 if(opts.trg){
  let mx=0,my=0;for(const o of objs){mx=Math.max(mx,+o[2]||0);my=Math.max(my,+o[3]||0)}
  const[bh,bs,bl]=h2l(pal[0]),[br,bg,bb]=hexRGB(cfg.bgm||l2h(bh,bs,Math.min(bl,.5)*.55)),ty=my+120;
  tr.push({1:899,2:0,3:ty,7:br,8:bg,9:bb,10:0,17:0,23:1000,35:1});
  if(pre){let n=0;for(let x=pre.iv/spd;x<mx&&tr.length<61;x+=pre.iv/spd,n++){const[pr,pg,pb]=hexRGB(pre.two&&n%2?pal[3]:pal[2]);
   tr.push({1:1006,2:Math.round(x),3:ty,7:pr,8:pg,9:pb,45:+(pre.fi/spd).toFixed(3),46:+(pre.ho/spd).toFixed(3),47:+(pre.fo/spd).toFixed(3),48:0,51:1000,52:0})}}
 }
 const ent=(b,h,i,bl,op)=>{const[r,g,b2]=hexRGB(h);return"1_"+r+"_2_"+g+"_3_"+b2+"_11_255_12_255_13_255_4_-1_6_"+(b+i)+"_5_"+bl+"_7_"+op+"_15_1_18_0_8_1|"};
 const gop=(.25+.75*GLOW.int/100).toFixed(2),BLs=opts.bl||[];
 const colsFor=(t,b)=>{const pl=curPal(t),gc=glowCols(t);return pl.map((h,i)=>ent(b,h,i,BLs[i]?1:0,BLs[i]?(opts.bop||1):1)).join("")+[0,1,2].map(i=>ent(b,gc[i]||gc[0],5+i,opts.gbl===false?0:1,gop)).join("")+(()=>{const s=shl(t);return ent(b,s[0],8,0,.35)+ent(b,s[1],9,0,.25)})()+(()=>{const g=bgc(t);return ent(b,g[0],10,0,.9)+ent(b,g[1],11,0,.5)})()+(()=>{const g=bgx(t);return ent(b,"#000000",12,0,0)+ent(b,g[0],13,0,.16)+ent(b,g[1],14,0,.6)})()};
 const cols=PL?PL.D.map((t,k)=>colsFor(t,base+15*k)).join(""):colsFor(th,base);
 head=/(^|,)kS38,/.test(head)?head.replace(/kS38,([^,]*)/,(_,e)=>"kS38,"+(e&&!e.endsWith("|")?e+"|":e)+cols):"kS38,"+cols+","+head;
 if(tick)tick("Packing the new level…");
 const uq=a=>{const z=new Set;return a.filter(o=>{const k=[o[1],o[2],o[3],o[6],o[21],o[128],o[129]].join();return z.has(k)?false:(z.add(k),true)})};const[cA,cL,cE,cB]=[add,lay,extra,bgo].map(a=>compact(uq(a)));const all=[...(opts.keep?objs:objs.filter(o=>!src.has(o))),...(opts.keep?fillC.map(c=>({1:1,2:c[0]*30+15,3:c[1]*30+15,21:base+12,22:base+12})):[]),...cA,...cL,...cE,...cB,...tr,...held];
 const body=all.map(o=>Object.entries(o).map(([k,v])=>k+","+v).join(",")).join(";");
 const str=head+";"+body+";";
 return{str,xml,wrap,blocks:grid.size,added:cA.length,bgn:cB.length,base,spikes:ns,slopes:nl,saws:nw,orbs:no,filled:fillC.length,trig:tr.length,cats,span:SPAN,themes:PL?PL.D.length:1};
}

// level preview
