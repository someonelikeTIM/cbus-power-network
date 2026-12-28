import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {campaignFinanceIndex as catalog} from '../dist/campaign-finance-index.js';
import {campaignRoster} from '../dist/campaigns-2026.js';
import {groupReportedNames,financeCSV} from '../dist/campaign-finance.js';

const root='dist/finance/2026/',hash=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.deepEqual(JSON.parse(await readFile(root+'index.json','utf8')),catalog);
assert.equal(catalog.candidateCoverage.length,campaignRoster.length);
assert.equal(catalog.complete,false,'Known filing gaps must remain visible');
assert.equal(new Set(catalog.sources.map(s=>s.id)).size,catalog.sources.length);
const sources=new Map(catalog.sources.map(s=>[s.id,s])),reports=new Map(catalog.reports.map(r=>[r.id,r]));
const cashIn=new Set(['contribution','transfer-in','loan','offset','other-receipt']),cashOut=new Set(['spending','refund','loan-repayment','transfer-out']);
let rows=0,memos=0,unattributed=0,identicalRows=0,blankFields=0;const grouped=new Map();
for(const report of catalog.reports){
  const bytes=await readFile(root+report.path);assert.equal(hash(bytes),report.sha256);assert.equal(bytes.length,report.bytes);
  const data=JSON.parse(gunzipSync(bytes));assert.deepEqual(data.columns,catalog.columns);assert.equal(data.reportId,report.id);assert.equal(data.rows.length,report.rowCount);
  assert.ok(sources.has(report.sourceId));const ids=new Set(),values=new Set(),totals=new Map(),groups=new Map();
  for(const row of data.rows){
    assert.equal(row.length,catalog.columns.length);assert.ok(!ids.has(row[0]),'Duplicate stable transaction ID');ids.add(row[0]);assert.ok(Number.isSafeInteger(row[4]));assert.equal(typeof row[5],'boolean');assert.ok(row[3].trim());assert.ok(row[11]);
    if(row[1])assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(row[1]));
    assert.ok(!/\b(?:PO Box|\d+ (?:[NEWS] )?(?:Town|Spring) St(?:reet)?|\d{5}(?:-\d{4})?)\b/.test(row[3]),'Possible address fragment in a reported name');
    const signature=JSON.stringify(row.slice(1,11));if(values.has(signature))identicalRows++;values.add(signature);
    rows++;if(row[5]){memos++;continue;}totals.set(row[2],(totals.get(row[2])||0)+row[4]);
    if(!['loan-balance','debt-balance'].includes(row[2])){const key=JSON.stringify([row[3],row[2],report.id]);if(!groups.has(key))groups.set(key,[row[3],row[2],report.id,0,0]);const group=groups.get(key);group[3]+=row[4];group[4]++;}
  }
  grouped.set(report.id,[...groups.values()]);
  const incoming=[...totals].filter(([k])=>cashIn.has(k)).reduce((n,[,v])=>n+v,0),outgoing=[...totals].filter(([k])=>cashOut.has(k)).reduce((n,[,v])=>n+v,0);
  if(report.id.startsWith('fec-')){
    assert.equal(report.reconciliation.receipts.itemizedCents,incoming);assert.equal(report.reconciliation.disbursements.itemizedCents,outgoing);
    assert.equal(report.metrics.receipts,incoming+report.reconciliation.receipts.differenceCents);assert.equal(report.metrics.disbursements,outgoing+report.reconciliation.disbursements.differenceCents);unattributed+=report.reconciliation.receipts.differenceCents;
    assert.ok(report.reconciliation.receipts.differenceCents>=(report.metrics.unitemizedIndividuals||0));
  }else{
    const check=(key,value)=>{if(report.metrics[key]===null){blankFields++;return;}assert.equal(report.metrics[key],value,report.id+' '+key)};
    check('contributions',totals.get('contribution')||0);check('otherReceipts',(totals.get('other-receipt')||0)+(totals.get('loan')||0));check('disbursements',outgoing);check('inKind',totals.get('in-kind')||0);
  }
  const m=report.metrics;if(['beginningCash','endingCash','disbursements'].every(k=>m[k]!==null)&& (m.receipts!==undefined||m.contributions!==null&&m.otherReceipts!==null))assert.equal(m.beginningCash+(m.receipts??m.contributions+m.otherReceipts)-m.disbursements,m.endingCash,report.id+' balance equation');
}
for(const unit of catalog.units){
  assert.ok(unit.candidateIds.every(id=>campaignRoster.some(c=>c.id===id)));assert.ok(unit.reportIds.every(id=>reports.get(id)?.unitId===unit.id));
  if(!unit.nameGroups)continue;const bytes=await readFile(root+unit.nameGroups.path);assert.equal(hash(bytes),unit.nameGroups.sha256);const data=JSON.parse(gunzipSync(bytes));
  const expected=unit.reportIds.flatMap(id=>grouped.get(id));assert.deepEqual(groupReportedNames(data.rows,new Set(unit.reportIds)),groupReportedNames(expected,new Set(unit.reportIds)),'Name totals differ from their actual transactions');
}
assert.equal(catalog.reports.filter(r=>r.unitId==='C00916288'&&r.period.end<='2026-06-30').reduce((n,r)=>n+r.metrics.receipts,0),3856623410,'Brown current committee total');
assert.equal(catalog.reports.filter(r=>r.unitId==='C00896019'&&r.period.end<='2026-06-30').reduce((n,r)=>n+r.metrics.receipts,0),1435062446,'Husted principal committee total');
const originalIndex=JSON.parse(await readFile('content/campaigns/federal-disclosure-index-2026.json','utf8'));
assert.equal(catalog.freshnessNote,originalIndex.freshnessNote,'The partial-refresh qualification must travel with the snapshot');
assert.deepEqual(catalog.unindexedFinancialFilings,originalIndex.unindexedFinancialFilings);
for(const item of catalog.unindexedFinancialFilings){assert.equal(item.coverageStatus,'unparsed');assert.equal(item.form,'F3XN');assert.ok(!reports.has('fec-'+item.file),'Unparsed financial reports are neither zero-valued reports nor supplementary receipts');assert.ok(!catalog.supplementaryDisclosures.some(disclosure=>disclosure.file===item.file));assert.ok(/^https:\/\/docquery\.fec\.gov\/csv\//.test(item.url));assert.ok(/^[a-f0-9]{64}$/.test(item.sha256));}
assert.ok(catalog.gaps.includes(originalIndex.coverageNotes[0]));
assert.deepEqual(catalog.reports.filter(r=>r.id.startsWith('fec-')).map(r=>Number(r.reportKey)).sort((a,b)=>a-b),[...originalIndex.financialFilingIds].sort((a,b)=>a-b),'Original financial filing inventory incomplete');
assert.equal(catalog.reports.find(r=>r.id==='fec-2027030').period.end,'2026-09-30','API processing lag must not omit original third-quarter reports');
assert.equal(catalog.reports.filter(r=>r.unitId==='C00916288'&&r.period.end<='2026-09-30').reduce((n,r)=>n+r.metrics.receipts,0),6168681969);
assert.equal(catalog.reports.filter(r=>r.unitId==='C00896019'&&r.period.end<='2026-09-30').reduce((n,r)=>n+r.metrics.receipts,0),1919936015);
const brownPreGeneral=reports.get('fec-2039016'),hustedPreGeneral=reports.get('fec-2036208');
assert.equal(brownPreGeneral.metrics.receipts,672238016);
assert.equal(brownPreGeneral.metrics.disbursements,713102877);
assert.equal(hustedPreGeneral.metrics.receipts,68602272);
assert.equal(hustedPreGeneral.metrics.disbursements,533021943);
assert.equal(reports.get('fec-2039939').unitId,'C00895276','Nominee-fund termination remains separate from the principal campaign');
assert.equal(reports.get('fec-2039939').metrics.receipts,0);
assert.ok(!reports.has('fec-2039214'),'Bundling disclosure is not another financial receipt report');
assert.equal(catalog.supplementaryDisclosures.length,originalIndex.supplementary.length);
const redpathNew=reports.get('fec-2028279'),ronanLate=reports.get('fec-2028594');
assert.equal(redpathNew.metrics.contributions,120777);
assert.equal(redpathNew.metrics.loans,500000,'Redpath borrowing is separate from contributions');
assert.equal(redpathNew.metrics.receipts,620777);
assert.equal(ronanLate.period.end,'2026-06-30','Late filing date must not become the activity period');
assert.equal(ronanLate.filedAt,'2026-10-16');
assert.equal(ronanLate.metrics.beginningCash,-885666,'Preserve the negative balance reported on the original cover');
assert.equal(ronanLate.metrics.disbursements,100000);
assert.equal(ronanLate.metrics.endingCash,-985666);
for(const file of [2028495,2029197,2029856,2029144,2028667,2029779,2028308,2029677]) {
  assert.ok(catalog.supplementaryDisclosures.some(item=>item.file===file));
  assert.ok(!reports.has('fec-'+file),'New 48-hour notices are not extra financial reports');
}
const stinzianoCounty=reports.get('franklin-michael-stinziano-2026-pre-general');
assert.equal(stinzianoCounty.filedAt,'2026-10-22','Filing date remains separate from the November source check');
assert.equal(stinzianoCounty.rowCount,59);
assert.deepEqual(stinzianoCounty.metrics,{beginningCash:1902733,contributions:870000,otherReceipts:8000,disbursements:1366080,endingCash:1414653,inKind:9800},'County cash and in-kind categories retain their distinct cover amounts');
assert.equal(sources.get(stinzianoCounty.sourceId).checkedAt,'2026-11-02');
assert.equal(sources.get(stinzianoCounty.sourceId).sha256,'269560f683f22df27ae0565e71c990dfa1cfc31d3f0e9d8891448fc6c7280ca1');
const crawleyPreGeneral=reports.get('franklin-crawley-2026-pre-general');
assert.equal(crawleyPreGeneral.filedAt,'2026-10-22');assert.equal(crawleyPreGeneral.rowCount,102,'Do not count event carry-over totals twice');
assert.deepEqual(crawleyPreGeneral.metrics,{beginningCash:6452016,contributions:4000000,otherReceipts:0,disbursements:7475634,endingCash:2976382,inKind:null});
assert.equal(sources.get(crawleyPreGeneral.sourceId).checkedAt,'2026-12-01');assert.equal(sources.get(crawleyPreGeneral.sourceId).sha256,'06118236a2dab1bb378cadd524851d517a399bf9987c77cc1056a679df9ed72e');
const crawleyRows=JSON.parse(gunzipSync(await readFile(root+crawleyPreGeneral.path))).rows;const venueDeposit=crawleyRows.find(row=>row[3]==='Hyde Park Prime Steakhouse');assert.equal(venueDeposit[1],'2026-10-14','Expense date is not event date');assert.ok(venueDeposit[9].includes('2026-10-21'));
const priorCountySources=catalog.sources.filter(source=>source.id.startsWith('finance-franklin-')&&![stinzianoCounty.sourceId,crawleyPreGeneral.sourceId,'finance-franklin-crawley-2026-post-general'].includes(source.id));
assert.equal(priorCountySources.length,8);
assert.ok(priorCountySources.every(source=>source.checkedAt==='2026-10-15'),'A county addition must not redate earlier source checks');
for(const disclosure of catalog.supplementaryDisclosures){assert.ok(/^https:\/\/docquery.fec.gov\//.test(disclosure.url));assert.ok(!reports.has('fec-'+disclosure.file),'Supplementary disclosures were counted as financial reports');}
assert.ok(catalog.units.some(u=>u.id==='C00895276'),'Authorized nominee committee omitted');
assert.ok(!catalog.units.some(u=>u.id==='C00264697'),'Former Brown committee is not the current campaign');
assert.equal(catalog.reports.find(r=>r.id==='oh-491730748').metrics.loans,2514120097,'Loan schedules omitted or balances counted as new receipts');
assert.ok(identicalRows>0,'Real repeated transactions were dropped');assert.ok(memos>0&&blankFields>0&&unattributed>0);
assert.ok(financeCSV(['name','amount'],[['=formula',-125]]).includes("'=formula"));assert.ok(financeCSV(['name'],[['a"b']]).includes('a""b'));
const result={committees:catalog.units.length,reports:catalog.reports.length,rows,memos,identicalRowsRetained:identicalRows,sourceFiles:catalog.sources.length,blankSummaryFieldsRetained:blankFields,unattributedReceiptCents:unattributed,coverage:catalog.candidateCoverage.filter(r=>r.status!=='Filings indexed')};
await mkdir('artifacts/campaign-ledger',{recursive:true});await writeFile('artifacts/campaign-ledger/checks.json',JSON.stringify(result,null,2)+'\n');console.log('PASS campaign ledgers: '+JSON.stringify({...result,coverageGaps:result.coverage.length,coverage:undefined}));

// The original F3T is scoped to its filing period; cover and itemized cash differ.
const levyTermination=reports.get('fec-2060734');assert.ok(levyTermination);
assert.deepEqual(levyTermination.period,{start:'2026-11-24',end:'2026-12-05'});assert.equal(levyTermination.filedAt,'2026-12-10');
assert.equal(levyTermination.metrics.receipts,0);assert.equal(levyTermination.metrics.beginningCash,1492562);assert.equal(levyTermination.metrics.disbursements,254603);assert.equal(levyTermination.metrics.endingCash,1237959);
assert.equal(levyTermination.rowCount,2);assert.equal(levyTermination.reconciliation.disbursements.itemizedCents,248967);assert.equal(levyTermination.reconciliation.disbursements.differenceCents,5636);
const levySource=sources.get(levyTermination.sourceId);assert.equal(levySource.sha256,'96c5078249a13084ce376f42da9fdeb5318497db2c4f1eec3fe7f4a55d492b9a');assert.ok(levySource.checkedAt.startsWith('2026-12-21'));
const levyRows=JSON.parse(gunzipSync(await readFile(root+levyTermination.path))).rows;
assert.deepEqual(levyRows.map(row=>[row[1],row[2],row[3],row[4]]),[['2026-12-02','spending','Integrated Solutions: Political',57500],['2026-12-04','spending','Henry Gottschlich',191467]]);
assert.ok(catalog.freshnessNote.includes('accepted C00918839 termination'));assert.ok(catalog.freshnessNote.includes('$56.36 unnamed summary remainder'));

// Scanned post-general cash dates, accounting carry-overs and blank fields remain distinct.
const crawleyPostGeneral=reports.get('franklin-crawley-2026-post-general');assert.ok(crawleyPostGeneral);
assert.equal(crawleyPostGeneral.filedAt,'2026-12-11');assert.equal(crawleyPostGeneral.rowCount,55);assert.deepEqual(crawleyPostGeneral.period,{start:null,end:null});
assert.deepEqual(crawleyPostGeneral.metrics,{beginningCash:2976382,contributions:6251000,otherReceipts:0,disbursements:2743867,endingCash:6483515,inKind:null});
const crawleyPostSource=sources.get(crawleyPostGeneral.sourceId);assert.equal(crawleyPostSource.checkedAt,'2026-12-28');assert.equal(crawleyPostSource.sha256,'b3432d8d03a3b67ad67f90205b37417f086b45579ccf7ac6be608c26e983570d');
const postRows=JSON.parse(gunzipSync(await readFile(root+crawleyPostGeneral.path))).rows;
assert.deepEqual(Object.fromEntries(['31A','31E','31B','31F'].map(form=>[form,postRows.filter(row=>row[6]===form).length])),{ '31A':6,'31E':18,'31B':30,'31F':1 });
const venueFinal=postRows.find(row=>row[3]==='Hyde Park Prime Steakhouse');assert.equal(venueFinal[1],'2026-10-23');assert.equal(venueFinal[4],564409);assert.ok(venueFinal[9].includes('2026-10-21'));
assert.equal(postRows.filter(row=>row[4]===564409).length,1);assert.ok(!postRows.some(row=>row[4]===4200000||/Transferred from/.test(row[3])));
const lateEventReceipt=postRows.find(row=>row[3]==='James Merkel RB Founders LLC');assert.equal(lateEventReceipt[1],'2026-11-04');assert.ok(lateEventReceipt[9].includes('2026-10-21'));
// An administrative approval letter is neither a financial report nor a receipt disclosure.
assert.deepEqual(catalog.committeeNotices,originalIndex.committeeNotices);assert.equal(catalog.committeeNotices.length,1);
const approval=catalog.committeeNotices[0];assert.equal(approval.committeeId,'C00918839');assert.equal(approval.form,'F99');assert.equal(approval.date,'2026-12-22');assert.equal(approval.checkedAt,'2026-12-28');assert.equal(approval.sha256,'9ab2259c42e4dcf76fb2409765073be1637d4571da22d872def350bdb02905f2');assert.equal(approval.bytes,139732);assert.equal(approval.reviewer.identity,null);
assert.ok(!reports.has(approval.id));assert.ok(!catalog.supplementaryDisclosures.some(item=>item.url===approval.url));assert.equal(approval.amount,undefined);assert.ok(approval.note.includes('residual funds'));
