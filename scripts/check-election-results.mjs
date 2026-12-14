import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nodes,edges,sources,cases} from '../dist/data.js';
import {campaignRoster} from '../dist/campaigns-2026.js';
import {electionResults,electionResultSources,applyElectionResults} from '../dist/election-results-2026.js';
import {buildTimelineEvents} from '../dist/timeline.js';
const byId=new Map(nodes.map(node=>[node.id,node])),sourceIds=new Set(sources.map(source=>source.id));
assert.equal(electionResults.races.length,10);assert.equal(electionResults.certified,true);assert.equal(electionResults.status,'official');
assert.equal(electionResults.electionDate,'2026-11-03');
for(const row of campaignRoster){const result=byId.get(row.id).electionResult;assert.ok(result);const county=row.race.startsWith('franklin-');assert.equal(result.status,'official');assert.equal(result.certified,true);if(!county){assert.equal(result.certificationDate,'2026-12-06');assert.equal(result.amended,true);assert.equal(result.previousSnapshot.status,'unofficial');assert.equal(result.previousSnapshot.checkedOn,'2026-11-07');assert.ok(result.certificationQualification.includes('Lucas County'));}assert.equal(result.officeAssumed,false);assert.equal(result.electionDate,'2026-11-03');assert.ok(sourceIds.has(result.sourceId));}
assert.equal(byId.get('don-leonard').electionResult.votes,153303,'Use full OH-15 district votes, not Franklin County-only 122451');
assert.equal(byId.get('carey').electionResult.votes,131908,'Use full OH-15 district votes, not Franklin County-only 69270');
assert.equal(byId.get('amy-acton').electionResult.votes,2460474);
for(const [id,votes,oldVotes,standing] of [['crawley',350856,338919,'winner'],['eric-terford',90096,88274,'not-elected'],['michael-stinziano',379943,367794,'winner']]){const result=byId.get(id).electionResult;assert.equal(result.votes,votes);assert.equal(result.previousSnapshot.votes,oldVotes);assert.equal(result.previousSnapshot.status,'unofficial');assert.equal(result.checkedOn,'2026-11-23');assert.equal(result.sourceUpdatedAt,'2026-11-19T15:55:00');assert.equal(result.certificationDate,null,'Report generation is not an exact certification date');assert.equal(result.standing,standing);assert.equal(result.officeAssumed,false);assert.ok(byId.get(id).sourceIds.includes('er26-franklin-results'),'Keep earlier source evidence');}
assert.equal(byId.get('don-leonard').electionResult.checkedOn,'2026-12-14','Only the newly checked full-district snapshot receives this date');
assert.deepEqual(byId.get('amy-acton').electionResult.selectionCandidateIds,['amy-acton','david-pepper']);
assert.equal(byId.get('david-pepper').electionResult.votes,2460474,'One shared ticket count');
assert.equal(byId.get('larose').electionResult.standing,'winner');
assert.equal(byId.get('annette-blackwell').electionResult.standing,'not-elected');
assert.equal(byId.get('gary-josephson').writeIn,true,'Official result classification corrects the current display while retaining the original roster');
assert.equal(campaignRoster.find(row=>row.id==='gary-josephson').writeIn,false);
for(const id of ['ron-ula','michael-lehnerd']){assert.equal(byId.get(id).electionResult.votes,null);assert.equal(byId.get(id).electionResult.standing,'not-reported');}
const results=edges.filter(edge=>edge.id.startsWith('er26-'));assert.equal(results.length,10);
for(const edge of results){assert.equal(edge.amount,undefined,'Votes never become financial amounts');assert.equal(edge.timeline.moneyKind,'none');assert.equal(edge.timeline.date.start,'2026-11-03');assert.equal(edge.claimReview.reviewer.type,'unknown');assert.ok(edge.label.includes(edge.target.startsWith('franklin-')?'official county':'certified'));}
assert.equal(buildTimelineEvents(edges,sources).filter(event=>event.lane==='elections').length,10);
assert.ok(cases.campaigns2026.summary.includes('Lucas County'));
const certifiedValues={'amy-acton':2460474,'timothy-grady':242,'heather-hill':1198,'don-kissick':154560,'vivek':2065047,'renea-turner':77,'keith-faber':2285707,'john-kulewicz':2339658,'annette-blackwell':2291590,'larose':2339850,'tom-pruss':137206,'allison-russo':2340984,'sprague':2155980,'jay-edwards':2261509,'seth-walsh':2336832,'sherrod-brown':2354302,'stephen-faris':301,'anthony-holliman':41,'husted':2104029,'greg-levy':96506,'william-redpath':130892,'timothy-telymonde':30,'beatty':240996,'cleophus-dulaney':70035,'brennan-barrington':8382,'carey':131908,'gary-josephson':5,'don-leonard':153303,'samuel-ronan':96};
for(const [id,votes] of Object.entries(certifiedValues))assert.equal(byId.get(id).electionResult.votes,votes,'Signed amended canvass: '+id);
assert.equal(byId.get('samuel-ronan').electionResult.previousSnapshot.votes,105,'A decreased amended total must retain the previous count');
assert.equal(byId.get('amy-acton').electionResult.previousSnapshot.votes,2404178);
for(const race of electionResults.races.filter(race=>!race.raceId.startsWith('franklin-'))){assert.equal(race.sourceContestId,null,'PDF tables have no current XML contest ID');assert.equal(race.previousSnapshot.sourceId,'er26-ohio-results');assert.ok(race.previousSnapshot.sourceContestId);}
for(const omitted of electionResultSources){
 const fresh=nodes.map(node=>({...node,role:'baseline',description:'baseline',sourceIds:['pc26-ballot'],electionResult:undefined})),links=[];
 applyElectionResults(fresh,links,new Set(electionResultSources.filter(source=>source.id!==omitted.id).map(source=>source.id)));
 if(omitted.id==='er26-results-notice'){assert.equal(links.length,0);assert.ok(fresh.every(node=>!node.electionResult));}
 else for(const race of electionResults.races.filter(race=>race.sourceId===omitted.id)){assert.ok(fresh.filter(node=>node.campaignRaceId===race.raceId).every(node=>!node.electionResult));assert.ok(!links.some(edge=>edge.target===race.raceId));}
}
try{
 const before=JSON.parse(await readFile('artifacts/research/baseline-dataset.json','utf8'));
 for(const old of before.entities){const node=byId.get(old.id);assert.ok(node);assert.equal(node.x,old.x);assert.equal(node.y,old.y);assert.ok(old.sourceIds.every(id=>node.sourceIds.includes(id)));}
 for(const old of before.relationships){const current=edges.find(edge=>edge.id===old.id);assert.ok(current);for(const key of Object.keys(current))assert.deepEqual(current[key],old[key],old.id+' '+key);}
 const rawBefore=JSON.parse(await readFile('dist/downloads/2026-11-02/sources.json','utf8')).records;
 const {publicSource}=await import('../dist/contract.js');for(const old of rawBefore)assert.deepEqual(publicSource(sources.find(source=>source.id===old.id)),old);
}catch(error){if(error.code!=='ENOENT')throw error;}
console.log('PASS post-election results: 2 retained official county and 8 amended certified scoped races, 40 ballot records, ticket counts, unknown results, source gates and preserved prior records.');
