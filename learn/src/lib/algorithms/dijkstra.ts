export type Graph = Record<string, Record<string, number>>;
export type Edge = [string, string, number];
export type Action = 'start' | 'pop' | 'stale' | 'check' | 'update' | 'push' | 'done';

export interface GraphStep {
  action: Action;
  /** 1-based line in the lesson's Python code */
  line: number;
  node: string | null;
  neighbor: string | null;
  /** candidate distance being checked, or the distance just popped */
  value: number | null;
  dist: Record<string, number>;
  prev: Record<string, string>;
  queue: [number, string][];
  finished: string[];
  /** shortest path to the target, filled in the last step */
  path: string[];
}

/** Builds the same adjacency map for both directions of every edge. */
export function undirected(edges: Edge[]): Graph {
  const graph: Graph = {};
  for (const [a, b, weight] of edges) {
    (graph[a] ??= {})[b] = weight;
    (graph[b] ??= {})[a] = weight;
  }
  return graph;
}

export function pathTo(prev: Record<string, string>, start: string, target: string): string[] {
  const path = [target];
  while (path[0] !== start) {
    const before = prev[path[0]];
    if (before === undefined) return [];
    path.unshift(before);
  }
  return path;
}

/** Mirrors the Python code in content/02-dijkstra.md line by line. */
export function dijkstraSteps(graph: Graph, start: string, target: string): GraphStep[] {
  const dist: Record<string, number> = Object.fromEntries(Object.keys(graph).map((n) => [n, Infinity]));
  const prev: Record<string, string> = {};
  const finished: string[] = [];
  const steps: GraphStep[] = [];
  dist[start] = 0;
  const queue: [number, string][] = [[0, start]];
  let node: string | null = null;

  const record = (action: Action, line: number, neighbor: string | null = null, value: number | null = null) =>
    steps.push({
      action, line, node, neighbor, value,
      dist: { ...dist }, prev: { ...prev }, queue: queue.map(([d, n]) => [d, n]), finished: [...finished],
      path: action === 'done' ? pathTo(prev, start, target) : [],
    });
  // heapq pops the smallest (distance, name) pair first
  const sort = () => queue.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));

  record('start', 7);
  while (queue.length) {
    const [d, current] = queue.shift()!;
    node = current;
    record('pop', 9, null, d);
    if (d > dist[current]) {
      record('stale', 11, null, d);
      continue;
    }
    for (const [neighbor, weight] of Object.entries(graph[current])) {
      const newDistance = d + weight;
      record('check', 14, neighbor, newDistance);
      if (newDistance < dist[neighbor]) {
        dist[neighbor] = newDistance;
        prev[neighbor] = current;
        record('update', 15, neighbor, newDistance);
        queue.push([newDistance, neighbor]);
        sort();
        record('push', 17, neighbor, newDistance);
      }
    }
    finished.push(current);
  }
  node = null;
  record('done', 18);
  return steps;
}
