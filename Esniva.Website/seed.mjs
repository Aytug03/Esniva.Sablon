import fs from 'node:fs';
import {directory} from '../Themes/themes/registry.ts';
import {createRequire} from 'node:module';const sharp=createRequire(new URL('../Themes/package.json',import.meta.url))('sharp');
const data=[];
for(const {id,name,tr,en,f,fe} of directory){
 const {version,compatibility}=JSON.parse(fs.readFileSync('../Themes/themes/'+id+'/theme.manifest.json'))
 data.push({id,name,tr,en,f,fe,version,foundation:compatibility.foundation})
 for(const device of ['desktop','mobile']){
 const source='../Themes/public/previews/'+id+'/'+device+'-home.jpg'
 await sharp(source).webp({quality:89}).toFile('public/images/'+id+'-'+device+'.webp')
 if(device==='desktop') await sharp(source).resize(680).webp({quality:85}).toFile('public/images/'+id+'-small.webp')
 }
}
fs.writeFileSync('src/themes.ts','export type Theme = {id:string;name:string;tr:string;en:string;f:string;fe:string;version:string;foundation:string};\nexport const themes:Theme[]='+JSON.stringify(data,null,2))

