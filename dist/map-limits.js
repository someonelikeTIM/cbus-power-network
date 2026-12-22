// A map limit is a display preference. Never feed this subset into route
// search, filters, the research ledger, or data exports for the whole edition.
export const stepMaximum = 16;
export const allStepPosition = stepMaximum + 1;
export const stepPosition = value => value === 'all' ? allStepPosition : Number(value);
export function stepChoice(value, fallback = 'all') {
  if (value === 'all' || Number(value) === allStepPosition) return 'all';
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= stepMaximum ? n : fallback;
}

export function linkLimit(value) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : 'all';
}

// Seed with a selected record and then grow one breadth-first layer at a
// time. Count distinct relationships, including parallel ones. Keep stable
// input order for ties and for the resulting SVG, list and downloads.
export function limitConnections(graph, limit, roots = [], priority = [], keepNodes = false) {
  const count = linkLimit(limit);
  if (count === 'all' || graph.edges.length <= count) return graph;
  const byId = new Map(), adjacency = new Map(graph.nodes.map(node => [node.id, []]));
  for (const edge of graph.edges) {
    byId.set(edge.id, edge);
    adjacency.get(edge.source)?.push(edge);
    adjacency.get(edge.target)?.push(edge);
  }
  const chosen = new Set(), visited = new Set(), queue = [];
  function enqueue(id) {
    if (adjacency.has(id) && !visited.has(id)) {
      visited.add(id);
      queue.push(id);
    }
  }
  function include(edge) {
    if (!edge || chosen.has(edge.id) || chosen.size >= count) return;
    chosen.add(edge.id);
    enqueue(edge.source);
    enqueue(edge.target);
  }
  roots.forEach(enqueue);
  for (const id of priority) include(byId.get(id));
  let index = 0;
  for (const node of graph.nodes) {
    if (chosen.size >= count) break;
    if (index === queue.length) enqueue(node.id);
    while (index < queue.length && chosen.size < count) {
      for (const edge of adjacency.get(queue[index++])) {
        include(edge);
        if (chosen.size === count) break;
      }
    }
  }
  const edges = graph.edges.filter(edge => chosen.has(edge.id));
  const ids = new Set(edges.flatMap(edge => [edge.source, edge.target]));
  return {...graph, edges,
    nodes:keepNodes ? graph.nodes : graph.nodes.filter(node => ids.has(node.id)),
    matches:keepNodes ? graph.matches : (graph.matches || []).filter(id => ids.has(id))};
}
