import type { Exercise } from "./types";

export const exercises076To100: Exercise[] = [
  {
    number: 76,
    slug: "partial-application",
    functionName: "partialApplication",
    difficulty: "Advanced",
    topics: ["Closures", "Higher-Order Functions"],
    prompt: "Build a helper that pre-fills some arguments of a function, like fixing a discount rate once and reusing it for many prices.",
    contract: "partialApplication(fn, ...presetArgs) returns a new function. Calling that function invokes fn with the preset arguments first, followed by any arguments supplied at call time, and returns fn's result. The returned function must preserve the this value it is called with. It may be called any number of times, with zero or more preset and later arguments.",
    examples: [
      { input: "partialApplication((a, b, c) => a + b + c, 1, 2)(3)", output: "6" },
      { input: "partialApplication((greeting, name) => greeting + ' ' + name, 'Hello')('Dilan')", output: "'Hello Dilan'" },
    ],
    starterCode: `function partialApplication(fn, ...presetArgs) {
  // TODO: return a function that calls fn with presetArgs first,
  // then the arguments it receives, preserving this.
  return undefined;
}`,
    tests: [
      { name: "preset arguments come before later arguments", code: "partialApplication((a, b, c) => a + b + c, 1, 2)(3)", expected: "6" },
      { name: "works with no preset arguments", code: "partialApplication((a, b) => a * b)(4, 5)", expected: "20" },
      { name: "works with no later arguments", code: "partialApplication((a, b) => a - b, 10, 3)()", expected: "7" },
      { name: "preserves the caller's this value", code: "(() => { const obj = { factor: 3, multiply: function (a, b) { return this.factor * a * b; } }; const withFour = partialApplication(obj.multiply, 4); return withFour.call(obj, 5); })()", expected: "60" },
      { name: "builds strings from preset and later parts", code: "partialApplication((greeting, name, punct) => greeting + ' ' + name + punct, 'Hello')('Dilan', '!')", expected: "'Hello Dilan!'" },
      { name: "returned function can be reused independently", code: "(() => { const addFive = partialApplication((a, b) => a + b, 5); return [addFive(1), addFive(10), addFive(0)]; })()", expected: "[6, 15, 5]" },
    ],
    hints: [
      "The preset arguments need to be remembered after partialApplication returns. Which JavaScript feature keeps them alive?",
      "Return a regular function (not an arrow function) so it receives its own this value, and combine the two argument lists with spread syntax.",
      "Inside the returned function, call fn.apply(this, [...presetArgs, ...laterArgs]) and return the result.",
    ],
    solution: `function partialApplication(fn, ...presetArgs) {
  return function (...laterArgs) {
    return fn.apply(this, [...presetArgs, ...laterArgs]);
  };
}`,
    explanation: {
      keyIdea: "A closure captures the preset arguments, and apply forwards both the combined argument list and the call-time this value.",
      commonPitfall: "Using an arrow function for the returned function loses the caller's this, and putting later arguments before preset ones silently changes the meaning.",
    },
  },
  {
    number: 77,
    slug: "compose-functions",
    functionName: "composeFunctions",
    difficulty: "Advanced",
    topics: ["Higher-Order Functions", "Closures"],
    prompt: "Create a pipeline builder that chains small transformation steps, such as trimming, upper-casing and punctuating a label, into one function.",
    contract: "composeFunctions(...fns) returns a function that applies the given functions right to left: the last function runs first and each earlier function receives the previous result. The rightmost function may receive multiple arguments; every other function receives exactly one. With zero functions, the returned function is the identity function and returns its argument unchanged. With one function, it behaves like that function.",
    examples: [
      { input: "composeFunctions((x) => x + 1, (x) => x * 2)(3)", output: "7", explanation: "Doubling happens first (3 * 2 = 6), then adding one gives 7." },
      { input: "composeFunctions()(42)", output: "42" },
    ],
    starterCode: `function composeFunctions(...fns) {
  // TODO: return a function applying fns right to left.
  // Zero functions should give the identity function.
  return undefined;
}`,
    tests: [
      { name: "applies functions right to left", code: "composeFunctions((x) => x + 1, (x) => x * 2)(3)", expected: "7" },
      { name: "order matters when functions are swapped", code: "composeFunctions((x) => x * 2, (x) => x + 1)(3)", expected: "8" },
      { name: "zero functions returns identity", code: "composeFunctions()(42)", expected: "42" },
      { name: "a single function behaves like itself", code: "composeFunctions((x) => x * x)(9)", expected: "81" },
      { name: "rightmost function may take multiple arguments", code: "composeFunctions((x) => x * 10, (a, b) => a + b)(2, 3)", expected: "50" },
      { name: "chains a string pipeline", code: "composeFunctions((s) => s + '!', (s) => s.toUpperCase(), (s) => s.trim())('  hi  ')", expected: "'HI!'" },
    ],
    hints: [
      "Think of mathematical composition: compose(f, g)(x) means f(g(x)). Which end of the list runs first?",
      "Start by calling the last function with all the supplied arguments, then feed its result backwards through the rest.",
      "Loop from fns.length - 2 down to 0, each time replacing result with fns[i](result); handle the empty list as a special case first.",
    ],
    solution: `function composeFunctions(...fns) {
  if (fns.length === 0) {
    return function (value) {
      return value;
    };
  }
  return function (...args) {
    let result = fns[fns.length - 1].apply(this, args);
    for (let i = fns.length - 2; i >= 0; i--) {
      result = fns[i].call(this, result);
    }
    return result;
  };
}`,
    explanation: {
      keyIdea: "Composition threads one value backwards through the function list, with only the rightmost function receiving the original argument list.",
      commonPitfall: "Applying the functions left to right (like a pipe) gives plausible-looking but wrong answers whenever the steps do not commute.",
    },
  },
  {
    number: 78,
    slug: "create-bank-account",
    functionName: "createBankAccount",
    difficulty: "Advanced",
    topics: ["Closures", "Encapsulation"],
    prompt: "Model a small bank account whose balance can only change through deposits and withdrawals, never by reaching in and editing it directly.",
    contract: "createBankAccount(initialBalance = 0) returns an object with deposit(amount), withdraw(amount) and getBalance(). The initial balance must be a finite number greater than or equal to 0, otherwise an Error is thrown. Deposit and withdraw amounts must be finite positive numbers, otherwise an Error is thrown and the balance is unchanged. Withdrawing more than the balance throws an Error and leaves the balance unchanged. deposit and withdraw return the new balance. Separate accounts are fully independent.",
    examples: [
      { input: "const account = createBankAccount(100); account.deposit(50); account.getBalance()", output: "150" },
      { input: "createBankAccount().getBalance()", output: "0" },
    ],
    starterCode: `function createBankAccount(initialBalance = 0) {
  // TODO: keep the balance private in a closure and return
  // { deposit, withdraw, getBalance } with the validation rules.
  return undefined;
}`,
    tests: [
      { name: "deposits and withdrawals update and return the balance", code: "(() => { const account = createBankAccount(100); return [account.getBalance(), account.deposit(50), account.withdraw(30), account.getBalance()]; })()", expected: "[100, 150, 120, 120]" },
      { name: "defaults to a zero balance", code: "(() => { const account = createBankAccount(); return [account.getBalance(), account.deposit(25), account.getBalance()]; })()", expected: "[0, 25, 25]" },
      { name: "rejects non-positive and non-number deposits", code: "(() => { const account = createBankAccount(40); const names = []; for (const bad of [0, -5, '10', NaN]) { try { account.deposit(bad); names.push('no throw'); } catch (error) { names.push(error.name); } } return [names, account.getBalance()]; })()", expected: "[['Error', 'Error', 'Error', 'Error'], 40]" },
      { name: "rejects withdrawals above the balance without changing it", code: "(() => { const account = createBankAccount(30); let name = 'no throw'; try { account.withdraw(31); } catch (error) { name = error.name; } return [name, account.getBalance()]; })()", expected: "['Error', 30]" },
      { name: "allows withdrawing the exact balance", code: "(() => { const account = createBankAccount(75); return [account.withdraw(75), account.getBalance()]; })()", expected: "[0, 0]" },
      { name: "separate accounts do not share state", code: "(() => { const first = createBankAccount(10); const second = createBankAccount(200); first.deposit(5); second.withdraw(50); return [first.getBalance(), second.getBalance()]; })()", expected: "[15, 150]" },
    ],
    hints: [
      "The balance should live in a variable inside createBankAccount, not as a property on the returned object.",
      "Write one small validation helper used by both deposit and withdraw: the amount must be a finite number greater than zero.",
      "Validate before mutating, check funds before subtracting, and return the updated balance from both mutating methods.",
    ],
    solution: `function createBankAccount(initialBalance = 0) {
  if (typeof initialBalance !== 'number' || !Number.isFinite(initialBalance) || initialBalance < 0) {
    throw new Error('Initial balance must be a finite number of at least 0');
  }
  let balance = initialBalance;
  function validateAmount(amount) {
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
      throw new Error('Amount must be a finite positive number');
    }
  }
  return {
    deposit(amount) {
      validateAmount(amount);
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      validateAmount(amount);
      if (amount > balance) {
        throw new Error('Insufficient funds');
      }
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}`,
    explanation: {
      keyIdea: "Closure state gives true privacy: the balance variable is reachable only through the three returned methods.",
      commonPitfall: "Validating after mutating, or forgetting NaN and non-number amounts, lets the balance become corrupted instead of rejecting the operation.",
    },
  },
  {
    number: 79,
    slug: "create-event-emitter",
    functionName: "createEventEmitter",
    difficulty: "Advanced",
    topics: ["Closures", "Data Structures"],
    prompt: "Build the tiny publish/subscribe hub behind things like button clicks and order-status notifications: register listeners, fire events, and clean up.",
    contract: "createEventEmitter() returns { on, off, once, emit }. on(event, listener) registers listener for the named event. emit(event, ...args) calls that event's listeners in registration order with the given arguments and returns how many listeners were called; emitting an event with no listeners returns 0. once(event, listener) registers a listener that is removed after its first invocation. off(event, listener) removes registrations of that listener for that event and is a no-op for unknown events or listeners. Different events are independent.",
    examples: [
      { input: "const emitter = createEventEmitter(); emitter.on('saved', (id) => id); emitter.emit('saved', 7)", output: "1" },
      { input: "createEventEmitter().emit('nothing')", output: "0" },
    ],
    starterCode: `function createEventEmitter() {
  // TODO: return { on, off, once, emit } tracking listeners per event.
  return undefined;
}`,
    tests: [
      { name: "calls listeners in registration order with arguments", code: "(() => { const emitter = createEventEmitter(); const seen = []; emitter.on('order', (id, total) => seen.push('first:' + id + ':' + total)); emitter.on('order', (id) => seen.push('second:' + id)); const count = emitter.emit('order', 9, 250); return [count, seen]; })()", expected: "[2, ['first:9:250', 'second:9']]" },
      { name: "once listeners run only on the first emit", code: "(() => { const emitter = createEventEmitter(); let calls = 0; emitter.once('ready', () => { calls += 1; }); return [emitter.emit('ready'), emitter.emit('ready'), calls]; })()", expected: "[1, 0, 1]" },
      { name: "off removes a registered listener", code: "(() => { const emitter = createEventEmitter(); const seen = []; const listener = () => seen.push('ran'); emitter.on('ping', listener); emitter.off('ping', listener); return [emitter.emit('ping'), seen]; })()", expected: "[0, []]" },
      { name: "events are independent and unknown events return zero", code: "(() => { const emitter = createEventEmitter(); const seen = []; emitter.on('a', () => seen.push('a')); emitter.on('b', () => seen.push('b')); return [emitter.emit('a'), emitter.emit('missing'), seen]; })()", expected: "[1, 0, ['a']]" },
      { name: "mixing once and regular listeners keeps order and counts", code: "(() => { const emitter = createEventEmitter(); const seen = []; emitter.on('tick', () => seen.push('regular')); emitter.once('tick', () => seen.push('once')); const first = emitter.emit('tick'); const second = emitter.emit('tick'); return [first, second, seen]; })()", expected: "[2, 1, ['regular', 'once', 'regular']]" },
      { name: "off with unknown event or listener is a harmless no-op", code: "(() => { const emitter = createEventEmitter(); let calls = 0; emitter.on('x', () => { calls += 1; }); emitter.off('nope', () => {}); emitter.off('x', () => {}); return [emitter.emit('x'), calls]; })()", expected: "[1, 1]" },
    ],
    hints: [
      "You need to group listeners by event name while remembering registration order. A Map from event name to an array works well.",
      "Store each registration as an object holding the listener plus a flag for whether it is a once listener.",
      "On emit, iterate over a copy of the list, remove once registrations before calling them, count the calls, and return the count.",
    ],
    solution: `function createEventEmitter() {
  const listenersByEvent = new Map();
  function add(event, listener, once) {
    if (!listenersByEvent.has(event)) {
      listenersByEvent.set(event, []);
    }
    listenersByEvent.get(event).push({ listener: listener, once: once });
  }
  return {
    on(event, listener) {
      add(event, listener, false);
    },
    once(event, listener) {
      add(event, listener, true);
    },
    off(event, listener) {
      const entries = listenersByEvent.get(event);
      if (!entries) {
        return;
      }
      listenersByEvent.set(event, entries.filter((entry) => entry.listener !== listener));
    },
    emit(event, ...args) {
      const entries = listenersByEvent.get(event);
      if (!entries || entries.length === 0) {
        return 0;
      }
      let called = 0;
      for (const entry of [...entries]) {
        if (entry.once) {
          const current = listenersByEvent.get(event);
          listenersByEvent.set(event, current.filter((item) => item !== entry));
        }
        entry.listener(...args);
        called += 1;
      }
      return called;
    },
  };
}`,
    explanation: {
      keyIdea: "A Map of event names to ordered registration records supports on, off, once and emit with one consistent structure.",
      commonPitfall: "Removing once listeners while iterating the live array can skip the next listener; iterate over a snapshot instead.",
    },
  },
  {
    number: 80,
    slug: "create-queue",
    functionName: "createQueue",
    difficulty: "Advanced",
    topics: ["Data Structures", "Closures"],
    prompt: "Implement a first-in, first-out queue, like a print queue or a line of customers waiting to be served.",
    contract: "createQueue() returns { enqueue, dequeue, peek, size, isEmpty }. enqueue(value) adds a value to the back. dequeue() removes and returns the front value, or undefined when the queue is empty. peek() returns the front value without removing it, or undefined when empty. size() is a method returning how many values are queued, and isEmpty() returns whether that count is zero. Values come out in the order they went in, including when enqueue and dequeue calls are interleaved.",
    examples: [
      { input: "const queue = createQueue(); queue.enqueue('a'); queue.enqueue('b'); queue.dequeue()", output: "'a'" },
      { input: "createQueue().dequeue()", output: "undefined" },
    ],
    starterCode: `function createQueue() {
  // TODO: return { enqueue, dequeue, peek, size, isEmpty }
  // with first-in, first-out ordering.
  return undefined;
}`,
    tests: [
      { name: "dequeues in first-in, first-out order", code: "(() => { const queue = createQueue(); queue.enqueue('a'); queue.enqueue('b'); queue.enqueue('c'); return [queue.dequeue(), queue.dequeue(), queue.dequeue()]; })()", expected: "['a', 'b', 'c']" },
      { name: "empty queue dequeues and peeks as undefined", code: "(() => { const queue = createQueue(); return [queue.dequeue(), queue.peek(), queue.size(), queue.isEmpty()]; })()", expected: "[undefined, undefined, 0, true]" },
      { name: "peek shows the front without removing it", code: "(() => { const queue = createQueue(); queue.enqueue(10); queue.enqueue(20); return [queue.peek(), queue.size(), queue.dequeue(), queue.peek()]; })()", expected: "[10, 2, 10, 20]" },
      { name: "size and isEmpty track enqueue and dequeue", code: "(() => { const queue = createQueue(); const states = [queue.isEmpty()]; queue.enqueue('x'); states.push(queue.size(), queue.isEmpty()); queue.dequeue(); states.push(queue.size(), queue.isEmpty()); return states; })()", expected: "[true, 1, false, 0, true]" },
      { name: "interleaved operations keep the correct order", code: "(() => { const queue = createQueue(); queue.enqueue(1); queue.enqueue(2); const first = queue.dequeue(); queue.enqueue(3); queue.enqueue(4); return [first, queue.dequeue(), queue.dequeue(), queue.dequeue(), queue.isEmpty()]; })()", expected: "[1, 2, 3, 4, true]" },
      { name: "holds objects and falsy values faithfully", code: "(() => { const queue = createQueue(); queue.enqueue(0); queue.enqueue(null); queue.enqueue(false); return [queue.dequeue(), queue.dequeue(), queue.dequeue()]; })()", expected: "[0, null, false]" },
    ],
    hints: [
      "An array can model the queue, but repeatedly removing from the front with shift is slow for long queues. Can you track where the front is instead?",
      "Keep an items array plus a head index: enqueue pushes, dequeue reads items[head] and advances head.",
      "size() is items.length - head; when head catches up with the length, reset both so the array does not grow forever.",
    ],
    solution: `function createQueue() {
  let items = [];
  let head = 0;
  return {
    enqueue(value) {
      items.push(value);
    },
    dequeue() {
      if (head >= items.length) {
        return undefined;
      }
      const value = items[head];
      items[head] = undefined;
      head += 1;
      if (head === items.length) {
        items = [];
        head = 0;
      }
      return value;
    },
    peek() {
      return head < items.length ? items[head] : undefined;
    },
    size() {
      return items.length - head;
    },
    isEmpty() {
      return items.length - head === 0;
    },
  };
}`,
    explanation: {
      keyIdea: "A head index into an array gives constant-time dequeue without shifting every remaining element.",
      commonPitfall: "Exposing size as a number property instead of a method, or forgetting the empty-queue undefined cases.",
    },
  },
  {
    number: 81,
    slug: "create-min-stack",
    functionName: "createMinStack",
    difficulty: "Advanced",
    topics: ["Data Structures", "Closures"],
    prompt: "Build a stack of readings that can always report its smallest value instantly, without scanning everything each time you ask.",
    contract: "createMinStack() returns { push, pop, peek, getMin, size }. push(value) adds a number on top, pop() removes and returns the top value, peek() returns the top value without removing it, getMin() returns the smallest value currently in the stack, and size() returns how many values are stored. pop, peek and getMin on an empty stack return undefined. getMin must work in constant time conceptually, so the minimum has to be tracked as values are pushed and popped rather than searched for. Duplicate minimum values must be handled correctly.",
    examples: [
      { input: "const stack = createMinStack(); stack.push(5); stack.push(3); stack.push(8); stack.getMin()", output: "3" },
      { input: "createMinStack().getMin()", output: "undefined" },
    ],
    starterCode: `function createMinStack() {
  // TODO: return { push, pop, peek, getMin, size } where getMin
  // is tracked incrementally instead of scanning the stack.
  return undefined;
}`,
    tests: [
      { name: "tracks the minimum as values are pushed", code: "(() => { const stack = createMinStack(); stack.push(5); const first = stack.getMin(); stack.push(3); const second = stack.getMin(); stack.push(8); return [first, second, stack.getMin(), stack.peek(), stack.size()]; })()", expected: "[5, 3, 3, 8, 3]" },
      { name: "popping the minimum reveals the previous minimum", code: "(() => { const stack = createMinStack(); stack.push(4); stack.push(2); stack.push(7); stack.push(1); return [stack.pop(), stack.getMin(), stack.pop(), stack.getMin(), stack.pop(), stack.getMin()]; })()", expected: "[1, 2, 7, 2, 2, 4]" },
      { name: "duplicate minimums survive popping one copy", code: "(() => { const stack = createMinStack(); stack.push(3); stack.push(3); stack.push(6); stack.pop(); const afterFirst = stack.getMin(); stack.pop(); return [afterFirst, stack.getMin(), stack.size()]; })()", expected: "[3, 3, 1]" },
      { name: "empty stack operations return undefined", code: "(() => { const stack = createMinStack(); return [stack.pop(), stack.peek(), stack.getMin(), stack.size()]; })()", expected: "[undefined, undefined, undefined, 0]" },
      { name: "handles negative numbers and a decreasing sequence", code: "(() => { const stack = createMinStack(); for (const value of [10, 5, 0, -5]) stack.push(value); return [stack.getMin(), stack.pop(), stack.getMin(), stack.peek()]; })()", expected: "[-5, -5, 0, 0]" },
      { name: "stack can be reused after being emptied", code: "(() => { const stack = createMinStack(); stack.push(9); stack.pop(); stack.push(2); stack.push(6); return [stack.getMin(), stack.peek(), stack.size()]; })()", expected: "[2, 6, 2]" },
    ],
    hints: [
      "If you only remember one minimum variable, what happens when that minimum is popped? You need to know what the minimum was before it arrived.",
      "Store, alongside each value, the minimum of the stack up to and including that value.",
      "push records { value, min: Math.min(value, current top min) }; getMin reads the top record's min, so popping automatically restores the earlier minimum.",
    ],
    solution: `function createMinStack() {
  const entries = [];
  return {
    push(value) {
      const currentMin = entries.length === 0 ? value : Math.min(value, entries[entries.length - 1].min);
      entries.push({ value: value, min: currentMin });
    },
    pop() {
      const entry = entries.pop();
      return entry === undefined ? undefined : entry.value;
    },
    peek() {
      return entries.length === 0 ? undefined : entries[entries.length - 1].value;
    },
    getMin() {
      return entries.length === 0 ? undefined : entries[entries.length - 1].min;
    },
    size() {
      return entries.length;
    },
  };
}`,
    explanation: {
      keyIdea: "Pairing each value with the running minimum at its depth makes getMin a single look at the top entry.",
      commonPitfall: "Keeping one minimum variable breaks as soon as the minimum is popped, and using a strict less-than check breaks duplicate minimums in two-stack designs.",
    },
  },
  {
    number: 82,
    slug: "create-linked-list",
    functionName: "createLinkedList",
    difficulty: "Advanced",
    topics: ["Data Structures", "Closures"],
    prompt: "Implement a singly linked list from scratch, the structure behind undo histories and chained records where each item points to the next.",
    contract: "createLinkedList() returns { append, prepend, remove, toArray, size }. append(value) adds a value at the end and prepend(value) adds one at the front. remove(value) removes the first matching value (compared with strict equality) and returns true, or returns false when no match exists. toArray() returns the values in order as a new array. size() is a method returning how many values the list holds. Removing the head, the tail, the only element, and from an empty list must all behave correctly.",
    examples: [
      { input: "const list = createLinkedList(); list.append(1); list.append(2); list.prepend(0); list.toArray()", output: "[0, 1, 2]" },
      { input: "createLinkedList().remove('missing')", output: "false" },
    ],
    starterCode: `function createLinkedList() {
  // TODO: return { append, prepend, remove, toArray, size }
  // built from nodes linked by next pointers.
  return undefined;
}`,
    tests: [
      { name: "append and prepend build the list in order", code: "(() => { const list = createLinkedList(); list.append(2); list.append(3); list.prepend(1); return [list.toArray(), list.size()]; })()", expected: "[[1, 2, 3], 3]" },
      { name: "removes a value from the middle", code: "(() => { const list = createLinkedList(); for (const value of ['a', 'b', 'c']) list.append(value); return [list.remove('b'), list.toArray(), list.size()]; })()", expected: "[true, ['a', 'c'], 2]" },
      { name: "removes the head and the tail", code: "(() => { const list = createLinkedList(); for (const value of [1, 2, 3, 4]) list.append(value); const head = list.remove(1); const tail = list.remove(4); return [head, tail, list.toArray()]; })()", expected: "[true, true, [2, 3]]" },
      { name: "removing a missing value returns false and changes nothing", code: "(() => { const list = createLinkedList(); list.append('x'); return [list.remove('y'), list.toArray(), list.size()]; })()", expected: "[false, ['x'], 1]" },
      { name: "removes only the first of duplicate values", code: "(() => { const list = createLinkedList(); for (const value of [5, 5, 5]) list.append(value); list.remove(5); return [list.toArray(), list.size()]; })()", expected: "[[5, 5], 2]" },
      { name: "empty list behaviour and reuse after emptying", code: "(() => { const list = createLinkedList(); const empty = [list.toArray(), list.size(), list.remove(1)]; list.append(9); list.remove(9); list.append(10); return [empty, list.toArray(), list.size()]; })()", expected: "[[[], 0, false], [10], 1]" },
    ],
    hints: [
      "Each node needs a value and a next pointer. The list itself only has to remember the head node (and maybe the tail and a count).",
      "For remove, walk the list keeping track of the previous node so you can splice the matching node out by rewiring previous.next.",
      "Handle the head as a special case in remove, keep a tail pointer updated on append and on tail removal, and maintain a size counter.",
    ],
    solution: `function createLinkedList() {
  let head = null;
  let tail = null;
  let count = 0;
  return {
    append(value) {
      const node = { value: value, next: null };
      if (tail === null) {
        head = node;
        tail = node;
      } else {
        tail.next = node;
        tail = node;
      }
      count += 1;
    },
    prepend(value) {
      const node = { value: value, next: head };
      head = node;
      if (tail === null) {
        tail = node;
      }
      count += 1;
    },
    remove(value) {
      let previous = null;
      let current = head;
      while (current !== null) {
        if (current.value === value) {
          if (previous === null) {
            head = current.next;
          } else {
            previous.next = current.next;
          }
          if (current === tail) {
            tail = previous;
          }
          count -= 1;
          return true;
        }
        previous = current;
        current = current.next;
      }
      return false;
    },
    toArray() {
      const values = [];
      let current = head;
      while (current !== null) {
        values.push(current.value);
        current = current.next;
      }
      return values;
    },
    size() {
      return count;
    },
  };
}`,
    explanation: {
      keyIdea: "Head and tail pointers plus a count make append, prepend and size constant-time, while remove rewires one next pointer.",
      commonPitfall: "Forgetting to move the tail pointer when the tail (or only) node is removed corrupts later appends.",
    },
  },
  {
    number: 83,
    slug: "create-binary-search-tree",
    functionName: "createBinarySearchTree",
    difficulty: "Advanced",
    topics: ["Data Structures", "Recursion"],
    prompt: "Build a binary search tree for keeping numbers organised so lookups stay fast and a sorted listing is always one traversal away.",
    contract: "createBinarySearchTree() returns { insert, contains, inOrder, size }. insert(value) adds a number following binary-search-tree ordering (smaller values go left, larger values go right) and returns true; inserting a value that is already present is ignored and returns false. contains(value) returns whether the value is in the tree. inOrder() returns all values as a sorted array. size() is a method returning how many distinct values are stored.",
    examples: [
      { input: "const tree = createBinarySearchTree(); tree.insert(5); tree.insert(3); tree.insert(8); tree.inOrder()", output: "[3, 5, 8]" },
      { input: "createBinarySearchTree().contains(1)", output: "false" },
    ],
    starterCode: `function createBinarySearchTree() {
  // TODO: return { insert, contains, inOrder, size } using
  // left/right child nodes ordered by value.
  return undefined;
}`,
    tests: [
      { name: "in-order traversal returns values sorted", code: "(() => { const tree = createBinarySearchTree(); for (const value of [5, 3, 8, 1, 4, 7, 9]) tree.insert(value); return tree.inOrder(); })()", expected: "[1, 3, 4, 5, 7, 8, 9]" },
      { name: "contains finds present values and rejects absent ones", code: "(() => { const tree = createBinarySearchTree(); for (const value of [10, 5, 15]) tree.insert(value); return [tree.contains(5), tree.contains(10), tree.contains(15), tree.contains(7), tree.contains(0)]; })()", expected: "[true, true, true, false, false]" },
      { name: "duplicate inserts are ignored", code: "(() => { const tree = createBinarySearchTree(); return [tree.insert(4), tree.insert(4), tree.insert(2), tree.insert(2), tree.size(), tree.inOrder()]; })()", expected: "[true, false, true, false, 2, [2, 4]]" },
      { name: "empty tree behaviour", code: "(() => { const tree = createBinarySearchTree(); return [tree.inOrder(), tree.size(), tree.contains(3)]; })()", expected: "[[], 0, false]" },
      { name: "insertion order does not change the sorted result", code: "(() => { const tree = createBinarySearchTree(); for (const value of [9, 7, 5, 3, 1]) tree.insert(value); return [tree.inOrder(), tree.size(), tree.contains(1), tree.contains(9)]; })()", expected: "[[1, 3, 5, 7, 9], 5, true, true]" },
      { name: "handles negative numbers and zero", code: "(() => { const tree = createBinarySearchTree(); for (const value of [0, -10, 10, -5, 5]) tree.insert(value); return tree.inOrder(); })()", expected: "[-10, -5, 0, 5, 10]" },
    ],
    hints: [
      "Each node stores a value plus left and right children. Comparing the new value with the current node tells you which side to descend into.",
      "Insertion and search share the same walk: go left for smaller, right for larger, stop when you find the value or an empty slot.",
      "An in-order traversal visits the left subtree, then the node, then the right subtree, which yields sorted order because of the ordering invariant.",
    ],
    solution: `function createBinarySearchTree() {
  let root = null;
  let count = 0;
  function insertInto(node, value) {
    if (node === null) {
      count += 1;
      return { value: value, left: null, right: null };
    }
    if (value < node.value) {
      node.left = insertInto(node.left, value);
    } else if (value > node.value) {
      node.right = insertInto(node.right, value);
    }
    return node;
  }
  return {
    insert(value) {
      const before = count;
      root = insertInto(root, value);
      return count > before;
    },
    contains(value) {
      let node = root;
      while (node !== null) {
        if (value === node.value) {
          return true;
        }
        node = value < node.value ? node.left : node.right;
      }
      return false;
    },
    inOrder() {
      const values = [];
      function visit(node) {
        if (node === null) {
          return;
        }
        visit(node.left);
        values.push(node.value);
        visit(node.right);
      }
      visit(root);
      return values;
    },
    size() {
      return count;
    },
  };
}`,
    explanation: {
      keyIdea: "The ordering invariant (left smaller, right larger) makes search a single downward walk and in-order traversal produce sorted output.",
      commonPitfall: "Counting duplicates in size, or traversing pre-order and wondering why the result is not sorted.",
    },
  },
  {
    number: 84,
    slug: "shortest-path-in-graph",
    functionName: "shortestPathInGraph",
    difficulty: "Advanced",
    topics: ["Graphs", "Data Structures"],
    prompt: "Find the route with the fewest stops between two places on a map where each place lists the places directly connected to it.",
    contract: "shortestPathInGraph(graph, start, end) takes an adjacency object mapping each node name to an array of neighbour names, and returns an array of node names forming a shortest path (fewest edges) from start to end, including both endpoints. When several shortest paths exist, neighbours are explored in their listed order, which decides the winner. If start equals end, return [start]. If end cannot be reached, return null. A node may appear only as a neighbour without its own key; it simply has no outgoing edges.",
    examples: [
      { input: "shortestPathInGraph({ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }, 'A', 'D')", output: "['A', 'B', 'D']" },
      { input: "shortestPathInGraph({ A: ['B'], B: [] }, 'B', 'A')", output: "null" },
    ],
    starterCode: `function shortestPathInGraph(graph, start, end) {
  // TODO: explore level by level from start, remembering how
  // each node was first reached, then rebuild the path.
  return undefined;
}`,
    tests: [
      { name: "finds a direct connection", code: "shortestPathInGraph({ A: ['B'], B: [] }, 'A', 'B')", expected: "['A', 'B']" },
      { name: "prefers the path with fewer edges", code: "shortestPathInGraph({ A: ['B', 'E'], B: ['C'], C: ['D'], D: [], E: ['D'] }, 'A', 'D')", expected: "['A', 'E', 'D']" },
      { name: "ties are broken by neighbour listing order", code: "shortestPathInGraph({ A: ['C', 'B'], B: ['D'], C: ['D'], D: [] }, 'A', 'D')", expected: "['A', 'C', 'D']" },
      { name: "returns just the start when start equals end", code: "shortestPathInGraph({ A: ['B'], B: ['A'] }, 'A', 'A')", expected: "['A']" },
      { name: "returns null when the target is unreachable", code: "shortestPathInGraph({ A: ['B'], B: [], C: ['D'], D: [] }, 'A', 'D')", expected: "null" },
      { name: "handles cycles and nodes that only appear as neighbours", code: "shortestPathInGraph({ A: ['B'], B: ['A', 'C'], C: ['B', 'D'] }, 'A', 'D')", expected: "['A', 'B', 'C', 'D']" },
    ],
    hints: [
      "Depth-first search finds a path, but not necessarily the shortest. Which traversal explores nodes in increasing distance from the start?",
      "Use a queue for breadth-first search, mark nodes visited when they are enqueued, and record each node's predecessor.",
      "Once end is reached, walk the predecessor chain back to start and reverse it; if the queue empties first, the answer is null.",
    ],
    solution: `function shortestPathInGraph(graph, start, end) {
  if (start === end) {
    return [start];
  }
  const visited = new Set([start]);
  const previous = new Map();
  const queue = [start];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head];
    head += 1;
    for (const neighbour of graph[node] || []) {
      if (visited.has(neighbour)) {
        continue;
      }
      visited.add(neighbour);
      previous.set(neighbour, node);
      if (neighbour === end) {
        const path = [end];
        let current = end;
        while (current !== start) {
          current = previous.get(current);
          path.unshift(current);
        }
        return path;
      }
      queue.push(neighbour);
    }
  }
  return null;
}`,
    explanation: {
      keyIdea: "Breadth-first search reaches nodes in order of distance, so the first time the target is discovered the predecessor chain is a shortest path.",
      commonPitfall: "Marking nodes visited when dequeued instead of when enqueued lets the same node enter the queue repeatedly and can overwrite its shortest predecessor.",
    },
  },
  {
    number: 85,
    slug: "depth-first-order",
    functionName: "depthFirstOrder",
    difficulty: "Advanced",
    topics: ["Graphs", "Recursion"],
    prompt: "List the order in which a depth-first exploration visits places on a map, always following the first listed connection as far as it goes before backtracking.",
    contract: "depthFirstOrder(graph, start) takes an adjacency object mapping node names to arrays of neighbour names and returns the reachable node names in pre-order depth-first order: a node is listed when first visited, neighbours are explored in their listed order, and each node appears at most once even with cycles or converging paths. Nodes not reachable from start are excluded. The start node is always included, even if it has no outgoing edges listed.",
    examples: [
      { input: "depthFirstOrder({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A')", output: "['A', 'B', 'D', 'C']" },
      { input: "depthFirstOrder({ A: [] }, 'A')", output: "['A']" },
    ],
    starterCode: `function depthFirstOrder(graph, start) {
  // TODO: visit start, then recursively explore each neighbour
  // in listed order, skipping nodes already seen.
  return undefined;
}`,
    tests: [
      { name: "visits depth-first in neighbour order", code: "depthFirstOrder({ A: ['B', 'C'], B: ['D', 'E'], C: ['F'], D: [], E: [], F: [] }, 'A')", expected: "['A', 'B', 'D', 'E', 'C', 'F']" },
      { name: "cycles do not cause repeats or infinite loops", code: "depthFirstOrder({ A: ['B'], B: ['C'], C: ['A', 'D'], D: ['B'] }, 'A')", expected: "['A', 'B', 'C', 'D']" },
      { name: "unreachable nodes are excluded", code: "depthFirstOrder({ A: ['B'], B: [], X: ['Y'], Y: [] }, 'A')", expected: "['A', 'B']" },
      { name: "a lone start node returns just itself", code: "depthFirstOrder({ A: [] }, 'A')", expected: "['A']" },
      { name: "converging paths visit the shared node once, at first reach", code: "depthFirstOrder({ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }, 'A')", expected: "['A', 'B', 'D', 'C']" },
      { name: "neighbour order in the list decides the route", code: "depthFirstOrder({ A: ['C', 'B'], B: [], C: ['D'], D: [] }, 'A')", expected: "['A', 'C', 'D', 'B']" },
    ],
    hints: [
      "Pre-order means recording a node the moment you arrive, before exploring any of its neighbours.",
      "Keep a Set of visited nodes and check it before recursing into a neighbour.",
      "Define a recursive visit(node) that marks, records, then calls itself on each unvisited neighbour in order; start by calling visit(start).",
    ],
    solution: `function depthFirstOrder(graph, start) {
  const visited = new Set();
  const order = [];
  function visit(node) {
    visited.add(node);
    order.push(node);
    for (const neighbour of graph[node] || []) {
      if (!visited.has(neighbour)) {
        visit(neighbour);
      }
    }
  }
  visit(start);
  return order;
}`,
    explanation: {
      keyIdea: "Recursion naturally goes deep before going wide, and the visited set guarantees each node is recorded exactly once.",
      commonPitfall: "Marking nodes visited after exploring neighbours (post-order) or checking visited too late produces duplicates and the wrong order around cycles.",
    },
  },
  {
    number: 86,
    slug: "topological-sort-tasks",
    functionName: "topologicalSortTasks",
    difficulty: "Advanced",
    topics: ["Graphs", "Algorithms"],
    prompt: "Order a project's tasks so every task runs only after the tasks it depends on, like migrations before seeding before launching.",
    contract: "topologicalSortTasks(tasks) takes an array of { id, dependencies } objects where dependencies is an array of task id strings. It returns the ids in an order where every task appears after all of its dependencies. Ties are broken deterministically: at each step, among the tasks whose dependencies are all already placed, the one earliest in the input array is chosen next. Return null if the dependencies contain a cycle (including a task depending on itself) or reference an unknown task id. An empty array returns an empty array.",
    examples: [
      { input: "topologicalSortTasks([{ id: 'deploy', dependencies: ['build'] }, { id: 'build', dependencies: [] }])", output: "['build', 'deploy']" },
      { input: "topologicalSortTasks([{ id: 'a', dependencies: ['b'] }, { id: 'b', dependencies: ['a'] }])", output: "null" },
    ],
    starterCode: `function topologicalSortTasks(tasks) {
  // TODO: repeatedly pick the earliest input task whose
  // dependencies are all placed; return null on cycle or
  // unknown dependency.
  return undefined;
}`,
    tests: [
      { name: "orders a simple dependency chain", code: "topologicalSortTasks([{ id: 'deploy', dependencies: ['build'] }, { id: 'build', dependencies: ['test'] }, { id: 'test', dependencies: [] }])", expected: "['test', 'build', 'deploy']" },
      { name: "independent tasks keep input order", code: "topologicalSortTasks([{ id: 'write', dependencies: [] }, { id: 'review', dependencies: [] }, { id: 'publish', dependencies: [] }])", expected: "['write', 'review', 'publish']" },
      { name: "ties go to the earliest task in the input", code: "topologicalSortTasks([{ id: 'build', dependencies: ['lint', 'test'] }, { id: 'test', dependencies: [] }, { id: 'lint', dependencies: [] }, { id: 'deploy', dependencies: ['build'] }])", expected: "['test', 'lint', 'build', 'deploy']" },
      { name: "handles a diamond dependency", code: "topologicalSortTasks([{ id: 'd', dependencies: ['b', 'c'] }, { id: 'b', dependencies: ['a'] }, { id: 'c', dependencies: ['a'] }, { id: 'a', dependencies: [] }])", expected: "['a', 'b', 'c', 'd']" },
      { name: "returns null for cycles and self-dependency", code: "(() => [topologicalSortTasks([{ id: 'a', dependencies: ['b'] }, { id: 'b', dependencies: ['a'] }]), topologicalSortTasks([{ id: 'a', dependencies: ['a'] }])])()", expected: "[null, null]" },
      { name: "returns null for unknown dependencies and [] for no tasks", code: "(() => [topologicalSortTasks([{ id: 'a', dependencies: ['ghost'] }]), topologicalSortTasks([])])()", expected: "[null, []]" },
    ],
    hints: [
      "A task is ready when every one of its dependencies has already been placed. What should happen if no remaining task is ready?",
      "First validate that every dependency id exists; then repeatedly scan the remaining tasks in input order for the first ready one.",
      "Each round, place the earliest ready task and remove it from the remaining pool; if a round finds none but tasks remain, there is a cycle, so return null.",
    ],
    solution: `function topologicalSortTasks(tasks) {
  const knownIds = new Set(tasks.map((task) => task.id));
  for (const task of tasks) {
    for (const dependency of task.dependencies) {
      if (!knownIds.has(dependency)) {
        return null;
      }
    }
  }
  const placed = new Set();
  const remaining = [...tasks];
  const order = [];
  while (remaining.length > 0) {
    const index = remaining.findIndex((task) =>
      task.dependencies.every((dependency) => placed.has(dependency))
    );
    if (index === -1) {
      return null;
    }
    const task = remaining.splice(index, 1)[0];
    placed.add(task.id);
    order.push(task.id);
  }
  return order;
}`,
    explanation: {
      keyIdea: "Repeatedly placing the earliest ready task (Kahn's algorithm with input-order tie-breaking) yields a deterministic valid ordering, and getting stuck proves a cycle.",
      commonPitfall: "Forgetting the unknown-dependency check makes such tasks look like a cycle only after wasted rounds, and picking ready tasks in arbitrary order breaks the deterministic contract.",
    },
  },
  {
    number: 87,
    slug: "deep-equal-values",
    functionName: "deepEqualValues",
    difficulty: "Advanced",
    topics: ["Recursion", "Data Structures"],
    prompt: "Write the comparison you need before trusting that two settings objects, API payloads or test fixtures really match, all the way down.",
    contract: "deepEqualValues(a, b) returns whether two values are deeply equal. Primitives compare by value, with NaN considered equal to NaN and 0 equal to -0. Arrays must have the same length and pairwise deeply equal elements. Plain objects must have the same set of own enumerable string keys (key order does not matter) with deeply equal values. Date objects are equal when their timestamps match, and RegExp objects when source and flags match. Map and Set values compare pairwise in insertion order, so the same entries inserted in a different order are not equal. Values of different types are never equal.",
    examples: [
      { input: "deepEqualValues({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })", output: "true" },
      { input: "deepEqualValues([1, 2], [2, 1])", output: "false" },
    ],
    starterCode: `function deepEqualValues(a, b) {
  // TODO: compare primitives (including NaN), arrays, plain
  // objects, Date, RegExp, Map and Set recursively.
  return undefined;
}`,
    tests: [
      { name: "primitives, including NaN and signed zero", code: "[deepEqualValues(3, 3), deepEqualValues('x', 'x'), deepEqualValues(NaN, NaN), deepEqualValues(0, -0), deepEqualValues(3, '3'), deepEqualValues(null, undefined)]", expected: "[true, true, true, true, false, false]" },
      { name: "nested arrays and objects, key order irrelevant", code: "[deepEqualValues({ a: [1, { b: 2 }], c: 'x' }, { c: 'x', a: [1, { b: 2 }] }), deepEqualValues({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] })]", expected: "[true, false]" },
      { name: "extra or missing keys and elements are unequal", code: "[deepEqualValues({ a: 1 }, { a: 1, b: 2 }), deepEqualValues([1, 2], [1, 2, 3]), deepEqualValues([], {}), deepEqualValues({ a: undefined }, {})]", expected: "[false, false, false, false]" },
      { name: "Date and RegExp compare by their contents", code: "[deepEqualValues(new Date(1000), new Date(1000)), deepEqualValues(new Date(1000), new Date(2000)), deepEqualValues(/ab+c/gi, /ab+c/gi), deepEqualValues(/ab+c/g, /ab+c/i)]", expected: "[true, false, true, false]" },
      { name: "Map and Set compare pairwise in insertion order", code: "[deepEqualValues(new Map([['a', { n: 1 }], ['b', 2]]), new Map([['a', { n: 1 }], ['b', 2]])), deepEqualValues(new Set([1, [2]]), new Set([1, [2]])), deepEqualValues(new Map([['a', 1], ['b', 2]]), new Map([['b', 2], ['a', 1]]))]", expected: "[true, true, false]" },
      { name: "deeply nested mismatch is detected", code: "deepEqualValues({ user: { tags: ['a', 'b'], prefs: { dark: true } } }, { user: { tags: ['a', 'b'], prefs: { dark: false } } })", expected: "false" },
    ],
    hints: [
      "Start with the easy exits: strict equality covers most primitives, and NaN needs one special check.",
      "Handle each container type separately and in the right order: arrays, Date, RegExp, Map and Set before falling back to plain objects.",
      "For objects, compare key counts first, then verify every key of a exists in b with a recursively equal value; for Map and Set, walk both iterators side by side.",
    ],
    solution: `function deepEqualValues(a, b) {
  if (a === b) {
    return true;
  }
  if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) {
    return true;
  }
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    return (
      Array.isArray(a) &&
      Array.isArray(b) &&
      a.length === b.length &&
      a.every((item, index) => deepEqualValues(item, b[index]))
    );
  }
  if (a instanceof Date || b instanceof Date) {
    return a instanceof Date && b instanceof Date && a.getTime() === b.getTime();
  }
  if (a instanceof RegExp || b instanceof RegExp) {
    return a instanceof RegExp && b instanceof RegExp && a.source === b.source && a.flags === b.flags;
  }
  if (a instanceof Map || b instanceof Map) {
    if (!(a instanceof Map) || !(b instanceof Map) || a.size !== b.size) {
      return false;
    }
    const aEntries = [...a.entries()];
    const bEntries = [...b.entries()];
    return aEntries.every((entry, index) =>
      deepEqualValues(entry[0], bEntries[index][0]) && deepEqualValues(entry[1], bEntries[index][1])
    );
  }
  if (a instanceof Set || b instanceof Set) {
    if (!(a instanceof Set) || !(b instanceof Set) || a.size !== b.size) {
      return false;
    }
    const aValues = [...a.values()];
    const bValues = [...b.values()];
    return aValues.every((value, index) => deepEqualValues(value, bValues[index]));
  }
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) {
    return false;
  }
  return aKeys.every(
    (key) => Object.prototype.hasOwnProperty.call(b, key) && deepEqualValues(a[key], b[key])
  );
}`,
    explanation: {
      keyIdea: "Structural equality is recursion over type-specific shapes, with strict equality and the NaN case as the base.",
      commonPitfall: "Comparing objects with JSON.stringify is order-sensitive for keys and silently drops values like undefined, NaN, Map and Set contents.",
    },
  },
  {
    number: 88,
    slug: "deep-freeze-object",
    functionName: "deepFreezeObject",
    difficulty: "Advanced",
    topics: ["Recursion", "Objects"],
    prompt: "Lock down a configuration object so nothing nested inside it can be changed later, the way shared app settings should behave.",
    contract: "deepFreezeObject(value) recursively freezes nested objects and arrays so Object.isFrozen is true at every level, and returns the same reference it was given. It must be cycle-safe: an object that references itself (directly or indirectly) freezes without infinite recursion. Primitive values are returned unchanged.",
    examples: [
      { input: "const config = deepFreezeObject({ ui: { theme: 'dark' } }); Object.isFrozen(config.ui)", output: "true" },
      { input: "deepFreezeObject(42)", output: "42" },
    ],
    starterCode: `function deepFreezeObject(value) {
  // TODO: freeze value and everything nested inside it,
  // without looping forever on circular references.
  return undefined;
}`,
    tests: [
      { name: "freezes the top level and nested objects", code: "(() => { const config = deepFreezeObject({ ui: { theme: 'dark', fonts: { body: 'Inter' } } }); return [Object.isFrozen(config), Object.isFrozen(config.ui), Object.isFrozen(config.ui.fonts)]; })()", expected: "[true, true, true]" },
      { name: "freezes nested arrays and objects inside them", code: "(() => { const data = deepFreezeObject({ items: [{ id: 1 }, { id: 2 }] }); return [Object.isFrozen(data.items), Object.isFrozen(data.items[0]), Object.isFrozen(data.items[1])]; })()", expected: "[true, true, true]" },
      { name: "returns the same reference it was given", code: "(() => { const input = { a: { b: 1 } }; return deepFreezeObject(input) === input; })()", expected: "true" },
      { name: "is safe with circular references", code: "(() => { const node = { name: 'root' }; node.self = node; node.child = { parent: node }; const result = deepFreezeObject(node); return [result === node, Object.isFrozen(node), Object.isFrozen(node.child), node.self === node]; })()", expected: "[true, true, true, true]" },
      { name: "primitives pass through unchanged", code: "[deepFreezeObject(42), deepFreezeObject('text'), deepFreezeObject(null), deepFreezeObject(undefined)]", expected: "[42, 'text', null, undefined]" },
      { name: "shared nested objects are frozen once and stay shared", code: "(() => { const shared = { count: 1 }; const holder = deepFreezeObject({ first: shared, second: shared }); return [Object.isFrozen(shared), holder.first === holder.second]; })()", expected: "[true, true]" },
    ],
    hints: [
      "Object.freeze alone is shallow. What do you need to do to each property value before or after freezing the parent?",
      "Recursion handles the nesting, but a self-referencing object would recurse forever. How can you remember which objects you have already visited?",
      "Keep a Set (or WeakSet) of visited objects, return early for primitives and visited objects, freeze the current object, then recurse into each of its values.",
    ],
    solution: `function deepFreezeObject(value) {
  const visited = new Set();
  function freeze(current) {
    if (current === null || typeof current !== 'object' || visited.has(current)) {
      return current;
    }
    visited.add(current);
    Object.freeze(current);
    for (const key of Object.keys(current)) {
      freeze(current[key]);
    }
    return current;
  }
  return freeze(value);
}`,
    explanation: {
      keyIdea: "Freezing is a graph traversal: freeze each reachable object once, using a visited set to make cycles harmless.",
      commonPitfall: "A naive recursive freeze stack-overflows on circular structures, and returning a frozen copy breaks the same-reference contract.",
    },
  },
  {
    number: 89,
    slug: "bind-function",
    functionName: "bindFunction",
    difficulty: "Advanced",
    topics: ["Closures", "Higher-Order Functions"],
    prompt: "Recreate the behaviour of Function.prototype.bind yourself: lock in a receiver and leading arguments for a callback that will be invoked later, out of context.",
    contract: "bindFunction(fn, thisArg, ...presetArgs) returns a new function. Whenever the returned function is called, it invokes fn with this set to thisArg (even if the caller tries to supply a different this via call or apply), with the preset arguments first followed by the call-time arguments, and returns fn's result. The returned function can be reused many times. Using it as a constructor with new is not required.",
    examples: [
      { input: "const greet = bindFunction(function (punct) { return this.name + punct; }, { name: 'Dilan' }); greet('!')", output: "'Dilan!'" },
      { input: "bindFunction((a, b) => a + b, null, 10)(5)", output: "15" },
    ],
    starterCode: `function bindFunction(fn, thisArg, ...presetArgs) {
  // TODO: return a function that always calls fn with thisArg
  // as this and presetArgs before the call-time arguments.
  return undefined;
}`,
    tests: [
      { name: "locks in the this value", code: "(() => { const user = { name: 'Dilan' }; const greet = bindFunction(function (punct) { return 'Hello ' + this.name + punct; }, user); return greet('!'); })()", expected: "'Hello Dilan!'" },
      { name: "preset arguments come before call-time arguments", code: "bindFunction((a, b, c) => [a, b, c], null, 1, 2)(3)", expected: "[1, 2, 3]" },
      { name: "callers cannot override the bound this", code: "(() => { const bound = bindFunction(function () { return this.label; }, { label: 'bound' }); return [bound.call({ label: 'other' }), bound.apply({ label: 'another' })]; })()", expected: "['bound', 'bound']" },
      { name: "works with no preset arguments", code: "(() => { const counter = { value: 100, add: function (n) { return this.value + n; } }; const add = bindFunction(counter.add, counter); return add(23); })()", expected: "123" },
      { name: "the bound function can be reused", code: "(() => { const multiply = bindFunction((a, b) => a * b, null, 6); return [multiply(2), multiply(3), multiply(10)]; })()", expected: "[12, 18, 60]" },
      { name: "combines bound this with preset and later arguments", code: "(() => { const account = { currency: 'LKR' }; const format = bindFunction(function (label, amount) { return label + ': ' + amount + ' ' + this.currency; }, account, 'Balance'); return format(5000); })()", expected: "'Balance: 5000 LKR'" },
    ],
    hints: [
      "Unlike partial application, the this value here is fixed when bindFunction runs, not when the returned function is called.",
      "The returned function should ignore its own this entirely. Which method lets you invoke fn with an explicit this and an argument array?",
      "Return a function that calls fn.apply(thisArg, [...presetArgs, ...laterArgs]) and returns the result.",
    ],
    solution: `function bindFunction(fn, thisArg, ...presetArgs) {
  return function (...laterArgs) {
    return fn.apply(thisArg, [...presetArgs, ...laterArgs]);
  };
}`,
    explanation: {
      keyIdea: "Binding captures both the receiver and leading arguments in a closure, so later invocation context cannot change them.",
      commonPitfall: "Forwarding the returned function's own this (as partial application does) defeats the purpose of binding and breaks detached method callbacks.",
    },
  },
  {
    number: 90,
    slug: "promise-all-custom",
    functionName: "promiseAllCustom",
    difficulty: "Advanced",
    topics: ["Async", "Promises"],
    prompt: "Rebuild Promise.all from scratch: fire off several asynchronous jobs, like fetching a profile, orders and settings, and collect every result together.",
    contract: "promiseAllCustom(iterable) returns a promise that fulfils with an array of results in input order once every item has fulfilled, regardless of completion order. Items may be promises or plain values, and any iterable (such as an array or a Set) is accepted. If any item rejects, the returned promise rejects with that reason as soon as the first rejection happens. An empty iterable fulfils with an empty array.",
    examples: [
      { input: "await promiseAllCustom([Promise.resolve(1), 2, Promise.resolve(3)])", output: "[1, 2, 3]" },
      { input: "await promiseAllCustom([])", output: "[]" },
    ],
    starterCode: `function promiseAllCustom(iterable) {
  // TODO: return a promise for an array of results in input
  // order, rejecting with the first rejection reason.
  return undefined;
}`,
    tests: [
      { name: "resolves promises and plain values in input order", code: "await promiseAllCustom([Promise.resolve(1), 2, Promise.resolve(3)])", expected: "[1, 2, 3]" },
      { name: "keeps input order even when later items finish first", code: "await promiseAllCustom([new Promise((resolve) => setTimeout(() => resolve('slow'), 40)), new Promise((resolve) => setTimeout(() => resolve('fast'), 10))])", expected: "['slow', 'fast']" },
      { name: "empty iterable resolves to an empty array", code: "await promiseAllCustom([])", expected: "[]" },
      { name: "accepts other iterables such as a Set", code: "await promiseAllCustom(new Set([Promise.resolve('a'), 'b']))", expected: "['a', 'b']" },
      { name: "rejects with the rejection reason", code: "(async () => { try { await promiseAllCustom([Promise.resolve(1), Promise.reject(new Error('fetch failed'))]); return 'no throw'; } catch (error) { return error.message; } })()", expected: "'fetch failed'" },
      { name: "the earliest rejection in time wins", code: "(async () => { try { await promiseAllCustom([new Promise((resolve, reject) => setTimeout(() => reject(new Error('late failure')), 40)), new Promise((resolve, reject) => setTimeout(() => reject(new Error('early failure')), 10))]); return 'no throw'; } catch (error) { return error.message; } })()", expected: "'early failure'" },
    ],
    hints: [
      "Results must land in input positions, not completion positions. Where should each result be stored when its promise settles?",
      "Wrap every item in Promise.resolve so plain values and promises are handled uniformly, and count how many have fulfilled.",
      "Store each result at its original index, resolve with the full array when the count reaches the total, pass reject straight through, and resolve immediately for an empty input.",
    ],
    solution: `function promiseAllCustom(iterable) {
  return new Promise((resolve, reject) => {
    const items = [...iterable];
    if (items.length === 0) {
      resolve([]);
      return;
    }
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value;
        completed += 1;
        if (completed === items.length) {
          resolve(results);
        }
      }, reject);
    });
  });
}`,
    explanation: {
      keyIdea: "Index-addressed result storage plus a completion counter decouples result order from settlement order.",
      commonPitfall: "Pushing results as they arrive scrambles the order, and forgetting the empty case leaves the promise pending forever.",
    },
  },
  {
    number: 91,
    slug: "promise-with-timeout",
    functionName: "promiseWithTimeout",
    difficulty: "Advanced",
    topics: ["Async", "Promises"],
    prompt: "Guard a slow network request with a deadline so the interface can show a fallback instead of waiting forever.",
    contract: "promiseWithTimeout(promise, ms) returns a promise that settles exactly as the given promise does if it settles within ms milliseconds: fulfilment value and rejection reason are passed through unchanged. If the given promise has not settled within ms milliseconds, the returned promise rejects with an Error whose message is exactly \"Timed out\".",
    examples: [
      { input: "await promiseWithTimeout(Promise.resolve('done'), 50)", output: "'done'" },
      { input: "await promiseWithTimeout(new Promise(() => {}), 20)", output: "rejects with Error: Timed out" },
    ],
    starterCode: `function promiseWithTimeout(promise, ms) {
  // TODO: race the promise against a timer that rejects with
  // an Error whose message is exactly 'Timed out'.
  return undefined;
}`,
    tests: [
      { name: "passes through a fast fulfilment", code: "await promiseWithTimeout(new Promise((resolve) => setTimeout(() => resolve('done'), 10)), 60)", expected: "'done'" },
      { name: "passes through a fast rejection unchanged", code: "(async () => { try { await promiseWithTimeout(new Promise((resolve, reject) => setTimeout(() => reject(new Error('server error')), 10)), 60); return 'no throw'; } catch (error) { return error.message; } })()", expected: "'server error'" },
      { name: "rejects with the exact timeout message when too slow", code: "(async () => { try { await promiseWithTimeout(new Promise((resolve) => setTimeout(() => resolve('late'), 60)), 15); return 'no throw'; } catch (error) { return [error.name, error.message]; } })()", expected: "['Error', 'Timed out']" },
      { name: "an already-resolved promise beats the timer", code: "await promiseWithTimeout(Promise.resolve(7), 10)", expected: "7" },
      { name: "a promise that never settles times out", code: "(async () => { try { await promiseWithTimeout(new Promise(() => {}), 15); return 'no throw'; } catch (error) { return error.message; } })()", expected: "'Timed out'" },
    ],
    hints: [
      "Two things are competing to settle the returned promise: the given promise and a timer. Which Promise combinator is built for exactly that race?",
      "Create a second promise that rejects after ms milliseconds, then race the two against each other.",
      "Use Promise.race([promise, timeoutPromise]) and clearTimeout once the race settles so the timer does not linger.",
    ],
    solution: `function promiseWithTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => {
      reject(new Error('Timed out'));
    }, ms);
  });
  return Promise.race([promise, timeout]).finally(() => {
    clearTimeout(timer);
  });
}`,
    explanation: {
      keyIdea: "Promise.race settles with whichever competitor settles first, so a rejecting timer acts as a deadline.",
      commonPitfall: "Wrapping the value or rejection in a new error breaks pass-through, and not clearing the timer keeps the process alive longer than needed.",
    },
  },
  {
    number: 92,
    slug: "limit-concurrency",
    functionName: "limitConcurrency",
    difficulty: "Advanced",
    topics: ["Async", "Promises"],
    prompt: "Run a batch of uploads or API calls a few at a time instead of all at once, so you get speed without overwhelming the server.",
    contract: "limitConcurrency(taskFns, limit) is async. taskFns is an array of functions, each returning a promise when called; limit is a positive integer. At most limit tasks may be running at any moment, and tasks are started in input order as slots free up. It returns a promise for the results in input order, regardless of completion order. An empty array resolves to an empty array. If a task rejects, the returned promise rejects with that reason.",
    examples: [
      { input: "await limitConcurrency([async () => 1, async () => 2], 1)", output: "[1, 2]" },
      { input: "await limitConcurrency([], 3)", output: "[]" },
    ],
    starterCode: `async function limitConcurrency(taskFns, limit) {
  // TODO: run the task functions with at most limit in flight,
  // collecting results in input order.
  return undefined;
}`,
    tests: [
      { name: "returns results in input order", code: "await limitConcurrency([() => new Promise((resolve) => setTimeout(() => resolve('first'), 40)), () => new Promise((resolve) => setTimeout(() => resolve('second'), 10)), async () => 'third'], 2)", expected: "['first', 'second', 'third']" },
      { name: "never exceeds the concurrency limit and actually uses it", code: "(async () => { let active = 0; let maxActive = 0; const makeTask = (value) => () => new Promise((resolve) => { active += 1; maxActive = Math.max(maxActive, active); setTimeout(() => { active -= 1; resolve(value); }, 20); }); const results = await limitConcurrency([makeTask(1), makeTask(2), makeTask(3), makeTask(4), makeTask(5), makeTask(6)], 2); return [maxActive, results]; })()", expected: "[2, [1, 2, 3, 4, 5, 6]]" },
      { name: "a limit of one runs tasks strictly in sequence", code: "(async () => { const order = []; const makeTask = (label) => async () => { order.push('start ' + label); await new Promise((resolve) => setTimeout(resolve, 15)); order.push('end ' + label); return label; }; const results = await limitConcurrency([makeTask('a'), makeTask('b')], 1); return [order, results]; })()", expected: "[['start a', 'end a', 'start b', 'end b'], ['a', 'b']]" },
      { name: "a limit above the task count runs everything at once", code: "(async () => { let active = 0; let maxActive = 0; const makeTask = (value) => () => new Promise((resolve) => { active += 1; maxActive = Math.max(maxActive, active); setTimeout(() => { active -= 1; resolve(value); }, 20); }); const results = await limitConcurrency([makeTask('x'), makeTask('y'), makeTask('z')], 10); return [maxActive, results]; })()", expected: "[3, ['x', 'y', 'z']]" },
      { name: "empty input resolves to an empty array", code: "await limitConcurrency([], 3)", expected: "[]" },
      { name: "a rejecting task rejects the whole operation", code: "(async () => { try { await limitConcurrency([async () => 'ok', async () => { throw new Error('upload failed'); }], 2); return 'no throw'; } catch (error) { return error.message; } })()", expected: "'upload failed'" },
    ],
    hints: [
      "Calling every task function immediately starts them all. The functions must only be invoked when a slot is free, which is why they are passed as functions rather than promises.",
      "Imagine limit workers sharing one queue: each worker repeatedly takes the next unstarted task, awaits it, stores the result at its index, and repeats.",
      "Keep a shared nextIndex counter, launch Math.min(limit, taskFns.length) async workers, and await Promise.all over the workers before returning the results array.",
    ],
    solution: `async function limitConcurrency(taskFns, limit) {
  const results = new Array(taskFns.length);
  let nextIndex = 0;
  async function worker() {
    while (nextIndex < taskFns.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await taskFns[index]();
    }
  }
  const workerCount = Math.min(limit, taskFns.length);
  const workers = [];
  for (let i = 0; i < workerCount; i++) {
    workers.push(worker());
  }
  await Promise.all(workers);
  return results;
}`,
    explanation: {
      keyIdea: "A fixed pool of async workers pulling from a shared index caps in-flight tasks at the pool size while results stay index-ordered.",
      commonPitfall: "Mapping taskFns to promises up front starts everything at once; the limit only works if invocation itself is deferred until a worker is free.",
    },
  },
  {
    number: 93,
    slug: "create-animal-classes",
    functionName: "createAnimalClasses",
    difficulty: "Advanced",
    topics: ["Classes", "Inheritance"],
    prompt: "Model a small class hierarchy for a pet-care app: every animal has a name and a sound, and dogs specialise both.",
    contract: "createAnimalClasses() returns an object { Animal, Dog } containing two classes. new Animal(name) creates an instance with a name property, and its speak() method returns the string '<name> makes a sound'. Dog extends Animal: new Dog(name, breed) has name and breed properties, and its speak() returns '<name> barks'. Every Dog instance must be an instanceof both Dog and Animal, while an Animal instance is not an instanceof Dog.",
    examples: [
      { input: "const { Animal } = createAnimalClasses(); new Animal('Milo').speak()", output: "'Milo makes a sound'" },
      { input: "const { Dog } = createAnimalClasses(); new Dog('Rex', 'Labrador').speak()", output: "'Rex barks'" },
    ],
    starterCode: `function createAnimalClasses() {
  // TODO: define class Animal and class Dog extends Animal,
  // then return { Animal, Dog }.
  return undefined;
}`,
    tests: [
      { name: "Animal stores its name and speaks generically", code: "(() => { const { Animal } = createAnimalClasses(); const animal = new Animal('Milo'); return [animal.name, animal.speak()]; })()", expected: "['Milo', 'Milo makes a sound']" },
      { name: "Dog stores name and breed and barks", code: "(() => { const { Dog } = createAnimalClasses(); const dog = new Dog('Rex', 'Labrador'); return [dog.name, dog.breed, dog.speak()]; })()", expected: "['Rex', 'Labrador', 'Rex barks']" },
      { name: "Dog instances are instanceof Dog and Animal", code: "(() => { const { Animal, Dog } = createAnimalClasses(); const dog = new Dog('Bella', 'Poodle'); return [dog instanceof Dog, dog instanceof Animal]; })()", expected: "[true, true]" },
      { name: "Animal instances are not Dogs", code: "(() => { const { Animal, Dog } = createAnimalClasses(); const animal = new Animal('Coco'); return [animal instanceof Animal, animal instanceof Dog]; })()", expected: "[true, false]" },
      { name: "each call creates independent instances with their own data", code: "(() => { const { Dog } = createAnimalClasses(); const first = new Dog('Max', 'Beagle'); const second = new Dog('Luna', 'Husky'); return [first.speak(), second.speak(), first.breed, second.breed]; })()", expected: "['Max barks', 'Luna barks', 'Beagle', 'Husky']" },
    ],
    hints: [
      "Dog needs everything Animal sets up, plus a breed. Which keyword links a subclass to its parent class?",
      "In the Dog constructor, call super(name) before touching this, then assign this.breed.",
      "Define speak() on Animal, override it on Dog, and return both classes in an object so callers can destructure them.",
    ],
    solution: `function createAnimalClasses() {
  class Animal {
    constructor(name) {
      this.name = name;
    }
    speak() {
      return this.name + ' makes a sound';
    }
  }
  class Dog extends Animal {
    constructor(name, breed) {
      super(name);
      this.breed = breed;
    }
    speak() {
      return this.name + ' barks';
    }
  }
  return { Animal: Animal, Dog: Dog };
}`,
    explanation: {
      keyIdea: "Class inheritance shares the name setup through super(name) while method overriding gives Dog its own speak behaviour, and instanceof follows the prototype chain.",
      commonPitfall: "Accessing this before calling super in the subclass constructor throws a ReferenceError.",
    },
  },
  {
    number: 94,
    slug: "custom-map",
    functionName: "customMap",
    difficulty: "Advanced",
    topics: ["Arrays", "Higher-Order Functions"],
    prompt: "Reimplement Array.prototype.map yourself, including the details people forget: the index, the source array, this binding and holes in sparse arrays.",
    contract: "customMap(array, callback, thisArg) returns a new array of the same length where each present element is replaced by callback(value, index, array), called with this set to thisArg. Holes in a sparse input array stay holes in the result (the index is absent, not undefined) and the callback is not invoked for them. The input array is not modified.",
    examples: [
      { input: "customMap([1, 2, 3], (n) => n * 2)", output: "[2, 4, 6]" },
      { input: "customMap(['a', 'b'], (value, index) => index + ':' + value)", output: "['0:a', '1:b']" },
    ],
    starterCode: `function customMap(array, callback, thisArg) {
  // TODO: build a new array by calling callback(value, index,
  // array) with thisArg, preserving holes in sparse arrays.
  return undefined;
}`,
    tests: [
      { name: "transforms each element", code: "customMap([1, 2, 3, 4], (n) => n * n)", expected: "[1, 4, 9, 16]" },
      { name: "callback receives value, index and the source array", code: "(() => { const input = ['a', 'b']; let sameArray = false; const result = customMap(input, (value, index, array) => { sameArray = array === input; return index + ':' + value; }); return [result, sameArray]; })()", expected: "[['0:a', '1:b'], true]" },
      { name: "thisArg becomes the callback's this", code: "customMap([10, 20], function (n) { return n + this.bonus; }, { bonus: 5 })", expected: "[15, 25]" },
      { name: "holes in sparse arrays are preserved and skipped", code: "(() => { const input = [2, , 6]; let calls = 0; const result = customMap(input, (n) => { calls += 1; return n * 10; }); return [result.length, 0 in result, 1 in result, 2 in result, result[0], result[2], calls]; })()", expected: "[3, true, false, true, 20, 60, 2]" },
      { name: "empty array maps to empty array and input is untouched", code: "(() => { const input = [1, 2, 3]; const result = customMap(input, (n) => n + 100); return [customMap([], (n) => n), input, result]; })()", expected: "[[], [1, 2, 3], [101, 102, 103]]" },
    ],
    hints: [
      "Pre-sizing the result with new Array(array.length) starts it full of holes, which is exactly what sparse inputs need.",
      "How can you tell a hole apart from an element whose value is undefined? The in operator checks whether an index actually exists.",
      "Loop over indices, skip any index where i in array is false, and assign result[i] = callback.call(thisArg, array[i], i, array).",
    ],
    solution: `function customMap(array, callback, thisArg) {
  const result = new Array(array.length);
  for (let i = 0; i < array.length; i++) {
    if (i in array) {
      result[i] = callback.call(thisArg, array[i], i, array);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Index-based iteration with an existence check reproduces native map semantics for holes, indices and this binding.",
      commonPitfall: "Using for...of or forEach-style value iteration either fills holes with undefined or loses the index and thisArg behaviour.",
    },
  },
  {
    number: 95,
    slug: "custom-reduce",
    functionName: "customReduce",
    difficulty: "Advanced",
    topics: ["Arrays", "Higher-Order Functions"],
    prompt: "Reimplement Array.prototype.reduce, the workhorse behind totals, groupings and building objects from lists, including its trickiest edge cases.",
    contract: "customReduce(array, callback, initialValue) folds the array into one value by repeatedly calling callback(accumulator, value, index, array). The initialValue argument is optional: when omitted, the first present element becomes the starting accumulator and folding begins after it. Explicitly passing undefined counts as providing an initial value. Holes in sparse arrays are skipped. An empty array (or one with only holes) with no initial value throws a TypeError; with an initial value it returns that value. A single-element array with no initial value returns that element without calling the callback.",
    examples: [
      { input: "customReduce([1, 2, 3, 4], (sum, n) => sum + n, 0)", output: "10" },
      { input: "customReduce([5, 6], (sum, n) => sum + n)", output: "11" },
    ],
    starterCode: `function customReduce(array, callback, initialValue) {
  // TODO: fold the array with callback(accumulator, value,
  // index, array), detecting whether initialValue was passed.
  return undefined;
}`,
    tests: [
      { name: "sums with an explicit initial value", code: "customReduce([1, 2, 3, 4], (sum, n) => sum + n, 100)", expected: "110" },
      { name: "sums without an initial value using the first element", code: "customReduce([5, 6, 7], (sum, n) => sum + n)", expected: "18" },
      { name: "empty array returns the initial value, or throws TypeError without one", code: "(() => { let errorName = 'no throw'; try { customReduce([], (sum, n) => sum + n); } catch (error) { errorName = error.name; } return [customReduce([], (sum, n) => sum + n, 42), errorName]; })()", expected: "[42, 'TypeError']" },
      { name: "skips holes and seeds from the first present element", code: "customReduce([, , 3, , 4], (sum, n) => sum + n)", expected: "7" },
      { name: "explicit undefined counts as an initial value", code: "(() => [customReduce([], (sum, n) => sum + n, undefined), Number.isNaN(customReduce([1, 2], (sum, n) => sum + n, undefined))])()", expected: "[undefined, true]" },
      { name: "callback receives the index and single elements skip it", code: "(() => { let calls = 0; const single = customReduce([9], (acc, n) => { calls += 1; return acc + n; }); const withIndex = customReduce(['a', 'b', 'c'], (acc, value, index) => acc + index + value, ''); return [single, calls, withIndex]; })()", expected: "[9, 0, '0a1b2c']" },
    ],
    hints: [
      "Checking initialValue === undefined cannot distinguish an omitted argument from an explicitly passed undefined. What does the arguments object tell you?",
      "Use arguments.length to decide whether a seed was provided; if not, scan for the first present element to use as the seed.",
      "Skip indices where i in array is false, throw a TypeError when no seed and no present element exist, then fold the remaining present elements.",
    ],
    solution: `function customReduce(array, callback, initialValue) {
  const hasInitial = arguments.length >= 3;
  let accumulator = initialValue;
  let startIndex = 0;
  if (!hasInitial) {
    let found = false;
    for (let i = 0; i < array.length; i++) {
      if (i in array) {
        accumulator = array[i];
        startIndex = i + 1;
        found = true;
        break;
      }
    }
    if (!found) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
  }
  for (let i = startIndex; i < array.length; i++) {
    if (i in array) {
      accumulator = callback(accumulator, array[i], i, array);
    }
  }
  return accumulator;
}`,
    explanation: {
      keyIdea: "Argument count, not the value, decides whether a seed exists, and the first present element becomes the seed otherwise.",
      commonPitfall: "Treating an explicit undefined initial value as omitted changes results, and forgetting holes makes sparse arrays fold in undefined values.",
    },
  },
  {
    number: 96,
    slug: "flatten-object-paths",
    functionName: "flattenObjectPaths",
    difficulty: "Advanced",
    topics: ["Objects", "Recursion"],
    prompt: "Flatten a nested settings object into single-level dot-path keys, the format many configuration stores and form libraries expect.",
    contract: "flattenObjectPaths(object) takes a nested structure of plain objects and arrays and returns a flat object whose keys are dot-separated paths, with array indices as path segments (for example 'items.0.name'). Leaf values such as numbers, strings, booleans and null are stored as-is. An empty object or empty array is kept as a leaf value under its path instead of disappearing. Keys are assumed not to contain dots themselves.",
    examples: [
      { input: "flattenObjectPaths({ user: { name: 'Dilan', address: { city: 'Colombo' } } })", output: "{ 'user.name': 'Dilan', 'user.address.city': 'Colombo' }" },
      { input: "flattenObjectPaths({ tags: ['a', 'b'] })", output: "{ 'tags.0': 'a', 'tags.1': 'b' }" },
    ],
    starterCode: `function flattenObjectPaths(object) {
  // TODO: walk nested objects and arrays, building dot-path
  // keys, and keep empty objects/arrays as leaf values.
  return undefined;
}`,
    tests: [
      { name: "flattens nested plain objects", code: "flattenObjectPaths({ user: { name: 'Dilan', address: { city: 'Colombo', zip: '00100' } }, active: true })", expected: "{ 'user.name': 'Dilan', 'user.address.city': 'Colombo', 'user.address.zip': '00100', active: true }" },
      { name: "array indices become path segments", code: "flattenObjectPaths({ tags: ['a', 'b'], scores: [10, 20, 30] })", expected: "{ 'tags.0': 'a', 'tags.1': 'b', 'scores.0': 10, 'scores.1': 20, 'scores.2': 30 }" },
      { name: "objects inside arrays flatten fully", code: "flattenObjectPaths({ items: [{ id: 1, name: 'pen' }, { id: 2, name: 'book' }] })", expected: "{ 'items.0.id': 1, 'items.0.name': 'pen', 'items.1.id': 2, 'items.1.name': 'book' }" },
      { name: "empty objects and arrays are kept as leaves", code: "flattenObjectPaths({ settings: {}, list: [], value: 1 })", expected: "{ settings: {}, list: [], value: 1 }" },
      { name: "null and other primitives are leaf values", code: "flattenObjectPaths({ a: null, b: { c: false, d: 0, e: '' } })", expected: "{ a: null, 'b.c': false, 'b.d': 0, 'b.e': '' }" },
      { name: "an already-flat or empty object stays as it is", code: "(() => [flattenObjectPaths({ x: 1, y: 2 }), flattenObjectPaths({})])()", expected: "[{ x: 1, y: 2 }, {}]" },
    ],
    hints: [
      "The recursion needs to carry the path built so far, extending it with each key as it descends.",
      "A value is a leaf when it is not an object, is null, or is an object/array with no keys; empty containers must not vanish.",
      "Write a walk(value, path) helper: for non-empty containers recurse into each entry with path + key, otherwise record result[path] = value, skipping the empty root path.",
    ],
    solution: `function flattenObjectPaths(object) {
  const result = {};
  function walk(value, path) {
    const isContainer = value !== null && typeof value === 'object';
    if (isContainer && Object.keys(value).length > 0) {
      for (const key of Object.keys(value)) {
        walk(value[key], path === '' ? key : path + '.' + key);
      }
    } else if (path !== '') {
      result[path] = value;
    }
  }
  walk(object, '');
  return result;
}`,
    explanation: {
      keyIdea: "Carrying the accumulated path through the recursion turns nesting structure into key strings, with arrays contributing their indices naturally via Object.keys.",
      commonPitfall: "Recursing into empty objects or arrays without recording them makes those keys disappear from the output.",
    },
  },
  {
    number: 97,
    slug: "unflatten-object-paths",
    functionName: "unflattenObjectPaths",
    difficulty: "Advanced",
    topics: ["Objects", "Algorithms"],
    prompt: "Reverse the flattening: rebuild a nested object from dot-path keys, such as form field names like items.0.name coming back from a submission.",
    contract: "unflattenObjectPaths(flat) takes a flat object with dot-separated path keys and rebuilds the nested structure. A path segment that is a non-negative integer creates (or indexes into) an array; any other segment creates a plain object. Leaf values are stored as-is, including empty objects and arrays. An empty flat object returns an empty object. Paths are assumed consistent, with no conflicts between leaf and container use of the same path.",
    examples: [
      { input: "unflattenObjectPaths({ 'user.name': 'Dilan', 'user.address.city': 'Colombo' })", output: "{ user: { name: 'Dilan', address: { city: 'Colombo' } } }" },
      { input: "unflattenObjectPaths({ 'tags.0': 'a', 'tags.1': 'b' })", output: "{ tags: ['a', 'b'] }" },
    ],
    starterCode: `function unflattenObjectPaths(flat) {
  // TODO: split each key on dots and rebuild nested objects,
  // creating arrays where the next segment is numeric.
  return undefined;
}`,
    tests: [
      { name: "rebuilds nested plain objects", code: "unflattenObjectPaths({ 'user.name': 'Dilan', 'user.address.city': 'Colombo', 'user.address.zip': '00100', active: true })", expected: "{ user: { name: 'Dilan', address: { city: 'Colombo', zip: '00100' } }, active: true }" },
      { name: "numeric segments create arrays", code: "unflattenObjectPaths({ 'tags.0': 'a', 'tags.1': 'b', 'scores.0': 10, 'scores.1': 20 })", expected: "{ tags: ['a', 'b'], scores: [10, 20] }" },
      { name: "objects inside arrays are rebuilt", code: "unflattenObjectPaths({ 'items.0.id': 1, 'items.0.name': 'pen', 'items.1.id': 2, 'items.1.name': 'book' })", expected: "{ items: [{ id: 1, name: 'pen' }, { id: 2, name: 'book' }] }" },
      { name: "empty input and empty leaf containers survive", code: "(() => [unflattenObjectPaths({}), unflattenObjectPaths({ settings: {}, list: [], value: 1 })])()", expected: "[{}, { settings: {}, list: [], value: 1 }]" },
      { name: "deeply nested mixed paths rebuild correctly", code: "unflattenObjectPaths({ 'a.b.0.c': 'deep', 'a.b.1.c': 'deeper', 'a.d': null })", expected: "{ a: { b: [{ c: 'deep' }, { c: 'deeper' }], d: null } }" },
      { name: "round-trips with typical flat keys in any order", code: "unflattenObjectPaths({ 'items.1': 'second', 'items.0': 'first', title: 'Order' })", expected: "{ items: ['first', 'second'], title: 'Order' }" },
    ],
    hints: [
      "For each key, split it into segments and walk down from the root, creating containers that do not exist yet.",
      "The type of container to create at a step depends on the next segment: numeric means array, anything else means plain object.",
      "Assign the leaf value at the final segment; a helper isIndex(segment) using a regular expression keeps the numeric test precise.",
    ],
    solution: `function unflattenObjectPaths(flat) {
  const isIndex = (segment) => /^(0|[1-9]\\d*)$/.test(segment);
  const keys = Object.keys(flat);
  if (keys.length === 0) {
    return {};
  }
  const root = isIndex(keys[0].split('.')[0]) ? [] : {};
  for (const key of keys) {
    const segments = key.split('.');
    let current = root;
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (i === segments.length - 1) {
        current[segment] = flat[key];
      } else {
        if (current[segment] === undefined) {
          current[segment] = isIndex(segments[i + 1]) ? [] : {};
        }
        current = current[segment];
      }
    }
  }
  return root;
}`,
    explanation: {
      keyIdea: "Each path is a set of directions: look one segment ahead to decide whether the container you are about to create is an array or an object.",
      commonPitfall: "Creating plain objects everywhere yields { tags: { 0: 'a' } } instead of a real array, which breaks array methods downstream.",
    },
  },
  {
    number: 98,
    slug: "diff-objects",
    functionName: "diffObjects",
    difficulty: "Advanced",
    topics: ["Objects", "Recursion"],
    prompt: "Work out what changed between two versions of a record, so an audit log can show exactly which fields moved and from what to what.",
    contract: "diffObjects(before, after) returns an object describing top-level changes: for every key whose value differs, the result maps the key to { from, to }. Added keys have from: undefined, removed keys have to: undefined, and unchanged keys are omitted. Nested objects and arrays are compared deeply; when a nested value differs it is reported whole under its top-level key rather than as a nested diff. NaN is considered equal to NaN. Identical objects produce an empty object.",
    examples: [
      { input: "diffObjects({ name: 'Dilan', age: 30 }, { name: 'Dilan', age: 31 })", output: "{ age: { from: 30, to: 31 } }" },
      { input: "diffObjects({ a: 1 }, { a: 1 })", output: "{}" },
    ],
    starterCode: `function diffObjects(before, after) {
  // TODO: compare the union of keys, using deep comparison for
  // nested values, and report { from, to } per changed key.
  return undefined;
}`,
    tests: [
      { name: "reports changed values with from and to", code: "diffObjects({ name: 'Dilan', age: 30, city: 'Kandy' }, { name: 'Dilan', age: 31, city: 'Colombo' })", expected: "{ age: { from: 30, to: 31 }, city: { from: 'Kandy', to: 'Colombo' } }" },
      { name: "added and removed keys use undefined on the missing side", code: "(() => { const diff = diffObjects({ keep: 1, gone: 'x' }, { keep: 1, fresh: 'y' }); return [Object.keys(diff).sort(), diff.gone, diff.fresh, 'gone' in diff, 'fresh' in diff]; })()", expected: "[['fresh', 'gone'], { from: 'x', to: undefined }, { from: undefined, to: 'y' }, true, true]" },
      { name: "identical objects produce an empty diff", code: "diffObjects({ a: 1, b: { c: [1, 2] } }, { a: 1, b: { c: [1, 2] } })", expected: "{}" },
      { name: "nested changes are reported whole at the top level", code: "diffObjects({ profile: { name: 'Dilan', links: ['a'] }, active: true }, { profile: { name: 'Dilan', links: ['a', 'b'] }, active: true })", expected: "{ profile: { from: { name: 'Dilan', links: ['a'] }, to: { name: 'Dilan', links: ['a', 'b'] } } }" },
      { name: "array values compare deeply", code: "(() => [diffObjects({ tags: ['a', 'b'] }, { tags: ['a', 'b'] }), diffObjects({ tags: ['a'] }, { tags: ['a', 'b'] })])()", expected: "[{}, { tags: { from: ['a'], to: ['a', 'b'] } }]" },
      { name: "NaN equals NaN and empty objects diff cleanly", code: "(() => [diffObjects({ score: NaN }, { score: NaN }), diffObjects({}, {}), diffObjects({}, { a: 1 })])()", expected: "[{}, {}, { a: { from: undefined, to: 1 } }]" },
    ],
    hints: [
      "The keys to inspect are the union of both objects' keys; a key missing on one side is an addition or removal.",
      "Strict equality is not enough for nested values, so you need a small deep-equality helper for plain objects, arrays and NaN.",
      "For each key in the union, compare before[key] and after[key] deeply and record { from: before[key], to: after[key] } only when they differ.",
    ],
    solution: `function diffObjects(before, after) {
  function deepEqual(a, b) {
    if (a === b) {
      return true;
    }
    if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) {
      return true;
    }
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
      return false;
    }
    if (Array.isArray(a) !== Array.isArray(b)) {
      return false;
    }
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) {
      return false;
    }
    return aKeys.every(
      (key) => Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key])
    );
  }
  const diff = {};
  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  for (const key of keys) {
    if (!deepEqual(before[key], after[key])) {
      diff[key] = { from: before[key], to: after[key] };
    }
  }
  return diff;
}`,
    explanation: {
      keyIdea: "Diffing is a key-union walk where deep equality decides whether a top-level key changed, and the whole values are reported.",
      commonPitfall: "Comparing nested values by reference reports every nested object as changed, even when a fresh but identical copy was loaded.",
    },
  },
  {
    number: 99,
    slug: "create-lru-cache",
    functionName: "createLRUCache",
    difficulty: "Advanced",
    topics: ["Data Structures", "Closures"],
    prompt: "Build a least-recently-used cache, the kind that keeps recently viewed products or pages in memory and drops the stale ones when space runs out.",
    contract: "createLRUCache(capacity) returns { get, put, has, size, keys }. get(key) returns the stored value, or undefined on a miss, and a hit makes that key the most recently used. put(key, value) stores or updates a value and makes it most recently used; when the cache grows beyond capacity, the least recently used entry is evicted. has(key) reports whether a key is stored without affecting recency. size() returns the number of stored entries, and keys() returns the keys ordered from least to most recently used.",
    examples: [
      { input: "const cache = createLRUCache(2); cache.put('a', 1); cache.put('b', 2); cache.get('a'); cache.put('c', 3); cache.keys()", output: "['a', 'c']" },
      { input: "createLRUCache(2).get('missing')", output: "undefined" },
    ],
    starterCode: `function createLRUCache(capacity) {
  // TODO: return { get, put, has, size, keys } evicting the
  // least recently used entry beyond capacity.
  return undefined;
}`,
    tests: [
      { name: "stores, reads and reports size and keys", code: "(() => { const cache = createLRUCache(3); cache.put('a', 1); cache.put('b', 2); return [cache.get('a'), cache.get('b'), cache.size(), cache.keys()]; })()", expected: "[1, 2, 2, ['a', 'b']]" },
      { name: "evicts the least recently used entry beyond capacity", code: "(() => { const cache = createLRUCache(2); cache.put('a', 1); cache.put('b', 2); cache.put('c', 3); return [cache.has('a'), cache.keys(), cache.size(), cache.get('c')]; })()", expected: "[false, ['b', 'c'], 2, 3]" },
      { name: "a get refreshes recency and protects from eviction", code: "(() => { const cache = createLRUCache(2); cache.put('a', 1); cache.put('b', 2); cache.get('a'); cache.put('c', 3); return [cache.has('b'), cache.keys()]; })()", expected: "[false, ['a', 'c']]" },
      { name: "updating an existing key refreshes it without growing size", code: "(() => { const cache = createLRUCache(2); cache.put('a', 1); cache.put('b', 2); cache.put('a', 10); cache.put('c', 3); return [cache.get('a'), cache.has('b'), cache.size(), cache.keys()]; })()", expected: "[10, false, 2, ['c', 'a']]" },
      { name: "has does not refresh recency and misses return undefined", code: "(() => { const cache = createLRUCache(2); cache.put('a', 1); cache.put('b', 2); const seen = cache.has('a'); cache.put('c', 3); return [seen, cache.has('a'), cache.get('missing')]; })()", expected: "[true, false, undefined]" },
      { name: "capacity of one keeps only the newest entry", code: "(() => { const cache = createLRUCache(1); cache.put('x', 24); cache.put('y', 25); return [cache.has('x'), cache.get('y'), cache.keys(), cache.size()]; })()", expected: "[false, 25, ['y'], 1]" },
    ],
    hints: [
      "You need ordering by recent use plus fast lookup by key. Which built-in structure preserves insertion order and allows delete-and-reinsert?",
      "A Map iterates keys from oldest inserted to newest; deleting and re-setting a key moves it to the most-recent end.",
      "On get and put, delete then set the key to refresh it; after a put, while size exceeds capacity, delete the first key from map.keys().",
    ],
    solution: `function createLRUCache(capacity) {
  const entries = new Map();
  return {
    get(key) {
      if (!entries.has(key)) {
        return undefined;
      }
      const value = entries.get(key);
      entries.delete(key);
      entries.set(key, value);
      return value;
    },
    put(key, value) {
      if (entries.has(key)) {
        entries.delete(key);
      }
      entries.set(key, value);
      while (entries.size > capacity) {
        const leastRecent = entries.keys().next().value;
        entries.delete(leastRecent);
      }
    },
    has(key) {
      return entries.has(key);
    },
    size() {
      return entries.size;
    },
    keys() {
      return [...entries.keys()];
    },
  };
}`,
    explanation: {
      keyIdea: "Map insertion order doubles as recency order when every access deletes and re-inserts the key at the newest end.",
      commonPitfall: "Refreshing recency on has, or forgetting to refresh on update via put, evicts entries that were actually used recently.",
    },
  },
  {
    number: 100,
    slug: "evaluate-arithmetic-expression",
    functionName: "evaluateArithmeticExpression",
    difficulty: "Advanced",
    topics: ["Parsing", "Recursion"],
    prompt: "Write a small calculator engine that evaluates typed arithmetic the way a person expects, respecting brackets and operator precedence.",
    contract: "evaluateArithmeticExpression(expression) evaluates a string containing numbers (including decimals such as 2.5 and .5), the operators + - * /, parentheses, unary minus and spaces, and returns the numeric result. Multiplication and division bind tighter than addition and subtraction, operators of equal precedence associate left to right, and parentheses override precedence. It throws an Error for invalid expressions (empty input, unknown characters, missing operands, unbalanced or empty parentheses, trailing operators, adjacent numbers) and for division by zero.",
    examples: [
      { input: "evaluateArithmeticExpression('2 + 3 * 4')", output: "14" },
      { input: "evaluateArithmeticExpression('(2 + 3) * 4')", output: "20" },
    ],
    starterCode: `function evaluateArithmeticExpression(expression) {
  // TODO: parse and evaluate +, -, *, / with precedence,
  // parentheses, unary minus and decimals; throw Error on
  // invalid input or division by zero.
  return undefined;
}`,
    tests: [
      { name: "respects operator precedence", code: "[evaluateArithmeticExpression('2 + 3 * 4'), evaluateArithmeticExpression('10 - 2 * 3'), evaluateArithmeticExpression('2 * 3 + 4 * 5')]", expected: "[14, 4, 26]" },
      { name: "parentheses override precedence and nest", code: "[evaluateArithmeticExpression('(2 + 3) * 4'), evaluateArithmeticExpression('2 * (3 + (4 - 1))'), evaluateArithmeticExpression('((8))')]", expected: "[20, 12, 8]" },
      { name: "equal precedence associates left to right", code: "[evaluateArithmeticExpression('20 / 5 / 2'), evaluateArithmeticExpression('10 - 4 - 3'), evaluateArithmeticExpression('100 / 10 * 2')]", expected: "[2, 3, 20]" },
      { name: "unary minus, decimals and spaces", code: "[evaluateArithmeticExpression('-3 + 5'), evaluateArithmeticExpression('2 * -3'), evaluateArithmeticExpression('-(2 + 3)'), evaluateArithmeticExpression(' 2.5 * 4 + 1.5 '), evaluateArithmeticExpression('.5 + .25')]", expected: "[2, -6, -5, 11.5, 0.75]" },
      { name: "division produces fractional results", code: "[evaluateArithmeticExpression('7 / 2'), evaluateArithmeticExpression('1 / 4 + 1 / 4')]", expected: "[3.5, 0.5]" },
      { name: "invalid expressions and division by zero throw Errors", code: "(() => { const bad = ['', '2 +', '(2 + 3', '2 ++ 3', '()', '2 3', '2 & 3', '5 / 0', '5 / (2 - 2)']; return bad.map((input) => { try { evaluateArithmeticExpression(input); return 'no throw'; } catch (error) { return error.name; } }); })()", expected: "['Error', 'Error', 'Error', 'Error', 'Error', 'Error', 'Error', 'Error', 'Error']" },
    ],
    hints: [
      "Precedence falls out naturally if parsing is layered: an expression is made of terms joined by + and -, and a term is made of factors joined by * and /.",
      "A factor is a number, a parenthesised expression, or a unary minus applied to another factor. Keep a shared index into the string and skip spaces as you go.",
      "Write parseExpression, parseTerm and parseFactor that call each other recursively, throw on any unexpected character or missing operand, check for division by zero, and verify the whole string was consumed at the end.",
    ],
    solution: `function evaluateArithmeticExpression(expression) {
  if (typeof expression !== 'string') {
    throw new Error('Expression must be a string');
  }
  let index = 0;
  function skipSpaces() {
    while (index < expression.length && expression[index] === ' ') {
      index += 1;
    }
  }
  function peek() {
    skipSpaces();
    return expression[index];
  }
  function parseExpression() {
    let value = parseTerm();
    while (true) {
      const operator = peek();
      if (operator !== '+' && operator !== '-') {
        return value;
      }
      index += 1;
      const right = parseTerm();
      value = operator === '+' ? value + right : value - right;
    }
  }
  function parseTerm() {
    let value = parseFactor();
    while (true) {
      const operator = peek();
      if (operator !== '*' && operator !== '/') {
        return value;
      }
      index += 1;
      const right = parseFactor();
      if (operator === '/') {
        if (right === 0) {
          throw new Error('Division by zero');
        }
        value = value / right;
      } else {
        value = value * right;
      }
    }
  }
  function parseFactor() {
    const char = peek();
    if (char === '-') {
      index += 1;
      return -parseFactor();
    }
    if (char === '(') {
      index += 1;
      const value = parseExpression();
      if (peek() !== ')') {
        throw new Error('Expected closing parenthesis');
      }
      index += 1;
      return value;
    }
    return parseNumber();
  }
  function parseNumber() {
    skipSpaces();
    const start = index;
    let seenDigit = false;
    let seenDot = false;
    while (index < expression.length) {
      const char = expression[index];
      if (char >= '0' && char <= '9') {
        seenDigit = true;
        index += 1;
      } else if (char === '.' && !seenDot) {
        seenDot = true;
        index += 1;
      } else {
        break;
      }
    }
    if (!seenDigit) {
      throw new Error('Expected a number at position ' + start);
    }
    return Number(expression.slice(start, index));
  }
  const result = parseExpression();
  skipSpaces();
  if (index !== expression.length) {
    throw new Error('Unexpected trailing characters');
  }
  return result;
}`,
    explanation: {
      keyIdea: "Recursive descent with one function per precedence level encodes the grammar directly, so precedence and parentheses need no special-case arithmetic.",
      commonPitfall: "Evaluating left to right with a single pass breaks precedence, and forgetting the final end-of-string check silently accepts trailing garbage like '2 3'.",
    },
  },
];
