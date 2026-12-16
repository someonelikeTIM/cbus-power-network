import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nodes,edges,sources,categories,relationships} from '../dist/data.js';
import {searchDesk,sourcesForGraph,filterSources} from '../dist/desk-search.js';
import {starterProjects} from '../dist/starter-projects.js';
import {mappedRows,filterRows} from '../dist/map-reader.js';
import {frameViewport,labelPlacements,pointBox,resizeDestination} from '../dist/desktop-network.js';
import {wheelZoomFactor} from '../dist/map-actions.js';
import {encodeState,decodeState,routeKey} from '../dist/routing.js';

const byId=new Map(nodes.map(node=>[node.id,node]));
const graph={nodes,edges};
assert.deepEqual(sourcesForGraph(graph,sources),sources);
const leadSource='cmc-city-payments-2026';
assert.deepEqual(filterSources(graph,sources,leadSource).map(row=>row.id),[leadSource]);
assert.deepEqual(filterSources({nodes:[],edges:[]},sources,leadSource),[]);
assert.ok(searchDesk(graph,sources,byId,leadSource).some(hit=>hit.kind==='source'&&hit.id===leadSource));
assert.ok(!edges.some(edge=>edge.sourceIds.includes(leadSource)),'The 2026 snapshot alone does not document a transfer');
const hits=searchDesk(graph,sources,byId,'Flock',[],starterProjects(nodes,edges,sources).values());
assert.equal(hits[0].id,'flock');
for(const id of ['flock-emergency','columbus-after-flock']){
  assert.equal(hits.filter(row=>row.kind==='investigation'&&row.id===id).length,1);
}
assert.equal(searchDesk(graph,sources,byId,'Axon Fusus').find(row=>row.kind==='investigation')?.id,'columbus-after-flock');
for(const kind of ['investigation','project'])assert.ok(hits.slice(0,4).some(row=>row.kind===kind));
assert.ok(hits.some(row=>row.id==='a16z'),'Keep matches in descriptions available');
const sample=new Set(['ginther','city','council','linkus','smart-columbus']);
const intro={nodes:nodes.filter(node=>sample.has(node.id)),edges:edges.filter(edge=>sample.has(edge.source)&&sample.has(edge.target))};
assert.equal(mappedRows(intro,byId).length,5);
const links=mappedRows(intro,byId,true);
assert.deepEqual(new Set(links.map(row=>row.id)),new Set(intro.edges.map(edge=>edge.id)));
assert.deepEqual(filterRows(links,'ginther mayor').map(row=>row.id),['e01']);
assert.deepEqual(filterRows(links,'flock'),[]);
assert.equal(filterRows(mappedRows(graph,byId),'Flock Safety')[0].id,'flock');
assert.ok(filterRows(mappedRows(graph,byId,true),'Flock Safety').some(row=>row.id==='e179'));

// A dock resize that interrupts an in-flight selection previously left no
// visible entity. Test both a flight and an already centered manual view.
const previous={width:980,height:694},next={width:764,height:694};
const anchor={x:-1100,y:1680},target={x:1590,y:-1333,z:1};
for(const destination of [target,null]){
  const frame=resizeDestination(destination?{x:0,y:0,z:.08}:target,destination,previous,next,anchor);
  assert.equal(frame.x+anchor.x*frame.z,next.width/2);
  assert.equal(frame.y+anchor.y*frame.z,next.height/2);
}
const points=new Map([['first',{x:-400,y:-130}],['last',{x:400,y:130}]]);
const original=structuredClone(points);
for(const space of [{left:12,top:66,width:296,height:216},{left:18,top:70,width:892,height:403}]){
  const frame=frameViewport(points.keys(),points,space);
  for(const p of points.values()){
    const x=frame.x+p.x*frame.z,y=frame.y+p.y*frame.z;
    assert.ok(x>space.left+20&&x<space.left+space.width-20);
    assert.ok(y>space.top+20&&y<space.top+space.height-20);
  }
}
assert.deepEqual(points,original);
const item={id:'one',x:200,y:200,w:80,h:15,r:10,priority:1};
const options={width:420,height:400,obstacles:[pointBox(200,200,54)]};
assert.equal(labelPlacements([item],options).size,0);
assert.ok(labelPlacements([item],{...options,callouts:1}).get('one').leader);
assert.ok(wheelZoomFactor(-120)<1.6&&wheelZoomFactor(120)>.62);

const state={view:'network',caseId:'all',categories:new Set(Object.keys(categories)),
  relationships:new Set(Object.keys(relationships)),mapMode:'explore',customStart:true,startingIds:new Set(),cityIntro:true};
const url=encodeState('https://example.org/',state,'local');
assert.equal(decodeState(url,state).cityIntro,true);
assert.equal(decodeState('https://example.org/?map=full',state).cityIntro,false);
assert.equal(routeKey('?view=directory&q=city'),routeKey('?view=directory&q=abc&labels=all'));
assert.notEqual(routeKey('?view=network'),routeKey('?view=network&intro=city'));
assert.notEqual(routeKey('?record=entity:city'),routeKey('?record=entity:council'));
for(const story of ['flock-emergency','columbus-after-flock','hartman-farm']){
  const html=await readFile('dist/investigations/'+story+'.html','utf8');
  for(const [,id]of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),story+' missing '+id);
}
console.log('PASS map reader: scoped list, discovery order, responsive framing, callouts, wheel, history and story anchors.');
