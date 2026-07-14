import { createLinkedList } from "./LinkedList.js";

const list = createLinkedList();
const emptyList = createLinkedList();

test("append adds nodes to the end of the list", () => {
  list.append(10);
  list.append(20);

  expect(list.print()).toBe("10 -> 20");
});

test("prepend adds nodes to the start of the list", () => {
  list.prepend(30);

  expect(list.print()).toBe("30 -> 10 -> 20");
});

test("size() returns the total number of nodes in the list", () => {
  expect(list.size).toBe(3);
});

test("head should return the value of the first node in the list or undefined if the list is empty.", () => {
  expect(list.head).toBe(30);
  expect(emptyList.head).toBe(undefined);
});

test("tail should return the value of the last node in the list", () => {
  expect(list.tail).toBe(20);
  expect(emptyList.tail).toBe(undefined);
});

test("at(index) should return the value of the node at the given index. If there is no node at the given index it should return undefined", () => {
  expect(list.at(1)).toBe(10);
  expect(list.at(2)).toBe(20);
  expect(emptyList.at(1)).toBe(undefined);
});

test("pop() should remove the head node from the list and return its value. If used on an empty list, it should return undefined", () => {
  expect(list.pop()).toBe(30);
  expect(emptyList.pop()).toBe(undefined);
});

test("contains(value) returns true if the passed in value is in the list and returns false otherwise.", () => {
  expect(list.contains(20)).toBe(true);
  expect(emptyList.contains(10)).toBe(false);
});

test("findIndex(value) returns the index of the node containing the given value. If the value can’t be found in the list, it should return -1. If more than one node has a value matching the given value, it should return the index of the first node with the matching value.", () => {
  list.append(20);
  // console.log(list.print());
  expect(list.findIndex(20)).toBe(1);
  expect(emptyList.findIndex(10)).toBe(-1);
});

test("Convert the list into a string and preview it in the console.", () => {
  expect(list.toString()).toBe("(10) -> (20) -> (20) -> null");
  expect(emptyList.toString()).toBe("");
});

describe("Insert a new node into the list at a specified index without removing any existing nodes from the list.", () => {
  test("throws RangeError if index is below 0 or above the list's size", () => {
    expect(() => list.insertAt(-1, 99)).toThrow(RangeError);
    expect(() => list.insertAt(-1, 99)).toThrow("Index: -1 is out of bounds");
    expect(() => list.insertAt(list.size + 1, 42)).toThrow(RangeError);
    expect(() => list.insertAt(list.size + 1, 42)).toThrow(
      `Index: ${list.size + 1} is out of bounds`,
    );
  });

  test("test insertAt(index, ...value)", () => {
    list.insertAt(2, 30, 40);
    expect(list.toString()).toBe(
      "(10) -> (20) -> (20) -> (30) -> (40) -> null",
    );
  });
});

describe("Remove a node at a given index. If the given index is out of bounds (below 0 or greater than or equal to the list's size), throw a RangeError.", () => {
  test("Throw a RangeError if index is out of bounds", () => {
    expect(() => emptyList.removeAt(1)).toThrow(RangeError);
  });

  test("Test removeAt(index) method", () => {
    list.removeAt(1);

    expect(list.toString()).toBe("(10) -> (20) -> (30) -> (40) -> null");
  });
});
