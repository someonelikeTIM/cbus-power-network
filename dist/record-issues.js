// Topic properties reference existing evidence; they do not change claim status.
export const issueDefinitions={
  'scandal-corruption':{label:'Scandal/corruption'},
  'conflict-of-interest':{label:'Conflicts of interest'}
};
const connectionIssues={
  'scandal-corruption':['e51','e52','e53','e54','e62','e71','e75','rf26-10','rf26-11','rf26-12','rf26-13','j16','j17'],
  // Tag the disclosed abstention only. No underlying interest or misconduct has been established.
  'conflict-of-interest':['j10','j16','j17','ls-abstention']
};
// Deliberate subject assignments. Do not classify every endpoint or neighbor.
const entityEvidence={
  'scandal-corruption':{
    householder:['e51','e53'],firstenergy:['e52'],'generation-now':['e51','e52','e53','e54'],
    epstein:['e62'],redflex:['e71','e75'],raphael:['e71','rf26-10','rf26-11'],finley:['rf26-12','rf26-13'],
    'redflex-ohio-proceedings':['rf26-10','rf26-11','rf26-12','rf26-13'],'ted-carter':['j16','j17'],'carter-investigation':['j16']
  },
  'conflict-of-interest':{jobsohio:['j10'],'jobs-audit-2013':['j10'],'ted-carter':['j16','j17'],'carter-investigation':['j16']}
};
export function normalizeIssues(value){return [...new Set(Array.from(value||[]).filter(code=>Object.hasOwn(issueDefinitions,code)))].sort();}
export function applyRecordIssues(nodes,edges){
  const byId=new Map(edges.map(edge=>[edge.id,edge]));
  for(const edge of edges){
    edge.issues=Object.keys(connectionIssues).filter(code=>connectionIssues[code].includes(edge.id));
    if(edge.issues.length){edge.originalType=edge.originalType||edge.type;edge.type=edge.issues.includes('conflict-of-interest')?'conflict-of-interest':'scandal-corruption';}
  }
  for(const node of nodes){
    node.issues=Object.keys(entityEvidence).filter(code=>Object.hasOwn(entityEvidence[code],node.id));
    node.issueRelationshipIds=[...new Set(node.issues.flatMap(code=>entityEvidence[code][node.id]))];
    for(const id of node.issueRelationshipIds)if(!byId.has(id))throw Error('Missing issue evidence: '+id);
    node.issueSourceIds=[...new Set(node.issueRelationshipIds.flatMap(id=>byId.get(id).sourceIds))];
  }
}
