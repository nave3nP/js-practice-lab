import type { Exercise } from "./types";

export const exercises051To075: Exercise[] = [
  {
    number: 51,
    slug: "parse-query-string",
    functionName: "parseQueryString",
    difficulty: "Intermediate",
    topics: ["Strings", "Objects"],
    prompt: "Parse a URL query string, such as the part after the '?' in a search link, into a plain object.",
    contract: "The input may start with one optional '?', which is ignored. Pairs are separated by '&' and empty segments (from leading, trailing or doubled '&') are ignored, so '' and '?' both return {}. Each pair is split on its first '='; a bare key with no '=' maps to ''. Keys and values are decoded with decodeURIComponent after turning '+' into a space, so '%2B' still decodes to a literal '+'. Assume percent-encoding is valid. A key that appears once maps to a string; a repeated key maps to an array of its values in order of appearance.",
    examples: [
      { input: "parseQueryString('?q=hello+world&page=2')", output: "{ q: 'hello world', page: '2' }" },
      { input: "parseQueryString('tag=js&tag=css&debug')", output: "{ tag: ['js', 'css'], debug: '' }", explanation: "Repeated keys collect into an array and a bare key gets an empty string." },
    ],
    starterCode: `function parseQueryString(query) {
  // TODO: parse the query string into an object
  return undefined;
}`,
    tests: [
      { name: "basic pairs with leading question mark", code: "parseQueryString('?q=hello+world&page=2')", expected: "({ q: 'hello world', page: '2' })" },
      { name: "repeated keys become an array", code: "parseQueryString('tag=js&tag=css&tag=html')", expected: "({ tag: ['js', 'css', 'html'] })" },
      { name: "bare key and empty value", code: "parseQueryString('debug&name=')", expected: "({ debug: '', name: '' })" },
      { name: "empty and question-mark-only inputs", code: "[parseQueryString(''), parseQueryString('?')]", expected: "[{}, {}]" },
      { name: "percent decoding, encoded plus and encoded key", code: "parseQueryString('a%20b=c%2Bd&path=%2Fhome')", expected: "({ 'a b': 'c+d', path: '/home' })" },
      { name: "value may contain equals signs, empty segments ignored", code: "parseQueryString('expr=a=b&&x=1&')", expected: "({ expr: 'a=b', x: '1' })" },
    ],
    hints: [
      "Strip the optional '?' first, then think about what separates pairs and what separates a key from its value.",
      "Split on '&', skip empty pieces, and split each piece on only the first '='. Replace '+' with a space before decodeURIComponent so an encoded '%2B' survives as '+'.",
      "Track values in a Map: first sighting stores the string, a second sighting converts it to a two-element array, later sightings push. Convert the Map back with Object.fromEntries.",
    ],
    solution: `function parseQueryString(query) {
  const text = query.startsWith('?') ? query.slice(1) : query;
  const result = new Map();
  if (text === '') return {};
  for (const pair of text.split('&')) {
    if (pair === '') continue;
    const eq = pair.indexOf('=');
    const rawKey = eq === -1 ? pair : pair.slice(0, eq);
    const rawValue = eq === -1 ? '' : pair.slice(eq + 1);
    const key = decodeURIComponent(rawKey.replace(/\\+/g, ' '));
    const value = decodeURIComponent(rawValue.replace(/\\+/g, ' '));
    if (!result.has(key)) {
      result.set(key, value);
    } else if (Array.isArray(result.get(key))) {
      result.get(key).push(value);
    } else {
      result.set(key, [result.get(key), value]);
    }
  }
  return Object.fromEntries(result);
}`,
    explanation: {
      keyIdea: "Split into pairs, decode each side, and promote a value to an array only when its key repeats.",
      commonPitfall: "Decoding before replacing '+' turns '%2B' into a space, and splitting a pair on every '=' truncates values that contain '='.",
    },
  },
  {
    number: 52,
    slug: "set-nested-value",
    functionName: "setNestedValue",
    difficulty: "Intermediate",
    topics: ["Objects", "Immutability"],
    prompt: "Set a value deep inside a settings object without mutating the original, the way immutable state updates work in UI code.",
    contract: "pathArray is an array of string keys, for example ['user', 'address', 'city']. Return a new object with value stored at that path. Missing intermediate levels are created as plain objects, and an intermediate level that is not a plain object (for example a number or null) is replaced by a plain object. The original object and its nested objects must not be mutated; branches off the path may be shared with the original. An empty path returns a shallow copy of the object unchanged.",
    examples: [
      { input: "setNestedValue({ user: { name: 'Ana' } }, ['user', 'city'], 'Kandy')", output: "{ user: { name: 'Ana', city: 'Kandy' } }" },
      { input: "setNestedValue({}, ['a', 'b'], 1)", output: "{ a: { b: 1 } }", explanation: "Missing levels are created." },
    ],
    starterCode: `function setNestedValue(object, pathArray, value) {
  // TODO: return a new object with value set at the path
  return undefined;
}`,
    tests: [
      { name: "sets an existing nested key", code: "setNestedValue({ user: { name: 'Ana' } }, ['user', 'city'], 'Kandy')", expected: "({ user: { name: 'Ana', city: 'Kandy' } })" },
      { name: "creates missing intermediate objects", code: "setNestedValue({}, ['a', 'b', 'c'], 1)", expected: "({ a: { b: { c: 1 } } })" },
      { name: "overwrites a top-level value", code: "setNestedValue({ theme: 'light', lang: 'en' }, ['theme'], 'dark')", expected: "({ theme: 'dark', lang: 'en' })" },
      { name: "original object is not mutated", code: "(() => { const original = { user: { name: 'Ana' } }; const result = setNestedValue(original, ['user', 'city'], 'Kandy'); return [result, original, result !== original, result.user !== original.user]; })()", expected: "[{ user: { name: 'Ana', city: 'Kandy' } }, { user: { name: 'Ana' } }, true, true]" },
      { name: "non-object intermediate level is replaced", code: "setNestedValue({ a: 5, keep: true }, ['a', 'b'], 2)", expected: "({ a: { b: 2 }, keep: true })" },
      { name: "empty path returns an unchanged copy", code: "(() => { const original = { a: 1 }; const result = setNestedValue(original, [], 9); return [result, result !== original]; })()", expected: "[{ a: 1 }, true]" },
    ],
    hints: [
      "You need fresh copies along the path, but untouched branches can be reused as they are.",
      "Work level by level: clone the current object with spread, then either set the final key or recurse into the next level, starting from {} when the existing child is not a plain object.",
      "A recursive helper taking (node, depth) works well: clone node, and if depth is the last index assign the value, otherwise assign the recursive result for the child.",
    ],
    solution: `function setNestedValue(object, pathArray, value) {
  if (pathArray.length === 0) return { ...object };
  const [head, ...rest] = pathArray;
  const copy = { ...object };
  if (rest.length === 0) {
    copy[head] = value;
  } else {
    const child = object[head];
    const childObject =
      child !== null && typeof child === 'object' && !Array.isArray(child)
        ? child
        : {};
    copy[head] = setNestedValue(childObject, rest, value);
  }
  return copy;
}`,
    explanation: {
      keyIdea: "Clone each object on the path and rebuild upwards, so the original tree is never written to.",
      commonPitfall: "Cloning only the root and then writing into a nested object still mutates the original nested object.",
    },
  },
  {
    number: 53,
    slug: "get-nested-value",
    functionName: "getNestedValue",
    difficulty: "Intermediate",
    topics: ["Objects", "Arrays"],
    prompt: "Read a value from nested API data using a dot path like 'user.address.city', with a fallback when anything along the way is missing.",
    contract: "pathString is split on '.'. A numeric segment indexes into an array (and also works as an object key). If any step is missing, or an intermediate value is null or a primitive, return fallback. A stored null is a real value and is returned as null, but a resolved value of undefined returns fallback. An empty pathString returns the object itself. If fallback is omitted it is undefined.",
    examples: [
      { input: "getNestedValue({ user: { address: { city: 'Galle' } } }, 'user.address.city', 'unknown')", output: "'Galle'" },
      { input: "getNestedValue({ items: [{ id: 7 }] }, 'items.0.id', null)", output: "7" },
      { input: "getNestedValue({ user: null }, 'user.name', 'guest')", output: "'guest'" },
    ],
    starterCode: `function getNestedValue(object, pathString, fallback) {
  // TODO: walk the dot path, returning fallback when a step is missing
  return undefined;
}`,
    tests: [
      { name: "reads a nested object value", code: "getNestedValue({ user: { address: { city: 'Galle' } } }, 'user.address.city', 'unknown')", expected: "'Galle'" },
      { name: "numeric segment indexes an array", code: "getNestedValue({ items: [{ id: 7 }, { id: 8 }] }, 'items.1.id', null)", expected: "8" },
      { name: "missing key returns fallback", code: "getNestedValue({ user: {} }, 'user.name', 'guest')", expected: "'guest'" },
      { name: "null or primitive intermediate returns fallback", code: "[getNestedValue({ user: null }, 'user.name', 'guest'), getNestedValue({ count: 3 }, 'count.value', -1)]", expected: "['guest', -1]" },
      { name: "stored null is returned, stored undefined uses fallback", code: "[getNestedValue({ a: null }, 'a', 'fallback'), getNestedValue({ a: undefined }, 'a', 'fallback')]", expected: "[null, 'fallback']" },
      { name: "empty path returns the object, out-of-range index uses fallback", code: "[getNestedValue({ a: 1 }, '', 'fallback'), getNestedValue({ items: [1] }, 'items.5', 'none')]", expected: "[{ a: 1 }, 'none']" },
    ],
    hints: [
      "Turn the path into segments, then move a 'current value' pointer one segment at a time.",
      "Before each step, check the current value can actually be indexed: it must be a non-null object and own the segment as a property.",
      "If any check fails return the fallback immediately; after the loop, return the current value unless it is undefined.",
    ],
    solution: `function getNestedValue(object, pathString, fallback) {
  if (pathString === '') return object;
  let current = object;
  for (const segment of pathString.split('.')) {
    if (
      current === null ||
      typeof current !== 'object' ||
      !Object.prototype.hasOwnProperty.call(current, segment)
    ) {
      return fallback;
    }
    current = current[segment];
  }
  return current === undefined ? fallback : current;
}`,
    explanation: {
      keyIdea: "Walk segment by segment, bailing out to the fallback as soon as a step cannot be taken.",
      commonPitfall: "Using a truthiness check on the final value wrongly replaces legitimate values like 0, '' or null with the fallback.",
    },
  },
  {
    number: 54,
    slug: "merge-objects-deep",
    functionName: "mergeObjectsDeep",
    difficulty: "Intermediate",
    topics: ["Objects", "Recursion"],
    prompt: "Merge user settings over default settings, combining nested objects key by key instead of replacing them wholesale.",
    contract: "Both inputs are plain, JSON-like objects. When both sides have a plain object at the same key, merge those recursively. In every other case the source value wins: primitives overwrite, null overwrites, and a source array replaces the target value entirely (arrays are never merged element by element). Keys present on only one side are kept. Neither input is mutated, and the result shares no plain-object or array references with either input.",
    examples: [
      { input: "mergeObjectsDeep({ ui: { theme: 'light', font: 14 } }, { ui: { theme: 'dark' } })", output: "{ ui: { theme: 'dark', font: 14 } }" },
      { input: "mergeObjectsDeep({ tags: ['a'] }, { tags: ['b', 'c'] })", output: "{ tags: ['b', 'c'] }", explanation: "Arrays replace rather than merge." },
    ],
    starterCode: `function mergeObjectsDeep(target, source) {
  // TODO: recursively merge source over target without mutating either
  return undefined;
}`,
    tests: [
      { name: "nested objects merge key by key", code: "mergeObjectsDeep({ ui: { theme: 'light', font: 14 } }, { ui: { theme: 'dark' } })", expected: "({ ui: { theme: 'dark', font: 14 } })" },
      { name: "keys from both sides are kept, source wins conflicts", code: "mergeObjectsDeep({ a: 1, b: 2 }, { b: 20, c: 3 })", expected: "({ a: 1, b: 20, c: 3 })" },
      { name: "source array replaces, null overwrites", code: "mergeObjectsDeep({ tags: ['a', 'b'], note: 'hi' }, { tags: ['c'], note: null })", expected: "({ tags: ['c'], note: null })" },
      { name: "plain object replaces a primitive and vice versa", code: "[mergeObjectsDeep({ a: 1 }, { a: { x: 2 } }), mergeObjectsDeep({ a: { x: 2 } }, { a: 1 })]", expected: "[{ a: { x: 2 } }, { a: 1 }]" },
      { name: "neither input is mutated and result shares no references", code: "(() => { const target = { ui: { theme: 'light' }, tags: ['a'] }; const source = { ui: { font: 16 }, tags: ['b'] }; const result = mergeObjectsDeep(target, source); result.ui.theme = 'changed'; result.tags.push('x'); return [target, source]; })()", expected: "[{ ui: { theme: 'light' }, tags: ['a'] }, { ui: { font: 16 }, tags: ['b'] }]" },
      { name: "deeply nested merge with empty source", code: "[mergeObjectsDeep({ a: { b: { c: 1, d: 2 } } }, { a: { b: { c: 9 } } }), mergeObjectsDeep({ a: { b: 1 } }, {})]", expected: "[{ a: { b: { c: 9, d: 2 } } }, { a: { b: 1 } }]" },
    ],
    hints: [
      "Decide per key: recurse only when both values are plain objects; otherwise the source value wins.",
      "You will need a deep-clone helper for values copied from either side, including objects nested inside arrays, so the result never aliases an input.",
      "Start from a deep clone of target, then for each source key either recurse into the pair of plain objects or assign a deep clone of the source value.",
    ],
    solution: `function mergeObjectsDeep(target, source) {
  const isPlain = (value) =>
    value !== null && typeof value === 'object' && !Array.isArray(value);
  const clone = (value) => {
    if (Array.isArray(value)) return value.map(clone);
    if (isPlain(value)) {
      const copy = {};
      for (const key of Object.keys(value)) copy[key] = clone(value[key]);
      return copy;
    }
    return value;
  };
  const result = clone(target);
  for (const key of Object.keys(source)) {
    if (isPlain(result[key]) && isPlain(source[key])) {
      result[key] = mergeObjectsDeep(result[key], source[key]);
    } else {
      result[key] = clone(source[key]);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Recursion is only for plain-object pairs; everything else is a source-wins replacement with a deep clone.",
      commonPitfall: "Merging arrays element by element, or assigning source objects directly so later edits to the result mutate the caller's settings.",
    },
  },
  {
    number: 55,
    slug: "invert-multi-map",
    functionName: "invertMultiMap",
    difficulty: "Intermediate",
    topics: ["Objects", "Arrays"],
    prompt: "Given a record of which tags belong to each post, build the reverse index of which posts carry each tag.",
    contract: "The input maps each key to an array of values (strings). Return an object mapping each distinct value to the array of keys it appeared under. Keys are visited in Object.keys order and values in array order, and that encounter order is preserved in each output array. If the same value appears twice under one key, that key appears twice. Empty arrays contribute nothing and an empty record returns {}.",
    examples: [
      { input: "invertMultiMap({ post1: ['js', 'css'], post2: ['js'] })", output: "{ js: ['post1', 'post2'], css: ['post1'] }" },
      { input: "invertMultiMap({ a: [] })", output: "{}" },
    ],
    starterCode: `function invertMultiMap(record) {
  // TODO: build the value-to-keys index
  return undefined;
}`,
    tests: [
      { name: "basic inversion", code: "invertMultiMap({ post1: ['js', 'css'], post2: ['js'] })", expected: "({ js: ['post1', 'post2'], css: ['post1'] })" },
      { name: "empty record and empty arrays", code: "[invertMultiMap({}), invertMultiMap({ a: [], b: [] })]", expected: "[{}, {}]" },
      { name: "single key with several values", code: "invertMultiMap({ only: ['x', 'y', 'z'] })", expected: "({ x: ['only'], y: ['only'], z: ['only'] })" },
      { name: "duplicate value under one key is preserved", code: "invertMultiMap({ a: ['x', 'x'], b: ['x'] })", expected: "({ x: ['a', 'a', 'b'] })" },
      { name: "encounter order across keys", code: "invertMultiMap({ first: ['red'], second: ['blue', 'red'], third: ['blue'] })", expected: "({ red: ['first', 'second'], blue: ['second', 'third'] })" },
    ],
    hints: [
      "This is a grouping problem: each value becomes a bucket and each key gets filed into the buckets of its values.",
      "Loop entries with Object.entries, then loop each value array; create the bucket array the first time a value is seen.",
      "Collect buckets in a Map and finish with Object.fromEntries, which also keeps values like '__proto__' safe as ordinary keys.",
    ],
    solution: `function invertMultiMap(record) {
  const buckets = new Map();
  for (const [key, values] of Object.entries(record)) {
    for (const value of values) {
      if (!buckets.has(value)) buckets.set(value, []);
      buckets.get(value).push(key);
    }
  }
  return Object.fromEntries(buckets);
}`,
    explanation: {
      keyIdea: "Walk every key-value pair once and append the key to that value's bucket.",
      commonPitfall: "Overwriting the bucket instead of appending, which keeps only the last key for each value.",
    },
  },
  {
    number: 56,
    slug: "word-frequency",
    functionName: "wordFrequency",
    difficulty: "Intermediate",
    topics: ["Strings", "Objects"],
    prompt: "Count how often each word appears in a piece of text, for example to find the dominant terms in a review.",
    contract: "Matching is case-insensitive and the returned keys are lower-case. A word is a maximal run of letters and digits (a-z, 0-9 after lower-casing); every other character, including apostrophes, hyphens and punctuation, is a separator. Return an object mapping each word to its count. Text with no words returns {}.",
    examples: [
      { input: "wordFrequency('The cat, the hat!')", output: "{ the: 2, cat: 1, hat: 1 }" },
      { input: "wordFrequency('well-known well known')", output: "{ well: 2, known: 2 }", explanation: "The hyphen splits 'well-known' into two words." },
    ],
    starterCode: `function wordFrequency(text) {
  // TODO: count lower-cased words in the text
  return undefined;
}`,
    tests: [
      { name: "basic counts, case-insensitive", code: "wordFrequency('The cat, the hat!')", expected: "({ the: 2, cat: 1, hat: 1 })" },
      { name: "punctuation and hyphens separate words", code: "wordFrequency('well-known... well known?')", expected: "({ well: 2, known: 2 })" },
      { name: "empty and punctuation-only text", code: "[wordFrequency(''), wordFrequency('--- !!!')]", expected: "[{}, {}]" },
      { name: "digits are part of words", code: "wordFrequency('Room 101 and room 102, room101')", expected: "({ room: 2, '101': 1, and: 1, '102': 1, room101: 1 })" },
      { name: "apostrophes split words", code: "wordFrequency(\"don't stop, don't\")", expected: "({ don: 2, t: 2, stop: 1 })" },
    ],
    hints: [
      "Normalise the text first so 'The' and 'the' land in the same bucket.",
      "A regular expression can extract every run of [a-z0-9]+ from the lower-cased text in one call; remember it can return null when nothing matches.",
      "Fold the matched words into a Map of counts, then convert with Object.fromEntries.",
    ],
    solution: `function wordFrequency(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return Object.fromEntries(counts);
}`,
    explanation: {
      keyIdea: "Lower-case, extract word tokens with a character-class regex, then tally them.",
      commonPitfall: "Splitting on spaces only, which leaves punctuation attached to words so 'hat!' and 'hat' count separately.",
    },
  },
  {
    number: 57,
    slug: "top-k-frequent-words",
    functionName: "topKFrequentWords",
    difficulty: "Intermediate",
    topics: ["Strings", "Sorting"],
    prompt: "Find the k most frequent words in a text, for example to tag an article with its main topics.",
    contract: "Words are defined exactly as in a frequency count: lower-cased runs of letters and digits, everything else separates. Return an array of { word, count } objects sorted by count descending, with ties broken by word ascending (alphabetical). Return at most k entries; if k is larger than the number of distinct words, return all of them. If k is 0 or negative, or the text has no words, return [].",
    examples: [
      { input: "topKFrequentWords('b a b a c', 2)", output: "[{ word: 'a', count: 2 }, { word: 'b', count: 2 }]", explanation: "Equal counts are ordered alphabetically." },
      { input: "topKFrequentWords('one two two', 5)", output: "[{ word: 'two', count: 2 }, { word: 'one', count: 1 }]" },
    ],
    starterCode: `function topKFrequentWords(text, k) {
  // TODO: return the k most frequent words with their counts
  return undefined;
}`,
    tests: [
      { name: "ties broken alphabetically", code: "topKFrequentWords('b a b a c', 2)", expected: "[{ word: 'a', count: 2 }, { word: 'b', count: 2 }]" },
      { name: "sorted by count descending", code: "topKFrequentWords('apple banana apple cherry banana apple', 3)", expected: "[{ word: 'apple', count: 3 }, { word: 'banana', count: 2 }, { word: 'cherry', count: 1 }]" },
      { name: "k larger than distinct words returns all", code: "topKFrequentWords('one two two', 5)", expected: "[{ word: 'two', count: 2 }, { word: 'one', count: 1 }]" },
      { name: "k of zero or negative, and empty text", code: "[topKFrequentWords('a a b', 0), topKFrequentWords('a a b', -2), topKFrequentWords('', 3)]", expected: "[[], [], []]" },
      { name: "case-insensitive with punctuation", code: "topKFrequentWords('Go, go! GO. stop', 1)", expected: "[{ word: 'go', count: 3 }]" },
    ],
    hints: [
      "First count every word, then worry about ordering and cutting the list down to k.",
      "Turn the counts into { word, count } objects and sort with a comparator that looks at count first.",
      "The comparator returns countB - countA, and when that is 0 falls back to comparing the words with localeCompare or simple < and > checks; slice(0, k) at the end.",
    ],
    solution: `function topKFrequentWords(text, k) {
  if (k <= 0) return [];
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.word < b.word ? -1 : 1;
    })
    .slice(0, k);
}`,
    explanation: {
      keyIdea: "Count first, then sort by count descending with an alphabetical tie-break, then slice.",
      commonPitfall: "Relying on insertion order for ties, which makes equal-count words appear in first-seen order instead of alphabetical order.",
    },
  },
  {
    number: 58,
    slug: "is-balanced-brackets",
    functionName: "isBalancedBrackets",
    difficulty: "Intermediate",
    topics: ["Strings", "Stacks"],
    prompt: "Check that the brackets in a snippet of code or a formula are correctly nested and closed.",
    contract: "Only the characters (), [] and {} matter; all other characters are ignored. Return true when every opening bracket is closed by the matching type in the correct nesting order. An empty string, or text with no brackets, returns true. A closing bracket with nothing to close, a mismatched pair such as '(]', or unclosed openers at the end all return false.",
    examples: [
      { input: "isBalancedBrackets('fn(a[0], { x: 1 })')", output: "true" },
      { input: "isBalancedBrackets('([)]')", output: "false", explanation: "The pairs cross instead of nesting." },
    ],
    starterCode: `function isBalancedBrackets(text) {
  // TODO: check bracket nesting with a stack
  return undefined;
}`,
    tests: [
      { name: "correctly nested brackets with other text", code: "isBalancedBrackets('fn(a[0], { x: 1 })')", expected: "true" },
      { name: "crossed pairs are invalid", code: "isBalancedBrackets('([)]')", expected: "false" },
      { name: "mismatched types", code: "[isBalancedBrackets('(]'), isBalancedBrackets('{[}]')]", expected: "[false, false]" },
      { name: "unclosed openers and stray closers", code: "[isBalancedBrackets('((a)'), isBalancedBrackets('a)b'), isBalancedBrackets(']')]", expected: "[false, false, false]" },
      { name: "empty and bracket-free text", code: "[isBalancedBrackets(''), isBalancedBrackets('hello world')]", expected: "[true, true]" },
      { name: "sequential pairs", code: "isBalancedBrackets('()[]{}()')", expected: "true" },
    ],
    hints: [
      "Counting openers and closers is not enough, because '([)]' has equal counts but is still wrong. What remembers which opener came last?",
      "Push each opening bracket onto a stack. A closing bracket must match the opener on top of the stack.",
      "Map each closer to its opener; on a closer, pop and compare, returning false on any mismatch or empty stack. At the end the stack must be empty.",
    ],
    solution: `function isBalancedBrackets(text) {
  const matchingOpener = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const char of text) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else if (char === ')' || char === ']' || char === '}') {
      if (stack.pop() !== matchingOpener[char]) return false;
    }
  }
  return stack.length === 0;
}`,
    explanation: {
      keyIdea: "A stack enforces last-opened, first-closed nesting order.",
      commonPitfall: "Only comparing total counts per bracket type, which accepts crossed pairs like '([)]'.",
    },
  },
  {
    number: 59,
    slug: "run-length-encode",
    functionName: "runLengthEncode",
    difficulty: "Intermediate",
    topics: ["Strings"],
    prompt: "Compress a string by replacing each run of repeated letters with the letter followed by how many times it repeats.",
    contract: "The input contains only letters (upper and lower case, treated as distinct). Each maximal run of the same letter becomes that letter followed by the run length in decimal, including runs of length 1. An empty string returns ''. For example 'aaab' becomes 'a3b1' and a run of twelve x's becomes 'x12'.",
    examples: [
      { input: "runLengthEncode('aaabbc')", output: "'a3b2c1'" },
      { input: "runLengthEncode('aA')", output: "'a1A1'", explanation: "Case matters, so these are separate runs." },
    ],
    starterCode: `function runLengthEncode(text) {
  // TODO: encode runs of repeated letters
  return undefined;
}`,
    tests: [
      { name: "basic runs", code: "runLengthEncode('aaabbc')", expected: "'a3b2c1'" },
      { name: "empty string", code: "runLengthEncode('')", expected: "''" },
      { name: "single character and no repeats", code: "[runLengthEncode('x'), runLengthEncode('abc')]", expected: "['x1', 'a1b1c1']" },
      { name: "multi-digit run length", code: "runLengthEncode('xxxxxxxxxxxx')", expected: "'x12'" },
      { name: "case-sensitive runs", code: "runLengthEncode('aaAAa')", expected: "'a2A2a1'" },
    ],
    hints: [
      "Walk the string once, keeping track of the current letter and how long its run is so far.",
      "When the letter changes (or the string ends), flush the finished run into the output before starting the new one.",
      "A loop from index 1 to text.length inclusive lets you compare text[i] with text[i - 1] and flush at the boundary, including the final run.",
    ],
    solution: `function runLengthEncode(text) {
  if (text === '') return '';
  let result = '';
  let runLength = 1;
  for (let i = 1; i <= text.length; i++) {
    if (i < text.length && text[i] === text[i - 1]) {
      runLength++;
    } else {
      result += text[i - 1] + runLength;
      runLength = 1;
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Count each maximal run and emit letter plus count when the run ends.",
      commonPitfall: "Forgetting to flush the final run after the loop, which drops the last letter group.",
    },
  },
  {
    number: 60,
    slug: "run-length-decode",
    functionName: "runLengthDecode",
    difficulty: "Intermediate",
    topics: ["Strings"],
    prompt: "Expand a run-length encoded string back to the original, reversing the letter-plus-count format.",
    contract: "The input is valid encoded text: a sequence of letters, each followed by a decimal count of one or more digits (counts may be multi-digit, for example 'x12'). Each letter is repeated count times and the pieces are concatenated. An empty string returns ''. You may assume the input is always well-formed.",
    examples: [
      { input: "runLengthDecode('a3b2c1')", output: "'aaabbc'" },
      { input: "runLengthDecode('x12y1')", output: "'xxxxxxxxxxxxy'", explanation: "Twelve x's followed by one y; the count 12 is read as a whole." },
    ],
    starterCode: `function runLengthDecode(encoded) {
  // TODO: expand letter-count pairs back into the original string
  return undefined;
}`,
    tests: [
      { name: "basic decoding", code: "runLengthDecode('a3b2c1')", expected: "'aaabbc'" },
      { name: "empty string", code: "runLengthDecode('')", expected: "''" },
      { name: "multi-digit counts", code: "runLengthDecode('x12y1')", expected: "'xxxxxxxxxxxx' + 'y'" },
      { name: "counts of one and mixed case", code: "runLengthDecode('a1A2b1')", expected: "'aAAb'" },
      { name: "large count", code: "runLengthDecode('z100')", expected: "'z'.repeat(100)" },
    ],
    hints: [
      "The count after a letter can be more than one digit, so reading a fixed two characters at a time will not work.",
      "Scan with an index: take the letter, then consume every following digit character and convert that digit run to a number.",
      "String.prototype.repeat turns a letter and count into the expanded piece; append pieces as you go.",
    ],
    solution: `function runLengthDecode(encoded) {
  let result = '';
  let i = 0;
  while (i < encoded.length) {
    const letter = encoded[i];
    i++;
    let digits = '';
    while (i < encoded.length && encoded[i] >= '0' && encoded[i] <= '9') {
      digits += encoded[i];
      i++;
    }
    result += letter.repeat(Number(digits));
  }
  return result;
}`,
    explanation: {
      keyIdea: "Parse one letter, greedily consume its full digit run, then repeat.",
      commonPitfall: "Reading exactly one digit per letter, which turns 'x12' into one x followed by a stray '2'.",
    },
  },
  {
    number: 61,
    slug: "caesar-cipher",
    functionName: "caesarCipher",
    difficulty: "Intermediate",
    topics: ["Strings", "Math"],
    prompt: "Shift every letter in a message by a fixed amount, wrapping around the alphabet, like a classic Caesar cipher.",
    contract: "Only letters a-z and A-Z are shifted; case is preserved and every other character (digits, spaces, punctuation) is unchanged. Shifting wraps around the alphabet, so 'z' shifted by 1 becomes 'a'. The shift may be negative, zero, or larger than 26 in either direction, and must be normalised accordingly. An empty string returns ''.",
    examples: [
      { input: "caesarCipher('Hello, World!', 3)", output: "'Khoor, Zruog!'" },
      { input: "caesarCipher('abc', -1)", output: "'zab'" },
      { input: "caesarCipher('abc', 29)", output: "'def'", explanation: "A shift of 29 behaves like a shift of 3." },
    ],
    starterCode: `function caesarCipher(text, shift) {
  // TODO: shift letters by the given amount, wrapping the alphabet
  return undefined;
}`,
    tests: [
      { name: "basic shift preserving case and punctuation", code: "caesarCipher('Hello, World!', 3)", expected: "'Khoor, Zruog!'" },
      { name: "wraps around the end of the alphabet", code: "caesarCipher('xyz XYZ', 3)", expected: "'abc ABC'" },
      { name: "negative shift wraps backwards", code: "caesarCipher('abc Zab', -1)", expected: "'zab Yza'" },
      { name: "large shifts are normalised", code: "[caesarCipher('abc', 29), caesarCipher('abc', -29), caesarCipher('abc', 26)]", expected: "['def', 'xyz', 'abc']" },
      { name: "zero shift, digits and empty string", code: "[caesarCipher('Room 101!', 0), caesarCipher('', 5)]", expected: "['Room 101!', '']" },
    ],
    hints: [
      "Normalise the shift into the range 0 to 25 first; JavaScript's % can return a negative result, so adjust for that.",
      "For each letter, find its position 0-25 within its own case's alphabet using char codes ('a' is 97, 'A' is 65).",
      "Add the normalised shift, take % 26 to wrap, then convert back with String.fromCharCode using the same base code.",
    ],
    solution: `function caesarCipher(text, shift) {
  const normalised = ((shift % 26) + 26) % 26;
  let result = '';
  for (const char of text) {
    if (char >= 'a' && char <= 'z') {
      const code = 'a'.charCodeAt(0) + ((char.charCodeAt(0) - 97 + normalised) % 26);
      result += String.fromCharCode(code);
    } else if (char >= 'A' && char <= 'Z') {
      const code = 'A'.charCodeAt(0) + ((char.charCodeAt(0) - 65 + normalised) % 26);
      result += String.fromCharCode(code);
    } else {
      result += char;
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Normalise the shift once, then do modular arithmetic on each letter's alphabet position.",
      commonPitfall: "Trusting % with a negative shift: -1 % 26 is -1 in JavaScript, producing characters before 'a'.",
    },
  },
  {
    number: 62,
    slug: "roman-to-integer",
    functionName: "romanToInteger",
    difficulty: "Intermediate",
    topics: ["Strings", "Math"],
    prompt: "Convert a Roman numeral, such as a year on a building or a chapter number, into an integer.",
    contract: "The input is a valid upper-case Roman numeral using I=1, V=5, X=10, L=50, C=100, D=500, M=1000, including subtractive pairs such as IV=4, IX=9, XL=40, XC=90, CD=400 and CM=900. Return its integer value. You may assume the input is always valid and non-empty.",
    examples: [
      { input: "romanToInteger('XIV')", output: "14" },
      { input: "romanToInteger('MCMXCIV')", output: "1994" },
    ],
    starterCode: `function romanToInteger(roman) {
  // TODO: convert the Roman numeral to an integer
  return undefined;
}`,
    tests: [
      { name: "simple additive numerals", code: "[romanToInteger('III'), romanToInteger('LVIII'), romanToInteger('MDCLXVI')]", expected: "[3, 58, 1666]" },
      { name: "subtractive pairs", code: "[romanToInteger('IV'), romanToInteger('IX'), romanToInteger('XL'), romanToInteger('XC'), romanToInteger('CD'), romanToInteger('CM')]", expected: "[4, 9, 40, 90, 400, 900]" },
      { name: "mixed numeral 1994", code: "romanToInteger('MCMXCIV')", expected: "1994" },
      { name: "largest standard numeral", code: "romanToInteger('MMMCMXCIX')", expected: "3999" },
      { name: "single symbols", code: "[romanToInteger('I'), romanToInteger('V'), romanToInteger('M')]", expected: "[1, 5, 1000]" },
    ],
    hints: [
      "Most symbols add their value; the subtractive pairs are the only exception. When does a symbol subtract instead?",
      "Compare each symbol's value with the next symbol's value: if it is smaller, it is part of a subtractive pair.",
      "Loop once with a value lookup table, subtracting when the current value is less than the following one and adding otherwise.",
    ],
    solution: `function romanToInteger(roman) {
  const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const current = values[roman[i]];
    const next = values[roman[i + 1]] || 0;
    total += current < next ? -current : current;
  }
  return total;
}`,
    explanation: {
      keyIdea: "A symbol subtracts exactly when the following symbol is worth more.",
      commonPitfall: "Special-casing pairs with string replacement in the wrong order, or forgetting one of the six subtractive pairs.",
    },
  },
  {
    number: 63,
    slug: "integer-to-roman",
    functionName: "integerToRoman",
    difficulty: "Intermediate",
    topics: ["Strings", "Math"],
    prompt: "Convert an integer into a Roman numeral, for example for numbering chapters or clock faces.",
    contract: "The input is an integer from 1 to 3999 inclusive. Return its standard upper-case Roman numeral, using subtractive forms (IV, IX, XL, XC, CD, CM) rather than four repeated symbols, so 4 is 'IV' not 'IIII' and 944 is 'CMXLIV'.",
    examples: [
      { input: "integerToRoman(944)", output: "'CMXLIV'" },
      { input: "integerToRoman(2026)", output: "'MMXXVI'" },
    ],
    starterCode: `function integerToRoman(num) {
  // TODO: convert the integer to a Roman numeral
  return undefined;
}`,
    tests: [
      { name: "small values with subtractive forms", code: "[integerToRoman(1), integerToRoman(4), integerToRoman(9), integerToRoman(14)]", expected: "['I', 'IV', 'IX', 'XIV']" },
      { name: "tens and hundreds subtractive forms", code: "[integerToRoman(40), integerToRoman(90), integerToRoman(400), integerToRoman(900)]", expected: "['XL', 'XC', 'CD', 'CM']" },
      { name: "mixed value 944", code: "integerToRoman(944)", expected: "'CMXLIV'" },
      { name: "year 2026", code: "integerToRoman(2026)", expected: "'MMXXVI'" },
      { name: "maximum value 3999", code: "integerToRoman(3999)", expected: "'MMMCMXCIX'" },
    ],
    hints: [
      "Greedy works here: repeatedly take the largest numeral chunk that still fits in the remaining value.",
      "Build a table of value-symbol pairs from largest to smallest, and remember to include the subtractive pairs as entries of their own.",
      "For each table entry, append the symbol and subtract the value while the remainder is at least that entry's value.",
    ],
    solution: `function integerToRoman(num) {
  const table = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let remaining = num;
  let result = '';
  for (const [value, symbol] of table) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "A greedy pass over a descending table that includes subtractive pairs produces the standard form.",
      commonPitfall: "Omitting the subtractive pairs from the table, which yields 'IIII' and 'DCCCC' style output.",
    },
  },
  {
    number: 64,
    slug: "format-relative-time",
    functionName: "formatRelativeTime",
    difficulty: "Intermediate",
    topics: ["Dates", "Strings"],
    prompt: "Format a timestamp the way a social feed does, like '5 minutes ago' or 'in 2 hours'.",
    contract: "fromMs is the event time and toMs is the reference 'now', both in milliseconds. Let diff = toMs - fromMs. If the absolute difference is under 5000 ms, return 'just now' in either direction. Otherwise pick the largest whole unit: seconds while under 60 seconds, minutes while under 60 minutes, hours while under 24 hours, and days beyond that (there is no week or month unit, so 30 days stays '30 days'). Values are floored. Use the singular unit for exactly 1 ('1 minute'), plural otherwise. Past events read 'X unit(s) ago' and future events read 'in X unit(s)'.",
    examples: [
      { input: "formatRelativeTime(0, 30000)", output: "'30 seconds ago'" },
      { input: "formatRelativeTime(7200000, 0)", output: "'in 2 hours'", explanation: "The event is after the reference time." },
      { input: "formatRelativeTime(0, 4000)", output: "'just now'" },
    ],
    starterCode: `function formatRelativeTime(fromMs, toMs) {
  // TODO: format the difference using the thresholds in the contract
  return undefined;
}`,
    tests: [
      { name: "under five seconds is just now in both directions", code: "[formatRelativeTime(0, 0), formatRelativeTime(0, 4999), formatRelativeTime(4999, 0)]", expected: "['just now', 'just now', 'just now']" },
      { name: "seconds range", code: "[formatRelativeTime(0, 5000), formatRelativeTime(0, 30000), formatRelativeTime(0, 59999)]", expected: "['5 seconds ago', '30 seconds ago', '59 seconds ago']" },
      { name: "minutes with singular and plural", code: "[formatRelativeTime(0, 60000), formatRelativeTime(0, 120000), formatRelativeTime(0, 3599999)]", expected: "['1 minute ago', '2 minutes ago', '59 minutes ago']" },
      { name: "hours with singular and plural", code: "[formatRelativeTime(0, 3600000), formatRelativeTime(0, 7200000), formatRelativeTime(0, 86399999)]", expected: "['1 hour ago', '2 hours ago', '23 hours ago']" },
      { name: "days, including beyond a month", code: "[formatRelativeTime(0, 86400000), formatRelativeTime(0, 172800000), formatRelativeTime(0, 2592000000)]", expected: "['1 day ago', '2 days ago', '30 days ago']" },
      { name: "future times use 'in'", code: "[formatRelativeTime(60000, 0), formatRelativeTime(7200000, 0), formatRelativeTime(172800000, 0)]", expected: "['in 1 minute', 'in 2 hours', 'in 2 days']" },
    ],
    hints: [
      "Work with the signed difference for direction and its absolute value for choosing the unit.",
      "Check thresholds from smallest to largest: 5 seconds, 60 seconds, 60 minutes, 24 hours, then days.",
      "Floor the absolute difference divided by the unit size, add an 's' unless the value is 1, then wrap with 'ago' or 'in' depending on the sign.",
    ],
    solution: `function formatRelativeTime(fromMs, toMs) {
  const diff = toMs - fromMs;
  const abs = Math.abs(diff);
  if (abs < 5000) return 'just now';
  let value;
  let unit;
  if (abs < 60000) {
    value = Math.floor(abs / 1000);
    unit = 'second';
  } else if (abs < 3600000) {
    value = Math.floor(abs / 60000);
    unit = 'minute';
  } else if (abs < 86400000) {
    value = Math.floor(abs / 3600000);
    unit = 'hour';
  } else {
    value = Math.floor(abs / 86400000);
    unit = 'day';
  }
  const label = value + ' ' + unit + (value === 1 ? '' : 's');
  return diff >= 0 ? label + ' ago' : 'in ' + label;
}`,
    explanation: {
      keyIdea: "Choose the unit from the absolute difference with fixed thresholds, then let the sign choose the phrasing.",
      commonPitfall: "Rounding instead of flooring, which turns 59.9 minutes into '60 minutes ago' instead of '59 minutes ago'.",
    },
  },
  {
    number: 65,
    slug: "count-business-days",
    functionName: "countBusinessDays",
    difficulty: "Intermediate",
    topics: ["Dates"],
    prompt: "Count the working days in a date range, for example to estimate how many business days a delivery window contains.",
    contract: "startISO and endISO are date strings in 'YYYY-MM-DD' format, interpreted in UTC. Count the days from start to end inclusive of both ends that fall Monday to Friday in UTC. If the end date is before the start date, return 0. A single weekday returns 1 and a single Saturday or Sunday returns 0.",
    examples: [
      { input: "countBusinessDays('2026-12-14', '2026-12-18')", output: "5", explanation: "Monday 14 Dec to Friday 18 Dec 2026." },
      { input: "countBusinessDays('2026-12-19', '2026-12-20')", output: "0", explanation: "That weekend contains no business days." },
    ],
    starterCode: `function countBusinessDays(startISO, endISO) {
  // TODO: count Monday-to-Friday days in the inclusive UTC range
  return undefined;
}`,
    tests: [
      { name: "a full working week", code: "countBusinessDays('2026-12-14', '2026-12-18')", expected: "5" },
      { name: "week plus weekend still counts five", code: "countBusinessDays('2026-12-14', '2026-12-20')", expected: "5" },
      { name: "weekend only counts zero", code: "countBusinessDays('2026-12-19', '2026-12-20')", expected: "0" },
      { name: "single weekday and single weekend day", code: "[countBusinessDays('2026-12-16', '2026-12-16'), countBusinessDays('2026-12-19', '2026-12-19')]", expected: "[1, 0]" },
      { name: "end before start returns zero", code: "countBusinessDays('2026-12-18', '2026-12-14')", expected: "0" },
      { name: "two full weeks spanning a month boundary", code: "countBusinessDays('2026-12-21', '2027-01-03')", expected: "10" },
    ],
    hints: [
      "Parse the dates as UTC so the weekday never depends on the machine's timezone; Date.UTC with split parts avoids parsing surprises.",
      "Step one day at a time using UTC date arithmetic and check getUTCDay(): 0 is Sunday and 6 is Saturday.",
      "Loop while the current timestamp is at most the end timestamp, counting days whose UTC weekday is between 1 and 5, then advance by 86400000 ms.",
    ],
    solution: `function countBusinessDays(startISO, endISO) {
  const parse = (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  const DAY_MS = 86400000;
  let count = 0;
  for (let time = parse(startISO); time <= parse(endISO); time += DAY_MS) {
    const weekday = new Date(time).getUTCDay();
    if (weekday >= 1 && weekday <= 5) count++;
  }
  return count;
}`,
    explanation: {
      keyIdea: "Iterate UTC midnights across the inclusive range and count Monday-to-Friday weekdays.",
      commonPitfall: "Parsing 'YYYY-MM-DD' and then using local-time getters, which shifts the weekday for timezones behind UTC.",
    },
  },
  {
    number: 66,
    slug: "add-business-days",
    functionName: "addBusinessDays",
    difficulty: "Intermediate",
    topics: ["Dates"],
    prompt: "Move a date forward or backward by a number of business days, for example to find a payment due date that skips weekends.",
    contract: "iso is a 'YYYY-MM-DD' date interpreted in UTC, and the result is returned in the same format. Move one calendar day at a time in the direction of days, counting only landings on Monday to Friday (UTC) until the requested number of business days has been counted; the starting day itself is never counted. So Friday + 1 is the following Monday, Monday - 1 is the previous Friday, and starting on a Saturday, +1 lands on Monday while -1 lands on Friday. A days value of 0 returns the input date unchanged, even if it is a weekend.",
    examples: [
      { input: "addBusinessDays('2026-12-18', 1)", output: "'2026-12-21'", explanation: "Friday 18 Dec 2026 plus one business day is Monday 21 Dec." },
      { input: "addBusinessDays('2026-12-21', -1)", output: "'2026-12-18'" },
      { input: "addBusinessDays('2026-12-19', 0)", output: "'2026-12-19'", explanation: "Zero returns the Saturday unchanged." },
    ],
    starterCode: `function addBusinessDays(iso, days) {
  // TODO: step day by day, counting only Monday-to-Friday landings
  return undefined;
}`,
    tests: [
      { name: "forward within the week and over a weekend", code: "[addBusinessDays('2026-12-16', 1), addBusinessDays('2026-12-18', 1), addBusinessDays('2026-12-18', 5)]", expected: "['2026-12-17', '2026-12-21', '2026-12-25']" },
      { name: "backward within the week and over a weekend", code: "[addBusinessDays('2026-12-16', -1), addBusinessDays('2026-12-21', -1), addBusinessDays('2026-12-21', -5)]", expected: "['2026-12-15', '2026-12-18', '2026-12-14']" },
      { name: "zero returns the same date, even on a weekend", code: "[addBusinessDays('2026-12-16', 0), addBusinessDays('2026-12-19', 0)]", expected: "['2026-12-16', '2026-12-19']" },
      { name: "starting on a weekend", code: "[addBusinessDays('2026-12-19', 1), addBusinessDays('2026-12-20', 1), addBusinessDays('2026-12-19', -1), addBusinessDays('2026-12-20', -1)]", expected: "['2026-12-21', '2026-12-21', '2026-12-18', '2026-12-18']" },
      { name: "crossing a month and year boundary", code: "[addBusinessDays('2026-12-31', 1), addBusinessDays('2027-01-01', -1)]", expected: "['2027-01-01', '2026-12-31']" },
    ],
    hints: [
      "Think of it as walking: each step moves one calendar day, but only weekday landings count towards the total.",
      "The sign of days gives the step direction; keep stepping until you have counted Math.abs(days) weekday landings.",
      "Do the arithmetic on a UTC timestamp and format the result with toISOString().slice(0, 10), which is always UTC.",
    ],
    solution: `function addBusinessDays(iso, days) {
  const [year, month, day] = iso.split('-').map(Number);
  let time = Date.UTC(year, month - 1, day);
  const DAY_MS = 86400000;
  const step = days > 0 ? DAY_MS : -DAY_MS;
  let remaining = Math.abs(days);
  while (remaining > 0) {
    time += step;
    const weekday = new Date(time).getUTCDay();
    if (weekday >= 1 && weekday <= 5) remaining--;
  }
  return new Date(time).toISOString().slice(0, 10);
}`,
    explanation: {
      keyIdea: "Step calendar days in the sign's direction and decrement the counter only on weekday landings.",
      commonPitfall: "Counting the starting day, or snapping a weekend start to Monday before stepping, which breaks the Saturday cases.",
    },
  },
  {
    number: 67,
    slug: "find-schedule-conflicts",
    functionName: "findScheduleConflicts",
    difficulty: "Intermediate",
    topics: ["Arrays", "Intervals"],
    prompt: "Given a list of meetings, find every pair that overlaps in time so double-bookings can be flagged.",
    contract: "Each meeting is { id, start, end } with start and end in minutes and start before end. Two meetings conflict when they overlap with positive length: one starting exactly when the other ends is not a conflict. Return an array of [idA, idB] pairs, considering pairs in input order: for each meeting in order, pair it with each later meeting in order, and include the pair if they conflict. Ids may be strings or numbers and are returned as given. Fewer than two meetings returns [].",
    examples: [
      { input: "findScheduleConflicts([{ id: 'a', start: 540, end: 600 }, { id: 'b', start: 570, end: 630 }, { id: 'c', start: 630, end: 660 }])", output: "[['a', 'b']]", explanation: "b ends exactly when c starts, so they do not conflict." },
    ],
    starterCode: `function findScheduleConflicts(meetings) {
  // TODO: return every overlapping pair of meeting ids
  return undefined;
}`,
    tests: [
      { name: "one overlapping pair, touching endpoints ignored", code: "findScheduleConflicts([{ id: 'a', start: 540, end: 600 }, { id: 'b', start: 570, end: 630 }, { id: 'c', start: 630, end: 660 }])", expected: "[['a', 'b']]" },
      { name: "no conflicts", code: "findScheduleConflicts([{ id: 1, start: 0, end: 30 }, { id: 2, start: 30, end: 60 }, { id: 3, start: 90, end: 120 }])", expected: "[]" },
      { name: "empty and single meeting", code: "[findScheduleConflicts([]), findScheduleConflicts([{ id: 'x', start: 0, end: 60 }])]", expected: "[[], []]" },
      { name: "nested meeting conflicts with its container", code: "findScheduleConflicts([{ id: 'outer', start: 0, end: 240 }, { id: 'inner', start: 60, end: 90 }])", expected: "[['outer', 'inner']]" },
      { name: "multiple conflicts in input pair order", code: "findScheduleConflicts([{ id: 'a', start: 0, end: 100 }, { id: 'b', start: 50, end: 150 }, { id: 'c', start: 75, end: 80 }])", expected: "[['a', 'b'], ['a', 'c'], ['b', 'c']]" },
      { name: "identical times conflict, order follows input not start time", code: "findScheduleConflicts([{ id: 'late', start: 100, end: 200 }, { id: 'early', start: 100, end: 200 }])", expected: "[['late', 'early']]" },
    ],
    hints: [
      "Two intervals overlap when each one starts before the other ends. Write that condition down for a pair.",
      "Use two nested loops where the inner loop starts after the outer index, so each pair is checked once and output order follows the input.",
      "The overlap test is a.start < b.end && b.start < a.end; strict inequalities are what make touching endpoints not conflict.",
    ],
    solution: `function findScheduleConflicts(meetings) {
  const conflicts = [];
  for (let i = 0; i < meetings.length; i++) {
    for (let j = i + 1; j < meetings.length; j++) {
      const a = meetings[i];
      const b = meetings[j];
      if (a.start < b.end && b.start < a.end) {
        conflicts.push([a.id, b.id]);
      }
    }
  }
  return conflicts;
}`,
    explanation: {
      keyIdea: "Check every unordered pair once with the strict interval-overlap condition.",
      commonPitfall: "Using <= in the overlap test, which reports back-to-back meetings as conflicts.",
    },
  },
  {
    number: 68,
    slug: "merge-calendar-intervals",
    functionName: "mergeCalendarIntervals",
    difficulty: "Intermediate",
    topics: ["Arrays", "Intervals", "Sorting"],
    prompt: "Merge overlapping busy blocks on a calendar into the smallest set of continuous busy periods.",
    contract: "intervals is an array of [start, end] number pairs with start at most end, in any order. Merge intervals that overlap or touch (one ending exactly where the next starts merges into one). Return the merged intervals sorted by start ascending, as new arrays. An empty input returns []. The input array and its inner arrays must not be mutated.",
    examples: [
      { input: "mergeCalendarIntervals([[9, 11], [10, 12], [14, 15]])", output: "[[9, 12], [14, 15]]" },
      { input: "mergeCalendarIntervals([[13, 14], [9, 13]])", output: "[[9, 14]]", explanation: "Touching intervals merge, and input order does not matter." },
    ],
    starterCode: `function mergeCalendarIntervals(intervals) {
  // TODO: sort and merge overlapping or touching intervals
  return undefined;
}`,
    tests: [
      { name: "overlapping intervals merge", code: "mergeCalendarIntervals([[9, 11], [10, 12], [14, 15]])", expected: "[[9, 12], [14, 15]]" },
      { name: "unsorted input with touching intervals", code: "mergeCalendarIntervals([[13, 14], [9, 13], [20, 21]])", expected: "[[9, 14], [20, 21]]" },
      { name: "empty and single interval", code: "[mergeCalendarIntervals([]), mergeCalendarIntervals([[5, 5]])]", expected: "[[], [[5, 5]]]" },
      { name: "fully contained interval is absorbed", code: "mergeCalendarIntervals([[0, 100], [10, 20], [30, 40]])", expected: "[[0, 100]]" },
      { name: "chain of overlaps merges into one", code: "mergeCalendarIntervals([[1, 4], [4, 5], [3, 9], [9, 10]])", expected: "[[1, 10]]" },
      { name: "input is not mutated", code: "(() => { const input = [[10, 12], [9, 11]]; const result = mergeCalendarIntervals(input); return [result, input]; })()", expected: "[[[9, 12]], [[10, 12], [9, 11]]]" },
    ],
    hints: [
      "Sorting by start first turns this into a single left-to-right sweep; copy the intervals before sorting so the input is untouched.",
      "Keep a current merged interval. Each next interval either extends it or starts a new one.",
      "If next.start <= current.end they merge (note <=, so touching merges) and current.end becomes the max of the two ends; otherwise push current and start fresh.",
    ],
    solution: `function mergeCalendarIntervals(intervals) {
  if (intervals.length === 0) return [];
  const sorted = intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const current = merged[merged.length - 1];
    const next = sorted[i];
    if (next[0] <= current[1]) {
      current[1] = Math.max(current[1], next[1]);
    } else {
      merged.push(next);
    }
  }
  return merged;
}`,
    explanation: {
      keyIdea: "Sort by start, then sweep once, extending the current block whenever the next interval reaches into it.",
      commonPitfall: "Sorting the caller's array in place, or using < instead of <= so touching blocks stay separate.",
    },
  },
  {
    number: 69,
    slug: "fetch-names-by-ids",
    functionName: "fetchNamesByIds",
    difficulty: "Intermediate",
    topics: ["Async", "Promises"],
    prompt: "Load the display names for a list of user ids, fetching them all at once instead of one after another.",
    contract: "fetchFn(id) returns a Promise resolving to an object with a name property. Start every fetch without waiting for earlier ones to finish (the calls run in parallel), then return a Promise for the names in the same order as ids, regardless of the order responses arrive in. An empty ids array resolves to [] without calling fetchFn. If any fetch rejects, the returned Promise rejects with that error.",
    examples: [
      { input: "await fetchNamesByIds(async (id) => ({ name: 'user-' + id }), [3, 1, 2])", output: "['user-3', 'user-1', 'user-2']", explanation: "Order follows ids, not completion order." },
    ],
    starterCode: `async function fetchNamesByIds(fetchFn, ids) {
  // TODO: fetch all ids in parallel and return names in ids order
  return undefined;
}`,
    tests: [
      { name: "names returned in ids order despite varying delays", code: "(async () => { const delays = { 1: 30, 2: 5, 3: 15 }; const fetchFn = (id) => new Promise((resolve) => setTimeout(() => resolve({ name: 'user-' + id }), delays[id])); return fetchNamesByIds(fetchFn, [1, 2, 3]); })()", expected: "['user-1', 'user-2', 'user-3']" },
      { name: "fetches run in parallel, not sequentially", code: "(async () => { let active = 0; let maxActive = 0; const fetchFn = async (id) => { active++; maxActive = Math.max(maxActive, active); await new Promise((resolve) => setTimeout(resolve, 25)); active--; return { name: 'n' + id }; }; const names = await fetchNamesByIds(fetchFn, [1, 2, 3]); return [names, maxActive]; })()", expected: "[['n1', 'n2', 'n3'], 3]" },
      { name: "empty ids resolves to empty array without fetching", code: "(async () => { let calls = 0; const fetchFn = async () => { calls++; return { name: 'x' }; }; const names = await fetchNamesByIds(fetchFn, []); return [names, calls]; })()", expected: "[[], 0]" },
      { name: "single id", code: "fetchNamesByIds(async (id) => ({ name: 'only-' + id }), [42])", expected: "['only-42']" },
      { name: "a rejection propagates", code: "(async () => { const fetchFn = async (id) => { if (id === 2) throw new Error('missing'); return { name: 'n' + id }; }; try { await fetchNamesByIds(fetchFn, [1, 2, 3]); return 'no error'; } catch (error) { return error.message; } })()", expected: "'missing'" },
    ],
    hints: [
      "Awaiting inside a for loop over ids would fetch sequentially. What starts all the Promises first?",
      "Map ids to fetch Promises immediately; mapping calls fetchFn for every id before anything is awaited.",
      "Promise.all preserves input order in its result even when Promises settle out of order, so map the resolved objects to their names afterwards.",
    ],
    solution: `async function fetchNamesByIds(fetchFn, ids) {
  const results = await Promise.all(ids.map((id) => fetchFn(id)));
  return results.map((result) => result.name);
}`,
    explanation: {
      keyIdea: "Start all fetches with map, then let Promise.all collect them in input order.",
      commonPitfall: "Awaiting each fetch in a loop, which is correct on order but serialises the network calls.",
    },
  },
  {
    number: 70,
    slug: "retry-async-operation",
    functionName: "retryAsyncOperation",
    difficulty: "Intermediate",
    topics: ["Async", "Promises"],
    prompt: "Retry a flaky async operation, such as an API call that occasionally fails, until it succeeds or attempts run out.",
    contract: "operation is a function returning a Promise. Call it, and if it rejects, wait delayMs milliseconds and try again, up to maxAttempts total tries (so maxAttempts of 1 means no retries). Return the first successful result. If every attempt rejects, throw the error from the last attempt. delayMs defaults to 0 and the wait happens only between attempts, never after the final failure. Assume maxAttempts is at least 1.",
    examples: [
      { input: "await retryAsyncOperation(flaky, 3, 100)", output: "the result of the first successful call to flaky(), trying at most 3 times" },
    ],
    starterCode: `async function retryAsyncOperation(operation, maxAttempts, delayMs = 0) {
  // TODO: retry operation on rejection, up to maxAttempts total tries
  return undefined;
}`,
    tests: [
      { name: "succeeds after two failures", code: "(async () => { let calls = 0; const operation = async () => { calls++; if (calls < 3) throw new Error('fail ' + calls); return 'ok'; }; const result = await retryAsyncOperation(operation, 5, 1); return [result, calls]; })()", expected: "['ok', 3]" },
      { name: "immediate success makes one call", code: "(async () => { let calls = 0; const result = await retryAsyncOperation(async () => { calls++; return 42; }, 3); return [result, calls]; })()", expected: "[42, 1]" },
      { name: "exhaustion throws the last error after maxAttempts tries", code: "(async () => { let calls = 0; const operation = async () => { calls++; throw new Error('attempt ' + calls); }; try { await retryAsyncOperation(operation, 3, 1); return 'no error'; } catch (error) { return [error.message, calls]; } })()", expected: "['attempt 3', 3]" },
      { name: "maxAttempts of 1 means no retry", code: "(async () => { let calls = 0; const operation = async () => { calls++; throw new Error('nope'); }; try { await retryAsyncOperation(operation, 1); return 'no error'; } catch (error) { return [error.message, calls]; } })()", expected: "['nope', 1]" },
      { name: "success on the final allowed attempt", code: "(async () => { let calls = 0; const operation = async () => { calls++; if (calls < 2) throw new Error('fail'); return 'last chance'; }; return retryAsyncOperation(operation, 2, 5); })()", expected: "'last chance'" },
    ],
    hints: [
      "A loop with try/catch fits: return from inside the try, and let the catch decide whether another attempt remains.",
      "Keep the most recent error so you can throw it once attempts are exhausted, rather than inventing a new one.",
      "Count attempts from 1 to maxAttempts; after a failure, sleep with a setTimeout Promise only when another attempt is still coming.",
    ],
    solution: `async function retryAsyncOperation(operation, maxAttempts, delayMs = 0) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < maxAttempts && delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}`,
    explanation: {
      keyIdea: "Loop up to maxAttempts times, returning on success and remembering the last error to throw at the end.",
      commonPitfall: "Treating maxAttempts as the number of retries after the first try, which makes one extra call.",
    },
  },
  {
    number: 71,
    slug: "debounce-function",
    functionName: "debounceFunction",
    difficulty: "Advanced",
    topics: ["Closures", "Timers"],
    prompt: "Debounce a function so a burst of calls, like keystrokes in a search box, triggers it only once things go quiet.",
    contract: "Return a debounced function. Each call restarts a waitMs timer; fn runs only once, waitMs after the last call in a burst, with that last call's arguments and this value (trailing edge). The returned function has a cancel() method that discards any pending invocation; cancelling when nothing is pending is harmless, and calls after a cancel work normally. After fn fires, the next call starts a fresh burst.",
    examples: [
      { input: "const save = debounceFunction(fn, 300); save('a'); save('b');", output: "fn runs once, 300ms after the second call, with argument 'b'" },
    ],
    starterCode: `function debounceFunction(fn, waitMs) {
  // TODO: return a trailing-edge debounced function with cancel()
  function debounced(...args) {}
  debounced.cancel = function () {};
  return debounced;
}`,
    tests: [
      { name: "burst collapses to one trailing call with latest args", code: "(async () => { const calls = []; const debounced = debounceFunction((value) => calls.push(value), 30); debounced(1); await new Promise((r) => setTimeout(r, 10)); debounced(2); debounced(3); await new Promise((r) => setTimeout(r, 80)); return calls; })()", expected: "[3]" },
      { name: "does not fire before the wait elapses", code: "(async () => { const calls = []; const debounced = debounceFunction((value) => calls.push(value), 40); debounced('x'); await new Promise((r) => setTimeout(r, 15)); const before = calls.length; await new Promise((r) => setTimeout(r, 70)); return [before, calls]; })()", expected: "[0, ['x']]" },
      { name: "cancel discards the pending call and later calls still work", code: "(async () => { const calls = []; const debounced = debounceFunction((value) => calls.push(value), 25); debounced(1); debounced.cancel(); await new Promise((r) => setTimeout(r, 60)); const afterCancel = [...calls]; debounced(2); await new Promise((r) => setTimeout(r, 60)); return [afterCancel, calls]; })()", expected: "[[], [2]]" },
      { name: "preserves this and multiple arguments of the last call", code: "(async () => { const seen = []; const obj = { id: 'box', run: null }; obj.run = debounceFunction(function (a, b) { seen.push([this.id, a, b]); }, 25); obj.run(1, 2); obj.run(3, 4); await new Promise((r) => setTimeout(r, 70)); return seen; })()", expected: "[['box', 3, 4]]" },
      { name: "separate bursts each fire once", code: "(async () => { const calls = []; const debounced = debounceFunction((value) => calls.push(value), 25); debounced('first'); await new Promise((r) => setTimeout(r, 70)); debounced('second'); await new Promise((r) => setTimeout(r, 70)); return calls; })()", expected: "['first', 'second']" },
    ],
    hints: [
      "The returned function needs to remember a timer id between calls; that state lives in the closure.",
      "On every call, clear the previous timer and start a new one, capturing the latest arguments and this for when it fires.",
      "Use a regular function (not an arrow) for the debounced function so this is the caller's, store it, and apply fn with it inside setTimeout. cancel() just clears the timer.",
    ],
    solution: `function debounceFunction(fn, waitMs) {
  let timer = null;
  function debounced(...args) {
    const context = this;
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn.apply(context, args);
    }, waitMs);
  }
  debounced.cancel = function () {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };
  return debounced;
}`,
    explanation: {
      keyIdea: "Every call resets a single timer, so only the last call in a burst ever reaches fn.",
      commonPitfall: "Using an arrow function for the debounced wrapper, which captures the wrong this, or forgetting to clear the previous timer.",
    },
  },
  {
    number: 72,
    slug: "throttle-function",
    functionName: "throttleFunction",
    difficulty: "Advanced",
    topics: ["Closures", "Timers"],
    prompt: "Throttle a function so it runs at most once per time window, like handling scroll events without flooding the page.",
    contract: "Return a throttled function. The first call runs fn immediately (leading edge) and starts a waitMs window. Calls made during the window do not run immediately; they collapse into a single trailing call, with the latest arguments and this, which runs when the window ends. That trailing call starts a new waitMs window of its own. If no call arrives during a window, the next call after the window runs immediately again.",
    examples: [
      { input: "const onScroll = throttleFunction(fn, 100); onScroll(1); onScroll(2); onScroll(3);", output: "fn(1) runs immediately, then fn(3) runs 100ms later; fn(2) never runs" },
    ],
    starterCode: `function throttleFunction(fn, waitMs) {
  // TODO: return a leading-plus-trailing throttled function
  return function (...args) {};
}`,
    tests: [
      { name: "leading call immediate, burst collapses to one trailing call", code: "(async () => { const calls = []; const throttled = throttleFunction((value) => calls.push(value), 35); throttled(1); throttled(2); throttled(3); const immediate = [...calls]; await new Promise((r) => setTimeout(r, 90)); return [immediate, calls]; })()", expected: "[[1], [1, 3]]" },
      { name: "single call does not repeat after the window", code: "(async () => { const calls = []; const throttled = throttleFunction((value) => calls.push(value), 30); throttled('only'); await new Promise((r) => setTimeout(r, 80)); return calls; })()", expected: "['only']" },
      { name: "call after an idle window runs immediately again", code: "(async () => { const calls = []; const throttled = throttleFunction((value) => calls.push(value), 30); throttled(1); await new Promise((r) => setTimeout(r, 70)); throttled(2); const immediate = [...calls]; await new Promise((r) => setTimeout(r, 70)); return [immediate, calls]; })()", expected: "[[1, 2], [1, 2]]" },
      { name: "trailing call starts a new window", code: "(async () => { const calls = []; const throttled = throttleFunction((value) => calls.push(value), 35); throttled(1); throttled(2); await new Promise((r) => setTimeout(r, 55)); throttled(3); const duringSecondWindow = [...calls]; await new Promise((r) => setTimeout(r, 80)); return [duringSecondWindow, calls]; })()", expected: "[[1, 2], [1, 2, 3]]" },
      { name: "trailing call uses latest args and this", code: "(async () => { const seen = []; const obj = { id: 'panel', run: null }; obj.run = throttleFunction(function (value) { seen.push([this.id, value]); }, 30); obj.run('a'); obj.run('b'); obj.run('c'); await new Promise((r) => setTimeout(r, 80)); return seen; })()", expected: "[['panel', 'a'], ['panel', 'c']]" },
    ],
    hints: [
      "Track two things in the closure: whether a window is currently open, and the latest call waiting for the window to end.",
      "When a call arrives and no window is open, run fn now and start a timer for waitMs. During a window, just overwrite the stored pending call.",
      "When the timer ends, if a pending call exists, run it and start a fresh window; otherwise mark the throttle idle so the next call is a leading call.",
    ],
    solution: `function throttleFunction(fn, waitMs) {
  let coolingDown = false;
  let pending = null;
  function startWindow() {
    coolingDown = true;
    setTimeout(() => {
      if (pending !== null) {
        const { context, args } = pending;
        pending = null;
        fn.apply(context, args);
        startWindow();
      } else {
        coolingDown = false;
      }
    }, waitMs);
  }
  return function (...args) {
    if (!coolingDown) {
      fn.apply(this, args);
      startWindow();
    } else {
      pending = { context: this, args };
    }
  };
}`,
    explanation: {
      keyIdea: "A cooldown window gates execution, and only the latest call during the window survives to run at its end.",
      commonPitfall: "Dropping calls during the window entirely (pure leading throttle) or queueing every one of them instead of collapsing to the latest.",
    },
  },
  {
    number: 73,
    slug: "memoize-function",
    functionName: "memoizeFunction",
    difficulty: "Advanced",
    topics: ["Closures", "Caching"],
    prompt: "Wrap an expensive pure function so repeat calls with the same arguments return the cached result instead of recomputing.",
    contract: "Return a function that caches results keyed by the JSON serialisation of its arguments array, so argument order and values matter and object key order matters too. On a cache hit, fn is not called again and the exact cached value is returned, meaning the same object reference for object results. Arguments are assumed to be JSON-serialisable. The wrapper forwards its this value to fn on a cache miss.",
    examples: [
      { input: "const square = memoizeFunction((n) => n * n); square(4); square(4);", output: "16 both times, but the inner function runs only once" },
    ],
    starterCode: `function memoizeFunction(fn) {
  // TODO: return a caching wrapper keyed by serialised arguments
  return function (...args) {};
}`,
    tests: [
      { name: "repeat call does not re-invoke fn", code: "(() => { let calls = 0; const square = memoizeFunction((n) => { calls++; return n * n; }); const results = [square(4), square(4), square(5), square(4)]; return [results, calls]; })()", expected: "[[16, 16, 25, 16], 2]" },
      { name: "cached object result is the same reference", code: "(() => { let calls = 0; const make = memoizeFunction((id) => { calls++; return { id }; }); const first = make(1); const second = make(1); return [first === second, calls, first]; })()", expected: "[true, 1, { id: 1 }]" },
      { name: "multiple arguments and argument order matter", code: "(() => { let calls = 0; const join = memoizeFunction((a, b) => { calls++; return a + '-' + b; }); const results = [join('x', 'y'), join('y', 'x'), join('x', 'y')]; return [results, calls]; })()", expected: "[[ 'x-y', 'y-x', 'x-y' ], 2]" },
      { name: "object arguments keyed by serialisation", code: "(() => { let calls = 0; const total = memoizeFunction((point) => { calls++; return point.x + point.y; }); const results = [total({ x: 1, y: 2 }), total({ x: 1, y: 2 }), total({ x: 2, y: 1 })]; return [results, calls]; })()", expected: "[[3, 3, 3], 2]" },
      { name: "zero-argument function caches too", code: "(() => { let calls = 0; const greet = memoizeFunction(() => { calls++; return 'hello'; }); const results = [greet(), greet(), greet()]; return [results, calls]; })()", expected: "[['hello', 'hello', 'hello'], 1]" },
    ],
    hints: [
      "The cache has to live between calls, so it belongs in the closure of the returned function.",
      "Turn the arguments into a string key with JSON.stringify(args); a Map from key to result does the rest.",
      "Check cache.has(key) rather than the truthiness of the stored value, so cached results like 0 or undefined still count as hits.",
    ],
    solution: `function memoizeFunction(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}`,
    explanation: {
      keyIdea: "Serialise the arguments into a Map key and return the stored result on a hit.",
      commonPitfall: "Checking if (cache[key]) instead of has(), which treats cached falsy results as misses and recomputes them.",
    },
  },
  {
    number: 74,
    slug: "once-function",
    functionName: "onceFunction",
    difficulty: "Advanced",
    topics: ["Closures"],
    prompt: "Wrap an initialisation function so it runs only the first time, no matter how often the wrapper is called.",
    contract: "Return a function that invokes fn on its first call and returns that result; every later call returns the same result without invoking fn again, ignoring any new arguments. This holds even when the first result is undefined. If the first call throws, the wrapper is not latched: the error propagates and the next call tries fn again. Once a call succeeds, the wrapper latches. The this value of the successful call is forwarded to fn.",
    examples: [
      { input: "const init = onceFunction(setup); init(); init();", output: "setup runs once; both calls return its result" },
    ],
    starterCode: `function onceFunction(fn) {
  // TODO: return a wrapper that runs fn only until its first success
  return function (...args) {};
}`,
    tests: [
      { name: "fn runs once and later arguments are ignored", code: "(() => { let calls = 0; const wrapped = onceFunction((value) => { calls++; return value * 2; }); const results = [wrapped(10), wrapped(99), wrapped()]; return [results, calls]; })()", expected: "[[20, 20, 20], 1]" },
      { name: "undefined result still latches", code: "(() => { let calls = 0; const wrapped = onceFunction(() => { calls++; return undefined; }); const results = [wrapped(), wrapped()]; return [results, calls]; })()", expected: "[[undefined, undefined], 1]" },
      { name: "a throwing first call can be retried", code: "(() => { let calls = 0; const wrapped = onceFunction(() => { calls++; if (calls === 1) throw new Error('not ready'); return 'ready'; }); let firstError; try { wrapped(); } catch (error) { firstError = error.message; } const results = [wrapped(), wrapped()]; return [firstError, results, calls]; })()", expected: "['not ready', ['ready', 'ready'], 2]" },
      { name: "object result is the same reference every time", code: "(() => { const wrapped = onceFunction(() => ({ token: 1 })); return wrapped() === wrapped(); })()", expected: "true" },
      { name: "this is forwarded on the successful call", code: "(() => { const obj = { id: 'svc', run: null }; obj.run = onceFunction(function () { return this.id; }); return [obj.run(), obj.run()]; })()", expected: "['svc', 'svc']" },
    ],
    hints: [
      "You need to remember two things between calls: whether fn has succeeded yet, and what it returned.",
      "A separate boolean flag is essential, because the cached result itself might be undefined or another falsy value.",
      "Only set the flag after fn returns; if fn throws, the flag stays unset so the next call retries naturally.",
    ],
    solution: `function onceFunction(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }
    return result;
  };
}`,
    explanation: {
      keyIdea: "Latch on success with an explicit flag, separate from the cached value.",
      commonPitfall: "Setting the flag before calling fn, which latches the wrapper even when fn throws and blocks the retry.",
    },
  },
  {
    number: 75,
    slug: "curry-function",
    functionName: "curryFunction",
    difficulty: "Advanced",
    topics: ["Closures", "Functional"],
    prompt: "Curry a multi-argument function so its arguments can be supplied in stages, building specialised helpers along the way.",
    contract: "Return a curried version of fn based on its declared arity, fn.length. Arguments may be supplied in any grouping: for a three-argument function, f(a)(b)(c), f(a, b)(c) and f(a)(b, c) all work, as does f(a, b, c). Until enough arguments have been collected, each call returns a new function awaiting the rest; a partially applied function can be reused for different completions. Extra arguments beyond the arity are passed through to fn. Assume fn declares at least one parameter.",
    examples: [
      { input: "const add3 = curryFunction((a, b, c) => a + b + c); add3(1)(2)(3)", output: "6" },
      { input: "add3(1, 2)(3) and add3(1)(2, 3)", output: "6 and 6" },
    ],
    starterCode: `function curryFunction(fn) {
  // TODO: return a curried version of fn based on fn.length
  return function (...args) {};
}`,
    tests: [
      { name: "one argument at a time", code: "curryFunction((a, b, c) => a + b + c)(1)(2)(3)", expected: "6" },
      { name: "mixed groupings and all at once", code: "(() => { const add3 = curryFunction((a, b, c) => a + b + c); return [add3(1, 2)(3), add3(1)(2, 3), add3(1, 2, 3)]; })()", expected: "[6, 6, 6]" },
      { name: "partial application can be reused", code: "(() => { const add3 = curryFunction((a, b, c) => a + b + c); const add10 = add3(10); return [add10(1, 2), add10(5)(5)]; })()", expected: "[13, 20]" },
      { name: "works with strings and preserves argument order", code: "curryFunction((greeting, name, punct) => greeting + ' ' + name + punct)('Hello')('Ana')('!')", expected: "'Hello Ana!'" },
      { name: "extra arguments are passed through", code: "curryFunction((a, b, ...rest) => [a, b, rest])(1, 2, 3, 4)", expected: "[1, 2, [3, 4]]" },
      { name: "single-argument function", code: "curryFunction((n) => n * 2)(21)", expected: "42" },
    ],
    hints: [
      "fn.length tells you how many arguments to wait for before calling fn.",
      "Each returned function remembers the arguments collected so far in its closure and appends the new ones.",
      "When the collected count reaches fn.length, call fn with everything; otherwise return another function carrying the extended list. Build a new array each time so partials can be reused.",
    ],
    solution: `function curryFunction(fn) {
  const arity = fn.length;
  function collect(collected) {
    return function (...args) {
      const all = [...collected, ...args];
      if (all.length >= arity) {
        return fn(...all);
      }
      return collect(all);
    };
  }
  return collect([]);
}`,
    explanation: {
      keyIdea: "Accumulate arguments in a closure until the count reaches fn.length, then invoke fn.",
      commonPitfall: "Mutating a shared collected array with push, which corrupts a partially applied function when it is reused for a second completion.",
    },
  },
];
