// Old bookmarks still open a unit, but a short guide is not a completed whole unit.
const destinations: Record<string, string> = {
  "computer-fundamentals/how-computers-work": "computer-fundamentals/unit-1",
  "computer-fundamentals/memory-and-storage": "computer-fundamentals/unit-1",
  "computer-fundamentals/binary-numbers": "computer-fundamentals/unit-1",
  "computer-fundamentals/operating-systems": "computer-fundamentals/unit-1",
  "python-programming/variables-and-types": "python-programming/unit-1",
  "python-programming/conditions": "python-programming/unit-2",
  "python-programming/loops": "python-programming/unit-2",
  "python-programming/functions": "python-programming/unit-3",
  "database-management/relational-tables": "database-management/unit-2",
  "database-management/keys": "database-management/unit-2",
  "database-management/select-queries": "database-management/unit-3",
  "database-management/normalization": "database-management/unit-4",
  "data-structures/arrays": "data-structures/unit-2",
  "data-structures/stacks-and-queues": "data-structures/unit-4",
  "basic-mathematics/sets": "basic-mathematics/unit-1",
  "basic-mathematics/functions": "basic-mathematics/unit-1",
  "java-programming/classes-and-objects": "java-programming/unit-2",
  "java-programming/encapsulation": "java-programming/unit-2",
};
export const unitDestination = (key: string): string =>
  Object.prototype.hasOwnProperty.call(destinations, key)
    ? destinations[key]
    : key;
