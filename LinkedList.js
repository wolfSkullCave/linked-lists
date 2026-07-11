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
        tail.next = newNode;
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
        newNode.next = head; // Point new node's next to the current head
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

    print() {
      let current = head;
      let result = [];
      while (current) {
        result.push(current.value);
        current = current.next;
      }
      return result.join(" -> ");
    },
  };
}

export { createLinkedList };
