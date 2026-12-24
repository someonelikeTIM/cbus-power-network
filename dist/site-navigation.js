// Navigation remains in the page if scripting is unavailable.
(() => {
  const header=document.querySelector('.site-header');
  if(!header||document.body.hasAttribute('data-embedded'))return;
  const toggle=header.querySelector('.site-toggle');
  const destinations=header.querySelector('.view-nav');
  const small=matchMedia('(max-width: 800px)');
  header.classList.add('enhanced');
  const open=()=>toggle.getAttribute('aria-expanded')==='true';
  function dismiss(restore=false) {
    if(!open())return;
    toggle.setAttribute('aria-expanded','false');
    if(restore)toggle.focus();
  }
  toggle.addEventListener('click',()=>{
    if(open())dismiss();
    else toggle.setAttribute('aria-expanded','true');
  });
  destinations.addEventListener('click',event=>{
    if(event.target.closest('button,a'))dismiss(true);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&open()){event.preventDefault();dismiss(true);}
  });
  document.addEventListener('pointerdown',event=>{if(!header.contains(event.target))dismiss();});
  document.addEventListener('focusin',event=>{if(!header.contains(event.target))dismiss();});
  // A click into the map frame moves focus to a different document.
  window.addEventListener('blur',()=>{if(document.activeElement?.tagName==='IFRAME')dismiss();});
  small.addEventListener('change',()=>dismiss());
  window.addEventListener('pageshow',()=>dismiss());
})();
