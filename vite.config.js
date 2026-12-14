import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { enhanceReader } from './scripts/enhance-reader.mjs';
const pages = ["index.html","science-books.html","art-books.html","development-books.html","general-books.html","history-books.html","language-books.html","literature-books.html","sports-books.html","certifications.html","word-processor.html","random-practice.html"];
export default defineConfig({base:'./',plugins:[react(),{name:'reader-swipe-dev',apply:'serve',transformIndexHtml(html,ctx){return enhanceReader(html,ctx.filename.startsWith(process.cwd())?ctx.filename.slice(process.cwd().length+1):ctx.filename)}}],build:{rollupOptions:{input:Object.fromEntries(pages.map(p=>[p.replace('.html',''),resolve(p)]))}}});
