const COLS=16,ROWS=10,CS=24,BASE=10,DV=[[0,1],[1,0],[0,-1],[-1,0]];
// Theme: [name, palette(5), config]. b=shiny base, i=inset[px,slot], e=edge[px,slot], n=interior seam[px,slot],
// g=glow[px,slot], s=spikes[id,slot,every-n,size], d=details[kind,every-n,slot,px,place(c/k/r)]
const TH=[
["Modern",["#12121a","#ff7a1a","#ffa24d","#23232f","#ffffff"],{e2:[1.5,3,4.5],m:[[2943,0,3],[2944,0,3],[2948,0,3],[2950,0,3]],e:[2,2],g:[5,2],d3:[3,3],s:[1889,0,3,.9,{t:1,gs:2}],d:[["frame",3,3,20,"c"],["hlines",3,1,14,"c"],["sq",7,1,6,"k"],["sheen",5,3,30,"c"],["hdia",6,1,8,"k"],["bar",5,3,12,"r"]]}],
["Null",["#000000","#ffffff","#8a8a8a","#1a1a1a","#d0d0d0"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[207,0,0]],e:[1.5,1],s:[1889,0,4,.8,{t:1,gs:1}],d:[["bar",1,1,14,"r"],["bar",2,2,10,"r"],["bar",3,1,18,"r"],["box",9,1,12,"c"],["frame",5,3,22,"c"],["glitch",5,2,14,"c"],["slash",9,1,20,"c"]]}],
["Hell",["#3a0505","#0b0000","#ff2a00","#ff8a00","#ff5a3c"],{e2:[1.5,3,4.5],m:[[1869,0,2,1],[1870,0,2,1],[1871,0,2,1],[1872,0,2,1],[1882,0,2,1],[1883,0,2,1]],e:[3,2],g:[6,2],d3:[3,1],s:[1889,1,2,1,{gs:2,t:2}],d:[["dot",4,3,8,"r"],["skull",14,4,24,"c"],["flame",8,3,26,"c"],["frame",6,2,22,"c"],["slash",5,3,18,"c"],["thorn",4,4,10,"k"]]}],
["Techno",["#0c1824","#14304a","#38bdf8","#f59e0b","#e8f6ff"],{d3:[3,3],e2:[1.5,3,4.5],m:[[207,0,0]],i:[26,1],e:[2,2],n:[1,1],g:[4,2],s:[1889,0,3,1,{t:2,gs:2}],d:[["gbox",3,1,24,"c"],["vbars",4,2,16,"c"],["bolt",4,3,0,"c"],["teeth",5,3,6,"c"],["hdia",3,2,7,"k"],["dot",4,3,5,"r"],["trace",4,2,12,"c"],["ticks",3,3,8,"k"]]}],
["Femboy Circles",["#f7b6d2","#ffffff","#7fd1f7","#ffd6e8","#ffffff"],{d3:[3,1],e2:[1.5,3,4.5],m:[[207,0,1],[2943,0,1]],e:[3,1],g:[5,2],s:[1889,1,4,.8,{t:4,gs:2}],d:[["ring",1,2,26,"c"],["circ",1,1,12,"c"],["circ",1,3,7,"k"],["heart",4,4,14,"c"],["star",7,4,9,"r"],["swirl",6,4,14,"c"],["dot",3,3,6,"r"]]}],
["Industrial",["#26282c","#4b5057","#ffb300","#33363b","#d3d8df"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[263,0,1],[255,0,1],[247,0,1]],i:[24,3],e:[3,1],n:[1,1],s:[1889,3,5,.8,{gs:2}],d:[["gbox",4,3,20,"c"],["dot",1,4,8,"k"],["sq",5,2,6,"c"],["stripes",8,2,0,"c"],["pipe",5,2,14,"c"],["slash",4,3,10,"k"]]}],
["Retro Terminal",["#001a05","#0a3d12","#33ff66","#0f5c1f","#b6ffc8"],{e2:[1.5,3,4.5],g:[5,2],m:[[207,0,1],[247,0,1]],i:[24,1],e:[2,2],n:[1,1],d3:[3,1],s:[1889,2,5,.7,{gs:2,t:4}],sl:"steps",gl:["#33ff66","#b6ffc8"],gm:1,d:[["scan",1,3,0,"c"],["brk",4,2,22,"c"],["prompt",7,2,0,"c"],["trace",4,2,12,"c"],["hlines",5,3,14,"c"],["sq",6,4,4,"k"],["bar",3,2,16,"r"],["glitch",9,2,16,"c"],["ticks",3,3,8,"k"]]}],
["Crimson Rings",["#240512","#ff2d55","#991030","#ff9db0","#ffffff"],{e2:[1.5,3,4.5],m:[[207,0,1],[2943,0,1]],e:[2,1],g:[6,2],d3:[3,2],s:[1889,0,3,.9,{t:1,gs:1}],sl:"dots",gl:["#ff2d55","#ff9db0"],gm:1,d:[["ring",1,1,28,"c"],["orbit",1,2,20,"c"],["circ",1,1,8,"c"],["ring",3,3,10,"k"],["hdia",4,3,10,"k"],["swirl",5,3,14,"c"],["dia",6,4,6,"r"],["circ",5,4,4,"k"]]}],
["Nine Circles",["#070b24","#00e5ff","#ff2bd6","#ffe500","#ffffff"],{e2:[1.5,3,4.5],g:[5,2],m:[[207,0,0],[263,0,1]],e:[2,2],d3:[3,1],s:[1889,0,2,1,{t:3,gs:2}],sl:"dbl",gl:["#00e5ff","#ff2bd6","#ffe500"],gm:1,d:[["zig",1,2,24,"c"],["stripes",3,1,0,"c"],["hdia",3,3,12,"k"],["thorn",2,3,9,"r"],["bar",1,4,22,"r"],["chev",3,3,12,"c"],["ring",7,2,18,"c"]]}],
["Sunset",["#2a1245","#ff6a3d","#ff3d81","#ffd36e","#fff0c2"],{e2:[1.5,3,4.5],m:[[2950,0,3],[2951,0,3],[2943,0,3]],e:[3,1],g:[7,2],d3:[3,3],s:[1889,1,4,.8,{t:3,gs:2}],sl:"dbl",gl:["#ff6a3d","#ff3d81","#ffd36e"],gm:1,d:[["circ",9,3,16,"c"],["hlines",3,4,20,"c"],["star",6,4,7,"r"],["rays",14,3,26,"c"],["ring",9,2,24,"c"],["swirl",7,3,16,"c"],["dot",3,4,5,"r"]]}],
["Crystal",["#0e1b3a","#3a6cff","#7dd3ff","#c6f0ff","#ffffff"],{d3:[3,3],e2:[1.5,3,4.5],m:[[2943,0,1],[2947,0,1],[2949,0,1]],i:[24,1],e:[2,2],g:[6,2],s:[1889,3,3,1,{t:4,gs:2}],d:[["dia",2,3,16,"c"],["hdia",3,2,12,"k"],["star",6,4,10,"r"],["facet",4,3,16,"c"],["shard",6,4,10,"r"]]}],
["Neon",["#1e0b45","#ff5cf0","#ffc9fa","#6a28c9","#38e1ff"],{m:[[207,0,3],[207,0,3],[207,0,0]],i:[22,0],e:[3,1],e2:[1.5,2,4.5],g:[6,1],d3:[4,3],s:[1889,0,2,1,{t:2,gs:1}],d:[["frame",3,1,18,"c"],["hlines",3,1,14,"c"],["vbars",2,2,12,"c"],["hdia",5,4,8,"k"],["trace",4,2,12,"c"],["ring",8,4,18,"c"]]}],
["Lagoon",["#0a2a7a","#2ee6ff","#9be9ff","#1647c4","#d9f7ff"],{m:[[207,0,0],[207,0,0],[207,0,3]],i:[24,3],e:[3,1],e2:[1.5,2,4.5],g:[5,2],d3:[3,2],s:[1889,0,2,1,{t:2,gs:1}],sl:"dbl",gl:["#2ee6ff","#9be9ff"],gm:1,d:[["ticks",1,1,6,"c"],["dstack",3,1,9,"c"],["hdia",2,2,7,"k"],["frame",6,2,22,"c"],["coral",6,3,16,"c"],["dot",3,4,5,"r"]]}],
["Pixel Art",["#3b2a1a","#8b5a2b","#5fbf3f","#f2d36b","#ffffff"],{e2:[1.5,3,4.5],m:[[207,0,1],[255,0,1],[247,0,1]],e:[3,2],n:[2,3],d3:[3,3],s:[1889,2,3,.6,{px:1,g:0}],sl:"steps",d:[["sq",1,1,10,"r"],["sq",2,3,6,"r"],["sq",3,4,4,"r"],["frame",5,3,22,"c"],["grid",9,3,0,"c"],["box",7,1,14,"c"],["sq",4,3,4,"r"],["ticks",2,2,6,"k"]]}],
["Cyberpunk",["#0b0614","#ff2e88","#00e5ff","#ffe600","#ffffff"],{e2:[1.5,3,4.5],m:[[263,0,1],[247,0,1]],e:[2,2],n:[1,1],g:[6,1],d3:[3,1],s:[1889,0,3,.9,{t:2,gs:1}],d:[["bar",2,3,16,"r"],["hex",5,1,20,"c"],["trace",4,2,12,"c"],["frame",5,2,22,"c"],["glitch",6,2,14,"c"],["hdia",5,1,8,"k"]]}],
["Space",["#050816","#1b2150","#7b5cff","#ffd966","#ffffff"],{d3:[3,3],e2:[1.5,3,4.5],m:[[207,0,0],[2943,0,0]],i:[24,1],e:[1.5,2],n:[1,1],g:[5,2],s:[1889,0,6,.7,{t:3,gs:1}],sl:"dbl",gl:["#7b5cff","#ffd966"],gm:1,d:[["star",2,3,9,"r"],["dot",2,4,5,"r"],["circ",12,2,16,"c"],["ring",12,1,26,"c"],["frame",6,1,22,"c"],["rays",16,3,24,"c"],["trace",4,2,12,"c"],["swirl",9,3,18,"c"],["star",5,4,8,"r"]]}],
["Ice",["#0d2438","#2e7fb0","#a8e6ff","#e9fbff","#ffffff"],{d3:[3,3],e2:[1.5,3,4.5],m:[[207,0,0],[2943,0,1]],e:[3,2],g:[5,3],s:[1889,3,2,.8,{t:4,gs:2}],d:[["hdia",3,4,10,"c"],["dia",4,3,9,"k"],["hlines",4,2,14,"c"],["frost",4,3,16,"c"],["shard",5,2,10,"k"]]}],
["Forest",["#16261a","#2f5d2a","#6fcf4f","#a0522d","#f2e8a0"],{e2:[1.5,3,4.5],g:[5,2],m:[[1865,0,1,1],[1866,0,1,1],[1867,0,1,1],[1868,0,1,1],[207,0,1]],e:[3,2],n:[1,1],d3:[3,1],s:[1889,2,3,.7,{gs:1,t:2}],sl:"dots",gl:["#6fcf4f","#f2e8a0"],gm:1,d:[["root",4,3,14,"c"],["shroom",9,3,16,"c"],["circ",3,2,10,"r"],["dot",5,4,6,"r"],["frame",8,3,22,"c"],["drip",7,2,20,"c"],["root",5,3,16,"c"],["shroom",9,4,12,"k"]]}],
["Candy",["#ff8fc7","#ffffff","#7fe3ff","#ffe27a","#ff5fa8"],{e2:[1.5,3,4.5],g:[5,2],m:[[2943,0,1],[2945,0,1],[2946,0,1]],i:[24,3],e:[3,1],d3:[3,3],s:[1889,1,3,.8,{t:4,gs:2}],sl:"dots",gl:["#ff5fa8","#7fe3ff","#ffe27a"],gm:1,d:[["ring",1,2,24,"c"],["circ",3,3,12,"c"],["heart",5,4,14,"r"],["sq",4,1,6,"k"],["swirl",9,2,22,"c"],["stripes",10,2,0,"c"],["fan",6,3,16,"c"],["dot",2,4,5,"r"]]}],
["Ocean",["#062b45","#0d5c8a","#2fd0e0","#7fe8d6","#ffffff"],{e2:[1.5,3,4.5],m:[[2703,0,2],[2704,0,2],[207,0,1]],e:[2,2],g:[5,3],d3:[3,2],s:[1889,3,4,.8,{t:4,gs:2}],sl:"dbl",gl:["#2fd0e0","#7fe8d6"],gm:1,d:[["ring",2,3,12,"r"],["dot",2,4,6,"r"],["hlines",3,2,18,"c"],["swirl",8,2,22,"c"],["coral",14,3,16,"c"],["frost",7,4,5,"c"],["coral",6,3,16,"c"],["ringp",5,4,12,"c"]]}],
["Lava",["#241008","#0d0503","#ff5a00","#ffb300","#fff2b0"],{e2:[1.5,3,4.5],m:[[1869,0,2,1],[1870,0,2,1],[1871,0,2,1],[1872,0,2,1],[1882,0,2,1],[1883,0,2,1],[1884,0,2,1],[1885,0,2,1]],e:[3,2],g:[8,2],d3:[3,1],s:[1889,1,3,.9,{t:3,gs:2}],sl:"dbl",gl:["#ff5a00","#ffb300"],gm:1,d:[["fissure",3,3,12,"r"],["flame",5,3,26,"c"],["ember",2,3,9,"c"],["drip",4,3,14,"c"],["circ",3,3,8,"r"],["skull",19,4,22,"c"],["hdia",9,4,9,"k"],["slash",6,2,18,"c"]]}],
["Gothic",["#120d1a","#2a1f3d","#7a2ea8","#c9b037","#e8e0f0"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],i:[22,1],e:[2,3],n:[1,1],s:[1889,3,4,.9,{t:4,gs:2}],d:[["frame",3,3,20,"c"],["hdia",3,3,12,"c"],["star",7,4,9,"c"],["sq",1,3,5,"k"],["stained",7,3,20,"c"]]}],
["Steampunk",["#2e1f14","#6b4a2b","#b87333","#e0b36b","#d7d2c4"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],i:[24,1],e:[3,2],s:[1889,3,4,.8,{gs:2}],d:[["gbox",3,3,22,"c"],["hex",4,4,12,"c"],["dot",1,3,8,"k"],["pipe",5,3,16,"c"],["clock",11,2,22,"c"]]}],
["Toxic",["#101a0a","#2a3d12","#9dff00","#d4ff4d","#ffffff"],{d3:[3,3],e2:[1.5,3,4.5],m:[[2703,0,2],[2704,0,2],[1869,0,2,1]],e:[3,2],g:[7,2],s:[1889,3,3,.8,{gs:2}],d:[["circ",2,3,12,"r"],["ring",3,2,10,"r"],["dot",4,4,6,"r"],["drip",4,3,14,"c"],["rad",9,4,16,"c"]]}],
["Desert",["#3a2a1a","#c58a4b","#f0c27a","#e07a3c","#fff3d6"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[1873,0,2,1],[1878,0,2,1],[1865,0,2,1],[1866,0,2,1]],i:[24,3],e:[2,2],n:[1,1],s:[1889,3,4,.6,{gs:1,t:2}],sl:"steps",gl:["#f0c27a","#e07a3c"],gm:1,d:[["hlines",2,3,18,"c"],["dot",3,1,7,"r"],["circ",10,4,14,"c"],["zig",5,3,22,"c"],["sq",7,4,5,"k"],["rays",14,4,26,"c"],["zig",3,3,10,"c"],["sq",6,4,5,"k"]]}],
["Minimal",["#f2f4f8","#e3e6ee","#222831","#9aa3b2","#000000"],{e2:[1.5,3,4.5],m:[[207,0,1],[2943,0,1]],i:[24,1],e:[2,2],n:[1,1],d3:[3,3],s:[1889,2,5,.6,{g:0,t:3}],sl:"dbl",d:[["frame",4,3,22,"c"],["sq",8,3,6,"c"],["hlines",6,3,14,"c"],["dot",5,3,4,"k"],["ticks",3,3,8,"k"],["dot",6,4,4,"r"]]}],
["Sakura",["#2b1a2e","#ffb7d5","#ff7fb0","#fff0f5","#a6e3ff"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[207,0,1],[2943,0,1]],e:[2,2],s:[1889,1,4,.6,{t:3,gs:2}],d:[["circ",2,1,10,"r"],["star",4,3,10,"r"],["heart",8,4,10,"c"],["swirl",7,3,14,"c"],["dot",2,4,5,"r"]]}],
["ReTraY",["#020a04","#0d3b1c","#3dff6e","#1f7a35","#c2ffd0"],{d3:[3,3],e2:[1.5,3,4.5],m:[[207,0,1],[247,0,1],[255,0,1]],i:[24,1],e:[2,2],n:[1,3],s:[1889,2,3,.8,{px:1,g:0}],d:[["grid",3,2,0,"c"],["box",5,2,14,"c"],["sq",2,2,4,"r"],["bar",3,3,14,"r"],["sq",9,4,6,"k"]],fl:[["sq",4,2,5],["sq",7,3,4],["trace",4,2,12,"c"],["glitch",8,3,14,"c"]]}],
["Acheron",["#101113","#23252a","#e11d1d","#5a5e68","#d6d9df"],{e2:[1.5,3,4.5],m:[[263,0,1],[247,0,3],[255,0,3]],i:[24,1],e:[2,3],n:[1,1],g:[2,2],d3:[3,0],s:[1889,3,2,1.05,{gs:2,t:2}],d:[["frame",2,3,22,"c"],["slash",3,2,16,"r"],["hlines",3,3,14,"c"],["vbars",4,3,12,"c"],["sq",5,2,5,"k"],["ticks",3,3,8,"k"]]}],
["Clubstep",["#17090b","#2d1417","#d71a2b","#8a1220","#f6f1ee"],{e2:[1.5,3,4.5],g:[5,2],m:[[207,0,1],[247,0,1],[255,0,1]],e:[3,1],n:[1,1],d3:[3,1],s:[1889,4,2,1,{gs:2}],face:6,d:[["frame",3,3,20,"c"],["slash",4,2,16,"r"],["gbox",8,3,20,"c"],["box",6,1,12,"c"],["thorn",4,3,10,"k"],["teeth",5,2,8,"c"]]}],
["Blood",["#1a0204","#060001","#d10f1f","#7a0a12","#ff3b3b"],{d3:[3,3],e2:[1.5,3,4.5],m:[[1869,0,2,1],[1870,0,2,1],[1872,0,2,1],[1882,0,2,1]],e:[2,1],g:[6,2],n:[1,3],s:[1889,1,1,1.1,{t:2,gs:2}],sl:"dbl",gl:["#d10f1f","#ff3b3b"],gm:1,d:[["splat",6,2,9,"r"],["drip",3,2,16,"c"],["drip",5,4,10,"c"],["slash",3,2,16,"r"],["slash",5,3,12,"r"],["thorn",5,1,9,"k"],["dot",4,4,4,"r"],["bar",4,2,14,"r"]]}],
["Acu",["#4f8df7","#f472b6","#fbbf24","#34d399","#ffffff"],{d3:[3,1],e2:[1.5,3,4.5],m:[[211,0,0],[211,1,1],[211,2,2],[211,3,3]],noHi:1,s:[1889,1,3,.9,{g:0}],d:[["circ",4,4,12,"r"],["dia",6,4,10,"r"],["sq",5,4,8,"c"],["ring",8,4,20,"c"]],fl:[["circ",3,4,8],["dia",5,4,10],["dot",4,4,5],["swirl",6,3,14,"c"],["hdia",4,2,8,"k"]]}],
["Purple",["#1b0b3a","#4c1d95","#a855f7","#e9d5ff","#f0abfc"],{d3:[3,3],e2:[1.5,3,4.5],m:[[2943,0,1],[2947,0,1],[2950,0,1],[2951,0,1]],i:[24,1],e:[2,1],g:[7,2],s:[1889,2,2,1,{t:3}],d:[["dia",2,3,16,"c"],["slash",3,2,14,"r"],["star",6,4,10,"r"],["dia",5,2,8,"k"]],fl:[["dia",4,3,8],["dot",5,4,5],["swirl",6,3,14,"c"],["ringp",8,4,14,"c"]]}],
["Holographic",["#06182a","#0e3a5c","#2ee6ff","#4d7dff","#e6fbff"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[207,0,1]],e:[1.5,2],n:[1,1],s:[1889,0,3,1,{t:2,gs:2}],sl:"dbl",gl:["#2ee6ff","#4d7dff"],gm:1,d:[["frame",1,2,24,"c"],["frame",3,3,18,"c"],["hlines",2,2,16,"c"],["bar",2,4,14,"r"],["hdia",5,2,8,"k"],["facet",5,3,16,"c"],["swirl",8,2,16,"c"]]}],
["Biohazard",["#0b140a","#16301a","#7dff3a","#3fa34d","#d9ffb0"],{d3:[3,3],e2:[1.5,3,4.5],g:[5,2],m:[[2703,0,2],[1869,0,2,1]],e:[2,2],s:[1889,1,2,1,{t:2,gs:2}],sl:"dots",gl:["#7dff3a"],d:[["rad",4,2,22,"c"],["circ",3,3,8,"r"],["dot",4,4,5,"r"],["slash",3,3,14,"r"],["rad",6,3,16,"c"],["drip",5,4,12,"c"]]}],
["Abyssal",["#031526","#0a3b66","#2b8fd6","#1f6b8f","#a8e6ff"],{m:[[2703,0,2],[2704,0,2],[1865,0,1,1]],e:[2,2],s:[1889,3,3,.9,{t:4,gs:2}],sl:"dots",gl:["#2b8fd6"],d:[["coral",3,3,16,"c"],["dot",2,4,5,"k"],["ring",3,2,10,"r"],["hlines",4,2,18,"c"]]}],
["Celestia",["#1b1530","#c9a227","#ffe27a","#f5e6b0","#ffffff"],{m:[[2943,0,1],[2947,0,1]],i:[24,1],e:[2,2],s:[1889,2,2,1,{t:4,gs:2}],sl:"dbl",gl:["#ffe27a","#ffffff"],gm:1,d:[["rays",3,2,24,"c"],["star",3,4,10,"k"],["frame",2,3,22,"c"],["hdia",4,2,10,"c"]]}],
["Bloodthorn",["#1a0508","#3d0a12","#c1121f","#7a0a12","#ff6b6b"],{m:[[263,0,1],[255,0,3]],i:[24,1],e:[2,3],e2:[1.5,2,4.5],d3:[3,1],g:[5,2],n:[1,1],s:[1889,1,2,1.1,{t:4,gs:2}],sl:"dbl",gl:["#c1121f","#ff6b6b"],gm:1,d:[["barb",3,3,26,"c"],["thorn",2,2,10,"r"],["thorn",4,4,8,"k"],["stained",5,2,22,"c"],["drip",5,2,12,"c"],["splat",9,2,8,"r"],["slash",4,4,14,"r"],["root",6,3,14,"c"]]}],
["Vaporwave",["#2a0f4a","#ff71ce","#01cdfe","#b967ff","#fffb96"],{m:[[2950,0,3],[2951,0,3]],e:[2,1],d3:[3,2],s:[1889,1,3,.9,{t:2,gs:1}],gl:["#ff71ce","#01cdfe"],gm:1,d:[["grid",2,2,0,"c"],["circ",8,4,16,"c"],["hlines",3,1,20,"c"],["dia",5,2,9,"k"]]}],
["Crystallize",["#0a2038","#2f7fd0","#8fdcff","#cdeeff","#ffffff"],{m:[[2943,0,1],[2947,0,1],[2949,0,1]],i:[22,1],e:[2,2],s:[1889,3,2,1.1,{t:4,gs:2}],sl:"dbl",gl:["#8fdcff"],d:[["facet",2,2,22,"c"],["dia",2,3,14,"c"],["hdia",3,4,10,"k"]]}],
["Rustcore",["#2a1a12","#5a3a28","#c4672a","#8a5a3a","#e8c9a0"],{m:[[263,0,1],[247,0,3],[255,0,3]],e:[3,1],n:[1,1],s:[1889,1,4,.9,{gs:2}],gl:["#c4672a"],d:[["gbox",4,3,20,"c"],["dot",1,4,7,"k"],["pipe",3,3,26,"c"],["stripes",8,2,0,"c"]]}],
["Liminal",["#d9d4c5","#b8b09a","#f4f1e6","#8f8872","#ffffff"],{m:[[207,0,1]],e:[2,3],s:[1889,3,4,.8,{t:1,gs:2}],gl:["#ffffff"],d:[["door",4,3,20,"c"],["frame",3,3,24,"c"],["hlines",3,1,18,"c"]]}],
["Neon District",["#0a0a1a","#ff2e88","#00e5ff","#ffe600","#ffffff"],{m:[[263,0,1],[207,0,0]],e:[2,2],s:[1889,0,2,1,{t:1,gs:1}],gl:["#ff2e88","#00e5ff","#ffe600"],gm:1,d:[["sign",3,1,18,"c"],["windows",2,3,0,"c"],["bar",3,2,16,"r"],["hdia",5,4,8,"k"]]}],
["Mycelium",["#0d1a14","#1f4d3a","#5dffb0","#b36bff","#e6fff2"],{m:[[1865,0,1,1],[1866,0,1,1],[2703,0,2]],e:[2,2],s:[1889,2,3,.8,{t:3,gs:2}],sl:"dots",gl:["#5dffb0","#b36bff"],gm:1,d:[["shroom",3,3,18,"c"],["circ",2,2,7,"r"],["dot",3,4,5,"r"],["root",3,1,16,"r"]]}],
["Pureform",["#f7f8fa","#e4e7ee","#cfd5e1","#aab3c5","#6b7385"],{m:[[207,0,1]],e:[1.5,3],s:[1889,2,6,.7,{g:0}],gl:["#ffffff"],d:[["frame",3,2,22,"c"],["sq",6,2,8,"c"],["circ",8,3,10,"c"]]}],
["Obsidian",["#0a0a0d","#1c1c24","#d4a437","#3a3a46","#ffe9a8"],{m:[[1869,0,2,1],[1870,0,2,1],[1461,0,2,1]],e:[2,2],s:[1889,1,3,1,{gs:2}],gl:["#d4a437"],d:[["glyph",2,2,16,"c"],["frame",3,3,22,"c"],["dia",4,2,10,"k"]]}],
["Nebulon",["#080620","#2a1b6e","#8b5cf6","#38bdf8","#fdf4ff"],{m:[[207,0,0],[2943,0,1]],e:[1,2],s:[1889,0,3,.9,{t:3,gs:2}],gl:["#8b5cf6","#38bdf8"],gm:1,d:[["ringp",2,3,26,"c"],["star",2,4,8,"r"],["dot",2,3,4,"r"]]}],
["Art Deco",["#0d0d12","#1a1a22","#d4af37","#f1d77a","#ffffff"],{m:[[207,0,1]],i:[24,1],e:[2,2],n:[1,1],s:[1889,2,2,1,{t:3,gs:2}],sl:"dbl",gl:["#d4af37"],d:[["fan",1,2,24,"c"],["frame",2,3,22,"c"],["hdia",3,2,8,"k"],["hlines",3,3,16,"c"]]}],
["Corrupted",["#050508","#ff0033","#00ffe1","#3300ff","#ffffff"],{m:[[207,0,0]],e:[2,2],s:[1889,0,2,1,{t:1,gs:1}],sl:"dots",gl:["#ff0033","#00ffe1","#3300ff"],gm:1,d:[["glitch",1,1,22,"c"],["bar",2,3,14,"r"],["sq",5,4,6,"r"]]}],
["Chronos",["#2a1c0e","#6b4a1e","#c8963e","#e8c872","#fff4d6"],{m:[[263,0,1],[255,0,3]],i:[24,1],e:[2,2],s:[1889,2,3,1,{t:3,gs:2}],sl:"steps",gl:["#c8963e","#ffe27a"],gm:1,d:[["clock",3,2,22,"c"],["gear",3,3,20,"c"],["gbox",5,2,20,"c"],["dot",1,4,6,"k"]]}],
["Infernal Forge",["#1c0a04","#4a1a08","#ff6a00","#ffb300","#fff2b0"],{m:[[1869,0,2,1],[1871,0,2,1],[263,0,2]],e:[3,2],s:[1889,1,2,1.05,{t:3,gs:2}],sl:"dbl",gl:["#ff6a00","#ffb300"],gm:1,d:[["flame",5,3,26,"c"],["slash",2,2,16,"r"],["gbox",6,3,20,"c"],["dot",3,3,7,"r"]]}],
["Sugar Rush",["#ffd1e8","#ff7ac0","#7de3ff","#ffe27a","#ffffff"],{m:[[2943,0,1],[2945,0,1],[2946,0,1]],e:[3,1],s:[1889,1,3,.8,{t:4,gs:2}],sl:"dots",gl:["#ff7ac0","#7de3ff","#ffe27a"],gm:1,d:[["swirl",3,2,22,"c"],["circ",2,3,10,"r"],["heart",5,4,12,"r"],["frost",2,4,0,"c"]]}],
["Fracture",["#0c0c14","#8b5cf6","#22d3ee","#f472b6","#fde047"],{m:[[207,0,0],[263,0,1]],e:[2,2],s:[1889,0,2,1.05,{t:2,gs:3}],sl:"steps",gl:["#8b5cf6","#22d3ee","#f472b6"],gm:1,d:[["shard",1,2,22,"c"],["slash",1,3,20,"r"],["slash",2,1,14,"r"],["hdia",4,4,9,"k"]]}],
["Aurora",["#06121f","#0f3d4a","#3dffb5","#7a5cff","#e9fff6"],{m:[[207,0,1],[2943,0,1]],e:[2,2],g:[6,2],s:[1889,2,3,.9,{t:3,gs:2}],sl:"dbl",i:[26,1],d3:[3,2],gl:["#3dffb5","#7a5cff","#38bdf8"],gm:1,d:[["vbars",2,2,18,"c"],["vbars",4,3,12,"c"],["rays",5,2,24,"c"],["star",5,4,9,"r"],["dot",2,4,4,"r"],["ring",9,3,22,"c"]],fl:[["dot",3,2,5],["star",6,4,6]]}],
["Samurai",["#14090c","#2a1216","#e11d48","#c9a227","#f5f0e6"],{m:[[263,0,1],[255,0,3]],i:[24,1],e:[2,2],n:[1,1],s:[1889,2,3,1,{t:4,gs:2}],sl:"dbl",d3:[3,3],gl:["#e11d48","#c9a227"],gm:1,d:[["frame",3,3,22,"c"],["slash",2,2,18,"r"],["circ",9,2,16,"c"],["ring",9,3,22,"c"],["hlines",4,3,16,"c"],["sq",3,3,5,"k"]]}],
["Toybox",["#1d4ed8","#facc15","#ef4444","#22c55e","#ffffff"],{m:[[211,0,0],[211,1,1],[211,2,2],[211,3,3]],noHi:1,e:[3,4],s:[1889,2,3,.9,{g:0}],sl:"steps",d:[["ring",1,4,15,"c"],["circ",1,4,8,"c"],["sq",5,3,5,"k"],["dia",7,4,10,"r"],["stripes",9,4,0,"c"]],fl:[["sq",4,2,6],["circ",5,3,7]]}],
["Haunted",["#14101c","#2b2240","#9d7bff","#ff9f43","#f3eaff"],{m:[[1869,0,2,1],[1870,0,2,1],[2943,0,1]],e:[2,2],g:[5,3],s:[1889,3,3,1,{t:2,gs:2}],sl:"dots",gl:["#9d7bff","#ff9f43"],gm:1,d:[["windows",3,3,0,"c"],["door",6,2,20,"c"],["stained",9,2,22,"c"],["skull",16,4,22,"c"],["thorn",4,2,9,"r"],["dot",3,3,5,"r"]],fl:[["dot",5,3,4]]}],
["Mecha",["#0f1419","#243040","#ff4d4d","#4dd2ff","#f0f6ff"],{m:[[263,0,1],[247,0,3],[255,0,3]],i:[24,1],e:[2,2],n:[1,3],s:[1889,2,2,1,{t:3,gs:2}],sl:"steps",d3:[3,3],gl:["#4dd2ff","#ff4d4d"],gm:1,d:[["gbox",4,3,20,"c"],["hex",5,2,18,"c"],["trace",3,3,12,"c"],["hlines",4,3,14,"c"],["box",7,2,12,"c"],["bolt",6,3,0,"c"],["dot",1,4,6,"k"]]}],
["Spectrum",["#101018","#ff4d6d","#ffd60a","#38e8a0","#4da8ff"],{m:[[207,0,1],[2943,0,1]],e:[2,2],g:[5,2],s:[1889,0,3,.9,{t:2,gs:2}],sl:"dots",gl:["#ff4d6d","#38e8a0","#4da8ff"],gm:1,d:[["circ",3,1,12,"r"],["dia",3,2,12,"r"],["hdia",4,3,12,"k"],["star",5,4,9,"r"],["ring",5,1,18,"c"],["frame",4,2,22,"c"],["zig",7,3,24,"c"]]}],
["Monsoon",["#0e1a22","#1c3340","#5fb3c9","#8aa4b5","#e6f4f9"],{m:[[2703,0,2],[207,0,1]],e:[2,2],g:[5,2],s:[1889,3,4,.8,{t:3,gs:2}],sl:"dots",d3:[3,2],gl:["#5fb3c9","#e6f4f9"],gm:1,d:[["slash",2,2,16,"r"],["slash",3,3,12,"r"],["ring",4,2,12,"r"],["drip",3,2,14,"c"],["vbars",5,3,18,"c"],["frame",6,3,22,"c"],["dot",2,4,4,"r"]],fl:[["dot",4,2,4]]}],
["Eclipse",["#0a0710","#ffb020","#ffe08a","#3a2008","#fff6dc"],{m:[[207,0,0],[207,0,0],[207,0,3]],i:[22,3],e:[3,1],e2:[1.5,2,4.5],g:[6,1],d3:[3,3],s:[1889,0,2,1,{t:1,gs:1}],sl:"dbl",gl:["#ffb020","#ffe08a"],gm:1,d:[["ring",7,1,24,"c"],["frame",3,1,18,"c"],["rays",8,2,22,"c"],["hdia",4,2,8,"k"],["hlines",4,1,14,"c"]]}],
["Nocturne",["#0b0d24","#1c2150","#a8b4ff","#6a5cff","#f4f0ff"],{m:[[207,0,0],[207,0,0],[207,0,3]],i:[24,1],e:[3,2],e2:[1.5,3,4.5],g:[6,2],d3:[3,1],s:[1889,0,2,1,{t:3,gs:2}],sl:"dbl",gl:["#a8b4ff","#6a5cff"],gm:1,d:[["windows",3,2,0,"c"],["stained",9,2,20,"c"],["star",6,4,8,"r"],["vbars",3,3,14,"c"],["hdia",4,2,8,"k"]]}],
["Solaris",["#2a1608","#ff9a1f","#ffd36e","#7a3a10","#fff4d6"],{m:[[207,0,3],[207,0,0],[263,0,3]],i:[24,3],e:[3,1],e2:[1.5,2,4.5],g:[6,1],d3:[3,3],s:[1889,0,3,1,{t:2,gs:1}],sl:"steps",gl:["#ff9a1f","#ffd36e"],gm:1,d:[["fan",6,2,20,"c"],["frame",3,1,20,"c"],["stripes",8,1,0,"c"],["circ",9,2,12,"c"],["hdia",4,2,8,"k"]]}],
["Jade Temple",["#06201a","#0f5a46","#3dffb0","#c9a227","#eafff6"],{m:[[207,0,0],[207,0,1],[207,0,0]],i:[24,1],e:[3,2],e2:[1.5,3,4.5],g:[6,2],d3:[3,1],s:[1889,0,3,1,{t:3,gs:2}],sl:"dbl",gl:["#3dffb0","#c9a227"],gm:1,d:[["glyph",5,3,16,"c"],["door",7,2,20,"c"],["root",4,2,12,"r"],["frame",3,2,20,"c"],["hdia",4,3,8,"k"]]}],
["Midnight City",["#0a0a1f","#1a1f4d","#ff3ea5","#38e1ff","#ffffff"],{m:[[207,0,3],[207,0,1],[207,0,0]],i:[24,1],e:[3,2],e2:[1.5,3,4.5],g:[6,2],d3:[3,3],s:[1889,0,2,1,{t:3,gs:2}],sl:"dbl",gl:["#ff3ea5","#38e1ff"],gm:1,d:[["sign",7,2,16,"c"],["windows",2,3,0,"c"],["hlines",3,3,14,"c"],["vbars",4,2,14,"c"],["sq",5,4,4,"k"]]}],
["Tempest",["#0d1620","#22364a","#9fd4ff","#ffe45c","#ffffff"],{m:[[207,0,0],[207,0,1],[263,0,1]],i:[24,1],e:[3,2],e2:[1.5,4,4.5],g:[6,2],d3:[3,3],n:[1,1],s:[1889,0,2,1,{t:2,gs:2}],sl:"dbl",gl:["#9fd4ff","#ffe45c"],gm:1,d:[["bolt",5,3,0,"c"],["gbox",4,2,20,"c"],["zig",5,3,24,"c"],["trace",4,2,12,"c"],["teeth",6,2,6,"c"]]}],
["Opal Caverns",["#140a24","#3a1f66","#5ff3d6","#ff7ad9","#fff0fb"],{m:[[2943,0,1],[2947,0,1],[207,0,1]],i:[24,1],e:[3,2],e2:[1.5,3,4.5],g:[6,2],s:[1889,3,2,1,{t:3,gs:2}],sl:"dbl",gl:["#5ff3d6","#ff7ad9"],gm:1,d:[["facet",3,2,16,"c"],["shard",3,3,18,"c"],["hdia",3,2,10,"k"],["star",7,4,9,"r"],["frost",9,2,8,"c"]]}],
["Emberfall",["#1a0805","#4a1208","#ff5a1f","#ffb347","#fff0d0"],{m:[[1869,0,2,1],[1870,0,2,1],[207,0,1]],e:[3,2],g:[6,2],d3:[3,1],s:[1889,1,2,1,{gs:2,t:2}],sl:"dbl",gl:["#ff5a1f","#ffb347"],gm:1,d:[["flame",6,3,24,"c"],["thorn",3,2,9,"r"],["shard",4,3,16,"c"],["drip",5,2,14,"c"],["dot",3,3,5,"r"]]}],
["Orrery",["#0b1030","#1b2a6b","#ffc857","#5cc8ff","#fff7e0"],{m:[[207,0,0],[207,0,0],[207,0,3]],i:[24,1],e:[3,2],e2:[1.5,3,4.5],g:[6,2],d3:[3,1],s:[1889,0,2,1,{t:3,gs:2}],sl:"dbl",gl:["#ffc857","#5cc8ff"],gm:1,d:[["clock",6,2,20,"c"],["ring",5,3,26,"c"],["gbox",6,2,22,"c"],["star",5,4,8,"r"],["hdia",4,2,8,"k"]]}],
["Blueprint",["#0b3a8f","#1f5fd6","#bfe3ff","#ffffff","#7fb8ff"],{m:[[207,0,0],[207,0,1],[207,0,0]],i:[24,1],e:[2,3],e2:[1.5,2,4.5],g:[5,2],n:[1,2],s:[1889,0,3,1,{t:3,gs:2}],sl:"line",gl:["#bfe3ff","#ffffff"],gm:1,d:[["frame",3,3,22,"c"],["hlines",3,2,16,"c"],["grid",6,2,0,"c"],["trace",4,3,12,"c"],["sq",5,3,5,"k"]]}],
["Solar Flare",["#f28c12","#ffd84a","#ffe98a","#d9650a","#fff3b8"],{m:[[207,0,0]],d3:[5,3,1],e2:[1.8,1,5],g:[5,2],s:[1889,1,3,1,{t:3,gs:2}],sl:"dbl",gl:["#ffd84a","#ffe98a"],gm:1,bgm:"#ffe58a",bgc:["#c98a14","#ffe27a"],bgx:["#fff6c8","#e6a91f"],d:[["zzw",1,2,0,"c"],["chev",6,2,10,"c"],["circ",9,2,6,"k"]]}],
["Heaven",["#eaf3ff","#ffffff","#ffd86b","#cfe0ff","#fff8dc"],{m:[[207,0,1],[2943,0,1]],i:[24,1],e:[2,2],e2:[1.6,3,4.5],g:[7,2],d3:[3,1],s:[1889,1,3,1,{t:3,gs:2}],sl:"dbl",gl:["#ffd86b","#ffffff","#bfe0ff"],gm:1,bgm:"#b9dcff",bgc:["#ffffff","#ffd86b"],bgx:["#fffbe6","#dcecff"],d:[["ring",4,2,26,"c"],["circ",9,3,8,"c"],["star",5,4,9,"r"],["rays",12,2,26,"c"],["hdia",4,3,9,"k"]]}],
["Prismatic",["#0c0a1c","#ffb13d","#ffee3d","#b13dff","#ffffff"],{m:[[207,0,3],[207,0,3],[207,0,0]],i:[22,0],e:[3,1],e2:[1.5,2,4.5],g:[6,1],d3:[4,3],s:[1889,0,2,1,{t:3,gs:1}],sl:"dbl",gl:["#ff3d6e","#3dff8a","#3d8bff"],gm:1,bgm:"#0c0a1c",bgc:["#1a1240","#ffffff"],bgx:["#6a3dff","#2a1a66"],d:[["dia",2,3,16,"c"],["frame",3,1,18,"c"],["stripes",3,2,0,"c"],["hdia",3,3,12,"k"],["star",6,4,9,"r"]]}],
["Beached",["#e0b872","#1fb8c9","#fff1c9","#ff7f5c","#ffffff"],{m:[[207,0,1],[2943,0,1]],i:[24,1],e:[2,2],e2:[1.5,3,4.5],g:[6,2],d3:[3,4],s:[1889,3,3,1,{t:3,gs:2}],sl:"dbl",gl:["#1fb8c9","#fff1c9","#ff7f5c"],gm:1,bgm:"#46c6f2",bgc:["#0e6b46","#ffd98a"],bgx:["#9fe4fb","#1a8fcf"],d:[["coral",4,3,18,"c"],["ring",5,2,22,"c"],["swirl",7,3,14,"c"],["dot",3,4,6,"r"],["zig",1,2,12,"c"],["hlines",3,2,12,"c"]]}],
["Supernova",["#12031f","#ff4d2e","#ffb62e","#6b2cff","#fff1d6"],{m:[[207,0,3],[207,0,3],[207,0,0]],i:[22,0],e:[3,1],e2:[1.5,2,4.5],g:[7,1],d3:[4,3],s:[1889,0,2,1,{t:2,gs:1}],sl:"dbl",gl:["#ff4d2e","#ffb62e","#6b2cff"],gm:1,bgm:"#0a0214",bgc:["#1a0630","#ffb62e"],bgx:["#ff4d2e","#35106b"],d:[["star",3,4,12,"c"],["rays",10,2,26,"c"],["ring",5,3,24,"c"],["hdia",4,2,9,"k"],["frame",4,1,18,"c"]]}]
];
const DESC={"Modern":"Clean dark blocks, orange edge light, panel frames.","Null":"Black void with white lines and glitch slices.","Hell":"Cracked hellrock, red glow, flames and skulls.","Techno":"Dark panels, gear boxes and orange lightning pillars.","Femboy Circles":"Soft pink blocks with rings, hearts and stars.","Industrial":"Grey metal, bolts and hazard stripes.","Retro Terminal":"Green phosphor screen look with scanlines.","Crimson Rings":"Crimson blocks with concentric rings and diamonds.","Nine Circles":"Blast-style geometry: cyan, magenta and yellow zigzags.","Sunset":"Purple to orange gradients with a sun disc.","Crystal":"Icy facets, gems and crystal spikes.","Neon":"Purple paneled blocks, glowing pink outlines, pillar lines and a ringed planet.","Lagoon":"Deep blue blocks, cyan outlines, hollow diamond stacks and top-edge ticks.","Pixel Art":"Grassy pixel blocks with stepped spikes.","Cyberpunk":"Magenta and cyan circuits with hexagons.","Space":"Dark void with stars, planets and rings.","Ice":"Frozen blocks with icy glow and diamonds.","Forest":"Mossy stone walls with green accents.","Candy":"Sweet pink blocks with rings and hearts.","Ocean":"Liquid blue tiles with bubbles and waves.","Lava":"Cracked rock with glowing lava veins and embers.","Gothic":"Violet stone, gold studs and ornate frames.","Steampunk":"Brass panels, gears and rivets.","Toxic":"Acid green liquid tiles and bubbles.","Desert":"Sandy stone with warm stripes.","Minimal":"Light, flat blocks with thin outlines.","Sakura":"Dark plum blocks with pink petals.","ReTraY":"Green and black pixel art with HUD details.","Acheron":"Greyscale metal with red accents.","Clubstep":"Dark red blocks with demon faces.","Blood":"Red and black cracks, slashes and thorn spikes.","Acu":"Clean solid colors with no outlines.","Purple":"Layered violet crystals.","Holographic":"Cyan interface panels, scan lines and floating HUD frames.","Biohazard":"Toxic green veins, radiation symbols and chemical bubbles.","Abyssal":"Deep-blue ruins with coral, barnacles and bubbles.","Celestia":"Golden architecture, sunburst rays and stars.","Bloodthorn":"Gothic crimson blocks with thorns and stained glass.","Vaporwave":"Pink and purple grids, sun disc and neon edges.","Crystallize":"Faceted gem blocks with refracted light.","Rustcore":"Rusted plates, pipes, bolts and hazard stripes.","Liminal":"Pale corridors, floating doors and empty frames.","Neon District":"City blocks with neon signs and lit windows.","Mycelium":"Glowing mushrooms, roots and spores.","Pureform":"Soft white geometry with subtle outlines.","Obsidian":"Black volcanic stone with gold engravings.","Nebulon":"Cosmic blocks with planets, rings and stars.","Art Deco":"Gold fans, symmetrical frames and black panels.","Corrupted":"Broken RGB-split blocks and glitch bars.","Chronos":"Clockwork faces, gears and bronze panels.","Infernal Forge":"Molten metal, glowing cracks and forge flames.","Sugar Rush":"Candy swirls, frosting drips and pastel glow.","Fracture":"Shattered shards and kaleidoscope slashes.","Aurora":"Northern-lights glow with drifting rays and stars.","Samurai":"Lacquer black, crimson slashes and gold frames.","Toybox":"Chunky primary-color toy bricks, dots and rings.","Haunted":"Violet manor stone with skulls, doors and lantern glow.","Mecha":"Armored plates, hex panels and cyan circuits.","Spectrum":"Rainbow diamonds and bright multi-color glow.","Monsoon":"Rainy teal panels with falling streaks and ripples."};
Object.assign(DESC,{"Eclipse":"Solar eclipse with a golden corona, spires and light beams.","Nocturne":"Indigo night with a crescent moon, domes, stained glass and stars.","Solaris":"Warm gold temple blocks, a striped sun and pyramid skylines.","Jade Temple":"Jade stone, glyph frames, doors and roots with fireflies and columns.","Midnight City":"Neon signs, lit windows and a rainy skyline under the moon.","Tempest":"Storm-grey panels, lightning bolts, gear boxes and falling rain.","Opal Caverns":"Faceted opal blocks, shards and glowing crystal clusters.","Emberfall":"Scorched rock, flames and thorns under a molten sun with drifting embers.","Orrery":"Clockwork star charts with orbit rings, planets and gear faces.","Blueprint":"Blueprint blue panels, schematic lines and technical circles."});
DESC["Solar Flare"]="Orange blocks with yellow zigzags, 3D top-right edges, spinning gears and a bright sunny sky.";const N17=["Solar Flare","Heaven","Prismatic","Beached","Supernova"];Object.assign(DESC,{"Heaven":"White marble blocks, golden halos, drifting clouds and shafts of holy light.","Prismatic":"Dark glass blocks that split white light into a rainbow beam fan.","Beached":"Sandy blocks with coral, shells and sea foam under a golden sun, a turquoise sea and palm trees.","Supernova":"Star-forged blocks around an exploding sun with rays, glow and drifting stars.","Aurora":"Green-violet light curtains over glacier peaks and a pale moon.","Celestia":"A ringed orrery in a starfield above domes and spires.","Vaporwave":"A striped retro sun, glowing grid and neon pyramids.","Abyssal":"A sunken portal, rolling dark swells and drifting bubbles.","Nebulon":"A star-burst nebula core with rays and a sea of stars.","Ocean":"Sunlit water with rolling crests and bubbles.","Sakura":"A pale moon, shrine columns, trees and falling petals.","Haunted":"A giant moon over crooked spires, domes and drifting wisps.","Lava":"An eclipsed fire-sun over jagged volcanic spires and embers.","Space":"A ringed orrery, deep star field and a glowing horizon."});const PRO=["Eclipse","Nocturne","Solaris","Jade Temple","Midnight City","Tempest","Opal Caverns","Emberfall","Orrery","Blueprint"];
const NEWT=["Aurora","Samurai","Toybox","Haunted","Mecha","Spectrum","Monsoon"],OLD=["Holographic","Biohazard","Abyssal","Celestia","Bloodthorn","Vaporwave","Crystallize","Rustcore","Liminal","Neon District","Mycelium","Pureform","Obsidian","Nebulon","Art Deco","Corrupted","Chronos","Infernal Forge","Sugar Rush","Fracture"];
const GLOW={on:true,int:60,rs:0,rc:0},PRE={Calm:{iv:600,fi:.2,ho:.1,fo:.9},Beat:{iv:240,fi:.03,ho:.06,fo:.3},Strobe:{iv:120,fi:.02,ho:.02,fo:.1},Wave:{iv:360,fi:.15,ho:.05,fo:.5,two:1},Slow:{iv:900,fi:.5,ho:.3,fo:1.5},Off:null};
let INT=50,BOOST=35,SEED=1,SCENE="blocks",CMP=false,themeB=0;
const MG={on:false,mode:"blend",slots:[-1,-1,-1,-1,-1],wts:[50,50,50,50,50],secs:[{s:0,w:.5},{s:1,w:.5}],bw:2,bgf:false};
const outW=(w,cx,cy)=>cx<w[0]||cx>w[1]||cy<w[2]||cy>w[3]||(w[4]&&!w[4](cx,cy));
const GK=Symbol("g");let GRP="base",BL=[0,0,0,0,0],BOP=70,GBL=true,ELAY=0;
const LAYG=[["base","Block fill"],["shade","Shading and depth"],["edge","Edges and seams"],["glow","Glow lighting"],["detail","Theme details"],["haz","Spikes, slopes, saws"],["bg","Custom background"]],LAY={};LAYG.forEach(g=>LAY[g[0]]={on:true,z:null,o:0});
const tagged=()=>{const a=[],p=a.push.bind(a);a.push=(...x)=>{x.forEach(o=>o[GK]=GRP);return p(...x)};return a};
const BGK={};[["planet","Neon,Space,Purple,Holographic,Celestia,Nebulon,Spectrum,Pureform"],["city","Modern,Techno,Cyberpunk,Liminal,Neon District,Art Deco"],["sun","Sunset,Desert,Vaporwave,Samurai"],["waves","Ocean,Lagoon,Abyssal,Monsoon"],["forest","Forest,Toxic,Mycelium,Biohazard"],["peaks","Ice,Crystal,Crystallize,Fracture,Aurora"],["fire","Hell,Lava,Acheron,Clubstep,Blood,Nine Circles,Crimson Rings,Bloodthorn,Infernal Forge"],["gothic","Null,Gothic,Obsidian,Haunted"],["pixel","Pixel Art,Retro Terminal,ReTraY,Corrupted"],["soft","Femboy Circles,Candy,Sakura,Acu,Minimal,Sugar Rush,Toybox"],["gears","Industrial,Steampunk,Rustcore,Chronos,Mecha"]].forEach(([k,v])=>v.split(",").forEach(n=>BGK[n]=k));
let BGON=true,BGD=60;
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

// The mod passes the plain (uncompressed) level string, so compression is never needed here.
const gzx=()=>{throw"compressed input is not supported in the mod"},u8=gzx,b64=gzx;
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
