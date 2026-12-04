import {inheritedRecord} from './record-preservation.mjs';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {cmcFundingSources,cmcFundingNodes,cmcFundingEdges,cmcFundingRelease} from '../dist/cmc-funding.js';
import {nodes,edges,sources} from '../dist/data.js';
import {sourceLiveEvidence} from '../dist/live-sources.js';
import {datasetFor,release} from '../dist/contract.js';
const data=datasetFor(),ids=new Set(sources.map(s=>s.id)),base=nodes.filter(n=>!cmcFundingNodes.some(added=>added.id===n.id)).map(n=>n.id);
assert.deepEqual(cmcFundingRelease(new Set(),base),{nodes:[],edges:[],complete:false});
for(const source of cmcFundingSources){
 const check=sourceLiveEvidence[source.id];assert.equal(check.contentVerified,true);assert.equal(check.originalUrl,source.url);assert.match(check.sha256,/^[a-f0-9]{64}$/);
 const available=new Set(ids);available.delete(source.id);const subset=cmcFundingRelease(available,base);assert.equal(subset.complete,false);assert.ok(subset.edges.every(e=>!e.sourceIds.includes(source.id)));const endpoints=new Set([...base,...subset.nodes.map(n=>n.id)]);assert.ok(subset.edges.every(e=>endpoints.has(e.source)&&endpoints.has(e.target)));
}
const payments=cmcFundingEdges.filter(e=>e.type==='money');assert.equal(payments.length,12);assert.equal(new Set(payments.map(e=>e.id)).size,12);assert.equal(payments.reduce((sum,e)=>sum+e.amount,0),21730);
assert.equal(payments.filter(e=>e.transactionDate.startsWith('2024')).reduce((sum,e)=>sum+e.amount,0),10400);
assert.equal(payments.filter(e=>e.transactionDate.startsWith('2025')).reduce((sum,e)=>sum+e.amount,0),11330);
for(const edge of payments){assert.equal(edge.source,'city');assert.equal(edge.target,'columbus-metropolitan-club');assert.match(edge.evidence,/Payment-type entry/);assert.match(edge.context,/not additional transfers/);assert.match(edge.locator,/Payment_RECID.*voucher/);assert.equal(edge.timeline.date.start,edge.transactionDate);assert.equal(edge.timeline.lane,'civic');assert.equal(edge.amountIsUpperBound,undefined);}
const grant=edges.find(e=>e.id==='cmc-next-grant-2026');assert.equal(grant.status,'authorized');assert.equal(grant.amount,23000);assert.equal(grant.amountIsUpperBound,true);assert.equal(grant.timeline.moneyKind,'authorization');assert.match(grant.context,/payment voucher.*not retrieved/);assert.notEqual(grant.type,'money');
assert.equal(cmcFundingEdges.filter(e=>e.amount).length,13,'Internal transfer and component allocations are not extra grants or payments');
const faq=edges.find(e=>e.id==='cmc-sponsor-preview-process');assert.equal(faq.type,'partnership');assert.equal(faq.amount,undefined);assert.match(faq.context,/candidate agreement|campaign agreement/);
const previous=JSON.parse(await readFile('dist/downloads/2026-12-04-cmc/dataset.json','utf8'));
for(const name of ['entities','relationships','sources','events']){const current=new Map(data[name].map(r=>[r.id,r]));for(const record of previous[name])assert.deepEqual(inheritedRecord(current.get(record.id),record),record,`Preserve published ${name}/${record.id}`);}
await mkdir('artifacts/cmc-followup-2026-12-04',{recursive:true});
const result={release:release.releaseId,paymentEntries:12,reportedPayments:21730,grantCeiling:23000,paymentAndAuthorizationSeparated:true,earlierPublishedRecordsPreserved:true};
await writeFile('artifacts/cmc-followup-2026-12-04/funding-checks.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
