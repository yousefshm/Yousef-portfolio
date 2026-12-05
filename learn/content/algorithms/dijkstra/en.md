---
title: Dijkstra's Algorithm
---

## Idea

Find the shortest distance from a start node to all others in a graph with non-negative weights. Like a map app that always expands from the closest place it has not finished yet.

## How it works

1. Start distance is 0; all others are infinity.
2. Pick the closest unfinished node.
3. For each neighbor: if going through this node is shorter, update it.
4. Mark the node finished and repeat while reachable nodes remain.

## Complexity

With a priority queue O((V + E) log V), space O(V + E).

## When to use

Network and road routing. Not with negative weights (use Bellman-Ford). With a single target and a good distance estimate, A* usually explores fewer nodes.

## Check yourself

- Why do negative weights break it? It assumes a finished node can never get shorter.
- What if all weights are equal? Plain BFS is enough.
