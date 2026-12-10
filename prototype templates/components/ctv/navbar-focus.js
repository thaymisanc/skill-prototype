/* Navbar behaviour layer (load AFTER navbar.js, before page JS). Locked navbar.js is untouched.
   1) Expand the bar whenever ANY nav item has focus (not only the profile).
   2) Keep content keys away from navbar.js: pages set navFocusZone='locked' and re-lock on exit. */
const _navUpd=updateNavUI; updateNavUI=function(){ _navUpd(); if(navFocusZone==='nav') navbar.classList.add('expanded'); };
const _navExit=exitCtvNav; exitCtvNav=function(){ _navExit(); navFocusZone='locked'; };
navFocusZone='locked';
/* Back keys: Delete and Backspace act as Escape (= Back) everywhere, including the locked player and navbar. */
window.addEventListener('keydown',function(e){ if(e.key==='Delete'&&!e.__back){ e.preventDefault(); e.stopImmediatePropagation(); const b=new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}); b.__back=1; (document.body).dispatchEvent(b); } },true);
