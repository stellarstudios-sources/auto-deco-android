// ---- 1.63 pro backgrounds: hero object, haze, two silhouette layers, lit windows, weather/particles ----
const BGP={"Eclipse":{hero:"eclipse",far:"spires",near:"spires",fx:"rays"},"Nocturne":{hero:"moon",far:"domes",near:"spires",fx:"stars"},"Solaris":{hero:"sun",far:"pyr",near:"cols",fx:"rays"},"Jade Temple":{hero:"moon",far:"cols",near:"trees",fx:"fly"},"Midnight City":{hero:"moon",far:"stacks",near:"stacks",fx:"rain"},"Tempest":{hero:"portal",far:"stacks",near:"spires",fx:"rain",bolt:1},"Opal Caverns":{hero:"portal",far:"crys",near:"crys",fx:"fly"},"Emberfall":{hero:"sun",far:"peaks",near:"peaks",fx:"fly"},"Orrery":{hero:"orrery",far:"domes",near:"",fx:"stars"},"Blueprint":{hero:"orrery",far:"stacks",near:"",fx:"grid"},"Solar Flare":{hero:"gears",far:"",near:"",fx:"orbs",beams:1,ground:1},
"Heaven":{hero:"halo",far:"clouds",near:"clouds",fx:"stars",beams:1},"Prismatic":{hero:"prism",far:"crys",near:"",fx:"orbs",beams:1,band:1},"Beached":{hero:"tide",far:"",near:"palm",fx:"rays",sea:1,sand:1},"Supernova":{hero:"nova",far:"",near:"",fx:"stars",beams:1},
"Aurora":{hero:"moon",far:"peaks",near:"peaks",fx:"curtain"},"Celestia":{hero:"orrery",far:"domes",near:"spires",fx:"stars"},"Vaporwave":{hero:"sun",far:"stacks",near:"pyr",fx:"grid",band:0},"Abyssal":{hero:"portal",far:"surf",near:"surf",fx:"bubbles"},"Nebulon":{hero:"nova",far:"",near:"",fx:"stars",beams:1},"Ocean":{hero:"sun",far:"surf",near:"surf",fx:"bubbles"},"Sakura":{hero:"moon",far:"cols",near:"trees",fx:"petals"},"Haunted":{hero:"moon",far:"spires",near:"domes",fx:"fly"},"Lava":{hero:"eclipse",far:"peaks",near:"spires",fx:"fly"},"Space":{hero:"orrery",far:"",near:"",fx:"stars",beams:1}};
function bgPro(P,base,x0,x1,y0,H,f,ts){
 const out=tagged();GRP="bg";const TW=540,A=10,B=11,C=13,F=14,cs=Math.cos,sn=Math.sin;
 const Q=(id,x,y,w,h,r,sl,zo)=>out.push({1:id,2:Math.round(x),3:Math.round(y),121:1,6:((Math.round(r||0)%360)+360)%360,21:base+sl,22:base+sl,24:-5,25:zo,128:+(w/30).toFixed(3),129:+((h==null?w:h)/30).toFixed(3)});
 for(let t=Math.floor(x0/TW)-1;t<=Math.ceil(x1/TW);t++){
  const X=t*TW,cx=X+TW/2,ev=t%2==0,r=k=>mix(((t%9973)+9973)%9973*977+k*131+SEED*7+ts*53)%1000/1000,n=k=>Math.max(1,Math.round(k*f*.6)),hx=X+140+r(1)*260,pr=(44+r(2)*36)*.72;
  for(let k=0;k<5;k++){const hk=H*(.12+.2*k);Q(207,cx,y0+hk/2,TW+1,hk,0,C,-4)}
  if(P.band)[5,1,2,6,7,3].forEach((s,i)=>Q(207,cx,y0+H*(.3+i*.09),TW+1,H*.035,0,s,-3));
  if(P.beams)for(let i=0;i<3;i++)Q(207,X+60+i*180+r(70+i)*40,y0+H*.5,90+r(75+i)*70,H*1.9,0,C,-2);
  if(P.hero=="gears"){for(let i=0;i<3;i++){const gx=X+60+r(20+i)*420,gy=y0+H*(.3+r(30+i)*.55),gd=50+r(40+i)*110;Q(86,gx,gy,gd,null,r(50+i)*45,i%2?1:0,1+i)}}
  else if(ev){const hr=P.hero,hy=y0+H*(hr=="sun"?.42:.66);
   if(hr=="moon"){for(let i=3;i>0;i--)Q(3621,hx,hy,pr*(1.6+i*.9),null,0,C,0);Q(3621,hx,hy,pr*2,null,0,B,1);Q(3621,hx+pr*.5,hy+pr*.25,pr*1.7,null,0,A,2);for(let i=0;i<3;i++)Q(3621,hx-pr*(.55-i*.22),hy+pr*(i%2?-.3:.35),pr*(.3-i*.06),null,0,A,2)}
   else if(hr=="eclipse"){for(let i=0;i<10;i++){const a=i*Math.PI/5;Q(207,hx+cs(a)*pr*2.5,hy+sn(a)*pr*2.5,pr*2.2,2.5,-a*57.3,C,0)}Q(3622,hx,hy,pr*4.6,null,0,C,0);Q(3622,hx,hy,pr*3.9,null,0,B,1);Q(3622,hx,hy,pr*3.4,null,0,2,1);Q(3621,hx,hy,pr*3.2,null,0,A,2)}
   else if(hr=="sun"){Q(3621,hx,hy,pr*4.4,null,0,C,0);Q(3621,hx,hy,pr*3.4,null,0,B,1);Q(3621,hx,hy,pr*2.7,null,0,2,1);for(let i=0;i<6;i++)Q(207,hx,hy-pr*.2-i*pr*.24,pr*3.6,pr*.05+i*3,0,A,2)}
   else if(hr=="portal"){for(let i=0;i<5;i++)Q(3622,hx,hy,pr*(1.4+i*1.1),null,0,i%2?B:C,0);Q(3621,hx,hy,pr*1.1,null,0,2,1);Q(3621,hx,hy,pr*.6,null,0,A,2)}
   else if(hr=="halo"){for(let i=4;i>0;i--)Q(3621,hx,hy,pr*(1.5+i*1.3),null,0,C,0);for(let i=0;i<14;i++){const a=i*.449;Q(207,hx+cs(a)*pr*3.4,hy+sn(a)*pr*3.4,pr*3,i%2?3:6,-a*57.3,i%2?B:C,0)}Q(3621,hx,hy,pr*2.2,null,0,B,1);Q(3621,hx,hy,pr*1.6,null,0,4,2);Q(3622,hx,hy+pr*1.7,pr*3.4,pr*.9,0,2,3);Q(3622,hx,hy+pr*1.7,pr*3.9,pr*1.05,0,B,3)}
   else if(hr=="prism"){Q(3622,hx,hy,pr*4.4,null,0,C,0);Q(1889,hx,hy,pr*3,pr*2.6,0,B,1);Q(1889,hx,hy-pr*.15,pr*1.9,pr*1.6,0,A,2);Q(207,hx-pr*2.4,hy-pr*.1,pr*3.6,pr*.14,-4,4,2);[5,1,2,6,7,3].forEach((s,i)=>{const a=-.26+i*.1,L=pr*8;Q(207,hx+pr*1.1+cs(a)*L/2,hy+sn(a)*L/2,L,pr*.17,-a*57.3,s,2)})}
   else if(hr=="tide"){for(let i=3;i>0;i--)Q(3621,hx,hy,pr*(1.5+i*1.1),null,0,C,0);Q(3621,hx,hy,pr*1.7,null,0,B,1);Q(3621,hx,hy,pr*1.25,null,0,2,2)}
   else if(hr=="nova"){for(let i=3;i>0;i--)Q(3621,hx,hy,pr*(1.4+i*1.4),null,0,C,0);for(let i=0;i<16;i++){const a=i*.3927,d=i%2?2.1:3;Q(207,hx+cs(a)*pr*d,hy+sn(a)*pr*d,pr*(i%2?2.8:4.4),i%2?5:2.5,-a*57.3,i%2?B:C,1)}Q(3621,hx,hy,pr*1.5,null,0,B,2);Q(3621,hx,hy,pr*.8,null,0,4,3);Q(3625,hx,hy,pr*3,null,18,4,3)}
   else{for(let i=0;i<3;i++)Q(3622,hx,hy,pr*(2.6+i*1.5),pr*(.8+i*.4),-16,i==1?B:C,0);Q(3621,hx,hy,pr*1.3,null,0,B,1);Q(3621,hx+pr*.3,hy-pr*.2,pr*.9,null,0,2,2);for(let i=0;i<3;i++){const a=r(20+i)*6.28,d=pr*(1.8+i*.8);Q(3621,hx+cs(a)*d,hy+sn(a)*d*.45,10+i*4,null,0,2+i%2,3)}}
  }else if(!P.sea){Q(3621,hx,y0+H*.55,pr*.9,null,0,C,0);Q(3621,hx,y0+H*.55,pr*.35,null,0,B,1)}
  if(P.sea){Q(207,cx,y0+H*.19,TW+1,H*.38,0,5,-2);Q(207,cx,y0+H*.38,TW+1,3,0,4,-1);for(let i=0;i<7;i++)for(let j=0;j<3;j++)Q(207,X+r(200+i*3+j)*TW,y0+H*(.04+.05*i),26+r(230+i)*50,2.4,0,i%2?4:6,-1)}
  const sil=(kd,col,zo,m)=>{for(let i=0;i<4;i++){const q=k=>r(zo*50+i*9+k),bx=X+i*135+68+(q(1)-.5)*40,w=34+q(2)*40,h=(.3+q(3)*.5)*H*m;
   if(kd=="spires"){Q(207,bx,y0+h/2,w*.6,h,0,col,zo);Q(1889,bx,y0+h+w*.55,w*.9,w*1.1,0,col,zo);Q(207,bx-w*.55,y0+h*.35,w*.3,h*.7,0,col,zo);Q(1889,bx-w*.55,y0+h*.7+w*.2,w*.5,w*.7,0,col,zo)}
   else if(kd=="domes"){Q(207,bx,y0+h/2,w*1.6,h,0,col,zo);Q(3621,bx,y0+h,w*1.5,null,0,col,zo);Q(207,bx,y0+h+w*.9,3,w*.6,0,col,zo)}
   else if(kd=="pyr")Q(1889,bx,y0+h*.6,w*3.4,h*1.2,0,col,zo);
   else if(kd=="cols"){Q(207,bx,y0+h/2,w*.5,h,0,col,zo);Q(207,bx,y0+h+4,w*.8,9,0,col,zo);Q(207,bx,y0+3,w*.8,9,0,col,zo);if(i%2)Q(207,bx+67,y0+h+14,150,10,0,col,zo)}
   else if(kd=="trees"){for(let j=0;j<3;j++)Q(1889,bx,y0+h*(.25+j*.25),w*(1.5-j*.35),h*.5,0,col,zo);Q(207,bx,y0+h*.1,5,h*.2,0,col,zo)}
   else if(kd=="palm"){if(i%2==0){const ln=(q(5)-.5)*40,tx=bx+ln,ty=y0+h;for(let j=0;j<4;j++)Q(207,bx+ln*(j*2+1)/8,y0+h*(j*2+1)/8,9-j*1.4,h/4+4,Math.atan2(ln,h)*57.3,col,zo);[-128,-98,-66,-34,34,66,98,128].forEach(a=>{const L=w*(2.1-Math.abs(a)/260),ar=a*.01745;Q(1889,tx+Math.sin(ar)*L/2,ty+Math.cos(ar)*L/2,w*.32,L,a,col,zo)});Q(1889,tx,ty+w*.45,w*.26,w*.9,0,col,zo);Q(3621,tx-5,ty-7,8,null,0,0,zo+1);Q(3621,tx+5,ty-9,8,null,0,0,zo+1)}}
   else if(kd=="stacks"){Q(207,bx,y0+h/2,w*1.4,h,0,col,zo);if(q(4)>.5)Q(207,bx,y0+h+14,3,28,0,col,zo);if(zo==3||!P.near)for(let j=0;j<n(9);j++)Q(207,bx+(q(10+j)-.5)*w,y0+h*(.12+.78*q(20+j)),5,7,0,2+j%2,zo+1)}
   else if(kd=="crys"){for(let j=0;j<4;j++){const hh=h*(.5+q(40+j)*.6);Q(1889,bx+(j-1.5)*16,y0+hh/2,w*.5,hh,(j-1.5)*20+q(30+j)*10,col,zo)}}
   else if(kd=="peaks"){Q(1889,bx,y0+h*.55,w*3.2,h*1.1,0,col,zo);Q(1889,bx,y0+h*1.02,w*.7,h*.22,0,B,zo+1)}
   else if(kd=="clouds"){for(let j=0;j<5;j++)Q(3621,bx+(j-2)*w*.55,y0+h*.6+(j%2?w*.2:0)+q(10+j)*8,w*(1.2-Math.abs(j-2)*.2),null,0,col,zo);Q(207,bx,y0+h*.6-w*.2,w*2.6,w*.55,0,col,zo)}
   else if(kd=="surf"){const R=70+q(2)*90,wy=y0+h*.5;Q(3621,bx,wy,R*1.6,null,0,col,zo);Q(3622,bx,wy,R*1.6,null,0,B,zo+1);Q(3622,bx,wy,R*1.2,null,0,C,zo+1);for(let j=0;j<5;j++){const a=1.2+j*.45;Q(3621,bx+cs(a)*R*.8,wy+sn(a)*R*.8,4+q(50+j)*7,null,0,4,zo+2)}}
  }};
  if(P.far&&f>.2)sil(P.far,F,0,1.35);if(f>.25&&P.near)sil(P.near,A,3,.8);
  if(P.ground)[90,60,36,16].forEach(hk=>Q(207,cx,y0+hk/2,TW+1,hk,0,F,3));else if(P.sand){Q(207,cx,y0+19,TW+1,38,0,B,4);Q(207,cx,y0+7,TW+1,14,0,0,4);for(let i=0;i<5;i++)Q(3621,X+r(240+i)*TW,y0+24+r(250+i)*8,5+r(260+i)*5,null,0,4,5)}else{Q(207,cx,y0+18,TW+1,36,0,C,4);Q(207,cx,y0+6,TW+1,12,0,B,4)}
  const fx=P.fx;
  if(fx=="rays")for(let i=0;i<n(5)+2;i++){const rx=X+r(60+i)*TW,ra=14+r(80+i)*8;Q(207,rx,y0+H*.55,16+r(70+i)*38,H*1.9,ra,C,1);if(i%2)Q(207,rx+8,y0+H*.55,2.5,H*1.9,ra,B,1)}
  else if(fx=="stars")for(let i=0;i<n(18);i++){const px=X+r(100+i)*TW,py=y0+H*(.28+.72*r(110+i));if(i%4)Q(3621,px,py,3+r(120+i)*3,null,0,4,5);else Q(3625,px,py,9+r(120+i)*10,null,r(130+i)*72,4,5)}
  else if(fx=="orbs")for(let i=0;i<n(6);i++){const px=X+r(100+i)*TW,py=y0+H*(.3+.6*r(110+i));Q(3621,px,py,26+r(120+i)*14,null,0,C,5);Q(3621,px,py,7,null,0,4,6)}
  else if(fx=="fly")for(let i=0;i<n(12);i++){const px=X+r(100+i)*TW,py=y0+H*(.1+.8*r(110+i));Q(3621,px,py,16+r(120+i)*12,null,0,C,5);Q(3621,px,py,4+r(130+i)*3,null,0,2+i%2,6)}
  else if(fx=="rain")for(let i=0;i<n(24);i++)Q(207,X+r(100+i)*TW,y0+H*(.1+.9*r(130+i)),1.6,16+r(160+i)*22,12,B,5);
  else if(fx=="bubbles")for(let i=0;i<n(14);i++){const px=X+r(100+i)*TW,py=y0+H*(.1+.85*r(110+i)),z=8+r(120+i)*22;Q(3622,px,py,z,null,0,B,5);Q(3621,px-z*.2,py+z*.2,z*.18,null,0,4,6)}
  else if(fx=="petals")for(let i=0;i<n(16);i++)Q(3623,X+r(100+i)*TW,y0+H*(.08+.9*r(110+i)),8+r(120+i)*9,null,r(130+i)*360,2+i%3,5);
  else if(fx=="curtain")for(let i=0;i<n(9);i++){const px=X+i*60+r(100+i)*30,hh=H*(.5+r(110+i)*.6);Q(207,px,y0+H*.8,26+r(120+i)*30,hh,r(130+i)*14-7,i%2?B:C,1);Q(207,px,y0+H*1.05,3,hh*.7,0,4,2)}
  else if(fx=="grid"){for(let i=0;i<TW/45;i++)Q(207,X+i*45+22,y0+H/2,1.4,H*1.1,0,C,-3);for(let j=1;j*45<H*1.1;j++)Q(207,cx,y0+j*45,TW+1,1.4,0,C,-3);for(let i=0;i<2;i++){const gx=X+90+r(140+i)*360,gy=y0+H*(.35+r(150+i)*.4),gr=40+r(160+i)*50;Q(3622,gx,gy,gr*2,null,0,B,1);Q(3622,gx,gy,gr*.8,null,0,C,1);Q(207,gx,gy,gr*2.6,1.6,0,B,1);Q(207,gx,gy,1.6,gr*2.6,0,B,1)}}
  if(P.bolt&&r(5)>.4){const bx=X+60+r(6)*420;for(let j=0;j<6;j++){const b2=bx+(j%2?8:-8),by=y0+H*(1.05-j*.17);Q(207,b2,by,58,9,j%2?70:110,C,5);Q(207,b2,by,58,3,j%2?70:110,4,6)}}
 }
 return out}
function bgDeco(kind,base,x0,x1,y0,H,f,ts){
 const out=bgBase(kind,base,x0,x1,y0,H,f,ts),W=420;GRP="bg";
 const Q=(id,x,y,w,h,c,zo,rot)=>out.push({1:id,2:Math.round(x),3:Math.round(y),121:1,6:rot||0,21:base+c,22:base+c,24:-5,25:zo,128:+(w/30).toFixed(3),129:+(h/30).toFixed(3)});
 for(let t=Math.floor(x0/W);t<Math.ceil(x1/W);t++){
  const X=t*W,r=k=>mix((t+9973)*977+k*131+ts*53)%1000/1000,O=(x,y,d,c,zo)=>Q(3621,x,y,d,d,c,zo),ox=X+80+r(1)*260,oy=y0+H*(.62+r(2)*.25);
  O(ox,oy,118,13,-3);O(ox,oy,84,13,-2);O(ox,oy,50,11,-1);O(ox-9,oy+8,14,14,0);
  for(let k=0;k<6;k++){const h=H*(.07+r(10+k)*.2),bx=X+35+k*70;Q(207,bx,y0+h/2,60,h,k%2?11:13,1);if(k%2==0)Q(207,bx,y0+h-10,8,8,14,2)}
  for(let k=0;k<3;k++){const d=9+r(20+k)*12;Q(207,X+r(30+k)*W,y0+H*(.45+r(40+k)*.5),d,d,k?11:14,3,k%2?45:0)}
  for(let k=0;k<4;k++)O(X+r(50+k)*W,y0+H*(.4+r(60+k)*.6),4+r(70+k)*6,k%2?10:14,4);
 }
 return out}
function bgBase(kind,base,x0,x1,y0,H,f,ts){
 const _p=BGP[TH[ts][0]];if(_p)return bgPro(_p,base,x0,x1,y0,H,f,ts);
 const out=tagged();GRP="bg";const TW=540,A=10,B=11,C=13,F=14,cs=Math.cos,sn=Math.sin;
 const Q=(id,x,y,w,h,r,sl,zo)=>out.push({1:id,2:Math.round(x),3:Math.round(y),121:1,6:((Math.round(r||0)%360)+360)%360,21:base+sl,22:base+sl,24:-5,25:zo,128:+(w/30).toFixed(3),129:+((h==null?w:h)/30).toFixed(3)});
 // hollow diamond outline made of four thin bars
 const dia=(x,y,s,sl,zo)=>{const d=s/2,l=s*.71;Q(207,x+d/2,y+d/2,l,1.6,45,sl,zo);Q(207,x-d/2,y+d/2,l,1.6,-45,sl,zo);Q(207,x+d/2,y-d/2,l,1.6,-45,sl,zo);Q(207,x-d/2,y-d/2,l,1.6,45,sl,zo)};
 const tall=["planet","city","gothic","pixel","gears"],tri=["peaks","fire","sun","forest"];
 for(let t=Math.floor(x0/TW)-1;t<=Math.ceil(x1/TW);t++){
  const X=t*TW,cx=X+TW/2,r=k=>mix(((t%9973)+9973)%9973*977+k*131+SEED*7+ts*53)%1000/1000,ev=t%2==0,n=k=>Math.max(1,Math.round(k*f*.6)),hx=X+110+r(1)*300,pr=(48+r(2)*44)*.72;
  // 1) soft horizon glow: stacked see-through strips that get stronger toward the ground
  if(f>.2)for(let k=0;k<6;k++){const hk=H*(.2+.13*k);Q(207,cx,y0+hk/2,TW+1,hk,0,C,-4)}
  // 2) fine grid
  if(f>.3){const gs=(kind=="planet"||kind=="city"||kind=="pixel"||kind=="waves")?45:90;for(let i=0;i<TW/gs;i++)Q(207,X+i*gs+gs/2,y0+H/2,1.4,H*1.1,0,C,-3);for(let j=1;j*gs<H*1.1;j++)Q(207,cx,y0+j*gs,TW+1,1.4,0,C,-3)}
  // 3) far layer (lighter, behind the near layer)
  if(f>.25){
   if(tall.includes(kind))for(let i=0;i<4;i++){const w=70+r(140+i)*70,h=(70+r(150+i)*H*.45)*(kind=="city"?1.2:1),bx=X+i*135+60+r(160+i)*30;Q(207,bx,y0+h/2,w,h,0,F,0);if(kind=="gothic")Q(1889,bx,y0+h+w*.4,w,w*.8,0,F,0);else if(kind=="city"&&r(170+i)>.5)Q(207,bx,y0+h+14,3,28,0,F,0)}
   else if(tri.includes(kind))for(let i=0;i<3;i++){const w=150+r(140+i)*150,h=80+r(150+i)*H*.4;Q(1889,X+i*180+90,y0+h/2,w,h,0,F,0)}
  }
  // 4) hero object
  if(kind=="planet"){
   if(ev){const py=y0+H*.62;
    Q(3621,hx,py,pr*2,null,0,B,1);Q(3621,hx+pr*.3,py-pr*.3,pr*1.5,null,0,A,2); // lit disc + shaded side
    for(let i=0;i<3;i++)Q(207,hx-pr*.1,py+pr*(.4-i*.4),pr*(1.7-Math.abs(i-1)*.5),2,0,F,2); // cloud bands
    for(let i=0;i<3;i++)Q(3622,hx,py,pr*(3.2+i*.4),pr*(.8+i*.1),-18,i==1?A:B,3); // ring
    Q(3621,hx-pr*.35,py+pr*.25,pr*.35,null,0,A,3);
    Q(3621,hx+pr*2.6,py+pr*.9,pr*.5,null,0,F,2)} // moon
   else{const py=y0+H*.45;Q(3621,hx,py,pr*1.1,null,0,F,1);Q(3621,hx+pr*.15,py-pr*.1,pr*.5,null,0,B,2);dia(hx+130,py+40,26,B,2)}
  }
  else if(kind=="sun"&&ev){Q(3621,hx,y0+H*.4,pr*3.2,null,0,C,0);Q(3621,hx,y0+H*.4,pr*3,null,0,B,1);for(let i=0;i<5;i++)Q(207,hx,y0+H*.4-pr*.15-i*pr*.26,pr*3.2,pr*.08+i*2.5,0,A,2)}
  else if(kind=="gothic"&&ev){Q(3621,hx,y0+H*.66,pr*2.6,null,0,C,0);Q(3621,hx,y0+H*.66,pr*2.2,null,0,B,1);Q(3621,hx+pr*.35,y0+H*.66+pr*.2,pr*1.9,null,0,A,2);Q(3622,hx,y0+H*.66,pr*2.9,null,0,B,2)}
  else if(kind=="fire"&&ev){Q(3621,hx,y0+H*.4,pr*5,null,0,C,0);Q(3621,hx,y0+H*.4,pr*3.4,null,0,B,1);Q(3621,hx,y0+H*.4,pr*2,null,0,C,1)}
  else if(kind=="city"&&ev){Q(3621,hx,y0+H*.68,pr*1.5,null,0,B,1);Q(3621,hx+8,y0+H*.68+6,pr*1.3,null,0,A,2)}
  else if(kind=="forest"&&ev){Q(3621,hx,y0+H*.7,pr*2.4,null,0,C,0);Q(3621,hx,y0+H*.7,pr*1.4,null,0,B,1)}
  else if(kind=="waves"){
   for(let i=0;i<3;i++)Q(207,X+r(200+i)*TW,y0+H*.55,22+r(210+i)*34,H*1.6,16+r(220+i)*8,C,1); // light rays from the surface
   if(ev)Q(3621,hx,y0+H*.55,pr*5,null,0,C,0);
   for(let i=0;i<n(5)+1;i++){const dx=X+r(40+i)*TW,dy=y0+H*(.15+r(50+i)*.7);if(i%2)dia(dx,dy,24+r(60+i)*30,B,2);else Q(3622,dx,dy,10+r(60+i)*26,null,0,B,2)}
   for(let i=0;i<2;i++)Q(3622,X+i*270+135,y0,300,90+r(70+i)*40,0,A,3)}
  // 5) near layer
  if(kind=="planet"||kind=="city")for(let i=0;i<4;i++){const m=kind=="city"?1:.55,w=60+r(40+i)*50,h=(50+r(50+i)*H*.4)*m,bx=X+i*135+68;Q(207,bx,y0+h/2,w,h,0,A,3);Q(207,bx,y0+h,w,3,0,2,4);for(let j=0;j<n(3);j++)Q(207,bx+(j%2?1:-1)*w*.22,y0+h*(.32+.2*(j>>1)),7,7,0,B,4);if(kind=="city")for(let j=0;j<n(4);j++)Q(207,bx+(r(300+i*5+j)-.5)*w*.7,y0+h*(.2+.65*r(310+i*5+j)),5,5,0,2,4)}
  else if(kind=="forest")for(let i=0;i<4;i++){const h=80+r(40+i)*H*.35,tx=X+i*135+r(50+i)*60;Q(1889,tx,y0+h*.38,h*.62,h*.72,0,A,3);Q(1889,tx,y0+h*.72,h*.46,h*.56,0,A,3)}
  else if(kind=="peaks")for(let i=0;i<2;i++){const w=200+r(40+i)*160,h=90+r(50+i)*H*.45,mx=X+i*270+135;Q(1889,mx,y0+h/2,w,h,0,A,2);Q(1889,mx,y0+h*.84,w*.3,h*.32,0,B,3)}
  else if(kind=="fire")for(let i=0;i<5;i++){const h=70+r(40+i)*H*.4;Q(1889,X+i*108+54,y0+h/2,50+r(50+i)*40,h,0,A,3)}
  else if(kind=="gothic")for(let i=0;i<3;i++){const h=110+r(40+i)*H*.4,bx=X+i*180+90;Q(207,bx,y0+h/2,34,h,0,A,3);Q(1889,bx,y0+h+20,44,44,0,A,3)}
  else if(kind=="sun")for(let i=0;i<2;i++){const h=60+r(40+i)*70;Q(1889,X+i*270+135,y0+h/2,200+r(50+i)*160,h,0,A,3)}
  else if(kind=="pixel"){for(let i=0;i<2;i++){const cx2=X+r(40+i)*420,cy=y0+H*(.5+r(50+i)*.4);for(let j=0;j<3;j++)Q(207,cx2+j*36,cy+(j==1?36:0),36,null,0,B,1)}for(let i=0;i<n(4)+1;i++)Q(207,X+r(60+i)*TW,y0+H*(.3+r(80+i)*.6),6,20+r(70+i)*40,0,2,2)}
  else if(kind=="soft"){for(let i=0;i<n(3);i++)Q(3621,X+r(40+i)*TW,y0+H*(.25+r(50+i)*.55),50+r(60+i)*110,null,0,B,1);for(let i=0;i<n(3);i++)Q(3623,X+r(70+i)*TW,y0+H*(.2+r(80+i)*.6),14+r(90+i)*16,null,r(95+i)*40-20,2,3)}
  else if(kind=="gears"){const gx=X+80+r(3)*380,gy=y0+H*(.35+r(4)*.4),gr=40+r(5)*40;Q(3622,gx,gy,gr*2,null,0,B,1);Q(3622,gx,gy,gr*.7,null,0,B,1);for(let i=0;i<3;i++)Q(207,gx,gy,gr*1.9,5,i*60,B,1);for(let i=0;i<8;i++){const a=i*Math.PI/4;Q(1889,gx+cs(a)*(gr+5),gy+sn(a)*(gr+5),12,14,90-a*57.3,B,1)}}
  // 6) sparkles / particles
  for(let i=0;i<n(6);i++){const px=X+r(100+i)*TW,py=y0+H*(.12+r(110+i)*.85);if(kind=="planet")Q(i%3?3625:1889,px,py,i%3?8+r(120+i)*8:8+r(120+i)*6,null,i%3?0:r(130+i)*360,i%3?2:4,5);else Q(kind=="gothic"?3625:3621,px,py,kind=="gothic"?9:5,null,0,kind=="fire"?2:4,5)}
 }
 return out}
// join touching identical rectangles and glow strips into one stretched object
