/* One horizontal touch gesture advances at most one chapter. */
(() => {
 const slides=document.getElementById('slides'),prev=document.getElementById('prev'),next=document.getElementById('next');
 if(!slides||!prev||!next)return;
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
