from big_o import binary_search, first_item, has_duplicate, linear_search

# the functions give the right answers
assert first_item([7, 8, 9]) == (7, 1)
assert binary_search([1, 3, 5, 7], 5)[0] is True
assert binary_search([1, 3, 5, 7], 4)[0] is False
assert linear_search([4, 2, 9], 9) == (True, 3)
assert linear_search([4, 2, 9], 5) == (False, 3)
assert has_duplicate([1, 2, 1])[0] is True
assert has_duplicate([1, 2, 3]) == (False, 3)

# worst-case steps stated in visualization.md:
# items = list(range(n)), the target n is missing, and there are no duplicates
EXPECTED = {
    10: (1, 4, 10, 45),
    100: (1, 7, 100, 4950),
    1000: (1, 10, 1000, 499500),
}
for n, expected in EXPECTED.items():
    items = list(range(n))
    steps = (
        first_item(items)[1],
        binary_search(items, n)[1],
        linear_search(items, n)[1],
        has_duplicate(items)[1],
    )
    assert steps == expected, (n, steps)
# the search race in visualization.md
race = list(range(1, 17))
assert binary_search(race, 13) == (True, 4)
assert linear_search(race, 13) == (True, 13)
print("big_o ok")
