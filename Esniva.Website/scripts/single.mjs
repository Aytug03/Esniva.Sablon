import fs from "node:fs";
import {themes} from "../src/themes.ts";
import {production} from "../src/config.ts";
if(production)throw Error("Offline preview only");
const read=(file)=>fs.readFileSync(file,"utf8");
const uri=(file,type)=>"data:"+type+";base64,"+fs.readFileSync("dist/"+file).toString("base64");
const files=fs.readdirSync("dist",{recursive:true}).map(x=>x.replaceAll("\\","/"));
const assets={"/esniva.svg":uri("esniva.svg","image/svg+xml")};
for(const file of files.filter(x=>x.endsWith(".webp")))assets["/"+file]=uri(file,"image/webp");
const css=read("dist/"+files.find(x=>x.endsWith(".css"))).replace(/url\(["']?\/(fonts\/[^"')]+)["']?\)/g,(_,file)=>"url("+uri(file,"font/woff2")+")");
const js=read("dist/"+files.find(x=>x.endsWith(".js")))
.replace('img.src = "/images/" + id + "-" + size + ".webp";','img.src = assets["/images/" + id + "-" + size + ".webp"];')
.replace('(tr ? "/" : "/en/") + "themes/" + id','"?page=" + (tr ? "/" : "/en/") + "themes/" + id');
if(!js.includes('assets["/images/"')||!js.includes('"?page="'))throw Error("Unexpected slider source");
const pages={};
for(const file of files.filter(x=>x.endsWith("index.html"))){
const key=("/"+file.slice(0,-10)).replace(/^(?!\/en\/$)(.+)\/$/,"$1");
const html=read("dist/"+file);
if(!html.includes('data-stage="preview"'))throw Error("Expected a preview build");
const content=html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1]
.replaceAll('href="http://127.0.0.1:4391/Esniva.html?', 'href="?')
.replace(/href="(\/[^"]*)"/g,(_,route)=>route==='/esniva.svg'?'href="'+assets[route]+'"':'href="?page='+route+'"')
.replace(/src="(\/[^"]+)"/g,(_,path)=>{if(!assets[path])throw Error(path);return 'data-image="'+path+'"'});
pages[key]={body:content,title:html.match(/<title>(.*?)<\/title>/)[1],path:html.match(/data-path="([^"]*)"/)[1]};
}
for(const [path,page] of Object.entries(pages))for(const [,dest] of page.body.matchAll(/href="\?page=([^"]+)"/g))if(!pages[dest])throw Error(path+" to "+dest)
const json=value=>JSON.stringify(value).replaceAll("<","\\u003c");
const demo=read("demos/Esniva.html");
const output=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Esniva Technologies</title><link rel="icon" href="${assets["/esniva.svg"]}"><style>${css}</style></head><body data-stage="preview"><noscript>JavaScript gereklidir. Please enable JavaScript.</noscript><script>
(()=>{
const params=new URLSearchParams(location.search);
if(${json(themes.map(x=>x.id))}.includes(params.get("store"))){
const demo=${json(demo)};
document.open();document.write(demo);document.close();return;
}
const assets=${json(assets)},pages=${json(pages)};
const path=params.has("home")?"/themes":params.get("page")||"/";
const selected=Object.hasOwn(pages,path)?pages[path]:pages["/404"];
document.documentElement.lang=path.startsWith("/en/")?"en":"tr";
document.title=selected.title;
document.body.dataset.path=selected.path;
document.body.innerHTML=selected.body;
for(const img of document.querySelectorAll("img[data-image]"))img.src=assets[img.dataset.image];
${js}
})();
</script></body></html>`
fs.writeFileSync("Esniva-Website.html",output);
console.log(Object.keys(pages).length,"pages",Object.keys(assets).length,"assets",Buffer.byteLength(output),"bytes");
