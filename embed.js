/* Shared by every prototype: when it runs inside the deck, hide its own variant switcher,
   hand slide keys (←/→, digits, space, PageUp/Down) to the deck, and report the active option. */
(function(){
  if(window.parent===window) return;
  document.documentElement.classList.add('embed');
  var st=document.createElement('style');
  st.textContent='.vs{display:none!important}';
  document.head.appendChild(st);
  var KEYS=['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'];
  window.addEventListener('keydown',function(e){
    var t=e.target; if(t&&t.matches&&t.matches('input,textarea,select')) return;
    if(KEYS.indexOf(e.key)>-1||/^[1-9]$/.test(e.key)||e.key==='['||e.key===']'){
      e.preventDefault(); e.stopImmediatePropagation();
      try{ window.parent.postMessage({deckKey:e.key,shift:e.shiftKey},'*'); }catch(_){}
    }
  },true);
})();
/* Tell the deck where the pointer is, so it can reveal its control bar near the bottom edge */
(function(){
  if(window.parent===window) return;
  var raf=0,y=0;
  window.addEventListener('mousemove',function(e){ y=e.clientY; if(raf) return; raf=requestAnimationFrame(function(){ raf=0; try{ window.parent.postMessage({deckPointer:{y:y,h:window.innerHeight}},'*'); }catch(_){} }); },{passive:true});
})();
