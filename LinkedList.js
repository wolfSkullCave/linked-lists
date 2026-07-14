function createNode(value) {
  return { value, nextNode: null };
}

function createLinkedList() {
  let head = null;
  let tail = null;
  let size = 0;

  return {
    append(value) {
      const newNode = createNode(value);

      if (!head) {
        // If the list is empty, head and tail are both this node
        head = newNode;
        tail = newNode;
      } else {
        tail.nextNode = newNode;
        tail = newNode;
      }

      size++;
    },

    prepend(value) {
      const newNode = createNode(value);
      if (!head) {
        // If the list is empty, head and tail are both this node
        head = newNode;
        tail = newNode;
      } else {
        newNode.nextNode = head; // Point new node's next to the current head
        head = newNode; // Update head to be the new node
      }
      size++;
    },

    get size() {
      return size;
    },

    get head() {
      if (head) return head.value;
      return undefined;
    },

    get tail() {
      if (tail) return tail.value;
      return undefined;
    },

    at(index) {
      if (index > size) return undefined;

      let counter = 0;
      let currentNode = head;

      while (counter <= index) {
        if (counter === index) return currentNode.value;
        currentNode = currentNode.nextNode;
        counter++;
      }
    },

    pop() {
      if (!head) return undefined;

      let currentNode = head;
      head = head.nextNode;
      return currentNode.value;
    },

    contains(value, currentNode = head) {
      if (!currentNode) return false;
      if (currentNode.value === value) return true;
      return this.contains(value, currentNode.nextNode);
    },

    findIndex(value) {
      let currentNode = head;
      if (!currentNode) return -1;

      for (let i = 0; i <= size; i++) {
        if (currentNode.value === value) return i;
        currentNode = currentNode.nextNode;
      }

      return -1;
    },

    insertAt(index, ...values) {
      if (index < 0 || index > size)
        throw new RangeError(`Index: ${index} is out of bounds`);

      let prev = head;
      for (let i = 0; i < index; i++) prev = prev.nextNode;

      for (let v of values) {
        const newNode = createNode(v);
        newNode.nextNode = prev.nextNode;
        prev.nextNode = newNode;
        prev = newNode;
        size++;
      }
    },

    removeAt(index) {
      if (index < 0 || index >= size)
        throw new RangeError(`Index: ${index} is out of bounds`);

      let prev = head;
      for (let i = 0; i < index - 1; i++) prev = prev.nextNode;
      let current = prev.nextNode;
      prev.nextNode = current.nextNode;
    },

    toString() {
      let currentNode = head;
      if (!currentNode) return "";
      let result = [];

      for (let i = 0; i <= size; i++) {
        if (currentNode === null) {
          result.push("null");
          break;
        } else {
          result.push(`(${currentNode.value})`);
          currentNode = currentNode.nextNode;
        }
      }

      return result.join(" -> ");
    },

    print() {
      let current = head;
      let result = [];
      while (current) {
        result.push(current.value);
        current = current.nextNode;
      }
      return result.join(" -> ");
    },
  };
}

export { createLinkedList };
