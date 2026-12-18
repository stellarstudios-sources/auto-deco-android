const SPIKES=new Set([8,39,103,392,216,217,218,458,177,178,179]);
const SLOPES=new Set([289,291,294,295,296,297,305,307,349,351,371,372,373,374,826,827,828,829,1187,1188,1198,1199,1338,1339,665,666,1743,1744,1745,1746,1747,1748,1749,1750,1906,1907,2896,2897,2977,2980]);for(let i=681;i<=708;i++)SLOPES.add(i);
const SAWR={};[[88,89,98],[397,398,399],[675,676,677],[678,679,680],[740,741,742],[1705,1706,1707],[1708,1709,1710],[1734,1735,1736]].forEach(t=>t.forEach((id,i)=>SAWR[id]=[45,30,18][i]));
const SSL={1717:289,1718:291};
// cells covered by slopes: block deco next to / between slopes is thinned out so slope gaps stay clean
let SLC=new Set;
function slopeCells(objs){const s=new Set;for(const o of objs){const id=+o[1];if(!SLOPES.has(id)&&!(id in SSL))continue;const x=+o[2],y=+o[3];if(WIDE.has(id)||id==1718){const v=Math.round((+o[6]||0)/90)%2!=0;[-15,15].forEach(d=>s.add(Math.floor((v?x:x+d)/30)+","+Math.floor((v?y+d:y)/30)))}else s.add(Math.floor(x/30)+","+Math.floor(y/30))}return s}
const SAWS=new Set(Object.keys(SAWR).map(Number));
const ORBS={36:"#ffd93b",84:"#3bb8ff",141:"#ff6bd6",1022:"#4cff6b",1330:"#2a2a33",1333:"#ff4545",1704:"#3bff8a",1751:"#ff8be6"};
const GL=new Set([1009,1010,1011,1012,1013,1291,1292,1293,1886,1887,1888]);
// ---- 1.7 object registry: every gameplay object type belongs to a *_deco category; deco objects, animations and triggers are never touched ----
const PADS={35:"#ffd93b",67:"#3bb8ff",140:"#ff6bd6",1332:"#ff4545"};
const PORT={10:1,11:1,12:1,13:1,45:1,46:1,47:1,99:1,101:1,111:1,200:1,201:1,202:1,203:1,286:1,287:1,660:1,745:1,747:1,749:1,1331:1,1334:1,1933:1};
const COIN={1329:1,142:1};
const OCAT=[["Block_deco",i=>BLOCKS.has(i)],["Slope_deco",i=>SLOPES.has(i)||i in SSL],["Spike_deco",i=>SPIKES.has(i)],["Saw_deco",i=>SAWS.has(i)],["Orb_deco",i=>i in ORBS],["Pad_deco",i=>i in PADS],["Portal_deco",i=>i in PORT],["Coin_deco",i=>i in COIN]];
const classify=i=>{for(const[n,f]of OCAT)if(f(i))return n;return null};
const OBJON={};OCAT.forEach(c=>OBJON[c[0]]=true);
const onCat=i=>{const c=classify(i);return !c||OBJON[c]};
// pads get a themed light strip, portals a themed frame, coins a themed halo (hitboxes untouched)
function ptl(add,base,Z,o,cat,sp){
 const x=+o[2],y=+o[3],rot=+o[6]||0,g=!GLOW.on||(sp[4]&&sp[4].g===0);
 const A=(gid,w,h,slot,zo,lx,ly)=>{const a=rot*Math.PI/180,c=Math.cos(a),n=Math.sin(a),px=x+(lx||0)*c+(ly||0)*n,py=y-(lx||0)*n+(ly||0)*c,q={1:gid,2:+px.toFixed(2),3:+py.toFixed(2),121:1,21:base+slot,22:base+slot,24:1+Z,25:zo,128:+(w/30).toFixed(3),129:+((h==null?w:h)/30).toFixed(3)};if(rot)q[6]=((rot%360)+360)%360;add.push(q)};
 if(cat=="Pad_deco"){if(!g)A(207,40,10,5,12,0,-12);A(207,34,2,2,16,0,-14);A(207,22,2,3,17,0,-10);A(3621,5,null,4,18,-12,-12);A(3621,5,null,4,18,12,-12)}
 else if(cat=="Portal_deco"){if(!g)A(3622,50,112,5,12);A(3622,42,104,2,16);A(3622,34,96,3,15);A(3621,6,null,4,18,0,50);A(3621,6,null,4,18,0,-50)}
 else{if(!g)A(1888,46,null,2,12);A(3622,34,null,2,16);A(3622,42,null,3,15)}
}

