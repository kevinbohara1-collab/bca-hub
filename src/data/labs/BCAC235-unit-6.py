"""FWU BCA: searching, sorting, and hashing. Run with Python 3.8+."""


def search(values, key, binary=False):
    """Return index and element probes. Binary search requires sorted input."""
    probes = []
    if binary:
        lo, hi = 0, len(values) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            probes.append(values[mid])
            if values[mid] == key:
                return mid, probes
            if values[mid] < key:
                lo = mid + 1
            else:
                hi = mid - 1
    else:
        for i, value in enumerate(values):
            probes.append(value)
            if value == key:
                return i, probes
    return -1, probes


def linear_probe(keys, size=10):
    table = [None] * size
    for key in keys:
        for offset in range(size):
            slot = (key + offset) % size
            if table[slot] in (None, key):
                table[slot] = key
                break
        else:
            raise ValueError("Table is full")
    return table


def elementary(values, method, trace=False):
    a = list(values)
    n = len(a)
    if method not in ("bubble", "selection", "insertion"):
        raise ValueError("Unknown method")
    for i in range(n - 1):
        if method == "bubble":
            swapped = False
            for j in range(n - 1 - i):
                if a[j] > a[j+1]:
                    a[j], a[j+1] = a[j+1], a[j]
                    swapped = True
            if not swapped:
                break
        elif method == "selection":
            smallest = min(range(i, n), key=lambda pos: a[pos])
            a[i], a[smallest] = a[smallest], a[i]
        else:
            j, item = i + 1, a[i+1]
            while j > 0 and a[j-1] > item:
                a[j] = a[j-1]
                j -= 1
            a[j] = item
        if trace:
            print(method, "pass", i+1, a)
    return a


def merge_sort(a):
    if len(a) < 2:
        return list(a)
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]


def quick_sort(a):
    """Readable three-way version using extra lists, not in-place partitioning."""
    if len(a) < 2:
        return list(a)
    pivot = a[0]
    lo, eq, hi = [], [], []
    for value in a:
        (lo if value < pivot else hi if value > pivot else eq).append(value)
    return quick_sort(lo) + eq + quick_sort(hi)


def heap_sort(values, trace=False):
    a = list(values)

    def repair(root, end):
        while 2*root + 1 < end:
            child = 2*root + 1
            if child+1 < end and a[child] < a[child+1]:
                child += 1
            if a[root] >= a[child]:
                break
            a[root], a[child] = a[child], a[root]
            root = child

    for i in range(len(a)//2 - 1, -1, -1):
        repair(i, len(a))
    if trace:
        print("Initial heap:", a)
    for end in range(len(a)-1, 0, -1):
        a[0], a[end] = a[end], a[0]
        repair(0, end)
        if trace:
            print("Active heap:", a[:end], "sorted suffix:", a[end:])
    return a


if __name__ == "__main__":
    sequence = [5, 9, 12, 18, 21, 27, 33]
    for binary in [False, True]:
        index, probes = search(sequence, 21, binary)
        print("Binary" if binary else "Sequential", index, probes, len(probes), "probes")
    print("Key / Division / Tens digit / Digit folding / Third digit of four-digit square")
    for k in [23, 45, 12, 67, 34]:
        print(k, k % 10, (k//10) % 10, sum(map(int, str(k))) % 10, int(f"{k*k:04d}"[2]))
    print("Linear probing:", linear_probe([12, 22, 32, 42]))
    for method in ["bubble", "selection", "insertion"]:
        assert elementary([29,10,14,37,13], method, True) == [10,13,14,29,37]
    data = [38,27,43,3,9,82,10]
    print("Merge:", merge_sort(data), "Quick:", quick_sort(data))
    print("Heap:", heap_sort(data, True))
    for test in [[], [7], [2,2,0,-1], data]:
        for sort in [merge_sort, quick_sort, heap_sort]:
            assert sort(test) == sorted(test)
    print("All sorting checks passed.")