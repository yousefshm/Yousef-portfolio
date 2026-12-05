# O(1)
def first_item(items):
    steps = 1
    return items[0], steps


# O(log n)
def binary_search(sorted_items, target):
    steps = 0
    low, high = 0, len(sorted_items) - 1
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if sorted_items[mid] == target:
            return True, steps
        if sorted_items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return False, steps


# O(n)
def linear_search(items, target):
    steps = 0
    for item in items:
        steps += 1
        if item == target:
            return True, steps
    return False, steps


# O(n²)
def has_duplicate(items):
    steps = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            steps += 1
            if items[i] == items[j]:
                return True, steps
    return False, steps
