import { cp, readdir, access, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { enhanceReader } from './enhance-reader.mjs';
for (const entry of await readdir('.', {withFileTypes:true})) {
  if (entry.isDirectory() && ['docs','asset'].includes(entry.name)) await cp(entry.name,'dist/'+entry.name,{recursive:true});
  if (entry.isFile() && entry.name.endsWith('.html')) {
    const target='dist/'+entry.name;
    try { await access(target); } catch { await cp(entry.name,target); }
  }
}
let readers=0;
async function walk(dir){
 for(const e of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,e.name);
  if(e.isDirectory())await walk(path);
  else if(e.name.endsWith('.html')){
   const html=await readFile(path,'utf8');
   const updated=enhanceReader(html,path.slice(5));
   if(updated!==html){await writeFile(path,updated);readers++;}
  }
 }
}
await walk('dist/docs');
console.log('Single-page swipe enabled for '+readers+' readers');
