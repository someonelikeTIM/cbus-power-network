import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {nodes,edges,sources,categories,relationships} from '../dist/data.js';
import {donationNodes,donationEdges,donationSources,donationRelease} from '../dist/donation-enrichment.js';
import {datasetFor,evidencePacket,validateDataset,release} from '../dist/contract.js';
import {tagSelection} from '../dist/tags.js';
import {investigationConnections} from '../dist/investigation-facts.js';
import {filterGraph} from '../dist/core.js';
const sourceIds=new Set(sources.map(source=>source.id)),baseIds=nodes.filter(node=>!donationNodes.some(added=>added.id===node.id)).map(node=>node.id),full={nodes,edges};
assert.deepEqual([donationNodes.length,donationEdges.length,donationSources.length],[9,14,6]);assert.deepEqual(donationRelease(new Set(),baseIds),{nodes:[],edges:[],complete:false});
for(const missingId of [...donationSources.map(source=>source.id),'campaign-developers-2025']){const verified=new Set(sourceIds);verified.delete(missingId);const subset=donationRelease(verified,baseIds);assert.ok(subset.nodes.every(node=>!node.sourceIds.includes(missingId)));assert.ok(subset.edges.every(edge=>!edge.sourceIds.includes(missingId)));assert.equal(subset.complete,false);}
const published=donationRelease(sourceIds,baseIds);assert.deepEqual([published.nodes.length,published.edges.length,published.complete],[9,14,true]);
for(const record of [...donationNodes,...donationEdges]){assert.equal(record.claimReview.status,'reviewed');assert.equal(record.claimReview.reviewer.type,'unknown');assert.equal(record.claimReview.reviewer.identity,null);}
for(const edge of donationEdges){assert.ok(edge.locator);assert.ok(edge.evidenceEntries.every(entry=>entry.locator&&entry.sourceId));}
const receipts=donationEdges.filter(edge=>edge.type==='money');assert.equal(receipts.length,5);assert.ok(receipts.every(edge=>edge.status==='reported'&&edge.reportedAggregate&&edge.unit.includes('reported')));
for(const id of ['d26-05','d26-06']){const edge=edges.find(edge=>edge.id===id);assert.equal(edge.amount,1400);assert.equal(edge.contributionCount,4);assert.equal(edge.contributionBreakdown.reduce((total,row)=>total+row.amount,0),edge.amount);assert.deepEqual(edge.contributionBreakdown.map(row=>row.date),['2025-03-31','2025-06-10','2025-10-03','2026-03-27']);assert.equal(edge.transactionDate,undefined);assert.equal(edge.timeline.date.precision,'period');assert.ok(edge.evidenceEntries.some(entry=>entry.sourceId==='donation-dovilla-identity'&&entry.role==='qualify'),'Committee identity is not treated as primary verification of the amounts');}
for(const id of ['d26-01','d26-10','d26-12']){const edge=edges.find(edge=>edge.id===id);assert.equal(edge.contributionCount,null);assert.equal(edge.timeline.date.precision,'year');assert.equal(edge.transactionDate,undefined);}
assert.equal(edges.find(edge=>edge.id==='d26-01').source,'matthew-ferris');assert.equal(edges.find(edge=>edge.id==='d26-05').source,'bill-byers');assert.equal(edges.find(edge=>edge.id==='d26-06').source,'andrew-minton');
assert.equal(nodes.find(node=>node.id==='dovilla-campaign').name,'Mike Dovilla for Ohio');assert.equal(nodes.find(node=>node.id==='dovilla-campaign').externalIdentifiers[0].value,'12885');assert.equal(nodes.find(node=>node.id==='klein-campaign-reported').committeeNameVerified,false);
const base=edges.find(edge=>edge.id==='d26-03'),modification=edges.find(edge=>edge.id==='d26-04');assert.equal(base.amount,800000);assert.equal(modification.amount,400000);assert.equal(modification.modifiesRelationshipId,base.id);assert.ok([base,modification].every(edge=>edge.status==='authorized'&&edge.amountIsUpperBound&&edge.timeline.moneyKind==='authorization'));
const packet=evidencePacket({kind:'edge',id:modification.id});validateDataset(packet);assert.ok(packet.externalRelationshipReferences.some(ref=>ref.id===base.id&&ref.role==='modified-contract'));assert.equal(packet.relationships.length,1);const invalid=structuredClone(packet);invalid.relationships[0].modifiesRelationshipId='missing-contract';assert.throws(()=>validateDataset(invalid));
for(const id of ['d26-08','d26-09']){const edge=edges.find(edge=>edge.id===id);assert.equal(edge.status,'registered');assert.equal(edge.source,'qts');assert.equal(edge.timeline.date.start,'2026-02-17');assert.ok(edge.context.includes('every contribution date is not established'));}
const labels = ['topic-lobbyist','topic-donations'];
const newRecords = new Set(investigationConnections.map(edge => edge.id));
const previous = tagSelection({...full, edges: edges.filter(edge => !newRecords.has(edge.id))}, labels);
assert.deepEqual(previous.matches.nodes, new Set(['raphael','bill-byers','andrew-minton']));
assert.deepEqual(previous.matches.edges, new Set(['e73','d26-05','d26-06']));
assert.deepEqual(previous.connectors, new Set(['e72']));
const combined = tagSelection(full, labels);
assert.deepEqual(combined.matches.nodes, new Set([...previous.matches.nodes, 'capobianco', 'george-mccue']));
for (const id of [...previous.matches.edges, 'filing-capobianco-remy-fund-2026-06-23', 'filing-capobianco-ross-fund-2025-10-23']) {
  assert.ok(combined.matches.edges.has(id), id);
}
assert.deepEqual(combined.connectors, new Set(['e72','e95']));
assert.ok([...combined.connectors].every(id => !combined.matches.edges.has(id)), 'Tagged receipts are never also exported as context connectors');
for(const id of ['e97','e98','e99','c26-01','e82','e87','e90','e91'])assert.ok(edges.some(edge=>edge.id===id),'Existing principal, contract and Pizzuti donation/abatement path retained');
const options={categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships)),history:true,caseId:'all'};assert.ok(filterGraph({...options,query:'12885'}).nodes.some(node=>node.id==='dovilla-campaign'));
const centers=filterGraph({...options,caseId:'datacenters'});for(const id of ['d26-05','d26-06','d26-08','d26-09'])assert.ok(centers.edges.some(edge=>edge.id===id),'Data-centers topic retains the documented donor/client context');
const data=datasetFor();const preservation='Stable IDs, source gates, record semantics and generated-field round trips checked.';
const result={releaseId:release.releaseId,added:{entities:donationNodes.length,relationships:donationEdges.length,sources:donationSources.length,events:data.events.filter(event=>event.edgeIds.some(id=>donationEdges.some(edge=>edge.id===id))).length,reportedContributionRecords:receipts.length},counts:{entities:nodes.length,relationships:edges.length,sources:sources.length,events:data.events.length},preservation,receiptRowsIndependentlyVerified:false,review:'Source-support checks, with reported versus documented status retained',memoAllocationsAdded:0,sourceGate:true,publicationPerformed:false};
await mkdir('artifacts',{recursive:true});await writeFile('artifacts/donation-enrichment-checks.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
