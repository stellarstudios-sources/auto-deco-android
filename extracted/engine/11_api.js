// Entry points the mod calls. Everything is plain text in, plain text out.
const AD={
 // "name|#base|#accent|#outline|#detail|#light" per line
 themes(){return TH.map((t,i)=>t[0]+"|"+curPal(i).join("|")).join("\n")},
 convert(raw,oj){try{const o=AD.set(JSON.parse(oj)),
   r=convertLevel(raw,o.theme,{bg:o.bg,bgd:o.bgd,fill:o.fill,trg:o.trg,keep:o.keep,elay:o.elay,gbl:true,pre:"Calm"});
  return"OK\n"+r.added+" deco and "+r.bgn+" background objects on "+r.blocks+" blocks\n"+r.str}catch(e){return"ERR\n"+(typeof e=="string"?e:e&&e.message||"failed")}},
 // a small sample wall, drawn by the popup: "C chan r g b a" colour lines, then "O id x y sx sy rot chan" objects in draw order
 preview(oj){try{const o=AD.set(JSON.parse(oj));let b="";
  for(let c=0;c<12;c++)for(let r=0;r<4;r++)b+="1,1,2,"+(c*30+15)+",3,"+(r*30+15)+";";
  for(const c of[2,3,8])b+="1,8,2,"+(c*30+15)+",3,135;";
  const r=convertLevel("kS38,,kA13,0;"+b,o.theme,{bg:o.bg,bgd:o.bgd,fill:false,trg:false,keep:o.keep,gbl:true}),
   [head,...os]=r.str.split(";"),out=[];
  for(const e of(/kS38,([^,]*)/.exec(head)||[,""])[1].split("|")){const f=e.split("_"),d={};for(let i=0;i+1<f.length;i+=2)d[f[i]]=+f[i+1];
   if(d[6]!=null)out.push("C "+d[6]+" "+d[1]+" "+d[2]+" "+d[3]+" "+(d[7]==null?1:d[7]))}
  const ob=[];for(const s of os){const f=s.split(",");if(f.length<4)continue;const d={};for(let i=0;i+1<f.length;i+=2)d[f[i]]=+f[i+1];ob.push(d)}
  ob.sort((p,q)=>(p[24]|0)-(q[24]|0)||(p[25]|0)-(q[25]|0));
  for(const d of ob)out.push("O "+d[1]+" "+d[2]+" "+d[3]+" "+(d[128]==null?1:d[128])+" "+(d[129]==null?1:d[129])+" "+(d[6]||0)+" "+(d[21]||0));
  return"OK\n"+out.join("\n")}catch(e){return"ERR\n"+(typeof e=="string"?e:e&&e.message||"failed")}},
 set(o){theme=o.theme;INT=o.intensity;BOOST=o.boost;GLOW.on=!!o.glow;return o}
};
