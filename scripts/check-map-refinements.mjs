import assert from 'node:assert/strict';
import {nodes,edges,categories,relationships} from '../dist/data.js';
import {filterGraph} from '../dist/core.js';
import {normalizeIssues} from '../dist/record-issues.js';
import {datasetFor,evidencePacket} from '../dist/contract.js';
import {encodeState,decodeState} from '../dist/routing.js';
import {wheelZoomFactor,visibilityAnchor,bucketLayout} from '../dist/map-actions.js';
import {appendWalk} from '../dist/desktop-network.js';
import {validateView} from '../dist/saved-views.js';

const defaults={view:'network',caseId:'all',categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships)),tags:new Set(),history:true};
const baseline=filterGraph(defaults);
assert.equal(visibilityAnchor(baseline,['unavailable','city']),'city','Overview visibility can choose an existing starting entity without requiring a record selection');
assert.equal(visibilityAnchor({nodes:[],edges:[]},['city']),'');
const clustered=bucketLayout(baseline,{width:1800});
assert.equal(clustered.positions.size,nodes.length,'Round grouping retains the full filtered network');
for(const group of clustered.buckets){
  for(const node of group.nodes){const point=clustered.positions.get(node.id);assert.ok(Math.hypot(point.x-group.cx,point.y-group.cy)<group.radius);}
  for(const other of clustered.buckets)if(other!==group)assert.ok(Math.hypot(group.cx-other.cx,group.cy-other.cy)>=group.radius+other.radius);
}
assert.equal(Object.keys(relationships).length,22);
const oldTypes=Object.keys(relationships).filter(id=>!['scandal-corruption','conflict-of-interest'].includes(id));
assert.equal(decodeState('https://example.test/?relationships='+oldTypes.join(','),defaults).relationships.size,22,'Old all-types views include the newly classified records');
const explicitlyExcluded={...defaults,relationships:new Set(oldTypes),mapMode:'full'};
assert.deepEqual(decodeState(encodeState('https://example.test/',explicitlyExcluded,'local'),defaults).relationships,explicitlyExcluded.relationships,'Current explicit exclusions survive reload');
for(const floating of [false,true])for(const collapsed of [false,true])for(const side of ['left','right']){
  const desk={active:'record',section:'connections',floating,collapsed,side,width:360,height:500,left:18,top:14};
  assert.deepEqual(validateView({query:'?map=full',positions:[],camera:{x:0,y:0,z:1},desk},new Set(nodes.map(node=>node.id))).desk,desk);
}
assert.deepEqual(normalizeIssues(['__proto__','unknown','scandal-corruption','scandal-corruption']),['scandal-corruption']);
for(const code of ['scandal-corruption','conflict-of-interest']){
  const graph=filterGraph({...defaults,relationships:new Set([code])});
  assert.ok(graph.edges.length>0&&graph.edges.length<baseline.edges.length);
  const ids=new Set(graph.nodes.map(node=>node.id));
  assert.ok(graph.edges.every(edge=>ids.has(edge.source)&&ids.has(edge.target)));
  assert.ok(graph.edges.every(edge=>edge.type===code));
  const state={...defaults,relationships:new Set([code]),mapMode:'full'};
  assert.deepEqual(decodeState(encodeState('https://example.test/',state,'local'),defaults).relationships,state.relationships);
  assert.equal(filterGraph({...defaults,connectionMode:code}).edges.length,graph.edges.length);
}
assert.ok(edges.filter(edge=>edge.originalType).every(edge=>edge.issues.includes(edge.type)&&relationships[edge.originalType]));
assert.ok(!nodes.find(node=>node.id==='city').issues.length,'A counterparty must not inherit a corruption classification');
assert.equal(edges.find(edge=>edge.id==='e62').status,'allegation');
assert.equal(edges.find(edge=>edge.id==='j10').status,'audit');
assert.equal(edges.find(edge=>edge.id==='rf26-13').status,'conviction');
const packet=evidencePacket({kind:'node',id:'householder'}),sourceIds=new Set(packet.sources.map(source=>source.id));
assert.ok(packet.entities.find(node=>node.id==='householder').issues.includes('scandal-corruption'));
for(const node of packet.entities)assert.ok(node.issueSourceIds.every(id=>sourceIds.has(id)));
const full=datasetFor();
assert.ok(full.entities.every(node=>Array.isArray(node.issues))&&full.relationships.every(edge=>Array.isArray(edge.issues)));
assert.ok(full.entities.filter(node=>node.issues.length).every(node=>node.issueRelationshipIds.length&&node.issueSourceIds.length));
for(const delta of [-30,-10,10,30]){
  assert.ok(Math.abs(Math.log(wheelZoomFactor(delta))/Math.log(wheelZoomFactor(delta,0,true))-10)<1e-8);
  assert.equal(wheelZoomFactor(delta,0,true),Math.exp(-delta*.0015),'Preserve phone wheel response');
}
assert.equal(wheelZoomFactor(1,1),wheelZoomFactor(16,0));
assert.equal(wheelZoomFactor(-1,1),wheelZoomFactor(-16,0));
assert.equal(wheelZoomFactor(0),1);
const walk=[{id:'a',via:''},{id:'b',via:'ab'},{id:'c',via:'bc'}];
assert.deepEqual(appendWalk(walk,'b'),walk.slice(0,2),'Reopening a previous entity resumes rather than logs another interaction');
assert.deepEqual(walk,[{id:'a',via:''},{id:'b',via:'ab'},{id:'c',via:'bc'}],'Trail history snapshots remain immutable');
console.log('PASS map refinements: actual connection types and filters, export provenance, URL round trips, desktop wheel gain, unchanged phone response and meaningful trail resumes.');
