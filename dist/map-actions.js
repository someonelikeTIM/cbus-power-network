// Presentation helpers operate only on existing records; grouping never adds a link.
export function connectionBuckets(graph,anchor=''){
  const order=new Map(),groups=new Map();
  for(const edge of graph.edges)if(!order.has(edge.type))order.set(edge.type,order.size);
  for(const node of graph.nodes){
    const incident=graph.edges.filter(edge=>edge.source===node.id||edge.target===node.id);
    const direct=anchor&&node.id!==anchor?incident.filter(edge=>edge.source===anchor||edge.target===anchor):[];
    const counts=new Map();for(const edge of direct.length?direct:incident)counts.set(edge.type,(counts.get(edge.type)||0)+1);
    const type=node.id===anchor?'anchor':[...counts].sort((a,b)=>b[1]-a[1]||order.get(a[0])-order.get(b[0]))[0]?.[0]||'unlinked';
    if(!groups.has(type))groups.set(type,[]);groups.get(type).push(node);
  }
  return [...groups].sort((a,b)=>Number(b[0]==='anchor')-Number(a[0]==='anchor')||a[0].localeCompare(b[0])).map(([type,nodes])=>({type,nodes:[...nodes].sort((a,b)=>a.name.localeCompare(b.name))}));
}
export function bucketLayout(graph,{anchor='',width=800}={}){
  const groups=connectionBuckets(graph,anchor).map(group=>({...group,radius:Math.max(260,70+Math.sqrt(group.nodes.length)*62)}));
  const positions=new Map(),buckets=[],golden=Math.PI*(3-Math.sqrt(5)),step=Math.max(70,Math.min(110,width/12));
  for(const group of groups){
    let center;
    for(let trial=0;trial<20000;trial++){
      const distance=Math.sqrt(trial)*step,point={x:Math.cos(trial*golden)*distance,y:Math.sin(trial*golden)*distance};
      if(buckets.every(other=>Math.hypot(point.x-other.cx,point.y-other.cy)>=group.radius+other.radius+55)){center=point;break;}
    }
    if(!center)throw Error('Unable to place connection cluster');
    group.nodes.forEach((node,index)=>{
      const distance=group.nodes.length===1?0:Math.sqrt(index/(group.nodes.length-1))*(group.radius-65),angle=index*golden;
      positions.set(node.id,{x:center.x+Math.cos(angle)*distance,y:center.y+Math.sin(angle)*distance});
    });
    buckets.push({...group,cx:center.x,cy:center.y,left:center.x-group.radius,top:center.y-group.radius,width:group.radius*2,height:group.radius*2});
  }
  return {positions,buckets,height:buckets.length?Math.max(...buckets.map(bucket=>bucket.top+bucket.height))-Math.min(...buckets.map(bucket=>bucket.top)):0};
}
export function visibilityAnchor(graph,preferred=[]){
  const ids=new Set(graph.nodes.map(node=>node.id));
  const found=preferred.find(id=>ids.has(id));if(found)return found;
  const degrees=new Map(graph.nodes.map(node=>[node.id,0]));
  for(const edge of graph.edges){degrees.set(edge.source,(degrees.get(edge.source)||0)+1);degrees.set(edge.target,(degrees.get(edge.target)||0)+1);}
  return [...graph.nodes].sort((a,b)=>(degrees.get(b.id)||0)-(degrees.get(a.id)||0)||a.id.localeCompare(b.id))[0]?.id||'';
}
export function selectionGraph(graph,nodeIds,edgeIds){
  const actors=new Set(nodeIds),links=graph.edges.filter(edge=>edgeIds.has(edge.id)||nodeIds.has(edge.source)&&nodeIds.has(edge.target));
  for(const edge of links){actors.add(edge.source);actors.add(edge.target);}
  return {nodes:graph.nodes.filter(node=>actors.has(node.id)),edges:links};
}
export function segmentInBox(a,b,box){
  let lo=0,hi=1;const dx=b.x-a.x,dy=b.y-a.y;
  for(const [p,q]of [[-dx,a.x-box.left],[dx,box.right-a.x],[-dy,a.y-box.top],[dy,box.bottom-a.y]]){
    if(!p){if(q<0)return false;continue;}const t=q/p;if(p<0)lo=Math.max(lo,t);else hi=Math.min(hi,t);if(lo>hi)return false;
  }return true;
}
export function circleInBox(point,radius,box){
  const x=Math.max(box.left,Math.min(point.x,box.right)),y=Math.max(box.top,Math.min(point.y,box.bottom));
  return (point.x-x)**2+(point.y-y)**2<=radius**2;
}
export function dollarLabel(edge){
  // Keep the record's own qualifier (ceiling, range, commitment, etc.) in view.
  const label=edge.amountLabel||edge.label||'';
  if(/\$/.test(label))return label;
  if(Number.isFinite(edge.amount)&&/USD|dollar/i.test(edge.unit||''))return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:2}).format(edge.amount)+' · '+label;
  return '';
}
export function wheelZoomFactor(delta,mode=0,phone=false){
  if(phone)return Math.exp(-delta*.0015);
  const pixels=delta*(mode===1?16:mode===2?800:1);
  // Preserve fine trackpad motion. A single wheel notch used to jump 4.5×.
  return Math.exp(Math.max(-.45,Math.min(.45,-pixels*.015)));
}
