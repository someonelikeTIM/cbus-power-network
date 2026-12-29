import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {investigations} from '../dist/investigations.js';
import {sources,edges} from '../dist/data.js';
import {lordstownShipments,longBeachGateEvents as exits} from '../dist/lordstown-shipments.js';
import {investigationRelease} from '../dist/investigation-records.js';
import {siteHeader,navigationAssets} from './site-navigation.mjs';
import {refreshFigures,freightCounts,pairFigure} from './investigation-figures.mjs';

const load=path=>readFile('dist/'+path,'utf8');
const pages=['index.html','records.html'];
for(const folder of ['docs','guides','investigations']){
  for(const file of await readdir('dist/'+folder))if(file.endsWith('.html'))pages.push(folder+'/'+file);
}
const content=new Map(await Promise.all(pages.map(async file=>[file,await load(file)])));
const section=path=>path==='index.html'?'home':path.startsWith('investigations/')?'investigations':'';
for(const [path,html] of content){
  const root=path.includes('/')?'../':'./';
  const header=siteHeader(root,sources.length,section(path));
  assert.equal(html.split(header).length,2,path+' requires one shared navigation bar');
  assert.equal(html.split(navigationAssets(root)).length,2,path+' requires one set of navigation assets');
  assert.ok(header.includes('href="'+root+'investigations/"'));
  const nav=header.match(/<nav [^>]*>([\s\S]*?)<\/nav>/)[1];
  const labels=[...nav.matchAll(/<(?:button|a) [^>]*>([^<]+)/g)].map(m=>m[1].trim());
  assert.deepEqual(labels,['Home','Investigations','Network map','Links','Entities','Sources'],path);
  assert.equal((nav.match(/aria-current="page"/g)||[]).length,section(path)?1:0,path);
  assert.doesNotMatch(html,/<header class="report-masthead"/);
}
const archive=content.get('investigations/index.html');
assert.equal((archive.match(/class="index-story/g)||[]).length,investigations.length);
for(const story of investigations){
  const path=story.href.slice(2);
  const html=content.get(path);
  assert.equal(archive.split('href="./'+path.split('/').at(-1)+'"').length,2,path);
  assert.match(html,/<div class="story-meta">.*?<\/p><a href="[^"]+">[^<]+<\/a><\/div>/);
  assert.equal(html.split('Contribute to this story').length,2);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,path+' has duplicate targets');
  for(const [,dest] of html.matchAll(/href="((?:\.\/[^"#]+)?#[^"]+)"/g)){
    const [prefix,frag]=dest.split('#');
    const target=prefix?'investigations/'+prefix.slice(2):path;
    assert.ok(content.get(target)?.includes('id="'+frag+'"'),path+' missing '+dest);
  }
  assert.equal(refreshFigures(html,story.id),html,'stale figures in '+path);
}
const article=content.get('investigations/lordstown.html');
const funding=content.get('investigations/lordstown-contracts.html');
for(const [html,name] of [[article,'permit-history'],[funding,'funding-history']]){
  const figure=html.split('id="'+name+'">')[1].split('</figure>')[0];
  assert.ok(figure.includes('class="chronology-tools" hidden')&&figure.includes('class="step-count" aria-live="polite"'));
  const steps=[...figure.matchAll(/<button type="button" id="([^"]+)" data-index="(\d+)"><time datetime="([^"]+)">([^<]+)<\/time><span>([^<]+)<\/span>/g)];
  const panels=[...figure.matchAll(/<li class="milestone" id="([^"]+)">([\s\S]*?)<\/li>/g)];
  assert.ok(steps.length>=7);
  assert.equal(panels.length,steps.length);
  assert.ok(figure.includes('--date-count:'+steps.length+'"'));
  steps.forEach(([,id,idx,date,display,label],i)=>{
    assert.equal(id,name+'-date-'+i);
    assert.equal(idx,String(i));
    assert.ok(!i||steps[i-1][3]<date);
    assert.equal(panels[i][1],name+'-detail-'+i);
    assert.ok(panels[i][2].includes(display+' · '+label));
    assert.match(panels[i][2],/<a href="(?:https:\/\/www\.lordstown\.com\/[^"]+|#permit-update|#mayor-response)">/);
  });
}
assert.ok(article.includes('id="permit-update"')&&article.includes('after reopening in January')&&article.includes('no written ruling'));
assert.match(funding,/2025-09-16T16:00:00-04:00[\s\S]+2025-09-16T18:30:00-04:00/);
const byId=new Map(edges.map(e=>[e.id,e]));
for(const [key,id,date] of [
  ['review-paused','lordstown-plan','2025-08-05'],['awaiting-signatures','foxconn-funding','2025-08-19'],
  ['review-progress','lordstown-plan','2025-09-02'],['grant-discussion','hallock-grant','2025-09-16'],
  ['funding-draft','hallock-connector','2025-10-07'],['grant-decision','hallock-grant','2025-11-03']
]){
  const e=byId.get('ls-'+key);
  assert.equal(e.target,id);
  assert.equal(e.timeline.date.start,date);
  assert.equal(e.amount,undefined);
  assert.deepEqual(e.issues,[]);
}
const vote=byId.get('ls-abstention');
assert.equal(vote.source,'jackie-woodward');
assert.equal(vote.target,'lordstown-plan');
assert.equal(vote.amount,undefined);
assert.equal(vote.timeline.date.start,'2025-09-16');
assert.deepEqual(vote.issues,['conflict-of-interest']);
const response=sources.find(s=>s.id==='ls-mayor-response');
assert.equal(response.url,'https://cbuspower.org/investigations/lordstown-contracts.html#mayor-response');
assert.equal(response.date,'2026-12-24');
assert.ok(vote.sourceIds.includes('ls-plan')&&vote.sourceIds.includes(response.id));
assert.ok(vote.sourceIds.includes('ls-family-guidance'));
for(const html of [article,funding]){
  const note=html.split('id="mayor-response"')[1].split('</aside>')[0];
  assert.ok(note.includes('<p>'+vote.evidence+'</p>'));
  assert.ok(note.includes('not independently verified'));
  assert.doesNotMatch(html,/what interest did Woodward mean|underlying interest remains unknown/i);
}
assert.equal(edges.filter(e=>e.sourceIds.includes(response.id)).length,1);
assert.ok(!investigationRelease(new Set(sources.map(s=>s.id).filter(id=>id!==response.id)),[]).edges.some(e=>e.id===vote.id));
const ownership=article.split('id="ownership">')[1].split('</section>')[0];
assert.match(ownership,/33\.33%[\s\S]+100%[\s\S]+day unknown/);
const onCalendar=ownership.split('<div class="sale-calendar"')[1].split('</div>')[0];
assert.equal(onCalendar.match(/<span>|<b /g).length,30);
const crossings=[...ownership.matchAll(/<time datetime="([^"]+)">Nov /g)].map(row=>row[1]);
assert.deepEqual(crossings,['2026-11-05','2026-11-10','2026-11-21']);
assert.ok(lordstownShipments.filter(b=>b.masterBill).every(b=>crossings.includes(b.sailing)));
const divested=byId.get('ls-skyvault-sale').timeline.date;
assert.equal(divested.precision,'month');
assert.ok(crossings.every(d=>d>=divested.start&&d<=divested.end));
for(const [suffix,day,target] of [
  ['skyvault-third','2026-07-20','skyvault'],['skyvault-full','2026-10-18','skyvault'],
  ['federal-retainer','2026-04-01','capitol-counsel'],['federal-representative','2026-05-16','john-d-raffaelli'],
  ['federal-registrant','2026-05-29','michael-j-lamoureux'],['factory-impairment','2026-11-10','lordstown-site']
]){
  const edge=byId.get('ls-'+suffix);
  assert.equal(edge.target,target);
  assert.equal(edge.timeline.date.start,day);
  assert.equal(edge.amount,undefined);
  assert.equal(edge.timeline.moneyKind,'none');
  assert.deepEqual(edge.issues,[]);
  if(target==='skyvault')assert.equal(edge.historical,true);
}
assert.match(ownership,/¥72\.543 billion/);
assert.ok(!investigationRelease(new Set(sources.map(x=>x.id).filter(id=>id!=='ls-capitol-q3')),[]).edges.some(e=>e.id==='ls-skyvault-full'));
assert.equal(byId.get('ls-grant-decision').source,'lordstown-bpa');
assert.equal(byId.get('ls-funding-draft').source,'jackie-woodward');
assert.equal(byId.get('ls-shipper-owned').target,'skyvault-freight');
assert.ok(!investigationRelease(new Set(sources.map(x=>x.id).filter(id=>id!=='ls-soc')),[]).edges.some(e=>e.id==='ls-shipper-owned'));
for(const row of exits){
  assert.equal(row.equipmentFileTime,row.date+' '+row.gateOutTime);
  assert.equal(row.equipmentSourceId,'ls-soc');
  assert.equal(row.deliveryFIRMS,'Y309');
  assert.equal(row.dischargeFIRMS,'Y309');
  assert.equal(row.onwardProvider,'Not listed');
  assert.equal(row.workOrder,'Not listed');
  const bill=lordstownShipments.find(b=>b.masterBill===row.masterBill);
  assert.equal(Number(row.listedKg)*bill.containers,bill.listedKg);
}
const listed=exits.reduce((sum,e)=>sum+Number(e.listedKg),0);
assert.equal(listed,156760);
assert.equal(exits.filter(e=>e.date==='2026-12-23').reduce((n,e)=>n+Number(e.listedKg),0),118240);
assert.ok(article.includes(listed.toLocaleString('en-US')+' kg'));
// The index only shows the compact figure when the shipment story leads.
// Check its data even on days when another story has the latest update.
const leadCards=[...archive.matchAll(/<a href="([^"]+)" class="index-story lead-story">([\s\S]*?)<\/a>/g)];
assert.equal(leadCards.length,1,'expected one featured investigation');
const [,leadHref,leadContent]=leadCards[0];
const leadsWithShipments=leadHref==='./lordstown.html';
const compactPair=pairFigure(true);
assert.equal(leadContent.includes(compactPair),leadsWithShipments);
assert.equal(archive.split('<figure class="gate-pair').length-1,Number(leadsWithShipments));
for(const html of [article,compactPair]){
  const pair=html.match(/<figure class="gate-pair[^"]*">([\s\S]*?)<\/figure>/)?.[1];
  assert.ok(pair,'missing shipment event figure');
  const example=exits.find(e=>e.container==='CIMU3359710');
  assert.ok(pair.includes(example.container));
  assert.deepEqual([...pair.matchAll(/<time datetime="([^"]+)"/g)].map(m=>m[1]),
    [example.date+'T'+example.gateOutTime,example.date+'T'+example.emptyReturnTime]);
  assert.match(pair,/Gate exit[\s\S]*Empty return/);
}
assert.match(compactPair,/16 of 22/);
assert.match(article,/47 containers on 5 of the 8 bills/);
assert.ok(article.includes('UN3536')&&article.includes('no evidence that cargo went missing'));
assert.equal(article.split('id="shipper-owned"').length,2);
assert.ok(article.indexOf('id="photograph"')<article.indexOf('id="cargo"')&&article.indexOf('id="cargo"')<article.indexOf('id="gate-events"'));
assert.ok(article.includes('CIMU3359710')&&article.includes('class="story-close"'));
for(const html of [article]){
  const marks=[...html.matchAll(/class="unit-marks" aria-hidden="true">([\s\S]*?)<\/div>/g)];
  assert.deepEqual(marks.map(m=>m[1].split('<i></i>').length-1),[freightCounts.east,freightCounts.paired,freightCounts.unloading]);
}
for(const code of ['CIMU','FOHU','GTQU'])assert.ok(article.includes('<code>'+code+'</code>'));
const css=await load('site-navigation.css');
assert.ok(css.includes('position:sticky')&&css.includes('scroll-padding-top:'));
const workspace=await load('workspace.js');
assert.ok(workspace.includes("closest('button[data-view],button[data-home],a.brand')"));
assert.ok(workspace.includes('visibleHeight()-masthead.offsetHeight'));
console.log('PASS reader: '+pages.length+' shared headers, story links, timelines, ownership and grant evidence, events and charts.');
