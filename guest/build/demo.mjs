// guest/index.html -> guest/demo/index.html: the same app with a made-up stay, for partners. Run from the repository root.
import {readFileSync as R,writeFileSync as W,mkdirSync} from "fs";
let g=R("guest/index.html","utf8");
const cut=g.indexOf("/* ---------- start: one stay");if(cut<0)throw new Error("start not found");
g=g.slice(0,cut).trimEnd()+"\n"+R("guest/build/demo-start.txt","utf8");
const swap=(a,b)=>{if(g.split(a).length!==2)throw new Error("expected once: "+a);g=g.replace(a,()=>b)};
swap('<script src="config.js"></script>',"");
swap("connect-src https://script.google.com https://script.googleusercontent.com;","");
swap('"domia-g-"+location.hash.slice(1,7)+"-"','"domia-demo-"');
swap('<main id="app"></main>','<div class="doors demo"><span id="demoT"></span><select id="stage"></select></div>\n<main id="app"></main>');
swap("</style></head><body>",".demo{padding-left:16px;font-size:15px;font-weight:500}.demo select{flex:0 0 auto!important;width:auto;display:block!important}</style></head><body>");
g=g.replaceAll("Your stay with Domia Stays","Domia Stays guest app preview").replaceAll("url(fonts/","url(../fonts/").replaceAll('src="img/','src="../img/').replaceAll('href="img/','href="../img/').replaceAll('"img/cove.jpg"','"../img/cove.jpg"');
for(const w of ["script.google","DOMIA_API"])if(g.includes(w))throw new Error("live data left in the preview: "+w);
mkdirSync("guest/demo",{recursive:true});W("guest/demo/index.html",g);
