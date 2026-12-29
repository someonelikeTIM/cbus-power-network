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
import {lordstownShipments as bills,longBeachGateEvents} from '../dist/lordstown-shipments.js';
import {contractEntities,contractConnections} from '../dist/lordstown-contracts.js';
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
for (const id of ['ls-funding-question','ls-authority-question','ls-written-scope','ls-notify-party','ls-logistics-question','ls-planned-trucking','ls-fsgt','ls-szqi']) {
  const record=byEdge.get(id);
  assert.deepEqual(record.issues,[],id);
  assert.ok(record.evidenceEntries.some(entry=>entry.role==='support'));
  if (id!=='ls-written-scope'&&id!=='ls-logistics-question') assert.ok(html.includes('record=relationship:'+id),id);
}
assert.equal(byEdge.get('ls-funding-question').target,'lordstown-water');
assert.equal(byEdge.get('ls-authority-question').target,'phil-mcauley');
assert.equal(byEdge.get('ls-planned-trucking').timeline.date.start,'2026-09-21');
assert.equal(byEdge.get('ls-planned-trucking').status,'acknowledged');
assert.equal(byEdge.get('ls-notify-party').target,'great-way-trading');
assert.equal(byEdge.get('ls-long-beach').timeline.date.start,'2026-12-16');
assert.equal(byEdge.get('ls-discharge').timeline.date.start,'2026-12-22');
assert.equal(byEdge.get('ls-discharge').target,'its-long-beach');
assert.equal(byEdge.get('ls-terminal').target,'long-beach-port');
assert.match(byEdge.get('ls-terminal').evidence,/Y309/);
assert.ok(byEdge.get('ls-discharge').sourceIds.includes('ls-one12')&&byEdge.get('ls-discharge').sourceIds.includes('ls-one10'));
assert.ok(!investigationRelease(new Set([...checked].filter(id=>id!=='ls-its')),[]).edges.some(e=>e.id==='ls-discharge'));
assert.ok(html.includes('CIMU3359407')&&html.includes('CIMU3359710')&&html.includes('Y309')&&html.includes('Map the unloading'));
assert.ok(byEdge.get('ls-funding-question').evidenceEntries.filter(e=>e.role==='support').every(e=>e.sourceId==='ls-pilot'));
assert.ok(byEdge.get('ls-planned-trucking').context.includes('no December bill'));
for(const id of ['fsgt','szqi','notify']){
  const available=new Set(checked);
  available.delete('ls-'+id);
  const partial=investigationRelease(available,[]);
  assert.ok(!partial.edges.some(e=>e.id==='ls-'+(id==='notify'?'notify-party':id)));
}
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
assert.equal(lordstownLeads.filter(l=>l.note.startsWith('Records requested')).length,7);
assert.equal(new Set(lordstownLeads.map(l=>l.id)).size,7);
assert.deepEqual([...html.matchAll(/<dt>([1-7])\. /g)].map(m=>Number(m[1])),[1,2,3,4,5,6,7]);
assert.ok(html.includes('Seven requests')&&html.includes('$150 deposit')&&html.includes('The Planning Commission reported'));
assert.ok(!html.includes('We have no agency determinations'));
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
assert.equal(sum(bills,b=>b.unloadedContainers||0),22);
assert.equal(sum(bills,b=>b.gateExitsDec23||0),12);
assert.equal(sum(bills,b=>b.sameMinuteReturnsDec23||0),12);
assert.equal(sum(bills,b=>b.gateExitsDec28||0),4);
assert.equal(sum(bills,b=>b.sameMinuteReturnsDec28||0),4);
assert.equal(sum(bills,b=>b.lastReportedUnloadingOnly||0),6);
const entries=parseCSV(await load(directory+'lordstown-gate-events.csv'));
assert.deepEqual(entries,longBeachGateEvents);
assert.equal(new Set(entries.map(e=>e.container)).size,16);
assert.equal(entries.length,16);
const previous=parseCSV(await load('dist/downloads/2026-12-24-lordstown-shipments/lordstown-gate-events.csv'));
assert.deepEqual(entries.filter(e=>e.date==='2026-12-23'),previous);
assert.deepEqual(entries.filter(e=>e.date==='2026-12-28').map(e=>[e.container,e.gateOutTime]),[
  ['CIMU3359460','18:24'],['CIMU3359407','18:53'],['CIMU3359412','19:03'],['CIMU3359304','19:52']
]);
for(const b of bills){
  const rows=entries.filter(r=>r.masterBill===b.masterBill);
  if(b.code!=='CIMU'){
    assert.equal(rows.length,0);
    assert.equal(b.gateExitsDec23,null);
    assert.equal(b.gateExitsDec28,null);
    assert.equal(b.pairedEvents,null);
    continue;
  }
  assert.equal(rows.filter(r=>r.date==='2026-12-23').length,b.containers===10?4:8);
  assert.equal(rows.filter(r=>r.date==='2026-12-28').length,2);
  assert.equal(rows.length,b.pairedEvents);
  assert.equal(rows.length,b.gateExitsDec23+b.gateExitsDec28);
  assert.equal(rows.length,b.sameMinuteReturnsDec23+b.sameMinuteReturnsDec28);
  assert.equal(rows.length+b.lastReportedUnloadingOnly,b.unloadedContainers);
  assert.ok(rows.every(r=>b.sourceIds.includes(r.sourceId)));
}
for (const item of entries) {
  assert.ok(['2026-12-23','2026-12-28'].includes(item.date));
  assert.equal(item.gateStatus,'Actual');
  assert.equal(item.returnStatus,'Actual');
  assert.equal(item.emptyReturnTime,item.gateOutTime);
  assert.equal(item.ohioReceipt,'Unverified');
  const snippet=html.split('data-container="'+item.container+'"')[1].split('</tr>')[0];
  assert.ok(snippet.includes('datetime="'+item.date+'"'));
  assert.ok(snippet.includes('<td>'+item.gateOutTime+'</td><td>'+item.emptyReturnTime+'</td>'));
  assert.ok(snippet.includes('…'+item.masterBill.slice(-4)));
}
assert.equal(byEdge.get('ls-long-beach-exits').timeline.date.start,'2026-12-23');
assert.ok(byEdge.get('ls-long-beach-exits').sourceIds.includes('ls-one-guide'));
assert.ok(!investigationRelease(new Set([...checked].filter(id=>id!=='ls-one-guide')),[]).edges.some(e=>e.id==='ls-long-beach-exits'));
assert.equal(byEdge.get('ls-dec28-exits').timeline.date.start,'2026-12-28');
assert.ok(html.includes('port shuttle')&&html.includes('lordstown-gate-events.csv')&&html.includes('Map the four new exits'));
assert.ok(html.includes('41 recorded exits')&&html.includes('16 of the 22')&&html.includes('16 exact matches'));
assert.ok(bills.filter(b=>b.code==='CIMU').every(b=>b.unloadedContainers===b.containers&&b.unloadedDate==='2026-12-22'&&b.arrival==='2026-12-16'&&b.sourceIds.includes('ls-its')));
assert.ok(bills.filter(b=>b.code!=='CIMU').every(b=>b.unloadedDate==null&&b.unloadedContainers==null));
assert.equal(sum(bills,b=>b.fullExitsDec14||0),3);
assert.equal(sum(bills,b=>b.fullExitsDec15||0),22);
assert.ok(bills.every(b=>b.ohioReceipt==='Unverified'&&b.sourceIds.every(id=>checked.has(id))));
assert.ok(bills.filter(b=>!b.masterBill).every(b=>!b.containers&&!b.code&&!b.portOrTerminal));
assert.equal(bills.filter(b=>b.houseCarrierCode==='FSGT'&&b.notifyParty==='Great Way Trading & Transportation, Inc.'&&b.serviceType==='Pier to Pier'&&b.sourceIds.includes('ls-fsgt')).length,3);
assert.equal(bills.filter(b=>b.houseCarrierCode==='SZQI'&&b.notifyParty===b.consignee&&b.serviceType==='Container Yard'&&b.sourceIds.includes('ls-szqi')).length,2);
assert.ok(bills.filter(b=>!b.masterBill).every(b=>!b.houseCarrierCode&&!b.carrierDirectoryMatch&&!b.serviceType&&!b.notifyParty));
assert.ok(matched.every(b=>b.sailing<'2026-12-01'&&b.sailing<b.arrival));
const saved=parseCSV(await load(directory+'lordstown-shipments.csv'));
assert.equal(saved.length,bills.length);
const articleRows=Array.from(html.matchAll(/<tr data-bill="([^"]+)">(.+?)<\/tr>/g));
assert.deepEqual(articleRows.map(m=>m[1]),bills.map(b=>b.bill));
for(const [i,b] of bills.entries()){
  assert.equal(saved[i].bill,b.bill);
  assert.equal(Number(saved[i].listedKg),b.listedKg);
  assert.equal(saved[i].unloadedDate,b.unloadedDate||'');
  assert.equal(Number(saved[i].unloadedContainers),b.unloadedContainers||0);
  for (const key of ['gateExitsDec23','sameMinuteReturnsDec23','gateExitsDec28','sameMinuteReturnsDec28','pairedEvents','lastReportedUnloadingOnly']) assert.equal(Number(saved[i][key]),b[key]||0);
  for(const field of ['houseCarrierCode','carrierDirectoryMatch','serviceType','notifyParty'])assert.equal(saved[i][field],b[field]||'');
  assert.deepEqual(JSON.parse(saved[i].sourceIds),b.sourceIds);
  for(const text of [b.description, b.listedKg.toLocaleString('en-US')+' kg',b.masterBill||'Unverified','Dec '+b.arrival.slice(-2)])assert.ok(articleRows[i][2].includes(text),b.bill+' '+text);
}
const packet=JSON.parse(await load(directory+'packet-lordstown.json'));
validateDataset(packet);
assert.ok(packet.relationships.some(e=>e.id==='ls-freight'));
assert.ok(packet.relationships.some(e=>e.id==='ls-long-beach-exits'));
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
const follow=investigations.find(item=>item.id==='lordstown-contracts');
const followHTML=await load('dist/'+follow.href.slice(2));
for (const page of [html,followHTML]){
  // Reject inbox links, email domains and internal investigation IDs across all offices.
  assert.doesNotMatch(page,/(?:\b(?:mail|webmail)\.|@)[a-z0-9.-]+\.[a-z]{2,}\b/i);
  assert.doesNotMatch(page,/\b[A-Z]{3,}-0\d+\b/);
  assert.doesNotMatch(page,/No answer was in hand/);
}
assert.ok(followHTML.includes('no records answering')&&followHTML.includes('clerk’s own records'));
const workOrders=JSON.parse(await load(directory+'packet-lordstown-contracts.json'));
validateDataset(workOrders);
assert.equal(workOrders.selection.kind,'investigation');
assert.equal(workOrders.thirdPartyDocumentsIncluded,false);
assert.equal(workOrders.selection.id,follow.id);
const related=new Set([...follow.records,...workOrders.selection.related]);
assert.deepEqual(new Set(workOrders.relationships.map(e=>e.id)),related);
assert.equal(follow.records.length,contractConnections.length);
assert.ok(followHTML.includes(follow.title)&&followHTML.includes('packet-lordstown-contracts.json'));
assert.ok(html.includes('href="./lordstown-contracts.html"')&&followHTML.includes('href="./lordstown.html"'));
const localNodes=[...lordstownEntities,...contractEntities];
assert.equal(new Set(localNodes.map(n=>n.x+','+n.y)).size,localNodes.length);
for(const n of contractEntities){
  assert.ok(byId.has(n.id)&&workOrders.entities.some(e=>e.id===n.id));
  assert.deepEqual(byId.get(n.id).issues,[]);
}
for(const id of follow.records){
  const edge=byEdge.get(id);
  assert.equal(edge.reportId,follow.id);
  assert.deepEqual(edge.issues,[],id);
  assert.ok(edge.evidenceEntries.some(e=>e.role==='support'));
  assert.ok(edge.evidenceEntries.every(e=>e.locator&&checked.has(e.sourceId)));
  assert.ok(topic.edges.some(e=>e.id===id));
}
for(const [id,num,kind] of [['review-price',65000,'authorization'],['water-estimate',215766,'commitment'],['street-light',14350,'authorization'],['signal-limit',600000,'conditional']]){
  const e=byEdge.get('ls-'+id);
  assert.deepEqual([e.amount,e.timeline.moneyKind],[num,kind]);
  assert.ok(followHTML.includes('$'+num.toLocaleString('en-US')));
}
for(const id of ['ls-review-motions','ls-review-signed','ls-support-call','ls-water-offer','ls-march-call']) assert.equal(byEdge.get(id).amount,undefined,id);
const orderDate=byEdge.get('ls-review-signed').timeline.date.start;
const voteDate=byEdge.get('ls-abstention').timeline.date.start;
assert.equal((Date.parse(voteDate)-Date.parse(orderDate))/86400000,56);
assert.equal(byEdge.get('ls-review-signed').target,'foxconn-review-order');
assert.equal(byEdge.get('ls-march-call').target,'shane-brown-foxconn');
assert.equal(byEdge.get('ls-signal-limit').source,'hallock-signals');
assert.ok(!investigationRelease(new Set([...checked].filter(id=>id!=='ls-foxconn-packet')),[]).edges.some(e=>e.id==='ls-review-signed'));
for(const [,anchor,id] of followHTML.matchAll(/anchor=([^"&]+)&amp;record=relationship:([^"&]+)/g)){
  assert.ok(related.has(id)&&[byEdge.get(id).source,byEdge.get(id).target].includes(anchor),id);
}
for(const [,a] of followHTML.matchAll(/href="#([^"]+)"/g))assert.ok(followHTML.includes('id="'+a+'"'),a);
for(const phrase of ['2025-7','Jackie Woodward','Main Lite Electric','Shane Brown'])assert.ok(searchDesk({nodes,edges},sources,byId,phrase).slice(0,4).some(r=>r.id===follow.id&&r.kind==='investigation'),phrase);
console.log('PASS Lordstown: source gating, vote, costs, carrier totals, both investigations, downloads, search and attribution scope.');
