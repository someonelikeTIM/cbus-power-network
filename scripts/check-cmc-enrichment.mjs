import {inheritedRecord} from './record-preservation.mjs';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {nodes,edges,sources,categories,relationships,meta} from '../dist/data.js';
import {cmcNodes,cmcEdges,cmcSources,cmcLeads,cmcRelease} from '../dist/cmc-enrichment.js';
import {sourceLiveEvidence} from '../dist/live-sources.js';
import {datasetFor,release,evidencePacket} from '../dist/contract.js';
import {filterGraph,matches,shortestPath} from '../dist/core.js';
import {connectionGroups} from '../dist/canvas-layout.js';
import {cmcFundingEdges} from '../dist/cmc-funding.js';

const data=datasetFor(),sourceIds=new Set(sources.map(s=>s.id));
const addedIds=new Set(cmcNodes.map(n=>n.id)),baseIds=nodes.filter(n=>!addedIds.has(n.id)).map(n=>n.id);
const byEdge=new Map(edges.map(e=>[e.id,e]));
assert.deepEqual([cmcNodes.length,cmcEdges.length,cmcSources.length],[153,237,10]);
assert.deepEqual(cmcRelease(new Set(),baseIds),{nodes:[],edges:[],complete:false});
assert.equal(meta.cmcState,'complete');
assert.equal(connectionGroups.flatMap(group=>group.types).filter(type=>type==='sponsorship').length,1,'Sponsorship remains available in filters and the legend');
for(const source of cmcSources){
 const check=sourceLiveEvidence[source.id];
 assert.equal(check.originalUrl,source.url);assert.equal(check.contentVerified,true);
 assert.equal(source.date,null,'An event date is not the page publication date');
 assert.match(check.sha256,/^[a-f0-9]{64}$/);assert.ok(check.contentChecks.length);
 assert.equal(check.missingChecks.length,0);assert.match(check.checkedAt,/^2026-12-0[45]T/);
 const available=new Set(sourceIds);available.delete(source.id);
 const subset=cmcRelease(available,baseIds);
 assert.equal(subset.complete,false);
 assert.ok(subset.nodes.every(n=>!n.sourceIds.includes(source.id)));
 assert.ok(subset.edges.every(e=>!e.sourceIds.includes(source.id)));
 const endpointIds=new Set([...baseIds,...subset.nodes.map(n=>n.id)]);
 assert.ok(subset.edges.every(e=>endpointIds.has(e.source)&&endpointIds.has(e.target)));
}
for(const record of [...cmcNodes,...cmcEdges]){
 assert.equal(record.claimReview.status,'reviewed');assert.equal(record.claimReview.reviewedAt,'2026-12-04');
 assert.equal(record.claimReview.reviewer.identity,null);assert.equal(record.claimReview.reviewer.type,'unknown');
}
assert.equal(cmcEdges.filter(e=>e.id.startsWith('cmc-sponsor-')).length,116);
const board=edges.filter(e=>e.target==='columbus-metropolitan-club'&&e.type==='board');
assert.equal(board.length,14);assert.equal(board.filter(e=>e.source==='doug-buchanan').length,1);
assert.match(byEdge.get('m42').label,/chair listed December 2026/);
assert.ok(byEdge.get('m42').sourceIds.includes('media-business-first'));
assert.ok(byEdge.get('m42').sourceIds.includes('cmc-board-2026'));
assert.ok(byEdge.get('cmc-board-todd-bailey').label.startsWith('Governance Committee Chair'));
assert.ok(byEdge.get('cmc-board-matt-barnes').label.startsWith('Secretary'));
assert.ok(byEdge.get('cmc-board-jordan-davis').label.startsWith('Vice Chair'));
assert.ok(nodes.some(n=>n.id==='doug-buchanan-jr'));
assert.ok(!edges.some(e=>new Set([e.source,e.target]).size===2&&['doug-buchanan','doug-buchanan-jr'].includes(e.source)&&['doug-buchanan','doug-buchanan-jr'].includes(e.target)));
assert.notEqual(byEdge.get('cmc-sponsor-nationwide').source,byEdge.get('cmc-sponsor-children').source);
assert.notEqual(byEdge.get('cmc-sponsor-aep-ohio-foundation').source,'aep-ohio');
for(const edge of cmcEdges){
 assert.equal(edge.amount,undefined,'Listed tiers, package prices and fund names do not establish payments');
 assert.ok(edge.locator&&edge.evidenceEntries.every(e=>e.locator));
 if(edge.type==='sponsorship')assert.notEqual(edge.type,'endorsement');
 if(edge.target.startsWith('cmc-fund-'))assert.equal(edge.source,'columbus-foundation','A named fund does not establish its payer identity');
}
const campaign=byEdge.get('cmc-event-support-cmc-vivek-forum-2026-vivek-campaign');
assert.equal(campaign.type,'sponsorship');assert.match(campaign.context,/nonpartisan/);assert.match(campaign.context,/Acton/);
for(const edge of cmcEdges.filter(e=>e.target==='cmc-energy-forum-2026')){
 assert.equal(edge.status,'commitment');assert.equal(edge.timeline.date.start,'2026-12-09');
 assert.equal(edge.timeline.date.role,'Scheduled forum date');assert.equal(edge.timeline.moneyKind,'none');
}
for(const event of data.events.filter(e=>e.edgeIds.some(id=>cmcEdges.some(edge=>edge.id===id)))){
 assert.equal(event.lane,'civic');assert.equal(event.amount,null);assert.equal(event.date.precision,'day');assert.equal(event.moneyKind,'none');
}
assert.equal(cmcLeads.length,5);assert.ok(cmcLeads.every(l=>l.status==='open'));
const options={categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships)),history:true};
const graph=filterGraph({...options,caseId:'cmc'});
assert.equal(graph.edges.length,238+cmcFundingEdges.length);assert.ok(graph.nodes.some(n=>n.id==='columbus-metropolitan-club'));
assert.ok(matches(nodes.find(n=>n.id==='columbus-metropolitan-club'),'Columbus Metro Club'));
assert.ok(shortestPath(graph,'anduril','business-first'));
assert.ok(evidencePacket({kind:'node',id:'columbus-metropolitan-club'}).leads.some(l=>l.id==='lead-cmc-financial-baseline'));

// The previous downloadable edition independently protects all inherited assertions.
const previous=JSON.parse(await readFile('dist/downloads/2026-12-01-county-finance/dataset.json','utf8'));
for(const [table,changed] of [['entities',new Set(['columbus-metropolitan-club'])],['relationships',new Set(['m42'])],['sources',new Set()]]){
 const current=new Map(data[table].map(r=>[r.id,r]));
 for(const record of previous[table])if(!changed.has(record.id))assert.deepEqual(inheritedRecord(current.get(record.id),record),record,`Unintended inherited change: ${table}/${record.id}`);
}
const result={releaseId:release.releaseId,added:{entities:cmcNodes.length,relationships:cmcEdges.length,sources:cmcSources.length},counts:Object.fromEntries(['entities','relationships','sources','events','leads'].map(k=>[k,data[k].length])),sponsors:116,trustees:14,staff:5,legacyFunds:15,sampledForums:4,priorRecordsPreserved:true,sourceGates:true,amountAndDateQualifications:true,publicationPerformed:false};
await mkdir('artifacts/cmc-2026-12-04',{recursive:true});
await writeFile('artifacts/cmc-2026-12-04/checks-result.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));
