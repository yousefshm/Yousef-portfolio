---
title: Dijkstra's Algorithm
---

## In short

- Finds the shortest distance from a start node to every other node.
- Works only when all edge weights are non-negative.
- Always picks the closest unfinished node, using a priority queue.
- Time: O((V + E) log V). Space: O(V + E).
- For a path between two given nodes with a good distance estimate, A* is often faster.

## Idea

Find the shortest distance from a start node to all others in a graph with non-negative weights. Like a map app that always expands from the closest place it has not finished yet.

## Key terms

- **Graph:** nodes connected by edges.
- **Edge weight:** the cost of crossing an edge, such as distance or time.
- **Priority queue:** a structure that always returns the smallest item first. In Python we use `heapq`.
- **Relaxation:** shortening a node's distance when a shorter route to it is found.
- **V and E:** the number of nodes and the number of edges.

## How it works

1. Start distance is 0; all others are infinity.
2. Pick the closest unfinished node.
3. For each neighbor: if going through this node is shorter, update it.
4. Mark the node finished and repeat while reachable nodes remain.

## Complexity

With a priority queue O((V + E) log V), space O(V + E).

## When to use

Network and road routing. Not with negative weights (use Bellman-Ford). With a single target and a good distance estimate, A* usually explores fewer nodes.

## Common mistakes

- Using it with negative weights, which gives wrong results without any error.
- Marking a node finished when it is pushed to the queue instead of when it is popped.
- Removing the `if d > dist[node]` check, so outdated queue entries are processed for nothing.
- Forgetting to keep `prev`, so you know the shortest distance but not the path.

## Check yourself

- Why do negative weights break it? It assumes a finished node can never get shorter.
- What if all weights are equal? Plain BFS is enough.

## References

- [heapq: Python documentation](https://docs.python.org/3/library/heapq.html)
- [Dijkstra's algorithm: Wikipedia](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)
- [A note on two problems in connexion with graphs: Dijkstra's original paper, 1959](https://doi.org/10.1007/BF01386390)
