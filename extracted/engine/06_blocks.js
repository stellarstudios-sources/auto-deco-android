var MODEL=null;
// custom block design: the same rectangles stamped on every block
function stamp(cells,base,Z,win){const add=tagged();GRP="base";
 for(const[cx,cy]of cells.values()){if(win&&outW(win,cx,cy))continue;
  for(const[x,y,w,h,c]of MODEL.rects)add.push({1:207,2:cx*30+x,3:cy*30+y,121:1,21:base+c,22:base+c,24:Z-1,25:c,128:w/30,129:h/30})}
 return add}
function build(cellsIn,base,Z,win){
 base=base??BASE;Z=Z||0;
 let cells=cellsIn;if(!cells){cells=new Map;grid.forEach((row,r)=>row.forEach((v,c)=>{if(v)cells.set(c+","+(ROWS-1-r),[c,ROWS-1-r])}))}
 if(MODEL&&!MG.on)return stamp(cells,base,Z,win);
 const cfg=TH[theme][2],add=tagged(),has=(a,b)=>cells.has(a+","+b),sp=cfg.s||[1889,1,4,.8,{}],usedF=new Set,IM=INT<=50?.3+INT/50*.7:1+(INT-50)/50*1.5,dv=d=>Math.max(1,Math.round(d/IM)),gl=GLOW,gF=gl.int>=40?[1011,1293,1012,1013,1888]:[1292,1291,1009,1010,1887],nG=(cfg.gm&&cfg.gl)?Math.min(3,cfg.gl.length):1;
 const P=(id,px,py,sx,sy,rot,slot,z,zo,ds)=>{const o={1:id,2:+px.toFixed(2),3:+py.toFixed(2),121:1,21:base+slot,22:base+(ds==null?slot:ds),24:z+Z,25:zo,128:+sx.toFixed(3),129:+sy.toFixed(3)};if(rot)o[6]=rot;add.push(o)};
 const R=(px,py,w,hh,s,z,zo,rot)=>P(207,px,py,w/30,hh/30,rot||0,s,z,zo);
 for(const[cx,cy]of cells.values()){
  if(win&&outW(win,cx,cy))continue;
  const x=cx*30+15,y=cy*30+15,h=hash(cx,cy),ex=[!has(cx,cy+1),!has(cx+1,cy),!has(cx,cy-1),!has(cx-1,cy)],sl4=DV.map(v=>SLC.has((cx+v[0])+","+(cy+v[1]))),q=[-1,0,1].reduce((s,a)=>s+[-1,0,1].filter(b=>(a||b)&&SLC.has((cx+a)+","+(cy+b))).length,0)>=2;
  const fr=(px,py,sz,sl,zo)=>{const h2=sz/2;R(px,py+h2,sz,1.5,sl,3,zo);R(px,py-h2,sz,1.5,sl,3,zo);R(px-h2,py,1.5,sz,sl,3,zo);R(px+h2,py,1.5,sz,sl,3,zo)};
  const bar=(px,py,len,ang,sl,zo)=>R(px,py,len,2,sl,3,zo,ang),ci=(px,py,dd,sl,zo)=>P(3624,px,py,dd/30,dd/30,0,sl,3,zo);
  const E=(d,t,ins,s,z,zo)=>{const off=15-t/2-ins,hz=d%2==0;R(x+DV[d][0]*off,y+DV[d][1]*off,hz?30:t,hz?t:30,s,z,zo)};
  GRP="base";const ms=cfg.m||DEFM,mm=ms[h%ms.length];P(cfg.b?2943:mm[0],x,y,1,1,(!cfg.b&&mm[3])?((h>>>3)%4)*90:0,mm[1],-1,0,mm[2]);
  const ev=((cx+cy)&1)==0;let taken=0;
  if(cfg.i&&(cx&3)%3&&(cy&3)%3)R(x,y,cfg.i[0],cfg.i[0],cfg.i[1],-1,5);
  // Detail boost: shading bands, rims, panel seams, mottled patches, corner gems and sparkles on every theme
  GRP="shade";if(BOOST>0&&!q){const B=BOOST/100,g=(k,p)=>mix(h+k*53)%100<p*B,m=(k,n)=>mix(h+k)%n;
   if(B>=.2||g(1,100)){if(ex[0])R(x,y+11,30,8,9,1,13);if(ex[2])R(x,y-11,30,8,8,1,13);if(ex[3])R(x-11,y,8,30,9,1,13);if(ex[1])R(x+11,y,8,30,8,1,13)}
   if(ex[2])E(2,3,0,8,1,9);if(ex[1])E(1,3,0,8,1,9);if(ex[0]&&(B>=.2||g(2,100)))E(0,2,2,9,1,15);
   if(ev&&g(3,50))fr(x,y,24,8,6);
   if(ev&&g(4,40))R(x+m(7,11)-5,y+m(8,11)-5,10+m(9,10),8+m(10,8),8,1,7);
   for(let d=0;d<4;d++){const d2=(d+1)%4;if(ex[d]&&ex[d2]&&g(6+d,30))ci(x+DV[d][0]*10+DV[d2][0]*10,y+DV[d][1]*10+DV[d2][1]*10,5,4,24)}
   if(g(12,10)){const q=mix(h+211);P(3625,x+(q>>>4)%15-7,y+(q>>>9)%15-7,.26,.26,(q>>>14)%72,4,3,40)}}
  for(let d=0;d<4;d++){
   if(ex[d]){
    GRP="glow";if(gl.on&&!q&&!sl4[d]){const gi=5+(((cx+cy+d)%nG)+nG)%nG,rt=(d*90+gl.rs)%360,w=DV[(d+1)%4],half=(!has(cx+w[0],cy+w[1])||!has(cx-w[0],cy-w[1]))&&h%3==0;
     if(half){const sg=(h>>>5)&1?1:-1;P(gF[1],x+DV[d][0]*15+w[0]*7.5*sg,y+DV[d][1]*15+w[1]*7.5*sg,1,1,rt,gi,-3,3)}else P(gF[0],x+DV[d][0]*15,y+DV[d][1]*15,1,1,rt,gi,-3,2)}
    GRP="edge";if(cfg.d3&&(d==1||d==(cfg.d3[2]?0:2)))E(d,cfg.d3[0],0,cfg.d3[1],1,8);
    if(cfg.e)E(d,cfg.e[0],0,cfg.e[1],1,10);
    if(cfg.e2)E(d,cfg.e2[0],cfg.e2[2],cfg.e2[1],1,11);
    GRP="haz";if(!q&&!sl4[d]&&h%dv(sp[2]*2)==0){const s=((h>>>(d+3))&1)?sp[3]:sp[3]*.7,r=15+15*s;spk(add,base,Z,x+DV[d][0]*r,y+DV[d][1]*r,d*90,0,0,s,sp,1,sp[0])}
   }else if(cfg.n&&d<2){GRP="edge";R(x+DV[d][0]*15,y+DV[d][1]*15,d%2?cfg.n[0]*2:30,d%2?30:cfg.n[0]*2,cfg.n[1],1,5)}
  }
  GRP="edge";if(ex[0]&&cfg.e&&!cfg.noHi)E(0,1,3,4,1,12);
  GRP="glow";if(gl.on&&!q){for(let d=0;d<4;d++){const d2=(d+1)%4,rt=(d2*90+gl.rc)%360,gi=5+(((cx+cy+d2)%nG)+nG)%nG,cxp=x+DV[d][0]*15+DV[d2][0]*15,cyp=y+DV[d][1]*15+DV[d2][1]*15;
    if(ex[d]&&ex[d2])P(gF[2],cxp,cyp,1,1,rt,gi,-3,4);
    else if(!ex[d]&&!ex[d2]&&!has(cx+DV[d][0]+DV[d2][0],cy+DV[d][1]+DV[d2][1]))P(gF[3],cxp,cyp,1,1,rt,gi,-3,5)}
   if(h%dv(18)==0){const q=mix(h+5);P(gF[4],x+(q>>>4)%15-7,y+(q>>>9)%15-7,1,1,0,5+(q>>>13)%nG,-1,1)}}
  GRP="detail";(q?[]:cfg.d||[]).forEach(([k,div,slot,sz,pl],i)=>{
   const q=mix(h+i*131+7);if(q%dv(div)||((k=="drip"||k=="chain")&&!ex[2])||(k=="ticks"&&!ex[0]))return;
   if(k!="zzw"&&k!="stripes"){if(!ev||taken)return;taken=1}
   const pos=pl=="k"?[[-11,-11],[11,-11],[-11,11],[11,11]]:pl=="r"?[[(q>>>5)%17-8,(q>>>10)%17-8]]:[[0,0]],zo=20+i*5;
   for(const[ox,oy]of pos){const px=x+ox,py=y+oy;
    if(k=="drip"||k=="chain"){if(ex[2])P(SHAPE[k],x,y-(k=="drip"?20:24),sz/30,sz/30,0,slot,3,zo)}
    else if(SHAPE[k])P(SHAPE[k],px,py,sz/30,sz/30,0,slot,3,zo);
    else if(k=="sq")R(px,py,sz,sz,slot,3,zo);
    else if(k=="bar")R(px,py,sz,2,slot,3,zo);
    else if(k=="slash")R(px,py,sz,2,slot,3,zo,(q>>>3)&1?40:320);
    else if(k=="grid"){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)R(x+a*8,y+b*8,4,4,slot,3,zo)}
    else if(k=="box"){R(px,py,sz,sz,slot,3,zo);R(px,py,sz-4,sz-4,0,3,zo+1)}
    else if(k=="sheen")P(2962,px,py,1,1,0,slot,1,zo);
    else if(k=="rad"){P(3622,px,py,sz/30,sz/30,0,slot,3,zo);ci(px,py,sz*.28,slot,zo+1);for(const a of[90,210,330]){const r=a*Math.PI/180;bar(px+Math.cos(r)*sz*.22,py+Math.sin(r)*sz*.22,sz*.3,a+90,slot,zo+2)}}
    else if(k=="coral"){bar(px-4,py-2,10,70,slot,zo);bar(px,py,12,90,slot,zo);bar(px+4,py-2,10,110,slot,zo);ci(px,py+7,4,slot,zo)}
    else if(k=="rays"){for(const a of[0,45,90,135])bar(px,py,sz,a,slot,zo)}
    else if(k=="thorn"){P(1889,px,py,sz/30,sz/30,((q>>>13)&3)*90,slot,3,zo)}
    else if(k=="stained"){fr(px,py,sz,slot,zo);bar(px,py,sz*1.2,45,slot,zo);bar(px,py,sz*1.2,135,slot,zo);P(3624,px,py,sz*.4/30,sz*.4/30,0,4,3,zo+1)}
    else if(k=="facet"){P(3624,px,py,sz/30,sz/30,0,slot,3,zo);bar(px,py,sz*.7,45,0,zo+1);bar(px,py,sz*.7,135,0,zo+1)}
    else if(k=="glyph"){fr(px,py,sz,slot,zo);bar(px,py,sz*.6,0,slot,zo);bar(px,py,sz*.6,90,slot,zo);ci(px,py,4,slot,zo+1)}
    else if(k=="pipe"){R(px,py,26,4,slot,3,zo);R(px-8,py,3,8,slot,3,zo+1);R(px+8,py,3,8,slot,3,zo+1)}
    else if(k=="door"){R(px,py+11,12,1.5,slot,3,zo);R(px,py-11,12,1.5,slot,3,zo);R(px-6,py,1.5,22,slot,3,zo);R(px+6,py,1.5,22,slot,3,zo);ci(px+3,py-1,3,slot,zo+1)}
    else if(k=="sign"){fr(px,py,sz,slot,zo);R(px,py,sz*.6,2,4,3,zo+1)}
    else if(k=="windows"){for(let a=-1;a<=1;a+=2)for(let b=-1;b<=1;b++)if(mix(q+a*7+b)%3)R(x+a*5,y+b*8,4,4,slot,3,zo)}
    else if(k=="shroom"){P(3624,px,py+3,sz*1.1/30,sz*.7/30,0,slot,3,zo);R(px,py-6,5,8,4,3,zo)}
    else if(k=="root"){bar(px-3,py,sz,70,slot,zo);bar(px+3,py,sz,110,slot,zo)}
    else if(k=="ringp"){ci(px,py,sz*.55,slot,zo);P(3622,px,py,sz*1.2/30,sz*.45/30,20,4,3,zo+1)}
    else if(k=="fan"){for(const a of[60,75,90,105,120])bar(px,py-6,sz*.8,a,slot,zo)}
    else if(k=="glitch"){R(px-2,py+5,sz,4,1,3,zo);R(px+2,py,sz,4,2,3,zo+1);R(px-1,py-5,sz,4,3,3,zo+2)}
    else if(k=="clock"){P(3622,px,py,sz/30,sz/30,0,slot,3,zo);bar(px,py+3,sz*.4,90,slot,zo);bar(px+3,py,sz*.3,0,slot,zo);ci(px,py,3,slot,zo+1)}
    else if(k=="swirl"){P(3622,px,py+3,sz*.75/30,sz*.75/30,0,slot,3,zo);ci(px,py+3,sz*.25,slot,zo+1);R(px,py-sz*.5,2,7,slot,3,zo)}
    else if(k=="frost"){for(let t=-2;t<=2;t++)ci(x+t*6,y+11,8,slot,zo)}
    else if(k=="shard"){for(let t=0;t<3;t++){const w=mix(q+t*17);P(1889,px+(w>>>3)%9-4,py+(w>>>8)%9-4,sz*.5/30,sz*.5/30,((w>>>13)%12)*30,slot,3,zo+t)}}
    else if(k=="splat"){ci(px,py,sz,slot,zo);for(let t=0;t<5;t++){const w=mix(q+t*29),a=(w%360)*Math.PI/180,d=sz*.7+(w>>>9)%7;ci(px+Math.cos(a)*d,py+Math.sin(a)*d,2+(w>>>14)%4,slot,zo+1)}ci(px-sz*.18,py+sz*.18,sz*.28,4,zo+2)}
    else if(k=="ember"){for(let t=0;t<4;t++){const w=mix(q+t*37),st=t%2;P(st?3625:3624,x+(w%19)-9,y+((w>>>6)%19)-9,st?.3:.14,st?.3:.14,(w>>>12)%72,st?4:slot,3,zo+t)}}
    else if(k=="fissure"){for(let t=0;t<4;t++){const a=t%2?-50:50,fx=px-9+t*6,fy=py+(t%2?-3:3);bar(fx,fy,12,a,slot,zo+t);bar(fx,fy,7,a,4,zo+t+4)}}
    else if(k=="scan"){for(let t=-2;t<=2;t++)R(x,y+t*5.5,28,1,slot,3,zo)}
    else if(k=="brk"){const h2=sz/2,l=sz*.3;for(const a of[-1,1])for(const b of[-1,1]){R(px+a*h2,py+b*(h2-l/2),1.5,l,slot,3,zo);R(px+a*(h2-l/2),py+b*h2,l,1.5,slot,3,zo)}}
    else if(k=="prompt"){bar(px-6,py+3,6,40,slot,zo);bar(px-6,py-3,6,-40,slot,zo);R(px+4,py-5,8,3,4,3,zo+1)}
    else if(k=="orbit"){P(3622,px,py,sz/30,sz/30,0,slot,3,zo);P(3622,px,py,sz*.62/30,sz*.62/30,0,3,3,zo+1);ci(px,py,sz*.2,slot,zo+2);const a=((q>>>7)%360)*Math.PI/180;ci(px+Math.cos(a)*sz*.5,py+Math.sin(a)*sz*.5,4,4,zo+3)}
    else if(k=="barb"){const v=(q>>>4)&1;R(px,py,v?2:sz,v?sz:2,slot,3,zo);for(const t of[-1,1]){const bx=px+(v?0:t*sz*.27),by=py+(v?t*sz*.27:0);for(const s of[-1,1])P(1889,bx+(v?s*3.5:0),by+(v?0:s*3.5),.26,.26,v?(s>0?90:270):(s>0?0:180),4,3,zo+1)}}
    else if(k=="zig"){for(let t=0;t<4;t++)bar(px-9+t*6,py+(t%2?-3:3),11,t%2?-50:50,slot,zo+t)}
    else if(k=="zzw"){for(const yy of[7,-7])for(let t=0;t<4;t++)bar(x-11.25+t*7.5,y+yy,10.5,t%2?43:-43,slot,zo)}
    else if(k=="chev"){for(const dy of[3,-5]){bar(px-4.5,py+dy,10,-40,slot,zo);bar(px+4.5,py+dy,10,40,slot,zo)}}
    else if(k=="frame"){const t=1.5,h2=sz/2;R(px,py+h2,sz,t,slot,3,zo);R(px,py-h2,sz,t,slot,3,zo);R(px-h2,py,t,sz,slot,3,zo);R(px+h2,py,t,sz,slot,3,zo)}
    else if(k=="hlines"){R(px,py+4,sz,1.5,slot,3,zo);R(px,py-4,sz,1.5,slot,3,zo);R(px,py,sz*.7,1.5,slot,3,zo)}
    else if(k=="vbars"){R(px-sz/2,py,2,sz+8,slot,3,zo);R(px+sz/2,py,2,sz+8,slot,3,zo);R(px,py,1.2,sz+8,slot,3,zo)}
    else if(k=="hdia"){P(3624,px,py,sz/30,sz/30,0,slot,3,zo);P(3624,px,py,sz*.5/30,sz*.5/30,0,0,3,zo+1)}
    else if(k=="teeth"){for(let t=-2;t<=2;t++)P(1889,x+t*5,y+9,sz/30,sz/30,180,slot,3,zo)}
    else if(k=="ticks"){if(ex[0])for(let t=-2;t<=2;t++)P(1889,x+t*6,y+9.5,sz/30,sz/30,180,slot,3,zo)}
    else if(k=="dstack"){for(let t=-1;t<=1;t++){P(3624,x,y+t*9,sz/30,sz/30,0,slot,3,zo);P(3624,x,y+t*9,sz*.5/30,sz*.5/30,0,3,3,zo+1)}}
    else if(k=="bolt"){R(px+1,py+6,11,2,slot,3,zo,55);R(px-1,py-6,11,2,slot,3,zo,125);R(px,py,8,2,slot,3,zo,20)}
    else if(k=="gbox"){const h2=sz/2;R(px,py+h2,sz,1.5,slot,3,zo);R(px,py-h2,sz,1.5,slot,3,zo);R(px-h2,py,1.5,sz,slot,3,zo);R(px+h2,py,1.5,sz,slot,3,zo);P(86,px,py,(sz-6)/30,(sz-6)/30,0,2,3,zo+1);P(3622,px,py,10/30,10/30,0,3,3,zo+2)}
    else if(k=="stripes"){for(let t=0;t<4;t++)R(x,y-12+t*8,28,4,t%2?0:slot,3,zo+t)}
    else if(k=="trace"){const d=(q>>>8)%4,v=DV[d],hz=d%2;R(px+v[0]*6,py+v[1]*6,hz?sz:2,hz?2:sz,slot,3,zo);P(3624,px+v[0]*sz,py+v[1]*sz,.35,.35,0,4,3,zo+1)}
   }
  });
  // Clubstep-style demon faces on solid 3x3 areas
  if(cfg.face&&h%cfg.face==0){
   let ok=true;for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1;b++){if(!has(cx+a,cy+b)||usedF.has((cx+a)+","+(cy+b))){ok=false;break}}
   if(ok){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)usedF.add((cx+a)+","+(cy+b));
    R(x,y,84,84,1,-1,2);
    for(const a of[-1,1]){P(3624,x+a*22,y+16,22/30,22/30,0,3,3,40);P(3624,x+a*22,y+16,9/30,9/30,0,0,3,41);R(x+a*22,y+32,26,4,2,3,42,a>0?335:25)}
    R(x,y-24,60,16,0,3,43);
    for(let i=0;i<5;i++){const tx=x-24+i*12;P(1889,tx,y-20.8,.32,.32,180,4,3,44);P(1889,tx,y-27.2,.32,.32,0,4,3,45)}}
  }
 }
 for(const[cx,cy]of cells.values()){
  if(win&&outW(win,cx,cy))continue;
  const x=cx*30+15,y=cy*30+15,up=!has(cx,cy+1),rt=!has(cx+1,cy),dn=!has(cx,cy-1),lf=!has(cx-1,cy),O=(px,py,d,c,zo)=>P(207,px,py,d*.0236,d*.0236,45,c,3,zo);
  GRP="edge";
  if(up)R(x,y+13.5,30,3,4,3,20);
  if(dn)R(x,y-13,30,4,2,3,19);
  if(up)R(x,y+10,30,2,1,3,19);if(lf)R(x-13.5,y,3,30,4,3,20);if(rt)R(x+13,y,4,30,2,3,19);
  for(const[on,sx,sy]of[[up&&lf,-1,1],[up&&rt,1,1],[dn&&lf,-1,-1],[dn&&rt,1,-1]])if(on){O(x+sx*10,y+sy*10,9,1,21);O(x+sx*10,y+sy*10,4,4,22)}
  if(up&&!(cx&1)){R(x-4,y+5,7,7,1,3,18);R(x+4,y+5,7,7,3,3,18)}
  // panels: alternating tint, seams every 4 blocks, rivets, centre emblems, top light and bottom shade
  if(((cx>>2)+(cy>>2))&1)R(x,y,30,30,8,3,12);
  if(!(cx&3)&&has(cx-1,cy))R(x-15,y,2,30,2,3,14);
  if(!(cy&3)&&has(cx,cy-1))R(x,y-15,30,2,2,3,14);
  if(up){R(x,y+10,30,6,9,3,17);R(x,y+6,30,3,9,3,17)}
  if(dn){R(x,y-10,30,6,8,3,17);R(x,y-6,30,3,8,3,17)}
  if(lf)R(x-11,y,6,30,9,3,17);if(rt)R(x+11,y,6,30,8,3,17);
  if(!(cx&3)&&!(cy&3)&&has(cx-1,cy)&&has(cx,cy-1)&&has(cx-1,cy-1)){O(x-15,y-15,11,4,21);O(x-15,y-15,5,1,22)}
  if((cx&3)==1&&(cy&3)==1&&has(cx+1,cy)&&has(cx,cy+1)&&has(cx+1,cy+1)){O(x+15,y+15,32,2,20);O(x+15,y+15,24,0,21);O(x+15,y+15,14,1,22);O(x+15,y+15,6,4,23)}
 }
  return add;
 }
