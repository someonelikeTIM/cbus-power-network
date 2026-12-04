// The owning explorer supplies existing actions; opening a menu changes no map state.
export function mountCanvasContextMenu(graph,actions){
  const menu=document.createElement('div');menu.id='map-context-menu';menu.setAttribute('role','menu');menu.hidden=true;document.body.append(menu);
  let opener=null;
  function close(focus=false){const wasOpen=!menu.hidden;menu.hidden=true;if(wasOpen&&focus&&opener?.isConnected)opener.focus({preventScroll:true});}
  function open(event){
    const target=event.target.closest('[data-node],[data-edge]');
    const context=target?.dataset.node?{kind:'node',id:target.dataset.node}:target?.dataset.edge?{kind:'edge',id:target.dataset.edge}:{kind:'canvas'};
    const items=actions(context);if(!items.length)return;
    event.preventDefault();event.stopPropagation();opener=target?.querySelector('[tabindex="0"]')||target||graph;
    menu.replaceChildren();
    for(const item of items){
      const button=document.createElement('button');button.type='button';button.setAttribute('role','menuitem');button.textContent=item.label;button.disabled=!!item.disabled;
      button.addEventListener('click',()=>{close();item.run();});menu.append(button);
    }
    menu.hidden=false;
    const rect=target?.getBoundingClientRect()||graph.getBoundingClientRect();
    const x=event.type==='keydown'?rect.left+rect.width/2:event.clientX,y=event.type==='keydown'?rect.top+rect.height/2:event.clientY;
    menu.style.left=Math.max(8,Math.min(x,innerWidth-menu.offsetWidth-8))+'px';menu.style.top=Math.max(8,Math.min(y,innerHeight-menu.offsetHeight-8))+'px';
    menu.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }
  graph.addEventListener('contextmenu',open);
  graph.addEventListener('keydown',event=>{if(event.key==='ContextMenu'||event.key==='F10'&&event.shiftKey)open(event);});
  menu.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close(true);return;}
    if(event.key==='Tab'){close();return;}
    const buttons=[...menu.querySelectorAll('button:not(:disabled)')],index=buttons.indexOf(document.activeElement);
    const offsets={ArrowDown:1,ArrowUp:-1,Home:-index,End:buttons.length-index-1};
    if(Object.hasOwn(offsets,event.key)){event.preventDefault();buttons[(index+offsets[event.key]+buttons.length)%buttons.length]?.focus();}
  });
  document.addEventListener('pointerdown',event=>{if(!menu.contains(event.target))close();},true);
  window.addEventListener('blur',()=>close());window.addEventListener('resize',()=>close());
  return {close};
}
