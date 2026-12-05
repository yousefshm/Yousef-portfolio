import re
from pathlib import Path

from dijkstra import dijkstra

# the graph and expected result come from visualization.md
notes = (Path(__file__).parent / "visualization.md").read_text(encoding="utf-8")
graph = {}
for a, b, weight in re.findall(r"\b([A-Z])-([A-Z]) (\d+)", notes):
    graph.setdefault(a, {})[b] = int(weight)
    graph.setdefault(b, {})[a] = int(weight)

dist, prev = dijkstra(graph, "A")
assert dist == {"A": 0, "B": 3, "C": 2, "D": 8, "E": 11}, dist

path = ["E"]
while path[0] != "A":
    path.insert(0, prev[path[0]])
assert path == ["A", "C", "B", "D", "E"], path
print("dijkstra ok")
