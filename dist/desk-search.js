import {explorerSearch} from './explorer-search.js';
import {discoveryText,discoveryRank,sourceMatches} from './search.js';
import {readerField} from './reader-copy.js';
import {investigations} from './investigations.js';
import {leads} from './contract.js';

// Match the release contract. Some sources support an open question only,
// without supporting any relationship that can be drawn on the map.
export function sourcesForGraph(graph,sources){
  const entities=new Set(graph.nodes.map(node=>node.id));
  const cited=new Set([...graph.edges.flatMap(edge=>edge.sourceIds),...graph.nodes.flatMap(node=>node.sourceIds||[])]);
  for(const lead of leads){
    if(lead.entityIds.length&&lead.entityIds.every(id=>entities.has(id))){
      for(const id of lead.sourceIds)cited.add(id);
    }
  }
  return sources.filter(source=>cited.has(source.id));
}
export function filterSources(graph,sources,query){
  const available=sourcesForGraph(graph,sources);
  const exact=sources.find(source=>source.id===query.trim().toLowerCase());
  if(exact)return available.includes(exact)?[exact]:[];
  return available.filter(source=>sourceMatches(source,query));
}

// A tool result opens its control. Search never applies a setting on its own.
export const deskCommands = [
  {id:'filters', label:'Filter the network', terms:'filters topic categories dates history relationship type', panel:'filters', target:'topic-select'},
  {id:'dates', label:'Filter by date', terms:'date dates time period historical', panel:'filters', target:'valid-from'},
  {id:'path', label:'Find a path between entities', terms:'paths shortest route from to connection', panel:'path', target:'path-to'},
  {id:'show-pins', label:'SHOW PINNED', terms:'show all pins on the map pinned entities connections zoom fit overview research'},
  {id:'research', label:'Open research path', terms:'notebook notes pins bookmark saved research', panel:'research', target:'research-name'},
  {id:'record', label:'Open selected record', terms:'details inspector evidence sources selected', panel:'record'},
  {id:'settings', label:'Open map tools', terms:'settings controls display legend layout actions preferences', panel:'settings'},
  {id:'colors', label:'Change map colors', terms:'color colour colors party political affiliation legend', panel:'settings', target:'canvas-color-mode'},
  {id:'distance', label:'Change connection distance', terms:'distance visibility steps degree radius neighbors', panel:'settings', target:'connection-distance'},
  {id:'labels', label:'Change map labels', terms:'labels names captions', panel:'settings', target:'label-toggle'},
  {id:'amounts', label:'Show dollar amounts', terms:'amounts money dollars financial labels', panel:'settings', target:'toggle-amounts'},
  {id:'layout', label:'Group by connection type', terms:'sort group layout arrange buckets natural', panel:'settings', target:'group-connections'},
  {id:'selection', label:'Change selection mode', terms:'selection select pan drag multiselect', panel:'settings', target:'selection-mode'},
  {id:'placement', label:'Dock or float the panel', terms:'dock left right undock panel window float move position', panel:'record', target:'dock-placement'},
  {id:'download', label:'Download records in this view', terms:'download export data json records'},
  {id:'finance', label:'Browse campaign money', terms:'finance filings contributions spending expenditures ledgers campaign money'},
  {id:'save-view', label:'Save this workspace view', terms:'save view tab workspace'},
  {id:'load-view', label:'Open a saved view', terms:'load saved views library tabs workspace'},
  {id:'import-views', label:'Import views or research paths', terms:'import file views research paths'},
  {id:'split-views', label:'Compare tabs side by side', terms:'split side by side compare single view'},
  {id:'rename-view', label:'Rename this tab', terms:'rename tab workspace title'},
  {id:'export-view', label:'Export this workspace view', terms:'export file workspace view tab'},
  {id:'export-workspace', label:'Export all workspace tabs', terms:'export all workspace tabs views'},
  {id:'new-view', label:'Start a new workspace tab', terms:'new tab start separate search branch'}
];

export function searchDesk(graph, sources, byId, query, tags, projects=[]) {
  const text=discoveryText(query);
  if(!text)return [];
  const words=text.split(' ');
  const tools=deskCommands.filter(tool=>Number.isFinite(discoveryRank(words,tool.label,tool.terms)))
    .map(tool=>({kind:'tool',id:tool.id,label:tool.label,description:'Explorer tool'}));
  const matches=explorerSearch(graph,query,tags);
  const entities=matches.filter(item=>item.kind==='entity').map(item=>({...item,description:item.role}));
  const topics=matches.filter(item=>item.kind==='tag').map(item=>({...item,description:item.entityCount+' entities · '+item.connectionCount+' connections'}));
  const documents=sourcesForGraph(graph,sources).map(source=>({
    kind:'source',id:source.id,label:source.title,description:source.publisher,
    rank:discoveryRank(words,source.title,[source.id,source.publisher,readerField(source,'note')])
  }));
  const links=graph.edges.map(edge=>{
    const label=readerField(edge,'label'),ends=byId.get(edge.source).name+' · '+byId.get(edge.target).name;
    return {kind:'edge',id:edge.id,label,description:ends,
      rank:discoveryRank(words,label,[ends,edge.id,edge.label,readerField(edge,'evidence'),edge.locator])};
  });
  const bestThree=list=>list.filter(hit=>Number.isFinite(hit.rank)).sort((a,b)=>a.rank-b.rank).slice(0,3);
  const visibleEdges=new Set(graph.edges.map(edge=>edge.id));
  const findings=[];
  for(const project of projects){
    if(!project.route.edges.every(id=>visibleEdges.has(id)))continue;
    const [best]=bestThree(project.steps.map(step=>({kind:'project',id:project.id,step:step.id,
      label:step.title,description:project.title,rank:discoveryRank(words,step.title,project.title)})));
    if(best)findings.push(best);
  }
  const reports=investigations.filter(report=>report.records.some(id=>visibleEdges.has(id))).map(report=>({
    kind:'investigation',id:report.id,label:report.title,description:'CBUS Power '+(report.category||'investigation')+' · opens in a new tab',
    rank:discoveryRank(words,report.title,report.terms,report.searchAliases)
  }));
  // A name mentioned only in a description should not bury a matching
  // investigation or project. Keep every result available further down.
  const names=entities.filter(hit=>hit.rank<=2);
  const mentions=entities.filter(hit=>hit.rank>2);
  // Let the guided project appear alongside the leading investigation when a topic has several stories.
  const rankedReports=bestThree(reports);
  const lead=[names.slice(0,2),rankedReports.slice(0,1),bestThree(findings),rankedReports.slice(1)].filter(group=>group.length);
  const groups=[topics,mentions,bestThree(links),bestThree(documents)].filter(group=>group.length);
  const primary=lead.filter(group=>group[0].rank<=2);
  groups.push(...lead.filter(group=>group[0].rank>2));
  primary.sort((a,b)=>a[0].rank-b[0].rank);
  groups.sort((a,b)=>a[0].rank-b[0].rank);
  const records=[...primary,names.slice(2),...groups].flat();
  if(names.length||reports.some(hit=>hit.rank<=3)||findings.length)return [...records,...tools];
  return [...tools,...records];
}
