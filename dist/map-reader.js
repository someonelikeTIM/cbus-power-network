import {discoveryText} from './search.js';
import {readerField} from './reader-copy.js';

// A text alternative for the current graph. The main directory intentionally
// searches a broader set, including records outside this neighborhood.
export function mappedRows(graph,byId,links=false){
  const rows=links?graph.edges.map(edge=>({
    kind:'edge',id:edge.id,
    name:byId.get(edge.source).name+(edge.directional?' → ':' · ')+byId.get(edge.target).name,
    detail:readerField(edge,'label')
  })):graph.nodes.map(node=>({kind:'node',id:node.id,name:node.name,detail:node.role}));
  for(const row of rows)row.search=discoveryText([row.name,row.detail]);
  return rows.sort((a,b)=>a.name.localeCompare(b.name,'en'));
}

export function filterRows(rows,query){
  const words=discoveryText(query).split(' ');
  return rows.filter(row=>words.every(word=>row.search.includes(word)));
}

export function mountMapReader({getGraph,byId,categories,select}){
  const $=id=>document.getElementById(id);
  const dialog=$('map-directory'),input=$('map-filter'),list=$('map-results');
  let rows=[],links=false;
  function render(){
    const matches=filterRows(rows,input.value);
    $('map-results-count').textContent=matches.length
      ?matches.length+' of '+rows.length+(links?' mapped links':' mapped entities')
      :'No matches on this map. Try a shorter name or clear the filter.';
    const fragment=document.createDocumentFragment();
    for(const row of matches){
      const button=document.createElement('button'),name=document.createElement('strong'),detail=document.createElement('span');
      button.type='button';button.dataset.mapId=row.id;
      name.textContent=row.name;detail.textContent=row.detail;
      button.append(name,detail);fragment.append(button);
    }
    list.replaceChildren(fragment);list.scrollTop=0;
  }
  function switchTo(showLinks){
    links=showLinks;
    $('map-entities').setAttribute('aria-pressed',String(!links));
    $('map-links').setAttribute('aria-pressed',String(links));
    rows=mappedRows(getGraph(),byId,links);render();
  }
  $('map-list').addEventListener('click',()=>{
    const graph=getGraph();
    $('map-entities').textContent='Entities · '+graph.nodes.length;
    $('map-links').textContent='Links · '+graph.edges.length;
    input.value='';switchTo(false);dialog.showModal();
    // Only bring up a software keyboard on deliberate input.
    $('map-entities').focus({preventScroll:true});
  });
  $('map-entities').addEventListener('click',()=>switchTo(false));
  $('map-links').addEventListener('click',()=>switchTo(true));
  input.addEventListener('input',render);
  input.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&!event.isComposing)list.firstElementChild?.click();
  });
  list.addEventListener('click',event=>{
    const id=event.target.closest('[data-map-id]')?.dataset.mapId;
    if(!id)return;
    dialog.close();select(links?'edge':'node',id);
  });
  $('map-guide').addEventListener('click',()=>{
    const colors=$('map-colors');
    colors.replaceChildren();
    if(document.body.dataset.canvasColors==='party'){
      colors.textContent='Party colors show recorded affiliations. Blue indicates Democratic, red Republican and gray other or unrecorded. A line does not assign a party to the other endpoint.';
    }else for(const category of Object.values(categories)){
      const label=document.createElement('span');
      label.style.setProperty('--dot',category.color);
      label.textContent=category.label;colors.append(label);
    }
    $('guide-dialog').showModal();
  });
}
