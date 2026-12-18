const SHAPE={dot:3624,circ:3624,ring:3624,heart:3623,dia:3624,star:3625,hex:3629,skull:1596,flame:2865,gear:86,drip:1853,chain:110};
const DEFM=[[207,0,1]];
const CRACK=[1869,1870,1871,1872,1882,1883,1884,1885];
let theme=0,grid=Array.from({length:ROWS},(_,r)=>Array.from({length:COLS},(_,c)=>r>=3&&r<=8&&c>=2&&c<=13?1:0));
const mix=x=>{x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return x>>>0};
const hash=(a,b)=>mix((Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(SEED,83492791)^0x9e3779b9)>>>0);

const WIDE=new Set([291,295,297,307,351,372,374,828,829,1188,1199,1339,666,1744,1746,1748,1750,1907,2897,2980]);for(let i=682;i<=708;i+=2)WIDE.add(i);
// themed spike geometry (used for block edges and for spikes already in the level)
function spk(add,base,Z,x,y,rot,flx,fly,s,sp,main,fid){
 const o=sp[4]||{},T=(lx,ly)=>{if(flx)lx=-lx;if(fly)ly=-ly;const a=rot*Math.PI/180,c=Math.cos(a),n=Math.sin(a);return[x+(lx*c+ly*n)*s,y+(-lx*n+ly*c)*s]};
 const A=(id,lx,ly,sx,sy,slot,z,zo)=>{const[px,py]=T(lx,ly);add.push({1:id,2:+px.toFixed(2),3:+py.toFixed(2),121:1,6:((rot%360)+360)%360,21:base+slot,22:base+slot,24:z+Z,25:zo,128:+sx.toFixed(3),129:+sy.toFixed(3)})};
 if(o.g!==0)A(fid,0,0,1.3*s,1.3*s,o.gs??2,1,12);
 if(o.px)[[-10,30],[0,20],[10,10]].forEach(([ly,w])=>A(207,0,ly,w*s/30,10*s/30,sp[1],1,16));
 else if(main)A(fid,0,0,s,s,sp[1],1,15);
 if(o.t!=null)A(fid,0,4.5,.55*s,.55*s,o.t,1,17);
}
function slp(add,base,Z,o,cfg){
 const id=+o[1],x=+o[2],y=+o[3],rot=+o[6]||0,flx=+o[4]==1,fly=+o[5]==1,wide=WIDE.has(id),px=cfg.s&&cfg.s[4]&&cfg.s[4].px;
 let a=wide?333.435:315;if(flx)a=360-a;if(fly)a=360-a;a=(a+rot)%360;
 const T=(lx,ly)=>{if(flx)lx=-lx;if(fly)ly=-ly;const r=rot*Math.PI/180,c=Math.cos(r),n=Math.sin(r);return[x+lx*c+ly*n,y-lx*n+ly*c]};
 const B=(px2,py2,w,h,r,slot,zo)=>add.push({1:207,2:+px2.toFixed(2),3:+py2.toFixed(2),121:1,6:r,21:base+slot,22:base+slot,24:1+Z,25:zo,128:+(w/30).toFixed(3),129:+(h/30).toFixed(3)});
 const st=cfg.sl||(px?"steps":"line"),L=wide?67:42,ar=a*Math.PI/180;
 if(st=="steps")(wide?[[-22,-11],[-7,-3.5],[7,3.5],[22,11]]:[[-9,-9],[0,0],[9,9]]).forEach(([lx,ly])=>{const[a2,b2]=T(lx,ly);B(a2,b2,8,8,rot,2,18)});
 else if(st=="dbl"){B(x,y,L,2,a,2,18);B(x+Math.sin(ar)*4,y+Math.cos(ar)*4,L,2,a,3,19)}
 else if(st=="dots"){for(let t=-2;t<=2;t++)add.push({1:3624,2:+(x+Math.cos(ar)*t*L/6).toFixed(2),3:+(y-Math.sin(ar)*t*L/6).toFixed(2),121:1,21:base+2,22:base+2,24:1+Z,25:18,128:.2,129:.2})}
 else B(x,y,L,3,a,2,18);
 if(GLOW.on&&!(cfg.s&&cfg.s[4]&&cfg.s[4].g===0))B(x,y,L+4,7,a,5,12);
 if(wide)[[-30,-15],[30,15]].forEach(([lx,ly])=>{const[a2,b2]=T(lx,ly);add.push({1:3624,2:+a2.toFixed(2),3:+b2.toFixed(2),121:1,21:base+3,22:base+3,24:1+Z,25:19,128:.14,129:.14})});
}
// saws get a themed glow, rings and hub; orbs keep their own look and get a themed halo
function rnd(add,base,Z,o,sp,saw){
 const id=+o[1],x=+o[2],y=+o[3],r=(saw?SAWR[id]:18)*(+o[32]||1),g=(sp[4]&&sp[4].g===0)||!GLOW.on,sq=!!(sp[4]&&sp[4].px);
 const A=(gid,d,slot,zo,px,py,rot,dy)=>{const q={1:gid,2:+(x+(px||0)).toFixed(2),3:+(y+(py||0)).toFixed(2),121:1,21:base+slot,22:base+slot,24:1+Z,25:zo,128:+(d/30).toFixed(3),129:+((dy||d)/30).toFixed(3)};if(rot)q[6]=rot;add.push(q)};
 if(!saw){if(!g)A(1888,r*2.6,2,12);A(3622,r*2+14,2,16);A(3622,r*2+28,3,15);return}
 // saws: layered glow, warning rings, depth rings, rim lights, spokes, hub and sparks
 if(!g){A(1888,r*3,sp[1],11);A(1887,r*2,2,12);A(1887,r*1.5,3,13)}
 const n=r>=30?8:r>=20?6:4,dot=Math.max(3,r*.13),K=(k,m,rad,sc,slot,zo,of)=>{const a=(k+(of||0))*2*Math.PI/m,d=a*180/Math.PI;add.push({1:1889,2:+(x+Math.cos(a)*rad).toFixed(2),3:+(y+Math.sin(a)*rad).toFixed(2),121:1,6:((90-d)%360+360)%360,21:base+slot,22:base+slot,24:1+Z,25:zo,128:+(sc/30).toFixed(3),129:+(sc/30).toFixed(3)})};
 for(let k=0;k<n;k++){K(k,n,r*.82,r*.5,k%2?4:2,17);K(k,n,r*.5,r*.3,3,18,.5)}
 A(3622,r*2+8,2,16);A(3622,r*1.64,3,15);A(3622,r*1.1,8,17);A(3622,r*.72,9,18);

 for(const a of[0,90])A(207,r*1.5,9,17,0,0,a,1.8);
 A(3621,r*.5,3,19);A(3622,r*.5,2,20);A(3621,r*.2,4,21);
 if(BOOST>0){const q=mix(Math.round(x*7+y*13));for(let k=0;k<1;k++){const a=((q>>>(k*5))%360)*Math.PI/180;A(3625,Math.max(6,r*.28),4,22,Math.cos(a)*r*1.3,Math.sin(a)*r*1.3,(q>>>(k*3))%72)}}
}
// black spike slopes (1717, wide 1718): decoration stays fully inside the object, no glow and no outline outside it
function ssl(add,base,Z,o,sp){
 const id=+o[1],x=+o[2],y=+o[3];
 const P=(sc,slot,zo)=>{const d={1:SSL[id],2:x,3:y,121:1,21:base+slot,22:base+slot,24:1+Z,25:zo,128:sc,129:sc};if(+o[4]==1)d[4]=1;if(+o[5]==1)d[5]=1;if(+o[6])d[6]=+o[6];add.push(d)};
 P(.6,sp[1],16);P(.3,2,17);
}
function hazardDeco(objs,base,Z,cfg,win){
 const out=tagged(),sp=cfg.s||[1889,1,4,.8,{}];GRP="haz";
 for(const o of objs){const id=+o[1],isS=SPIKES.has(id),isL=SLOPES.has(id),isW=SAWS.has(id),isO=id in ORBS,isK=id in SSL,pc=id in PADS?"Pad_deco":id in PORT?"Portal_deco":id in COIN?"Coin_deco":null;if((!isS&&!isL&&!isW&&!isO&&!isK&&!pc)||!onCat(id))continue;
  if(win){const cx=Math.floor(o[2]/30),cy=Math.floor(o[3]/30);if(outW(win,cx,cy))continue}
  if(pc)ptl(out,base,Z,o,pc,sp);else if(isS)spk(out,base,Z,+o[2],+o[3],+o[6]||0,+o[4]==1,+o[5]==1,1,sp,0,FAKE[id]||1889);else if(isL)slp(out,base,Z,o,cfg);else if(isK)ssl(out,base,Z,o,sp);else rnd(out,base,Z,o,sp,isW)}
 return out;
}
const SAMPLE=()=>[{1:8,2:135,3:225},{1:8,2:285,3:225},{1:289,2:435,3:195},{1:289,2:465,3:165}];

