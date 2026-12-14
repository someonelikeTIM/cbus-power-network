// Historical editions retain their original issue classifications and election snapshot.
// Current amended counts and qualifications are checked independently by check-election-results.
const certifiedRaces=new Set(['ohio-governor-election','ohio-ag-election-2026','ohio-auditor-election-2026','ohio-secretary-election-2026','ohio-treasurer-election-2026','ohio-senate-election-2026','oh03-election-2026','oh15-election-2026']);
export function inheritedRecord(record,previous){
  if(!record)return record;
  const result={...record};
  if(record.originalType&&record.issues?.includes(record.type))result.type=record.originalType;
  for(const key of ['issues','issueRelationshipIds','issueSourceIds','originalType'])if(!Object.hasOwn(previous,key))delete result[key];
  if(record.sourceIds?.includes('er26-ohio-certified-20261206')&&previous.sourceIds?.includes('er26-ohio-results')){
    let changed=[];
    if(record.electionResult?.sourceId==='er26-ohio-certified-20261206'&&previous.electionResult?.status==='unofficial'){
      const prior=record.electionResult.previousSnapshot,old=previous.electionResult;
      for(const key of ['sourceId','sourceUpdatedAt','checkedOn','status','votes'])if(prior?.[key]!==old[key])throw Error('Prior election snapshot not retained: '+record.id+' '+key);
      changed=['role','description','sourceIds','claimReview','electionResult'];
    }else if(certifiedRaces.has(record.id))changed=['role','description','sourceIds','claimReview'];
    else if([...certifiedRaces].some(id=>record.id==='er26-'+id))changed=['label','evidence','voteCount','sourceIds','locator','period','claimReview','context','evidenceEntries','timeline'];
    else if([...certifiedRaces].some(id=>record.id==='event-er26-'+id))changed=['date','title','sourceIds'];
    for(const key of changed){if(Object.hasOwn(previous,key))result[key]=previous[key];else delete result[key];}
  }
  return result;
}
