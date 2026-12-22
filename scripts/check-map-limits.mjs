import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nodes,edges,categories,relationships} from '../dist/data.js';
import {findPaths} from '../dist/reporting.js';
import {limitConnections,linkLimit,stepChoice,stepPosition,stepMaximum,allStepPosition} from '../dist/map-limits.js';
import {connectionNeighborhood} from '../dist/exploration.js';
import {encodeState,decodeState} from '../dist/routing.js';
import {validateView} from '../dist/saved-views.js';
import {investigations} from '../dist/investigations.js';
import {repositoryURL} from '../dist/project-links.js';

const fixture = (count,links) => ({
  nodes:Array.from({length:count},(_,i)=>({id:String(i)})),
  edges:links.map(([a,b,directional=true],i)=>({id:'e'+i,source:String(a),target:String(b),directional}))
});
const chain=fixture(46,Array.from({length:44},(_,i)=>[i,i+1]));
assert.equal(findPaths(chain,'0','44')[0].edges.length,44);
assert.equal(findPaths(chain,'0','44',{maxDepth:'all'})[0].nodes.length,45);
assert.deepEqual(findPaths(chain,'0','44',{maxDepth:16}),[]);
assert.deepEqual(findPaths(chain,'0','45'),[]);
assert.deepEqual(findPaths(chain,'44','0'),[]);
assert.equal(findPaths(chain,'44','0',{directed:false})[0].edges.length,44);
assert.equal(connectionNeighborhood(chain,'0',8).edges.length,8);
for(const n of [1,2,3,4,5,6,7,8,12,16,'all'])assert.equal(stepChoice(stepPosition(n)),n);
for(const n of ['0',null,'-7','bogus','12.1',Infinity])assert.equal(linkLimit(n),'all');

// A dense layer can create millions of walks but has only a few hundred edges.
const links=[];
for(let i=1;i<=15;i++)links.push([0,i]);
for(let layer=0;layer<6;layer++)for(let i=1;i<=15;i++)for(let j=1;j<=15;j++)links.push([layer*15+i,(layer+1)*15+j]);
for(let i=91;i<=105;i++)links.push([i,106]);
const dense=fixture(107,links);
assert.equal(findPaths(dense,'0','106',{maxDepth:7}).length,0);
assert.deepEqual(findPaths(dense,'0','106',{maxDepth:8}).map(p=>p.edges.length),[8,8,8]);
const parallel=fixture(8,[[0,1],[0,1],[1,2],[2,0],[2,3,false],[4,5],[6,7]]);
const paths=findPaths(parallel,'0','3');
assert.equal(paths.length,2);
assert.equal(new Set(paths.map(p=>p.edges.join(','))).size,2);
assert.ok(paths.every(p=>new Set(p.nodes).size===p.nodes.length&&p.dates.status==='overlap-unknown'));
assert.deepEqual(findPaths(parallel,'3','1',{directed:true,limit:1})[0].edges,['e4','e3','e0']);

const graph={nodes,edges},before=JSON.stringify(graph);
// The finite limits apply only to routes. The visual count never enters the search.
const options={directed:false};
assert.deepEqual(findPaths(graph,'jackie-woodward','city',{...options,maxDepth:6}),[]);
const actual=findPaths(graph,'jackie-woodward','city',options);
assert.deepEqual(actual.map(path=>path.edges.length),[8,8,8]);
assert.deepEqual(findPaths(graph,'jackie-woodward','city',{...options,maxDepth:8}),actual);
assert.equal(new Set(actual.map(path=>path.edges.join(','))).size,3);
for (const path of actual) {
  const decoded=decodeState(encodeState('https://example.test/',{view:'network',caseId:'all',mapMode:'full',categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships)),path},'test'),{});
  assert.deepEqual(decoded.requestedPath,path.edges);
}
const capped=limitConnections(graph,8,['city']);
assert.equal(capped.edges.length,8);
assert.ok(capped.edges.every(e=>e.source==='city'||e.target==='city'));
assert.ok(capped.nodes.every(n=>capped.edges.some(e=>e.source===n.id||e.target===n.id)));
assert.equal(limitConnections(graph,1,['city'],['ls-abstention']).edges[0].id,'ls-abstention');
assert.equal(limitConnections(parallel,6,['0']).edges.length,6);
assert.equal(limitConnections(parallel,2,['0'],[],true).nodes,parallel.nodes);
assert.equal(limitConnections(graph,'all'),graph);
assert.equal(limitConnections(graph,edges.length),graph);
for (const size of [1,2,7,8,22,99,237,graph.edges.length-1]) {
  const chosen=limitConnections(graph,size,['jackie-woodward']);
  assert.equal(chosen.edges.length,size);
  assert.ok(chosen.nodes.some(node=>node.id==='jackie-woodward'));
  assert.ok(chosen.edges.every(e=>edges.includes(e)));
  const increased=limitConnections(graph,size+1,['jackie-woodward']);
  assert.ok(chosen.edges.every(e=>increased.edges.includes(e)));
}
assert.equal(JSON.stringify(graph),before);
const state={view:'network',caseId:'all',mapMode:'full',history:true,categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships)),connectionDistance:8,linkLimit:24,canvasMode:'steps'};
const restored=decodeState(encodeState('https://example.test/',state,'test'),state);
assert.deepEqual([restored.connectionDistance,restored.linkLimit,restored.canvasMode],[8,24,'steps']);
const ids=new Set(nodes.map(n=>n.id));
const view={query:'?view=network',positions:[],camera:{x:0,y:0,z:1},pathFinder:{from:'A',to:'B',directed:false,submitted:true}};
for(const value of [1,8,16,'all'])assert.equal(validateView({...view,pathFinder:{...view.pathFinder,maxDepth:value}},ids).pathFinder.maxDepth,value);
assert.deepEqual(validateView(view,ids).pathFinder,view.pathFinder);
assert.throws(()=>validateView({...view,pathFinder:{...view.pathFinder,maxDepth:-1}},ids));
const main=await readFile('dist/index.html','utf8');
assert.match(main,/id="canvas-limit-range"[^>]+type="range"/);
for(const id of ['connection-distance','path-depth']){
  const tag=main.split('id="'+id+'"')[1].split('>')[0];
  assert.ok(tag.includes('max="'+allStepPosition+'"'));
}
assert.ok(main.includes('Maximum separations') && stepMaximum>=8);
const template=await readFile('.github/ISSUE_TEMPLATE/story-contribution.yml','utf8');
for(const token of ['id: story','Research lead','Correction','Public document','public'])assert.ok(template.includes(token));
for(const story of investigations){
  const html=await readFile('dist/'+story.href.slice(2),'utf8');
  assert.equal(html.split('Contribute to this story').length,2,story.id);
  const snippet=html.slice(html.indexOf('<!-- story contribution -->'),html.indexOf('<footer'));
  const url=new URL(snippet.match(/href="([^"]+)"/)[1].replaceAll('&amp;','&'));
  assert.equal(url.origin+url.pathname,repositoryURL+'/issues/new');
  assert.equal(url.searchParams.get('template'),'story-contribution.yml');
  assert.equal(url.searchParams.get('title'),'[Story] '+story.title);
  assert.ok(url.searchParams.get('story').endsWith(story.href.slice(1)));
  assert.ok(snippet.includes('public GitHub form')&&snippet.includes('noopener noreferrer'));
}
console.log('PASS map limits: long, dense, parallel and directed routes, filters, visible links, saved controls and '+investigations.length+' contribution links.');
