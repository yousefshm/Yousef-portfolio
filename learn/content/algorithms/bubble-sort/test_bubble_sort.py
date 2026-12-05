from bubble_sort import bubble_sort

# expected result stated in visualization.md
assert bubble_sort([5, 1, 4, 2, 8]) == [1, 2, 4, 5, 8]
assert bubble_sort([]) == []
assert bubble_sort([3]) == [3]
assert bubble_sort([2, 2, 1]) == [1, 2, 2]

items = [2, 1]
bubble_sort(items)
assert items == [2, 1], "the input list must not change"
print("bubble_sort ok")
