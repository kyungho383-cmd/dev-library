import { cp, readdir } from 'node:fs/promises';
for (const entry of await readdir('.', {withFileTypes:true})) {
  if (entry.isDirectory() && ['docs','asset'].includes(entry.name)) await cp(entry.name,'dist/'+entry.name,{recursive:true});
  if (entry.isFile() && entry.name.endsWith('.html') && !['index.html','science-books.html'].includes(entry.name)) await cp(entry.name,'dist/'+entry.name);
}
