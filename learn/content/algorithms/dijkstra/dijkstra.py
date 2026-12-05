import heapq

def dijkstra(graph, start):
    dist = {node: float("inf") for node in graph}
    prev = {}
    dist[start] = 0
    queue = [(0, start)]
    while queue:
        d, node = heapq.heappop(queue)
        if d > dist[node]:
            continue
        for neighbor, weight in graph[node].items():
            new_d = d + weight
            if new_d < dist[neighbor]:
                dist[neighbor] = new_d
                prev[neighbor] = node
                heapq.heappush(queue, (new_d, neighbor))
    return dist, prev
