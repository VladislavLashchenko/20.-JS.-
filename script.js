
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let curr = this.head;
    while (curr.next) {
      curr = curr.next;
    }
    curr.next = newNode;
  }

  deleteItem(data) {
    if (!this.head) return;

    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }

    let current = this.head;
    while (current.next && current.next.data !== data) {
      current = current.next;
    }

    if (current.next) {
      current.next = current.next.next;
    }
  }

  addNthElement(data, position) {
    const newNode = new Node(data);
    if (position === 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let current = this.head;
    let count = 0;

    while (current && count < position) {
      current = current.next;
      count++;
    }

    if (!current) return;

    newNode.next = current.next;
    current.next = newNode;
  }

  print() {
    let result = '';
    let curr = this.head;
    while (curr) {
      result += curr.data + ' -> ';
      curr = curr.next;
    }
    console.log(result + 'null');
  }
}

// Тестування LinkedList
const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.append(4);
console.log("Список після додавання:");
list.print();

list.deleteItem(3);
console.log("Список після видалення 3:");
list.print();

list.addNthElement(99, 1);
console.log("Список після вставки 99 після позиції 1:");
list.print();

class NumberedCollection {
  constructor() {
    this.store = {};
    this.count = 0;
  }

  add(value) {
    this.count++;
    this.store[`*${this.count}*`] = value;
  }

  get(key) {
    return this.store[key];
  }

  getAll() {
    return this.store;
  }
}

class NumberedCollectionWithIterator extends NumberedCollection {
  [Symbol.iterator]() {
    const keys = Object.keys(this.store).sort(
      (a, b) => parseInt(a.replace(/\*/g, '')) - parseInt(b.replace(/\*/g, ''))
    );
    let index = 0;
    const values = keys.map(k => this.store[k]);

    return {
      next: () => {
        if (index < values.length) {
          return { value: values[index++], done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
}

// Тестування NumberedCollection
const col = new NumberedCollectionWithIterator();
col.add("перший");
col.add("другий");
col.add("третій");
console.log("Ітерація по NumberedCollection:");
for (const val of col) {
  console.log(val);
}

function checkSequence(input, brackets = [['(', ')'], ['[', ']'], ['{', '}'], ['<', '>']]) {
  const stack = [];
  const openBrackets = brackets.map(pair => pair[0]);
  const closeBrackets = brackets.map(pair => pair[1]);

  const match = {};
  for (let [open, close] of brackets) {
    match[close] = open;
  }

  for (let char of input) {
    if (openBrackets.includes(char)) {
      stack.push(char);
    } else if (closeBrackets.includes(char)) {
      if (stack.pop() !== match[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

// Тестування перевірки дужок
console.log("Перевірка дужок:");
console.log("()(([])) =>", checkSequence("()(([]))")); // true
console.log("{][) =>", checkSequence("{][)")); // false
console.log("<{[()]}> =>", checkSequence("<{[()]}>")); // true
