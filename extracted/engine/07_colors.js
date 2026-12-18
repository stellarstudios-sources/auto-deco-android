const h2l=h=>{let[r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,hh=0,ss=0;if(d){ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,ss,l]};
const l2h=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return"#"+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,"0")).join("")};
let cust=null,custHex="#3b82f6",tone=0,ov=[null,null,null,null,null],AC=true;
const xf=c=>{let[h,s,l]=h2l(c);if(cust&&s>.12){h=cust[0];s=Math.min(1,s*(.55+cust[1]*.7))}if(tone==1)l=l+(1-l)*.4;if(tone==2)l*=.55;return l2h(h,s,l)};
const lum=h=>{const[r,g,b]=[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function contrast(p){const q=p.slice(),dark=lum(q[0])<.35;for(const i of[2,4]){let n=0;while(ratio(q[i],q[0])<3&&n++<14){const[h,s,l]=h2l(q[i]);q[i]=l2h(h,s,Math.max(0,Math.min(1,l+(dark?.05:-.05))))}}return q}
function curPal(i){if(MODEL&&i==theme&&!MG.on)return MODEL.cols.slice();let p=TH[i][1].map(c=>(cust||tone)?xf(c):c);p=p.map((c,k)=>ov[k]||c);return AC?contrast(p):p}
function glowCols(i){const cf=TH[i][2];return cf.gl?cf.gl.map(c=>(cust||tone)?xf(c):c):[curPal(i)[2]]}
const palAll=i=>{const g=glowCols(i);return[...curPal(i),g[0],g[1]||g[0],g[2]||g[0],...shl(i),...bgc(i),"#000000",...bgx(i)]};
// two extra see-through channels (8 shade, 9 light) used by Detail boost for real depth on every theme
const bgc=i=>{if(TH[i][2].bgc)return TH[i][2].bgc;const p=curPal(i),[h,sa,l]=h2l(p[0]),[h2,s2,l2]=h2l(p[2]||p[1]);return[l2h(h,sa,Math.min(l,.45)*.55),l2h(h2,s2*.85,Math.max(.3,Math.min(.7,l2)))]};
const bgx=i=>{if(TH[i][2].bgx)return TH[i][2].bgx;const p=curPal(i),[h,sa,l]=h2l(p[3]||p[1]);return[p[2]||p[1],l2h(h,sa*.8,Math.min(l,.3))]};
const shl=i=>{const[h,s,l]=h2l(curPal(i)[0]);return[l2h(h,s,l*.55),l2h(h,s,Math.min(1,l+(1-l)*.5))]};

let LV=null;const PWC=40,PHR=14;
