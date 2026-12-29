import {lordstownShipments as bills, longBeachGateEvents as exits} from '../dist/lordstown-shipments.js';
import {lordstownDocuments} from '../dist/lordstown-sources.js';
import {lordstownConnections} from '../dist/lordstown.js';
import {columbusPeaks,woodwardMaterials} from './records-tables.mjs';

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sum=(list,field)=>list.reduce((n,item)=>n+(item[field]||0),0);
const thousands=n=>n.toLocaleString('en-US');
const sea=bills.filter(r=>r.masterBill);
const ny=sea.filter(r=>r.code==='FOHU');
const ca=sea.filter(r=>r.code==='CIMU');
const unlinked=bills.filter(r=>!r.masterBill);
export const freightCounts={
  total:sum(sea,'containers'),east:sum(ny,'fullExitsDec14')+sum(ny,'fullExitsDec15'),
  paired:exits.length,unloading:sum(ca,'lastReportedUnloadingOnly')
};
const {total,east,paired,unloading}=freightCounts;
if(east+paired+unloading!==total||sum(ca,'containers')!==paired+unloading||
   new Set(exits.map(e=>e.container)).size!==paired)throw Error('Inconsistent Lordstown freight counts');

const groups=[
  ['east',east,'New Jersey','Left full'],
  ['paired',paired,'Long Beach','Paired exit and return'],
  ['unloaded',unloading,'Long Beach','Last shown unloaded']
];
export function unitGrid(){
  return `<div class="unit-rows">${groups.map(([key,n,place,what])=>`
          <div class="unit-row ${key}"><div class="unit-key"><strong>${n}</strong><span>${place} · ${what}</span></div>
          <div class="unit-marks" aria-hidden="true">${'<i></i>'.repeat(n)}</div></div>`).join('')}
        </div>`;
}

const source=(id,pg)=>{
  const entry=lordstownDocuments.find(s=>s.id==='ls-'+id);
  if(!entry) throw Error('Missing source '+id);
  return esc(entry.url+(pg?'#page='+pg:''));
};
const dateLabel=date=>new Date(date+'T12:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const permit=[
  ['2025-09-16','Site plan passes','The commission approved three additions and a demonstration building, 4–0. The mayor abstained. The zoning office later identified this as the permit date.','plan',16,'The original vote'],
  ['2026-01-05','Permit pause','Council paused new data-center applications. The ordinance makes an exception for manufacturing and showrooms incidental to it.','ord1',2,'The exception'],
  ['2026-03-16','Six-month mark','Officials described clearing and earthwork before this date. They later debated whether that work was enough to keep the permit in force.','review',7,'The competing accounts'],
  ['2026-06-15','Pause extended','Council extended the restrictions. The site’s manufacturing and showroom exception remained an issue.','ord29',3,'The extension'],
  ['2026-09-21','A 42 MW test','SkyVault said a semiconductor company would test chips in a demonstration facility. The company said the use fit the original permit.','pilot',10,'SkyVault’s account'],
  ['2026-11-09','Permit debated','The zoning office said the factory additions were on hold while the demonstration building was advancing. The minutes record different views of when construction began.','review',5,'The planning discussion'],
  ['2026-12-22','Office responds','Planning & Zoning said it would email the original permit in January and reported no written ruling on its status. The legal question remains open.',null,null,'Read the permit update','#permit-update']
];
const funding=[
  ['2025-05-20','Support sought','Woodward identified Shane Brown as her contact for a Foxconn letter supporting the Hallock Young project. After a call she said the letter would come the next day.','support',5,'Minutes · pp. 5–7 and 13'],
  ['2025-06-03','Funding raised','Asked about a contribution to speed up the water line, the mayor said she had already raised it with Foxconn and the company would consider it.','contribution',3,'Minutes · pp. 3–4'],
  ['2025-07-22','Order signed','Woodward signed the client block on order 2025-7. The $65,000 limit covered engineering review. The signature does not tell us when her interest arose.','foxconn-packet',17,'Order 2025-7 · p. 17'],
  ['2025-08-05','Owner changing','Woodward said Brown had assured her the previous day that Foxconn remained committed. The solicitor explained that a sale could change who needed to sign.','brown-assurance',15,'Minutes · pp. 15–16'],
  ['2025-09-16','Mayor abstains','Brown told the commission Foxconn had agreed to pay for the lights and water main. Woodward cited a conflict when asked about her abstention.','plan',14,'Transcript · pp. 14–18'],
  ['2026-03-17','Overruns discussed','Woodward reported a call with Brown. In her account, he suggested Foxconn cover water costs above a proposed $3 million limit. She described the lights as separate.','brown-call',19,'Minutes · pp. 19–22'],
  ['2026-11-05','Village signs','After a 6–0 council vote, the mayor and clerk signed the infrastructure agreement. It reserves the village’s authority over land use.','agreement',14,'Terms and signatures · pp. 14–15'],
  ['2026-12-24','Mayor explains','Woodward explained her abstention to CBUS Power. The timing and the scope of that interest remain unresolved.',null,null,'Read the mayor’s explanation','#mayor-response']
];
function chronology(id,title,items){
  const choices=items.map(([date,label],i)=>`<button type="button" id="${id}-date-${i}" data-index="${i}"><time datetime="${date}">${dateLabel(date)}</time><span>${esc(label)}</span></button>`).join('\n            ');
  const panels=items.map(([date,label,detail,key,pg,citation,link],i)=>`<li class="milestone" id="${id}-detail-${i}">
            <strong>${dateLabel(date)} · ${esc(label)}</strong><p>${esc(detail)}</p><a href="${link||source(key,pg)}">${esc(citation)}</a>
          </li>`).join('\n          ');
  return `<figure class="chronology wide-figure" id="${id}">
        <figcaption>${esc(title)}</figcaption>
        <div class="chronology-tools" hidden>
          <span class="step-count" aria-live="polite"></span>
          <button type="button" class="previous" aria-label="Previous date">←</button>
          <button type="button" class="next" aria-label="Next date">→</button>
        </div>
        <div class="date-track" style="--date-count:${items.length}" aria-label="${esc(title)}" hidden>
            ${choices}
        </div>
        <ol class="milestones">
          ${panels}
        </ol>
      </figure>`;
}

export function pairFigure(compact=false){
  const example=exits.find(row=>row.container==='CIMU3359710');
  if(!example||example.date!=='2026-12-23'||example.gateOutTime!==example.emptyReturnTime)
    throw Error('Review the Lordstown lead against the carrier history');
  const display=t=>{
    const [hours,minutes]=t.split(':');
    return `<time datetime="${example.date}T${t}">${Number(hours)%12||12}:${minutes} <small>${Number(hours)>=12?'p.m.':'a.m.'}</small></time>`;
  };
  return `<figure class="gate-pair${compact?' index-chart':''}">
          <figcaption>One container, two entries</figcaption>
          <div class="pair-origin"><code>${example.container}</code> · Long Beach · Dec 23, 2026</div>
          <ol>
            <li>${display(example.gateOutTime)}<span>Gate exit</span></li>
            <li>${display(example.emptyReturnTime)}<span>Empty return</span></li>
          </ol>
          <div class="pair-caption">${compact?
            `The same pattern appears on <b>${paired} of ${sum(ca,'containers')}</b> battery containers. What does an “empty return” mean here?`:
            'Ocean Network Express marked both events as actual. Times shown as recorded by the carrier.'}</div>
        </figure>`;
}

function cargo(){
  return `<figure class="cargo-summary wide-figure" aria-labelledby="last-location">
        <figcaption id="last-location">${total} containers on ${sea.length} of the ${bills.length} bills we checked</figcaption>
        <p class="figure-subtitle">Each box is one container. The other ${unlinked.length} bills have no verified container count.</p>
        ${unitGrid()}
        <div class="cargo-note"><b>${east+paired} recorded exits.</b> The other ${unloading} histories end at unloading. None of these records tells us where a truck went next.</div>
        <small class="check-date">Carrier records checked December 29, 2026</small>
      </figure>`;
}

function ownership(){
  const sailed=records=>{
    if(new Set(records.map(record=>record.sailing)).size!==1)throw Error('Review November departures');
    return records[0].sailing;
  };
  const dates=[sailed(ny),lordstownDocuments.find(s=>s.id==='ls-softbank-accounts').date,sailed(ca)];
  if(!dates.every(d=>d.startsWith('2026-11-')))throw Error('Departure or report date outside the sale month');
  const points=[
    ['Shanghai',thousands(sum(ny,'containers'))+' refrigeration containers sailed on the ZIM Coral.','zim',null,'Carrier records'],
    ['Financial report','SoftBank published its write-down of assets in Lordstown.','softbank-accounts',75,'Financial note · p. 75'],
    ['Yantian',thousands(sum(ca,'containers'))+' battery containers sailed on the ONE Friendship.','one12',null,'Carrier records']
  ];
  return `<figure class="wide-figure ownership-figure">
          <figcaption>What changed before the ships arrived?</figcaption>
          <ol class="stakes">
            <li><small>July 20 filing</small><b>33.33%</b><a href="${source('capitol-q2')}">Second quarter · line 19</a></li>
            <li><small>October 18 filing</small><b>100%</b><a href="${source('capitol-q3')}">Third quarter · lines 19 and 27</a></li>
            <li><small>November · day unknown</small><b>Stake sold</b><a href="${source('halt')}">SoftBank’s account</a></li>
          </ol>
          <div class="calendar-caption">November 2026 <span>SoftBank gave no exact sale date.</span></div>
          <div class="sale-calendar" aria-hidden="true">${Array.from({length:30},(_,i)=>{
            const at=dates.findIndex(d=>Number(d.slice(-2))===i+1);
            return at===-1?'<span></span>':'<b class="'+(at===1?'report-day':'ship-day')+'">'+(i+1)+'</b>';
          }).join('')}</div>
          <ol class="crossings">${points.map(([title,text,key,page,label],i)=>`
            <li><time datetime="${dates[i]}">Nov ${Number(dates[i].slice(-2))}</time><strong>${title}</strong><span>${text}</span><a href="${source(key,page)}">${label}</a></li>`).join('')}
          </ol>
        </figure>`;
}

function equipment(){
  const listed=exits.reduce((total,e)=>total+Number(e.listedKg),0);
  const matches=exits.filter(e=>e.equipmentFileTime===e.date+' '+e.gateOutTime);
  if(!listed||matches.length!==exits.length)throw Error('Verify daily equipment records before updating this comparison');
  return `<figure class="wide-figure equipment-check" id="release-check">
          <figcaption>What ONE recorded for all ${matches.length} units</figcaption>
          <dl>
            <div><dt>Tracking history</dt><dd><b>${matches.length} paired times</b>Each gate exit has an empty return recorded in the same minute.</dd></div>
            <div><dt>Release details</dt><dd><b>Y309 · Pier G</b>Each release lists the Pier G terminal for both discharge and delivery. None lists a service provider or a work order.</dd></div>
            <div><dt>Equipment register</dt><dd><b>${matches.length} exact matches</b>The numbers and times match. Each entry directs the reader to the shipper or consignee for delivery instructions.</dd></div>
          </dl>
          <p>The weights listed for the matching units total <strong>${thousands(listed)} kg</strong>. The register gives no inland destination.</p>
        </figure>`;
}

function weights(){
  const kg=sum(bills,'listedKg');
  const data=[['east','Refrigeration · New Jersey',sum(ny,'listedKg')],['paired','Batteries · Long Beach',sum(ca,'listedKg')],['unloaded','Batteries · port unknown',sum(unlinked,'listedKg')]];
  return `<figure class="weight-breakdown">
            <figcaption>How the ${thousands(kg)} kg break down</figcaption>
            <div class="weight-stack" aria-hidden="true">${data.map(([key,,value])=>`<span class="${key}" style="flex:${value}"></span>`).join('')}</div>
            <ul>${data.map(([key,label,value])=>`<li class="${key}"><span>${label}</span><b>${thousands(value)} kg</b></li>`).join('')}</ul>
            <p>Three bills account for the ${thousands(sum(unlinked,'listedKg'))} kg without a verified port. We exclude those bills from the ${total}-container count.</p>
          </figure>`;
}

// Every milestone links to the page where that stage was discussed.
function reviewSteps(){
  const stages=[
    ['2025-07-21','Signatures requested','Jessica Blank told council the office needed everyone’s signature before review.','july-vote',10],
    ['2025-08-05','Review on hold','Kogelnik said work should wait for the new party responsible for reimbursement to sign.','brown-assurance',15],
    ['2025-08-19','Still waiting','During a water-line update, Kogelnik said he was waiting for the funding agreement to be signed.','waiting',8],
    ['2025-09-02','Review nearly done','Kogelnik said roughly half the review budget had been used. He gave no dollar amount.','september-report',7]
  ];
  return `<figure class="wide-figure review-steps">
          <figcaption>Site review and the search for a signature</figcaption>
          <ol>${stages.map(([date,label,detail,key,page])=>`
            <li><time datetime="${date}">${dateLabel(date)}</time><b>${esc(label)}</b><span>${esc(detail)}</span><a href="${source(key,page)}">Minutes · ${key==='brown-assurance'?'pp. 15–16':'p. '+page}</a></li>`).join('')}
          </ol>
        </figure>`;
}

function feeComparison(){
  const rate=year=>lordstownConnections.find(e=>e.id==='ls-fees-'+year).amount;
  const earlier=rate(2026),later=rate(2027),gain=Math.round((later/earlier-1)*100);
  return `<figure class="fee-chart">
          <figcaption>Legal rates for reimbursable project work</figcaption>
          ${[2026,2027].map(year=>`<div class="fee-row"><span>${year}</span><div aria-hidden="true"><i style="width:${rate(year)/Math.max(earlier,later)*100}%"></i></div><strong>$${rate(year)}/hr</strong></div>`).join('')}
          <p>The new schedule adds $${later-earlier} per hour, about ${gain}%. The number of hours billed is unknown.</p>
        </figure>`;
}

// Figure placeholders remain in the static article source. A rebuild refreshes
// the visible counts, timelines and table from the same records as the downloads.
export function refreshFigures(html,story){
  const pieces=story==='lordstown'?{
    cargo:cargo(),pair:pairFigure(),equipment:equipment(),ownership:ownership(),weights:weights(),rates:feeComparison(),
    permit:chronology('permit-history','How the permit question developed',permit),
    events:exits.map(e=>`<tr data-container="${e.container}"><th scope="row"><code>${e.container}</code><time datetime="${e.date}">${dateLabel(e.date)}</time></th><td>${e.gateOutTime}</td><td>${e.emptyReturnTime}</td><td>…${e.masterBill.slice(-4)}</td></tr>`).join('\n              ')
  }:story==='lordstown-contracts'?{
    steps:reviewSteps(),
    funding:chronology('funding-history','The mayor’s contacts and decisions',funding),
    materials:woodwardMaterials.map(r=>`<tr><td><time datetime="${r.date}">${dateLabel(r.date)}</time></td><th scope="row">${esc(r.item)}</th><td>$${Number(r.inKindValueUSD).toLocaleString('en-US',{minimumFractionDigits:2})}</td></tr>`).join('\n              ')
  }:story==='hartman-farm'?{
    water:columbusPeaks.map(r=>`<tr id="water-${r.through.slice(0,4)}"><th scope="row">${r.through.endsWith('-12-31')?r.through.slice(0,4):'Through '+dateLabel(r.through)}</th><td><b>${r.maximumDailyMillionGallons}</b> million gallons<time datetime="${r.maximumDailyPumpageDate}">${dateLabel(r.maximumDailyPumpageDate)}</time></td><td><b>${r.maximumSystemRateMillionGallonsPerDay}</b> million gallons per day<time datetime="${r.maximumSystemRateDate}">${dateLabel(r.maximumSystemRateDate)}</time></td></tr>`).join('\n              ')
  }:null;
  if(!pieces)return html;
  for(const [name,markup] of Object.entries(pieces)){
    const begin='<!-- figure '+name+' -->',end='<!-- end figure '+name+' -->';
    const a=html.indexOf(begin),b=html.indexOf(end);
    if(a<0||b<=a||html.indexOf(begin,a+1)!==-1||html.indexOf(end,b+1)!==-1)throw Error('Missing or duplicate article figure '+name);
    html=html.slice(0,a+begin.length)+'\n        '+markup+'\n        '+html.slice(b);
  }
  return html;
}
