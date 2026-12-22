import { relationshipValidity } from './curation.js';
import { validISO } from './timeline.js';

export const connectionModes = {
  all: { label:'All documented relationships', types:null },
  ownership: { label:'Ownership / voting', types:['ownership','voting'] },
  governance: { label:'Governance / appointments', types:['board','control'] },
  leadership: { label:'Leadership / public office', types:['leadership'] },
  money: { label:'Money / contracts', types:['money','funding','contract','influence'] },
  content: { label:'Content / programming', types:['content','affiliation','editorial'] }
  ,'scandal-corruption':{label:'Scandal/corruption',types:['scandal-corruption']}
  ,'conflict-of-interest':{label:'Conflicts of interest',types:['conflict-of-interest']}
};
export const unknownValidity = () => ({start:null,end:null,startPrecision:'unknown',endPrecision:'unknown',certainty:'unknown',note:'Relationship validity not established. Event, source and observation dates do not establish a term.'});
export const validityFor = edge => edge.validity || relationshipValidity[edge.id] || unknownValidity();
export function validateRange(from, to) {
  if ((from && !validISO(from)) || (to && !validISO(to)) || (from && to && from > to)) throw Error('Use valid dates with From on or before To.');
}
export function validityInRange(edge, from, to) {
  validateRange(from,to);
  const v=validityFor(edge);
  if (!from && !to) return v.certainty==='documented' ? 'supported' : 'uncertain';
  if ((v.end && from && v.end < from) || (v.start && to && v.start > to)) return 'outside';
  // Day bounds establish validity throughout the requested interval; coarse bounds do not.
  if (from && to && v.certainty==='documented' && v.startPrecision==='day' && v.endPrecision==='day' && v.start<=from && v.end>=to) return 'supported';
  return 'uncertain';
}
export function reportingEdges(edges, { connectionMode='all', from='', to='', includeUncertain=true }={}) {
  validateRange(from,to);
  const mode=connectionModes[connectionMode] || connectionModes.all;
  return edges.filter(e => (!mode.types || mode.types.includes(e.type)) && (!(from || to) || (validityInRange(e,from,to)!=='outside' && (includeUncertain || validityInRange(e,from,to)==='supported'))));
}
export function pathDates(path, edgeById) {
  const records=path.edges.map(id=>validityFor(edgeById.get(id)));
  const starts=records.map(v=>v.start).filter(Boolean),ends=records.map(v=>v.end).filter(Boolean);
  const start=starts.sort().at(-1)||null,end=ends.sort()[0]||null;
  return { start,end,status:start&&end&&start>end?'non-overlapping':records.length&&records.every(v=>v.certainty==='documented'&&v.start&&v.end&&v.startPrecision==='day'&&v.endPrecision==='day')?'established-overlap':'overlap-unknown', note:'A path joins separate records; it does not establish causation, wrongdoing or story control.' };
}
// Breadth-first searches keep one predecessor per vertex. Enumerating entire
// walks before reaching the target used to exhaust the visit budget at hubs.
function shortestSpur(adjacency, start, end, remaining, blockedNodes, blockedEdges) {
  const queue = [start], previous = new Map([[start,null]]);
  for (let i=0; i<queue.length && !previous.has(end); i++) {
    const here=queue[i], depth=previous.get(here)?.depth || 0;
    if (depth >= remaining) continue;
    for (const step of adjacency.get(here)) {
      if (blockedEdges.has(step.id) || blockedNodes.has(step.to) || previous.has(step.to)) continue;
      previous.set(step.to, {from:here, id:step.id, depth:depth+1});
      queue.push(step.to);
      if (step.to===end) break;
    }
  }
  if (!previous.has(end)) return null;
  const nodes=[end], edges=[];
  for (let step=previous.get(end); step; step=previous.get(step.from)) {
    nodes.push(step.from);
    edges.push(step.id);
  }
  return {nodes:nodes.reverse(), edges:edges.reverse()};
}

// Yen's loopless paths, with edge IDs to distinguish parallel records.
// ALL removes the hop limit. We still return at most the requested number of routes.
export function findPaths(graph,start,end,{directed=true,limit=3,maxDepth='all'}={}) {
  const adjacency=new Map(graph.nodes.map(n=>[n.id,[]]));
  if (!adjacency.has(start) || !adjacency.has(end) || limit<=0) return [];
  const depth=maxDepth==='all'||maxDepth===Infinity ? adjacency.size-1 : Number(maxDepth);
  if (!Number.isInteger(depth) || depth<0) return [];
  const byId=new Map();
  for (const edge of graph.edges) {
    if (!adjacency.has(edge.source) || !adjacency.has(edge.target)) continue;
    byId.set(edge.id,edge);
    adjacency.get(edge.source).push({id:edge.id,to:edge.target});
    if (!directed || !edge.directional) adjacency.get(edge.target).push({id:edge.id,to:edge.source});
  }
  const first=shortestSpur(adjacency,start,end,depth,new Set(),new Set());
  if (!first) return [];
  const paths=[first], candidates=[], seen=new Set([JSON.stringify(first.edges)]);
  while (paths.length<limit) {
    const base=paths.at(-1), blockedNodes=new Set();
    let matching=paths;
    for (let i=0; i<base.edges.length; i++) {
      const blockedEdges=new Set(matching.map(p=>p.edges[i]));
      const spur=shortestSpur(adjacency,base.nodes[i],end,depth-i,blockedNodes,blockedEdges);
      if (spur) {
        const edges=base.edges.slice(0,i).concat(spur.edges), key=JSON.stringify(edges);
        if (!seen.has(key)) {
          seen.add(key);
          candidates.push({edges,nodes:base.nodes.slice(0,i).concat(spur.nodes)});
        }
      }
      blockedNodes.add(base.nodes[i]);
      matching=matching.filter(p=>p.edges[i]===base.edges[i]);
    }
    if (!candidates.length) break;
    candidates.sort((a,b)=>a.edges.length-b.edges.length);
    paths.push(candidates.shift());
  }
  return paths.map(path=>({...path,dates:pathDates(path,byId)}));
}
