import { createLinkedList } from "./LinkedList.js";

const list = createLinkedList();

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
});
