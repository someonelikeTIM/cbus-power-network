import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {datasetFor, release, validateDataset} from '../dist/contract.js';
import {nodes, edges, sources} from '../dist/data.js';
import {moneyKinds} from '../dist/timeline.js';
import {investigationRelease} from '../dist/investigation-records.js';
import {searchDesk} from '../dist/desk-search.js';
import {parseCSV} from './csv.mjs';

const directory='dist/downloads/'+release.releaseId+'/';
const read=path=>readFile(path,'utf8');
const data=datasetFor();
const entities=new Map(nodes.map(n=>[n.id,n]));
const records=new Map(edges.map(e=>[e.id,e]));
const evidence=new Map(data.sources.map(s=>[s.id,s]));
const pages=new Map(await Promise.all(['hartman-farm','lordstown-contracts','lordstown','flock-emergency','columbus-after-flock'].map(async id=>
  [id,await read('dist/investigations/'+id+'.html')])));
const points=[
  ['flock-invoice-credit','columbus-after-flock','INV-105400'],
  ['flock-grant-receipt','columbus-after-flock','ALE195086'],
  ['flock-speaker-record','flock-emergency','26-1693'],
  ['hartman-water-records','hartman-farm','26-1700'],
  ['columbus-peak-records','hartman-farm','peak demand'],
  ['columbus-rate-records','hartman-farm','26-1699'],
  ['ls-woodward-campaign','lordstown-contracts','Woodward campaign'],
  ['ls-woodward-in-kind','lordstown-contracts','in-kind contributions'],
  ['ls-dec28-exits','lordstown','CIMU3359407']
];
for(const [id,story,term] of points){
  const edge=records.get(id);
  assert.equal(edge.reportId,story);
  assert.ok(pages.get(story).includes('record=relationship:'+id+'"'),id+' needs a story link');
  assert.ok(data.events.some(e=>e.edgeIds.includes(id)));
  assert.ok(searchDesk({nodes,edges},sources,entities,term).some(r=>r.id===id&&r.kind==='edge'),term);
  for(const {sourceId,locator} of edge.evidenceEntries){
    const source=evidence.get(sourceId);
    assert.ok(source.contentCheck.verified&&locator);
    const url=new URL(source.url);
    if(url.hostname==='cbuspower.org'){
      assert.equal(url.pathname,'/investigations/'+story+'.html');
      assert.ok(url.hash&&pages.get(story).includes('id="'+url.hash.slice(1)+'"'),source.id);
    }
  }
  const minus=new Set(evidence.keys());
  minus.delete(edge.sourceIds[0]);
  assert.ok(!investigationRelease(minus,[...entities.keys()]).edges.some(r=>r.id===id));
}
const lease=JSON.parse(await read(directory+'packet-flock-records.json'));
validateDataset(lease);
const line=id=>lease.relationships.find(r=>r.id===id);
const credit=line('flock-invoice-credit');
const receipt=line('flock-grant-receipt');
const paid=line('city-appy141972452').amount+line('city-appy142077686').amount;
assert.equal(credit.target,'columbus-3181-2024');
assert.equal(credit.amount,92063);
assert.equal(moneyKinds[credit.timeline.moneyKind].group,'other');
assert.equal(line('e179').amount-credit.amount,paid);
assert.equal(receipt.amount,114000);
assert.equal(receipt.target,'city');
assert.equal(receipt.timeline.moneyKind,'receipt');
assert.equal(paid-receipt.amount,21937);
assert.ok(line('flock-speaker-record').evidence.includes('Bike Plus Plan'));
assert.ok(pages.get('flock-emergency').includes('packet-flock-records.json'));
const items=parseCSV(await read(directory+'woodward-in-kind.csv'));
assert.equal(items.length,9);
assert.ok(items.every(row=>row.contributor==='Jackie Woodward'&&row.form==='31-J-1'));
const totals=[2,3].map(page=>items.filter(r=>Number(r.pdfPage)===page)
  .reduce((n,r)=>n+Math.round(Number(r.inKindValueUSD)*100),0));
assert.deepEqual(totals,[390399,170687]);
const goods=records.get('ls-woodward-in-kind');
assert.equal(records.get('ls-woodward-campaign').timeline.lane,'campaign');
assert.equal(goods.amount*100,totals[0]+totals[1]);
assert.equal(goods.timeline.moneyKind,'in-kind');
assert.equal(moneyKinds[goods.timeline.moneyKind].group,'other');
assert.equal(goods.target,'woodward-committee');
assert.equal(goods.source,'jackie-woodward');
assert.deepEqual(goods.issues,[]);
assert.equal(items[0].date,goods.timeline.date.start);
assert.equal(items.at(-1).date,goods.timeline.date.end);
const water=JSON.parse(await read(directory+'packet-hartman-farm.json'));
validateDataset(water);
assert.ok(water.relationships.some(e=>e.id==='hartman-water-records'));
const peaks=parseCSV(await read(directory+'columbus-water-peaks.csv'));
assert.deepEqual(peaks.map(r=>[r.maximumDailyPumpageDate,r.maximumDailyMillionGallons,r.maximumSystemRateDate,r.maximumSystemRateMillionGallonsPerDay]),[
  ['2025-09-18','186.69','2025-09-17','222.48'],
  ['2026-07-01','197.36','2026-09-02','236.54']
]);
for(const r of peaks){
  assert.ok(!r.customer&&r.system==='Columbus');
  for(const field of [r.maximumDailyPumpageDate,r.maximumDailyMillionGallons,r.maximumSystemRateDate,r.maximumSystemRateMillionGallonsPerDay])assert.ok(pages.get('hartman-farm').includes(field));
}
assert.ok(records.get('hartman-water-records').amount==null);
assert.equal(records.get('columbus-peak-records').target,'columbus-water-peaks');
for(const path of ['columbus-water-peaks.csv','woodward-in-kind.csv','lordstown-gate-events.csv','packet-hartman-farm.json','packet-lordstown-contracts.json']){
  assert.ok([...pages.values()].some(s=>s.includes('../'+directory.slice(5)+path)));
}
console.log('PASS records: Flock credit, receipts and participation, water peak dates, noncash contribution totals, citations, article links and map searches.');
