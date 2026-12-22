import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nodes, edges, sources, categories, relationships} from '../dist/data.js';
import {datasetFor, release, validateDataset} from '../dist/contract.js';
import {filterGraph} from '../dist/core.js';
import {searchDesk} from '../dist/desk-search.js';
import {investigationRelease} from '../dist/investigation-records.js';
import {investigations} from '../dist/investigations.js';
import {lordstownDocuments} from '../dist/lordstown-sources.js';
import {lordstownConnections, lordstownEntities, lordstownLeads} from '../dist/lordstown.js';
import {lordstownShipments as bills} from '../dist/lordstown-shipments.js';
import {parseCSV} from './csv.mjs';
import {reviewStargateName} from './stargate-evidence.mjs';

const directory='dist/downloads/'+release.releaseId+'/';
const load=path=>readFile(path,'utf8');
const dataset=datasetFor();
const story=investigations.find(item=>item.id==='lordstown');
const html=await load('dist/'+story.href.slice(2));
const byId=new Map(nodes.map(node=>[node.id,node]));
const byEdge=new Map(edges.map(edge=>[edge.id,edge]));
const checked=new Set(sources.map(source=>source.id));
assert.equal(new Set(story.records).size,lordstownConnections.length);
assert.ok(lordstownDocuments.every(s=>checked.has(s.id)&&dataset.sources.some(saved=>saved.id===s.id)));
assert.ok(lordstownEntities.every(n=>byId.has(n.id)&&story.records.some(id=>[byEdge.get(id).source,byEdge.get(id).target].includes(n.id))));
const topic=filterGraph({caseId:'datacenters',history:true,categories:new Set(Object.keys(categories)),relationships:new Set(Object.keys(relationships))});
for(const id of story.records) {
  const edge=byEdge.get(id);
  assert.equal(edge.reportId,'lordstown');
  assert.ok(topic.edges.some(e=>e.id===id));
  assert.deepEqual(edge.sourceIds,edge.evidenceEntries.map(entry=>entry.sourceId));
  assert.ok(edge.evidenceEntries.every(e=>e.locator&&checked.has(e.sourceId)));
  assert.ok(edge.claimReview.reviewedAt>='2026-12-22');
}
const withoutPlan=new Set(checked);
withoutPlan.delete('ls-plan');
const partial=investigationRelease(withoutPlan,[]);
assert.ok(!partial.edges.some(e=>e.id==='ls-abstention'));
assert.ok(!partial.nodes.some(n=>n.id==='jackie-woodward'));
assert.equal(byId.get('jackie-woodward').party,'Democratic');
assert.deepEqual(byEdge.get('ls-abstention').issues,['conflict-of-interest']);
assert.equal(byEdge.get('ls-abstention').status,'acknowledged');
assert.deepEqual(byEdge.get('ls-signature').issues,[]);
assert.ok(lordstownEntities.every(n=>!byId.get(n.id).issues.length));
assert.equal(byEdge.get('ls-water-vote').source,'lordstown-council');
assert.equal(byEdge.get('ls-signature').source,'jackie-woodward');
assert.equal(byEdge.get('ls-skyvault-sale').timeline.date.precision,'month');
for(const [id,value] of [['review-april',31650],['review-october',9800],['fees-2026',195],['fees-2027',300]]) {
  const edge=byEdge.get('ls-'+id);
  assert.equal(edge.amount,value);
  assert.equal(edge.status,'authorized');
  assert.equal(edge.timeline.moneyKind,'authorization');
  if(id.startsWith('fees'))assert.match(edge.unit,/per hour/);
}
assert.equal(lordstownLeads.filter(l=>l.note.startsWith('Records requested')).length,5);
assert.ok(lordstownLeads.every(l=>dataset.leads.some(a=>a.id===l.id&&a.status==='open')));
for(const [,a] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+a+'"'),a);
for(const [,anchor,id] of html.matchAll(/anchor=([^"&]+)&amp;record=relationship:([^"&]+)/g)) {
  assert.ok(byId.has(anchor)&&story.records.includes(id)&&[byEdge.get(id).source,byEdge.get(id).target].includes(anchor),id);
}
for(const keyword of ['SkyVault','Lordstown','Jackie Woodward','CIMU',...bills.map(b=>b.bill)]) {
  const hits=searchDesk({nodes,edges},sources,byId,keyword);
  assert.ok(hits.slice(0,4).some(hit=>hit.id===story.id&&hit.kind==='investigation'),keyword);
}
const sum=(list,fn)=>list.reduce((total,item)=>total+fn(item),0);
assert.equal(new Set(bills.map(b=>b.bill)).size,8);
assert.equal(bills.length,8);
assert.equal(sum(bills,b=>b.listedKg),971200);
assert.equal(bills.filter(b=>b.sourceIds.includes('ls-batteries')&&b.sourceIds.includes('ls-trade')).length,2);
const matched=bills.filter(b=>b.masterBill);
assert.equal(new Set(matched.map(b=>b.masterBill)).size,5);
assert.equal(sum(matched,b=>b.containers),47);
assert.equal(sum(matched.filter(b=>b.code==='FOHU'),b=>b.containers),25);
assert.equal(sum(matched.filter(b=>b.code==='CIMU'),b=>b.containers),22);
assert.equal(sum(bills,b=>b.fullExitsDec14||0),3);
assert.equal(sum(bills,b=>b.fullExitsDec15||0),22);
assert.ok(bills.every(b=>b.ohioReceipt==='Unverified'&&b.sourceIds.every(id=>checked.has(id))));
assert.ok(bills.filter(b=>!b.masterBill).every(b=>!b.containers&&!b.code&&!b.portOrTerminal));
assert.ok(matched.every(b=>b.sailing<'2026-12-01'&&b.sailing<b.arrival));
const saved=parseCSV(await load(directory+'lordstown-shipments.csv'));
assert.equal(saved.length,bills.length);
const articleRows=Array.from(html.matchAll(/<tr data-bill="([^"]+)">(.+?)<\/tr>/g));
assert.deepEqual(articleRows.map(m=>m[1]),bills.map(b=>b.bill));
for(const [i,b] of bills.entries()){
  assert.equal(saved[i].bill,b.bill);
  assert.equal(Number(saved[i].listedKg),b.listedKg);
  assert.deepEqual(JSON.parse(saved[i].sourceIds),b.sourceIds);
  for(const text of [b.description, b.listedKg.toLocaleString('en-US')+' kg',b.masterBill||'Unverified','Dec '+b.arrival.slice(-2)])assert.ok(articleRows[i][2].includes(text),b.bill+' '+text);
}
const packet=JSON.parse(await load(directory+'packet-lordstown.json'));
validateDataset(packet);
assert.ok(packet.relationships.some(e=>e.id==='ls-freight'));
assert.equal(packet.thirdPartyDocumentsIncluded,false);

// Only the public company's name in the sourced context may be marked as evidence.
// A second occurrence, another path or any other sensitive field must stay visible.
const company=byId.get('stargate-operator').name;
const evidencePaths=['dist/lordstown.js','dist/investigations/lordstown.html',...['entities.json','dataset.json','entities.csv'].map(p=>directory+p)];
for(const path of evidencePaths){
  const original=await load(path),exceptions=[];
  const reviewed=reviewStargateName(path,original+'\n'+company+' attribution',exceptions);
  assert.equal(exceptions.length,1,path);
  assert.ok(reviewed.endsWith(company+' attribution'));
  assert.equal(reviewStargateName('other.js',original,[]),original);
  assert.equal(reviewStargateName(path,company,[]),company);
  const changed=original.replaceAll('stargate-operator','another-company').replace('SoftBank and ','Published by ');
  assert.equal(reviewStargateName(path,changed,[]),changed);
}
console.log('PASS Lordstown: source gating, vote, costs, carrier totals, story links, downloads, search and attribution scope.');
