// Every entry and source is already present in the HTML for print, reading
// modes, search engines, and readers who have disabled scripting.
for (const figure of document.querySelectorAll('.chronology')) {
  const track=figure.querySelector('.date-track');
  const controls=figure.querySelector('.chronology-tools');
  const meter=controls.querySelector('.step-count');
  const prev=controls.querySelector('.previous'), next=controls.querySelector('.next');
  const tabs=[...track.querySelectorAll('button')];
  const panels=[...figure.querySelectorAll('.milestone')];
  if(!tabs.length||tabs.length!==panels.length)continue;
  let selected=0;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const label=figure.querySelector('figcaption');
  label.id=figure.id+'-title';
  track.setAttribute('role','tablist');
  track.setAttribute('aria-labelledby',label.id);
  figure.querySelector('.milestones').setAttribute('role','presentation');
  function show(index,focus=false,reveal=true){
    selected=index;
    tabs.forEach((tab,i)=>{
      tab.tabIndex=i===index?0:-1;
      tab.setAttribute('aria-selected',String(i===index));
      panels[i].hidden=i!==index;
    });
    prev.setAttribute('aria-disabled',String(index===0));
    next.setAttribute('aria-disabled',String(index===tabs.length-1));
    meter.textContent=(index+1)+' of '+tabs.length;
    if(focus)tabs[index].focus({preventScroll:true});
    if(reveal){
      // Confine movement to the date strip. A selection must not scroll the article.
      const width=tabs[index].getBoundingClientRect().width;
      if(!width)return;
      const slots=Math.max(1,Math.round(track.clientWidth/width));
      const first=Math.max(0,Math.min(index-Math.floor((slots-1)/2),tabs.length-slots));
      track.scrollTo({left:first*width,behavior:motion.matches?'instant':'smooth'});
    }
  }
  tabs.forEach((tab,i)=>{
    tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',tab.id);
    panels[i].tabIndex=0;
    tab.addEventListener('click',()=>show(i));
    tab.addEventListener('keydown',event=>{
      const move={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1};
      if(Object.hasOwn(move,event.key)){event.preventDefault();show(move[event.key],true);}
    });
  });
  prev.addEventListener('click',()=>{if(selected>0)show(selected-1);});
  next.addEventListener('click',()=>{if(selected<tabs.length-1)show(selected+1);});
  function linkedStep(){
    const i=panels.findIndex((panel,n)=>'#'+panel.id===location.hash||'#'+tabs[n].id===location.hash);
    if(i!==-1)show(i);
  }
  controls.hidden=track.hidden=false;
  figure.classList.add('interactive');
  show(0,false,false);
  linkedStep();
  window.addEventListener('hashchange',linkedStep);
  // If a narrow track is resized, keep the selected date visible.
  new ResizeObserver(()=>{if(track.scrollWidth>track.clientWidth)show(selected,false);}).observe(track);
}
