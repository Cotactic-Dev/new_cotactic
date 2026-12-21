const sharp=require("sharp");const S=process.argv[2];const W=2560,H=1440;
const items=[ // file, height, center x, top y
 [2,900,560,380],[11,1200,1280,170],[10,860,2010,420],
];
(async()=>{
 const bg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
 <radialGradient id="g" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#1d3a63"/><stop offset=".55" stop-color="#0b2448"/><stop offset="1" stop-color="#041936"/></radialGradient>
 <radialGradient id="y" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fed312" stop-opacity=".38"/><stop offset="1" stop-color="#fed312" stop-opacity="0"/></radialGradient></defs>
 <rect width="100%" height="100%" fill="url(#g)"/><ellipse cx="1280" cy="760" rx="900" ry="420" fill="url(#y)"/></svg>`);
 const comps=[];
 for(const [f,h,cx,top] of items){const img=sharp(`${S}/${f}.webp`).trim({threshold:1});const b=await img.resize({height:h}).png().toBuffer();const m=await sharp(b).metadata();comps.push({input:b,left:Math.round(cx-m.width/2),top});}
 await sharp(bg).composite(comps).webp({quality:86}).toFile(process.argv[3]);
 await sharp(process.argv[3]).resize(1280).jpeg().toFile(`${S}/preview.jpg`);
 console.log("ok");
})();
