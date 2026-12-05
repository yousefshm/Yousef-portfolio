# Dijkstra's Algorithm | خوارزمية ديكسترا

## العربية
**الفكرة:** إيجاد أقصر مسافة من نقطة بداية إلى بقية النقاط في رسم بياني أوزانه غير سالبة. مثل تطبيق خرائط يوسّع بحثه من أقرب مكان لم يزره بعد.

**كيف تعمل:**
1. مسافة البداية 0، وبقية النقاط ما لا نهاية.
2. اختر أقرب نقطة لم تُعتمد بعد.
3. لكل جار: إذا كان الوصول إليه عبرها أقصر، حدّث مسافته.
4. اعتمد النقطة وكرر حتى لا يبقى ما يمكن الوصول إليه.

**التعقيد:** مع طابور الأولوية O((V + E) log V)، والذاكرة O(V + E).

**متى تستخدمها:** توجيه الشبكات والطرق. لا تستخدمها مع الأوزان السالبة (استخدم Bellman-Ford). وإذا كان لديك هدف واحد وتقدير جيد للمسافة إليه، فخوارزمية A* غالباً تفحص نقاطاً أقل.

**اختبر نفسك:**
- لماذا تفشل مع الأوزان السالبة؟ لأنها تفترض أن مسافة النقطة المعتمدة لن تقصر لاحقاً.
- ماذا يحدث لو كانت كل الأوزان متساوية؟ يكفي البحث بالعرض BFS.

## English
**Idea:** Find the shortest distance from a start node to all others in a graph with non-negative weights. Like a map app that always expands from the closest place it has not finished yet.

**How it works:**
1. Start distance is 0; all others are infinity.
2. Pick the closest unfinished node.
3. For each neighbor: if going through this node is shorter, update it.
4. Mark the node finished and repeat while reachable nodes remain.

**Complexity:** with a priority queue O((V + E) log V), space O(V + E).

**When to use:** network and road routing. Not with negative weights (use Bellman-Ford). With a single target and a good distance estimate, A* usually explores fewer nodes.

**Check yourself:**
- Why do negative weights break it? It assumes a finished node can never get shorter.
- What if all weights are equal? Plain BFS is enough.

## Code
```python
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
```

## Visualization
Undirected graph, edges: A-B 4, A-C 2, C-B 1, B-D 5, C-D 8, D-E 3, C-E 10.
Show distance table and priority queue. Highlight final path to E.
From A the result must be A=0, B=3, C=2, D=8, E=11; path to E: A, C, B, D, E.
