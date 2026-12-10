import { cp, readdir, access } from 'node:fs/promises';
for (const entry of await readdir('.', {withFileTypes:true})) {
  if (entry.isDirectory() && ['docs','asset'].includes(entry.name)) await cp(entry.name,'dist/'+entry.name,{recursive:true});
  if (entry.isFile() && entry.name.endsWith('.html')) {
    const target='dist/'+entry.name;
    try { await access(target); } catch { await cp(entry.name,target); }
  }
}
