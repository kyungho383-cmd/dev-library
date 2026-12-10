/* One horizontal touch gesture advances at most one chapter. */
(() => {
 const slides=document.getElementById('slides'),prev=document.getElementById('prev'),next=document.getElementById('next');
 if(!slides||!prev||!next)return;
 // Fit the viewport to the current chapter.
 const pages=Array.from(slides.querySelectorAll('.chapter'));
 let resizeFrame=0;
 function syncHeight(){
   cancelAnimationFrame(resizeFrame);
   resizeFrame=requestAnimationFrame(()=>{
     const active=pages.find(p=>!p.inert);
     if(!active)return;
     const height=Math.ceil(active.getBoundingClientRect().height);
     if(height>0&&slides.style.height!==height+'px')slides.style.height=height+'px';
   });
 }
 if(pages.length){
   new MutationObserver(syncHeight).observe(slides,{subtree:true,attributes:true,attributeFilter:['inert']});
   if('ResizeObserver' in window){const ro=new ResizeObserver(syncHeight);pages.forEach(p=>ro.observe(p));}
   slides.addEventListener('load',syncHeight,true);
   window.addEventListener('resize',syncHeight,{passive:true});
   window.addEventListener('load',syncHeight);
   if(document.fonts)document.fonts.ready.then(syncHeight);
   syncHeight();
 }
 // Normalize all animated reader navigation (buttons, TOC and swipe).
 const nativeScrollTo=slides.scrollTo.bind(slides);
 let animation=0;
 slides.scrollTo=function(options,...args){
   cancelAnimationFrame(animation);
   slides.style.scrollSnapType='';
   if(!options||typeof options!=='object'||options.behavior!=='smooth'||matchMedia('(prefers-reduced-motion: reduce)').matches){nativeScrollTo(options,...args);return}
   const from=slides.scrollLeft,to=Math.max(0,Math.min(options.left??from,slides.scrollWidth-slides.clientWidth));
   const started=performance.now();
   slides.style.scrollSnapType='none';
   function frame(now){
     const p=Math.min(1,(now-started)/300),ease=1-Math.pow(1-p,3);
     nativeScrollTo({left:from+(to-from)*ease,behavior:'instant'});
     if(p<1)animation=requestAnimationFrame(frame);
     else {nativeScrollTo({left:to,behavior:'instant'});slides.style.scrollSnapType='';}
   }
   animation=requestAnimationFrame(frame);
 };
 let gesture=null;
 slides.addEventListener('touchstart',e=>{
   if(e.touches.length!==1){gesture=null;return}
   const t=e.touches[0];gesture={id:t.identifier,x:t.clientX,y:t.clientY,axis:null};
 },{passive:true});
 slides.addEventListener('touchmove',e=>{
   if(!gesture||e.touches.length!==1){gesture=null;return}
   const t=e.touches[0];if(t.identifier!==gesture.id){gesture=null;return}
   const dx=t.clientX-gesture.x,dy=t.clientY-gesture.y;
   if(!gesture.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=10)gesture.axis=Math.abs(dx)>Math.abs(dy)*1.25?'x':'y';
   if(gesture.axis==='x'&&e.cancelable)e.preventDefault();
 },{passive:false});
 slides.addEventListener('touchend',e=>{
   const g=gesture;gesture=null;if(!g||e.touches.length)return;
   const t=Array.from(e.changedTouches).find(t=>t.identifier===g.id);if(!t)return;
   const dx=t.clientX-g.x,dy=t.clientY-g.y;
   if(g.axis==='y'||Math.abs(dx)<40||Math.abs(dx)<=Math.abs(dy)*1.25)return;
   if(e.cancelable)e.preventDefault();
   const button=dx<0?next:prev;if(!button.disabled)button.click();
 },{passive:false});
 slides.addEventListener('touchcancel',()=>{gesture=null},{passive:true});
})();
