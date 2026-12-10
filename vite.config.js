import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
const pages = ["index.html","science-books.html","art-books.html","development-books.html","general-books.html","history-books.html","language-books.html","literature-books.html","sports-books.html","certifications.html","word-processor.html","random-practice.html"];
export default defineConfig({base:'./',plugins:[react()],build:{rollupOptions:{input:Object.fromEntries(pages.map(p=>[p.replace('.html',''),resolve(p)]))}}});
