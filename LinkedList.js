function createNode(value) {
  return { value, nextNode: null };
}

function createLinkedList() {
  let head = null;
  let tail = null;

  return {
    append(value) {
      const newNode = createNode(value);

      if (!head) {
        head = newNode;
        tail = newNode;
      } else {
        tail.next = newNode;
        tail = newNode;
      }
    },

    print() {
      let current = head;
      let result = [];
      while (current) {
        result.push(current.value);
        current = current.next;
      }
      console.log(result.join(" -> "));
    },
  };
}

export { createNode, createLinkedList };
