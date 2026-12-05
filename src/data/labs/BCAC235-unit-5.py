"""FWU BCA: trees and graphs. Run with Python 3.8+ (standard library only)."""
from collections import deque
from dataclasses import dataclass
from heapq import heapify, heappop, heappush
from itertools import count


@dataclass
class Node:
    key: int
    left: object = None
    right: object = None
    height: int = 1


def height(node):
    return node.height if node else 0


def update(node):
    node.height = 1 + max(height(node.left), height(node.right))


def rotate_right(root):
    new_root = root.left
    root.left, new_root.right = new_root.right, root
    update(root)
    update(new_root)
    return new_root


def rotate_left(root):
    new_root = root.right
    root.right, new_root.left = new_root.left, root
    update(root)
    update(new_root)
    return new_root


def insert(root, key, avl=False):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key, avl)
    elif key > root.key:
        root.right = insert(root.right, key, avl)
    else:
        raise ValueError("This exercise assumes distinct keys")
    update(root)
    if avl:
        balance = height(root.left) - height(root.right)
        if balance > 1:
            if key > root.left.key:
                root.left = rotate_left(root.left)
            print("Right rotation at", root.key)
            return rotate_right(root)
        if balance < -1:
            if key < root.right.key:
                root.right = rotate_right(root.right)
            print("Left rotation at", root.key)
            return rotate_left(root)
    return root


def build(keys, avl=False):
    root = None
    for key in keys:
        root = insert(root, key, avl)
    return root


def traversal(root, order):
    if not root:
        return []
    left, right = traversal(root.left, order), traversal(root.right, order)
    return {"pre": [root.key] + left + right,
            "in": left + [root.key] + right,
            "post": left + right + [root.key]}[order]


def draw(root, prefix="", edge="root"):
    if root:
        print(prefix + edge + ": " + str(root.key))
        draw(root.left, prefix + "  ", "L")
        draw(root.right, prefix + "  ", "R")


def max_heap(keys):
    heap = []
    for key in keys:
        heap.append(key)
        child = len(heap) - 1
        while child and heap[(child - 1) // 2] < heap[child]:
            parent = (child - 1) // 2
            heap[parent], heap[child] = heap[child], heap[parent]
            child = parent
    return heap


def huffman(frequencies):
    serial = count()  # Tie-breaking never compares incompatible tree nodes.
    heap = [(weight, next(serial), symbol) for symbol, weight in frequencies.items()]
    heapify(heap)
    while len(heap) > 1:
        a, _, left = heappop(heap)
        b, _, right = heappop(heap)
        heappush(heap, (a + b, next(serial), (left, right)))
    result = {}

    def walk(node, bits):
        if isinstance(node, str):
            result[node] = bits or "0"
        else:
            walk(node[0], bits + "0")
            walk(node[1], bits + "1")

    if heap:
        walk(heap[0][2], "")
    return result


def adjacency(vertices, edges, directed=False):
    graph = {v: [] for v in vertices}
    for u, v in edges:
        graph[u].append(v)
        if not directed:
            graph[v].append(u)
    return {v: sorted(neighbours) for v, neighbours in graph.items()}


def bfs(graph, start):
    queue, seen, order = deque([start]), {start}, []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
    return order


def dfs(graph, start):
    seen, order = set(), []

    def visit(u):
        seen.add(u)
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                visit(v)

    visit(start)
    return order


def topological(graph):
    degrees = {v: 0 for v in graph}
    for neighbours in graph.values():
        for v in neighbours:
            degrees[v] += 1
    ready = deque(v for v in graph if degrees[v] == 0)
    order = []
    while ready:
        u = ready.popleft()
        order.append(u)
        for v in graph[u]:
            degrees[v] -= 1
            if degrees[v] == 0:
                ready.append(v)
    if len(order) != len(graph):
        raise ValueError("A cycle prevents topological ordering")
    return order


def kruskal(vertices, edges):
    parent = {v: v for v in vertices}

    def find(v):
        while v != parent[v]:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    tree = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        a, b = find(u), find(v)
        if a != b:
            parent[a] = b
            tree.append((u, v, w))
    if len(tree) != len(parent) - 1:
        raise ValueError("The graph is disconnected")
    return tree


def shortest_path(vertices, edges, start, end):
    graph = {v: [] for v in vertices}
    for u, v, w in edges:
        if w < 0:
            raise ValueError("Dijkstra requires nonnegative edge weights")
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist, previous, ready = {start: 0}, {}, [(0, start)]
    while ready:
        cost, u = heappop(ready)
        if cost != dist[u]:
            continue
        if u == end:
            path = [end]
            while path[-1] != start:
                path.append(previous[path[-1]])
            return cost, list(reversed(path))
        for v, w in graph[u]:
            if cost + w < dist.get(v, float("inf")):
                dist[v], previous[v] = cost + w, u
                heappush(ready, (dist[v], v))
    return float("inf"), []


if __name__ == "__main__":
    print("First sequence: using BST insertion as the construction convention")
    first = build([55, 31, 63, 22, 34, 53, 70])
    draw(first)
    for order in ["pre", "in", "post"]:
        print(order, traversal(first, order))
    second = build([41, 24, 61, 13, 29, 48, 68])
    draw(second)
    assert traversal(second, "in") == [13, 24, 29, 41, 48, 61, 68]
    print("AVL sequence: no rotations needed for these particular keys")
    draw(build([34, 22, 39, 12, 23, 51, 7], avl=True))
    heap = max_heap([13, 21, 14, 31, 44])
    print("Max heap (levels):", heap[:1], heap[1:3], heap[3:])
    print("Huffman codes:", huffman({"A": 5, "B": 9, "C": 12, "D": 13}))
    arcs = [("A", "C"), ("B", "C"), ("C", "D"), ("C", "E")]
    dag = adjacency("ABCDE", arcs, directed=True)
    print("Directed:", dag, "Topological order:", topological(dag))
    print("Undirected:", adjacency("ABCDE", arcs))
    graph = adjacency("ABCDEF", [("A","B"),("A","C"),("B","D"),("B","E"),("C","F")])
    print("BFS:", bfs(graph, "A"), "DFS:", dfs(graph, "A"))
    weighted = [("A","B",4),("A","C",2),("B","C",1),("B","D",5),("C","D",8)]
    tree = kruskal("ABCD", weighted)
    print("MST:", tree, "total", sum(e[2] for e in tree))
    print("Shortest path:", shortest_path("ABCD", weighted, "A", "D"))
    assert shortest_path("ABCD", weighted, "A", "D") == (8, ["A","C","B","D"])