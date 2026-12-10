import {relative,dirname,sep} from 'node:path';
export function enhanceReader(html,path){
 if(!html.includes('id="slides"')||!html.includes('id="readerControls"')||!html.includes('function go(i)')||html.includes('reader-swipe.js'))return html;
 const src=relative(dirname(path),'asset/reader-swipe.js').split(sep).join('/');
 return html.replace('</style>','.js-reader .chapter{scroll-snap-stop:always}.js-reader .slides{touch-action:pan-y pinch-zoom}\n</style>').replace('</body>','<script src="'+src+'"></script></body>');
}
