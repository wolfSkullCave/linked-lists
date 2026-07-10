import { createNode, createLinkedList } from "./LinkedList.js";

const node_1 = createNode("hello");
const node_2 = createNode("world", node_1);

// console.log(node_1);
// console.log(node_2);

const myList = createLinkedList();
myList.append("Node 1");
myList.append("Node 2");

myList.print();
