import type { Exercise } from "./types";

export const exercises026To050: Exercise[] = [
  {
    number: 26,
    slug: "is-leap-year",
    functionName: "isLeapYear",
    difficulty: "Beginner",
    topics: ["Dates", "Conditionals"],
    prompt: "A booking calendar needs to know whether February has an extra day in a given year.",
    contract: "isLeapYear(year) takes an integer year and returns true if it is a leap year under Gregorian rules, otherwise false. A year divisible by 400 is a leap year; a year divisible by 100 but not by 400 is not; otherwise a year divisible by 4 is a leap year.",
    examples: [
      { input: "isLeapYear(2024)", output: "true", explanation: "2024 is divisible by 4 and not by 100." },
      { input: "isLeapYear(1900)", output: "false", explanation: "1900 is divisible by 100 but not by 400." },
    ],
    starterCode: `function isLeapYear(year) {
  // TODO: apply the Gregorian leap-year rules
  return undefined;
}`,
    tests: [
      { name: "divisible by 4", code: "isLeapYear(2024)", expected: "true" },
      { name: "ordinary year", code: "isLeapYear(2023)", expected: "false" },
      { name: "century not divisible by 400", code: "isLeapYear(1900)", expected: "false" },
      { name: "divisible by 400", code: "isLeapYear(2000)", expected: "true" },
      { name: "future century year", code: "isLeapYear(2100)", expected: "false" },
    ],
    hints: [
      "Divisibility checks with the % operator are the whole job here.",
      "Check the rarest rule first: divisibility by 400, then by 100, then by 4.",
      "Combine the three checks in one return expression, or use early returns in that order.",
    ],
    solution: `function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}`,
    explanation: {
      keyIdea: "The Gregorian rules are layered exceptions, so checking 400 before 100 before 4 gives each year exactly one verdict.",
      commonPitfall: "Only checking divisibility by 4 wrongly marks 1900 and 2100 as leap years.",
    },
  },
  {
    number: 27,
    slug: "days-between-dates",
    functionName: "daysBetweenDates",
    difficulty: "Beginner",
    topics: ["Dates"],
    prompt: "A rental app wants the length of a booking: how many whole days run from the pickup date to the return date?",
    contract: "daysBetweenDates(startISO, endISO) takes two date strings in YYYY-MM-DD format and returns the signed number of whole days from start to end, computed in UTC so the result never depends on local timezone or daylight saving. It returns 0 for the same date and a negative number when end is before start. Assume both inputs are valid dates.",
    examples: [
      { input: 'daysBetweenDates("2026-12-17", "2026-12-25")', output: "8" },
      { input: 'daysBetweenDates("2026-12-25", "2026-12-17")', output: "-8", explanation: "The sign flips when the dates are swapped." },
    ],
    starterCode: `function daysBetweenDates(startISO, endISO) {
  // TODO: return the signed whole days from start to end, in UTC
  return undefined;
}`,
    tests: [
      { name: "eight days later", code: 'daysBetweenDates("2026-12-17", "2026-12-25")', expected: "8" },
      { name: "same date", code: 'daysBetweenDates("2026-12-17", "2026-12-17")', expected: "0" },
      { name: "end before start is negative", code: 'daysBetweenDates("2026-12-25", "2026-12-17")', expected: "-8" },
      { name: "across a leap day", code: 'daysBetweenDates("2024-02-28", "2024-03-01")', expected: "2" },
      { name: "across a non-leap February", code: 'daysBetweenDates("2023-02-28", "2023-03-01")', expected: "1" },
      { name: "across a year boundary", code: 'daysBetweenDates("2025-12-31", "2026-01-01")', expected: "1" },
    ],
    hints: [
      "Dates in YYYY-MM-DD form can be turned into timestamps; the difference between two timestamps is in milliseconds.",
      "Append a UTC time such as T00:00:00Z so local timezone offsets cannot shift the result.",
      "Divide the millisecond difference by the number of milliseconds in a day (24 * 60 * 60 * 1000).",
    ],
    solution: `function daysBetweenDates(startISO, endISO) {
  const start = Date.parse(startISO + "T00:00:00Z");
  const end = Date.parse(endISO + "T00:00:00Z");
  return (end - start) / (24 * 60 * 60 * 1000);
}`,
    explanation: {
      keyIdea: "Parsing both dates at UTC midnight makes their difference an exact multiple of one day in milliseconds.",
      commonPitfall: "Parsing in local time can produce 23- or 25-hour days around daylight-saving changes, giving fractional results.",
    },
  },
  {
    number: 28,
    slug: "add-days-to-iso-date",
    functionName: "addDaysToISODate",
    difficulty: "Beginner",
    topics: ["Dates", "Strings"],
    prompt: "A subscription service needs the renewal date a fixed number of days after a start date.",
    contract: "addDaysToISODate(iso, days) takes a YYYY-MM-DD date string and an integer number of days (which may be negative or zero) and returns the resulting date as a YYYY-MM-DD string. Month and year boundaries, including leap days, must roll over correctly, and the calculation must be done in UTC so it is timezone-independent. Assume iso is a valid date.",
    examples: [
      { input: 'addDaysToISODate("2026-12-17", 15)', output: '"2027-01-01"', explanation: "The result rolls into the next year." },
      { input: 'addDaysToISODate("2026-01-01", -1)', output: '"2025-12-31"' },
    ],
    starterCode: `function addDaysToISODate(iso, days) {
  // TODO: shift the date by the given number of days, in UTC
  return undefined;
}`,
    tests: [
      { name: "within the same month", code: 'addDaysToISODate("2026-12-17", 14)', expected: '"2026-12-31"' },
      { name: "rolls into the next year", code: 'addDaysToISODate("2026-12-17", 15)', expected: '"2027-01-01"' },
      { name: "lands on a leap day", code: 'addDaysToISODate("2024-02-28", 1)', expected: '"2024-02-29"' },
      { name: "no leap day in 2023", code: 'addDaysToISODate("2023-02-28", 1)', expected: '"2023-03-01"' },
      { name: "negative days cross the year", code: 'addDaysToISODate("2026-01-01", -1)', expected: '"2025-12-31"' },
      { name: "zero days returns the same date", code: 'addDaysToISODate("2026-06-15", 0)', expected: '"2026-06-15"' },
    ],
    hints: [
      "Let the Date object handle month lengths and leap years for you instead of doing calendar maths by hand.",
      "Build a UTC date from the parts of the string, then move its UTC day-of-month by the given amount.",
      "Format the result back with the UTC getters, padding month and day to two digits.",
    ],
    solution: `function addDaysToISODate(iso, days) {
  const parts = iso.split("-").map(Number);
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  date.setUTCDate(date.getUTCDate() + days);
  const year = String(date.getUTCFullYear()).padStart(4, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}`,
    explanation: {
      keyIdea: "setUTCDate accepts values outside the current month and normalises them, so boundary rollover comes for free.",
      commonPitfall: "Using local-time getters after a UTC construction can shift the printed date by one day depending on timezone.",
    },
  },
  {
    number: 29,
    slug: "format-iso-date-label",
    functionName: "formatISODateLabel",
    difficulty: "Beginner",
    topics: ["Dates", "Strings"],
    prompt: "An invoice page stores dates as ISO strings but should show customers a friendlier label.",
    contract: "formatISODateLabel(iso) takes a YYYY-MM-DD date string and returns a label like 17 Dec 2026: the day of the month with no leading zero, a space, the three-letter English month abbreviation (Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec), a space, and the four-digit year. Assume iso is a valid date, and make the result independent of local timezone.",
    examples: [
      { input: 'formatISODateLabel("2026-12-17")', output: '"17 Dec 2026"' },
      { input: 'formatISODateLabel("2026-01-05")', output: '"5 Jan 2026"', explanation: "The day has no leading zero." },
    ],
    starterCode: `function formatISODateLabel(iso) {
  // TODO: turn YYYY-MM-DD into a label like 17 Dec 2026
  return undefined;
}`,
    tests: [
      { name: "December date", code: 'formatISODateLabel("2026-12-17")', expected: '"17 Dec 2026"' },
      { name: "single-digit day has no leading zero", code: 'formatISODateLabel("2026-01-05")', expected: '"5 Jan 2026"' },
      { name: "leap day", code: 'formatISODateLabel("2024-02-29")', expected: '"29 Feb 2024"' },
      { name: "mid-year date", code: 'formatISODateLabel("2025-07-04")', expected: '"4 Jul 2025"' },
      { name: "last day of the year", code: 'formatISODateLabel("2030-12-31")', expected: '"31 Dec 2030"' },
    ],
    hints: [
      "The three parts of the string already contain everything you need; no Date object is required.",
      "Keep an array of the twelve month abbreviations and index it with the month number minus one.",
      "Convert the day part to a number to drop any leading zero, then join the pieces with spaces.",
    ],
    solution: `function formatISODateLabel(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const parts = iso.split("-");
  const day = Number(parts[2]);
  const month = months[Number(parts[1]) - 1];
  return day + " " + month + " " + parts[0];
}`,
    explanation: {
      keyIdea: "Splitting the ISO string avoids Date parsing entirely, so timezone shifts are impossible.",
      commonPitfall: "Parsing with new Date(iso) and reading local getters can show the previous day in timezones behind UTC.",
    },
  },
  {
    number: 30,
    slug: "is-weekend-iso-date",
    functionName: "isWeekendISODate",
    difficulty: "Beginner",
    topics: ["Dates"],
    prompt: "A delivery scheduler charges extra for weekend drop-offs and needs to flag Saturday and Sunday dates.",
    contract: "isWeekendISODate(iso) takes a YYYY-MM-DD date string and returns true if that date falls on a Saturday or Sunday, otherwise false. The weekday must be determined in UTC so the answer is the same in every timezone. Assume iso is a valid date.",
    examples: [
      { input: 'isWeekendISODate("2026-12-19")', output: "true", explanation: "19 December 2026 is a Saturday." },
      { input: 'isWeekendISODate("2026-12-17")', output: "false", explanation: "17 December 2026 is a Thursday." },
    ],
    starterCode: `function isWeekendISODate(iso) {
  // TODO: return true for Saturday and Sunday, judged in UTC
  return undefined;
}`,
    tests: [
      { name: "Saturday", code: 'isWeekendISODate("2026-12-19")', expected: "true" },
      { name: "Sunday", code: 'isWeekendISODate("2026-12-20")', expected: "true" },
      { name: "Thursday", code: 'isWeekendISODate("2026-12-17")', expected: "false" },
      { name: "Monday after the weekend", code: 'isWeekendISODate("2026-12-21")', expected: "false" },
      { name: "Saturday at the start of a year", code: 'isWeekendISODate("2026-01-03")', expected: "true" },
    ],
    hints: [
      "A Date object can tell you the day of the week as a number from 0 to 6.",
      "Use the UTC variant of that getter, and build the date at UTC midnight from the string parts.",
      "Sunday is 0 and Saturday is 6; the weekend is exactly those two values.",
    ],
    solution: `function isWeekendISODate(iso) {
  const parts = iso.split("-").map(Number);
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const day = date.getUTCDay();
  return day === 0 || day === 6;
}`,
    explanation: {
      keyIdea: "getUTCDay numbers Sunday as 0 through Saturday as 6, so the weekend is the two end values.",
      commonPitfall: "Using getDay on a UTC-midnight date reports Friday or Sunday instead of Saturday in some timezones.",
    },
  },
  {
    number: 31,
    slug: "unique-characters",
    functionName: "uniqueCharacters",
    difficulty: "Beginner",
    topics: ["Strings", "Sets"],
    prompt: "A word-game helper lists each distinct letter a player has used, in the order they first appeared.",
    contract: "uniqueCharacters(text) returns an array of the distinct characters in text, in order of first appearance. Comparison is case-sensitive, so A and a are different characters. An empty string returns an empty array. Every character counts, including spaces and punctuation.",
    examples: [
      { input: 'uniqueCharacters("banana")', output: '["b", "a", "n"]' },
      { input: 'uniqueCharacters("AaA")', output: '["A", "a"]', explanation: "Case matters, so both A and a appear." },
    ],
    starterCode: `function uniqueCharacters(text) {
  // TODO: collect each character the first time it appears
  return undefined;
}`,
    tests: [
      { name: "repeated letters collapse", code: 'uniqueCharacters("banana")', expected: '["b", "a", "n"]' },
      { name: "case-sensitive", code: 'uniqueCharacters("AaA")', expected: '["A", "a"]' },
      { name: "empty string", code: 'uniqueCharacters("")', expected: "[]" },
      { name: "all characters distinct", code: 'uniqueCharacters("abc")', expected: '["a", "b", "c"]' },
      { name: "spaces and punctuation count", code: 'uniqueCharacters("a a!a")', expected: '["a", " ", "!"]' },
    ],
    hints: [
      "You need to remember which characters you have already emitted.",
      "A Set stores unique values and remembers insertion order.",
      "Spread the string into a Set, then spread the Set back into an array.",
    ],
    solution: `function uniqueCharacters(text) {
  return [...new Set(text)];
}`,
    explanation: {
      keyIdea: "A Set keeps only the first occurrence of each value while preserving insertion order, which is exactly the contract.",
      commonPitfall: "Sorting the result or lowercasing first would break the order and case-sensitivity requirements.",
    },
  },
  {
    number: 32,
    slug: "common-elements",
    functionName: "commonElements",
    difficulty: "Beginner",
    topics: ["Arrays", "Sets"],
    prompt: "Two friends compare their saved playlists to find the songs they both have.",
    contract: "commonElements(a, b) returns an array of the values that appear in both arrays. Each shared value appears once in the result, in the order it first appears in a. If there is nothing in common, or either array is empty, return an empty array. Neither input is modified.",
    examples: [
      { input: "commonElements([1, 2, 2, 3, 4], [2, 4, 6])", output: "[2, 4]" },
      { input: 'commonElements(["red", "blue"], ["green"])', output: "[]" },
    ],
    starterCode: `function commonElements(a, b) {
  // TODO: return the unique values present in both arrays, in order of a
  return undefined;
}`,
    tests: [
      { name: "numbers with a duplicate in a", code: "commonElements([1, 2, 2, 3, 4], [2, 4, 6])", expected: "[2, 4]" },
      { name: "order follows a, not b", code: "commonElements([3, 1, 2], [2, 3])", expected: "[3, 2]" },
      { name: "nothing in common", code: 'commonElements(["red", "blue"], ["green"])', expected: "[]" },
      { name: "empty second array", code: "commonElements([1, 2], [])", expected: "[]" },
      { name: "strings in common", code: 'commonElements(["a", "b", "c", "b"], ["b", "c"])', expected: '["b", "c"]' },
    ],
    hints: [
      "Checking membership in b over and over with includes works, but a Set makes each check fast.",
      "Walk through a once, keeping values that are in b and that you have not already kept.",
      "Track kept values in a second Set so duplicates in a appear only once.",
    ],
    solution: `function commonElements(a, b) {
  const inB = new Set(b);
  const seen = new Set();
  const result = [];
  for (const value of a) {
    if (inB.has(value) && !seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Iterating a (not b) preserves a's order, and a seen-set removes duplicates from a.",
      commonPitfall: "Filtering a by membership in b alone keeps duplicates, so [2, 2] would slip through twice.",
    },
  },
  {
    number: 33,
    slug: "difference-of-arrays",
    functionName: "differenceOfArrays",
    difficulty: "Beginner",
    topics: ["Arrays", "Sets"],
    prompt: "A stock list minus the items already sold gives what is still on the shelf.",
    contract: "differenceOfArrays(a, b) returns the unique values of a that do not appear anywhere in b, in order of first appearance in a. If every value of a is in b, or a is empty, return an empty array. Neither input is modified.",
    examples: [
      { input: "differenceOfArrays([1, 2, 2, 3, 4], [2])", output: "[1, 3, 4]" },
      { input: "differenceOfArrays([1, 2], [1, 2, 3])", output: "[]" },
    ],
    starterCode: `function differenceOfArrays(a, b) {
  // TODO: return unique values of a that are absent from b
  return undefined;
}`,
    tests: [
      { name: "removes shared values and duplicates", code: "differenceOfArrays([1, 2, 2, 3, 4], [2])", expected: "[1, 3, 4]" },
      { name: "everything removed", code: "differenceOfArrays([1, 2], [1, 2, 3])", expected: "[]" },
      { name: "empty b keeps unique values of a", code: "differenceOfArrays([5, 5, 6], [])", expected: "[5, 6]" },
      { name: "empty a", code: "differenceOfArrays([], [1, 2])", expected: "[]" },
      { name: "strings", code: 'differenceOfArrays(["pen", "pencil", "pen", "ruler"], ["pencil"])', expected: '["pen", "ruler"]' },
    ],
    hints: [
      "This is the mirror image of an intersection: keep what b does not contain.",
      "Put b into a Set for fast membership checks, and track what you have already kept.",
      "Walk a once; keep a value only when it is absent from b and not kept before.",
    ],
    solution: `function differenceOfArrays(a, b) {
  const inB = new Set(b);
  const seen = new Set();
  const result = [];
  for (const value of a) {
    if (!inB.has(value) && !seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "One pass over a with two Sets handles both exclusion and de-duplication while preserving order.",
      commonPitfall: "Forgetting the de-duplication step returns repeated values from a, which the contract forbids.",
    },
  },
  {
    number: 34,
    slug: "index-by-id",
    functionName: "indexById",
    difficulty: "Beginner",
    topics: ["Objects", "Arrays"],
    prompt: "A product list is easier to look up when it is stored as a map from id to product.",
    contract: "indexById(items) takes an array of objects that each have an id property and returns a plain object mapping each item's id to the item itself. If two items share an id, the later one wins. An empty array returns an empty object. The input array is not modified.",
    examples: [
      { input: 'indexById([{ id: "a", name: "Pen" }, { id: "b", name: "Ruler" }])', output: '{ a: { id: "a", name: "Pen" }, b: { id: "b", name: "Ruler" } }' },
      { input: "indexById([])", output: "{}" },
    ],
    starterCode: `function indexById(items) {
  // TODO: build an object keyed by each item's id
  return undefined;
}`,
    tests: [
      { name: "two items keyed by id", code: 'indexById([{ id: "a", name: "Pen" }, { id: "b", name: "Ruler" }])', expected: '{ a: { id: "a", name: "Pen" }, b: { id: "b", name: "Ruler" } }' },
      { name: "empty array", code: "indexById([])", expected: "{}" },
      { name: "later duplicate id wins", code: 'indexById([{ id: 1, name: "Old" }, { id: 1, name: "New" }])', expected: '{ 1: { id: 1, name: "New" } }' },
      { name: "numeric ids", code: "indexById([{ id: 7, qty: 3 }, { id: 9, qty: 1 }])", expected: "{ 7: { id: 7, qty: 3 }, 9: { id: 9, qty: 1 } }" },
      { name: "single item", code: 'indexById([{ id: "x", ok: true }])', expected: '{ x: { id: "x", ok: true } }' },
    ],
    hints: [
      "Start from an empty object and add one entry per item.",
      "The key is item.id and the value is the whole item, not a copy of one field.",
      "Assigning in array order means a later duplicate naturally overwrites an earlier one.",
    ],
    solution: `function indexById(items) {
  const result = {};
  for (const item of items) {
    result[item.id] = item;
  }
  return result;
}`,
    explanation: {
      keyIdea: "Sequential assignment into an object gives last-duplicate-wins behaviour for free.",
      commonPitfall: "Guarding with an if so the first item wins reverses the required duplicate behaviour.",
    },
  },
  {
    number: 35,
    slug: "build-query-string",
    functionName: "buildQueryString",
    difficulty: "Beginner",
    topics: ["Strings", "Objects"],
    prompt: "A search page turns its filter settings into the query string part of a URL.",
    contract: "buildQueryString(params) takes a plain object and returns a query string with no leading question mark, preserving the insertion order of the keys. Entries whose value is null or undefined are skipped. An array value repeats the key once per element, in order (an empty array contributes nothing). Keys and values are encoded with encodeURIComponent, and numbers and booleans are converted to their string form, so 0 and false are kept. An object with nothing to include returns an empty string.",
    examples: [
      { input: 'buildQueryString({ q: "hello world", page: 2 })', output: '"q=hello%20world&page=2"' },
      { input: 'buildQueryString({ tag: ["a", "b"], filter: null })', output: '"tag=a&tag=b"', explanation: "The array repeats the key and the null entry is skipped." },
    ],
    starterCode: `function buildQueryString(params) {
  // TODO: build an encoded query string, skipping null and undefined
  return undefined;
}`,
    tests: [
      { name: "encodes spaces and keeps order", code: 'buildQueryString({ q: "hello world", page: 2 })', expected: '"q=hello%20world&page=2"' },
      { name: "skips null and undefined", code: 'buildQueryString({ a: 1, b: null, c: undefined, d: 2 })', expected: '"a=1&d=2"' },
      { name: "array values repeat the key", code: 'buildQueryString({ tag: ["a", "b c"] })', expected: '"tag=a&tag=b%20c"' },
      { name: "empty object", code: "buildQueryString({})", expected: '""' },
      { name: "encodes keys and special characters", code: 'buildQueryString({ "a&b": "c=d" })', expected: '"a%26b=c%3Dd"' },
      { name: "zero and false are kept", code: "buildQueryString({ active: false, count: 0 })", expected: '"active=false&count=0"' },
    ],
    hints: [
      "Object.entries gives you key-value pairs in insertion order.",
      "Collect encoded key=value pieces in an array and join them with & at the end.",
      "Handle arrays by pushing one piece per element; skip a value only when it is null or undefined, not merely falsy.",
    ],
    solution: `function buildQueryString(params) {
  const parts = [];
  for (const entry of Object.entries(params)) {
    const key = entry[0];
    const value = entry[1];
    if (value === null || value === undefined) continue;
    const values = Array.isArray(value) ? value : [value];
    for (const item of values) {
      parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(item)));
    }
  }
  return parts.join("&");
}`,
    explanation: {
      keyIdea: "Normalising every value to a list lets scalar and array values share one encoding path.",
      commonPitfall: "Skipping falsy values would wrongly drop 0 and false, which are legitimate filter settings.",
    },
  },
  {
    number: 36,
    slug: "sum-nested-numbers",
    functionName: "sumNestedNumbers",
    difficulty: "Intermediate",
    topics: ["Recursion", "Arrays"],
    prompt: "Sales figures arrive grouped by region and month in arrays nested inside arrays, and finance wants one grand total.",
    contract: "sumNestedNumbers(nested) takes an array whose elements are numbers or further arrays of the same shape, nested to any depth, and returns the sum of every number inside. An empty array, or arrays containing only empty arrays, return 0. Negative numbers count normally.",
    examples: [
      { input: "sumNestedNumbers([1, [2, [3, 4]], 5])", output: "15" },
      { input: "sumNestedNumbers([])", output: "0" },
    ],
    starterCode: `function sumNestedNumbers(nested) {
  // TODO: recursively add up every number, at any depth
  return undefined;
}`,
    tests: [
      { name: "deeply nested numbers", code: "sumNestedNumbers([1, [2, [3, 4]], 5])", expected: "15" },
      { name: "empty array", code: "sumNestedNumbers([])", expected: "0" },
      { name: "only empty arrays inside", code: "sumNestedNumbers([[], [[]], []])", expected: "0" },
      { name: "negative numbers", code: "sumNestedNumbers([-1, [2, [-3]], 10])", expected: "8" },
      { name: "flat array", code: "sumNestedNumbers([4, 5, 6])", expected: "15" },
    ],
    hints: [
      "Each element is either a number to add or an array to look inside.",
      "When an element is an array, the same function can total it for you.",
      "Loop over the elements, adding numbers directly and adding the recursive result for arrays.",
    ],
    solution: `function sumNestedNumbers(nested) {
  let total = 0;
  for (const item of nested) {
    if (Array.isArray(item)) {
      total += sumNestedNumbers(item);
    } else {
      total += item;
    }
  }
  return total;
}`,
    explanation: {
      keyIdea: "Recursion mirrors the data shape: an array's total is the sum of its numbers plus the totals of its sub-arrays.",
      commonPitfall: "Flattening only one level deep misses numbers nested further down.",
    },
  },
  {
    number: 37,
    slug: "deep-clone-plain",
    functionName: "deepClonePlain",
    difficulty: "Intermediate",
    topics: ["Recursion", "Objects"],
    prompt: "An editor keeps an untouched copy of a settings object so the user can undo their changes.",
    contract: "deepClonePlain(value) returns a deep copy of value, where value is built only from plain objects, arrays, and primitives (strings, numbers, booleans, null, undefined). The copy must share no references with the original: mutating any nested part of the copy must not affect the original, and vice versa. Primitives are returned as they are.",
    examples: [
      { input: 'deepClonePlain({ name: "Ana", tags: ["a"] })', output: '{ name: "Ana", tags: ["a"] }', explanation: "Equal in content, but a separate object with a separate tags array." },
      { input: "deepClonePlain(42)", output: "42" },
    ],
    starterCode: `function deepClonePlain(value) {
  // TODO: copy plain objects and arrays recursively, sharing nothing
  return undefined;
}`,
    tests: [
      { name: "mutating the clone leaves the original alone", code: "(() => { const original = { user: { name: 'Ana' }, tags: ['a'] }; const copy = deepClonePlain(original); copy.user.name = 'Ben'; copy.tags.push('b'); return [original.user.name, original.tags, copy.user.name, copy.tags]; })()", expected: "['Ana', ['a'], 'Ben', ['a', 'b']]" },
      { name: "nested arrays are copied, not shared", code: "(() => { const original = [[1, 2], [3]]; const copy = deepClonePlain(original); copy[0].push(99); return [original, copy]; })()", expected: "[[[1, 2], [3]], [[1, 2, 99], [3]]]" },
      { name: "primitives pass through", code: "deepClonePlain(42)", expected: "42" },
      { name: "null passes through", code: "deepClonePlain(null)", expected: "null" },
      { name: "deeply nested object content matches", code: "deepClonePlain({ a: { b: { c: [1, { d: true }] } } })", expected: "{ a: { b: { c: [1, { d: true }] } } }" },
    ],
    hints: [
      "Ask what kind of value you are holding: primitive, array, or plain object.",
      "Primitives can be returned as-is; arrays and objects need a fresh container with cloned contents.",
      "Recurse into every element and property so no nested reference is shared. Watch out: typeof null is object.",
    ],
    solution: `function deepClonePlain(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepClonePlain(item));
  }
  const copy = {};
  for (const key of Object.keys(value)) {
    copy[key] = deepClonePlain(value[key]);
  }
  return copy;
}`,
    explanation: {
      keyIdea: "Cloning recursively at every level means each nested container in the copy is a brand-new object.",
      commonPitfall: "A shallow copy with spread syntax still shares nested objects, so edits leak into the original; forgetting the null check also crashes.",
    },
  },
  {
    number: 38,
    slug: "flatten-deep",
    functionName: "flattenDeep",
    difficulty: "Intermediate",
    topics: ["Recursion", "Arrays"],
    prompt: "Menu categories contain subcategories nested several levels deep, and the sitemap needs one flat list.",
    contract: "flattenDeep(array) takes an array whose elements may be values or further arrays nested to any depth, and returns a single flat array of the non-array values in left-to-right order. Empty inner arrays contribute nothing. The input is not modified.",
    examples: [
      { input: "flattenDeep([1, [2, [3, [4]]]])", output: "[1, 2, 3, 4]" },
      { input: 'flattenDeep([["a"], [], ["b", ["c"]]])', output: '["a", "b", "c"]' },
    ],
    starterCode: `function flattenDeep(array) {
  // TODO: flatten arrays nested to any depth into one array
  return undefined;
}`,
    tests: [
      { name: "four levels deep", code: "flattenDeep([1, [2, [3, [4]]]])", expected: "[1, 2, 3, 4]" },
      { name: "empty array", code: "flattenDeep([])", expected: "[]" },
      { name: "empty inner arrays vanish", code: "flattenDeep([[], 1, [[]], 2])", expected: "[1, 2]" },
      { name: "strings keep their order", code: 'flattenDeep([["a"], [], ["b", ["c"]]])', expected: '["a", "b", "c"]' },
      { name: "already flat", code: "flattenDeep([1, 2, 3])", expected: "[1, 2, 3]" },
    ],
    hints: [
      "Walk the array left to right and decide for each element whether it is a value or another array.",
      "For an inner array, flatten it first and then append all of its values.",
      "Recursion handles any depth; a single flat() call only removes one level unless you pass Infinity.",
    ],
    solution: `function flattenDeep(array) {
  const result = [];
  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flattenDeep(item));
    } else {
      result.push(item);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Processing elements in order and splicing in each flattened sub-array preserves the original left-to-right sequence.",
      commonPitfall: "Calling flat() with no argument flattens only one level, leaving deeper arrays intact.",
    },
  },
  {
    number: 39,
    slug: "find-missing-number",
    functionName: "findMissingNumber",
    difficulty: "Intermediate",
    topics: ["Arrays", "Maths"],
    prompt: "Numbered tickets from 1 upwards were handed out, but one number in the sequence never made it into the list.",
    contract: "findMissingNumber(numbers) takes an unsorted array that contains every integer from 1 to n + 1 exactly once, except for one missing value, where n is the length of the array. Return the missing integer. The missing value may be 1 or n + 1. The input is not modified.",
    examples: [
      { input: "findMissingNumber([1, 2, 4, 5])", output: "3" },
      { input: "findMissingNumber([2, 3, 4])", output: "1", explanation: "The smallest value can be the missing one." },
    ],
    starterCode: `function findMissingNumber(numbers) {
  // TODO: find the one missing value from 1..length+1
  return undefined;
}`,
    tests: [
      { name: "missing in the middle", code: "findMissingNumber([1, 2, 4, 5])", expected: "3" },
      { name: "missing 1", code: "findMissingNumber([2, 3, 4])", expected: "1" },
      { name: "missing the largest value", code: "findMissingNumber([1, 2, 3])", expected: "4" },
      { name: "unsorted input", code: "findMissingNumber([5, 1, 4, 2])", expected: "3" },
      { name: "single element, missing 2", code: "findMissingNumber([1])", expected: "2" },
      { name: "single element, missing 1", code: "findMissingNumber([2])", expected: "1" },
    ],
    hints: [
      "You know exactly which values should be present: 1 through length + 1.",
      "The sum of 1 to m is m * (m + 1) / 2, no loop needed.",
      "Subtract the actual sum of the array from the expected sum; the difference is the missing value.",
    ],
    solution: `function findMissingNumber(numbers) {
  const m = numbers.length + 1;
  const expectedSum = (m * (m + 1)) / 2;
  const actualSum = numbers.reduce((sum, value) => sum + value, 0);
  return expectedSum - actualSum;
}`,
    explanation: {
      keyIdea: "Comparing the expected arithmetic-series total with the actual total isolates the single missing value in one pass.",
      commonPitfall: "Sorting and scanning for a gap misses the cases where 1 or the largest value is absent, unless handled specially.",
    },
  },
  {
    number: 40,
    slug: "two-sum-indices",
    functionName: "twoSumIndices",
    difficulty: "Intermediate",
    topics: ["Arrays", "Maps"],
    prompt: "A shopper has a gift card and wants two items that together spend it exactly.",
    contract: "twoSumIndices(numbers, target) returns a two-element array [i, j] with i < j such that numbers[i] + numbers[j] equals target. If several pairs work, choose the one with the smallest j, and among those the smallest i. If no pair works, return null. The same element may not be used twice.",
    examples: [
      { input: "twoSumIndices([2, 7, 11, 15], 9)", output: "[0, 1]" },
      { input: "twoSumIndices([1, 2, 3, 4], 5)", output: "[1, 2]", explanation: "[0, 3] also sums to 5, but j = 2 is smaller than j = 3." },
    ],
    starterCode: `function twoSumIndices(numbers, target) {
  // TODO: find the pair indices, smallest j first, then smallest i
  return undefined;
}`,
    tests: [
      { name: "basic pair", code: "twoSumIndices([2, 7, 11, 15], 9)", expected: "[0, 1]" },
      { name: "smallest j wins over smallest i", code: "twoSumIndices([1, 2, 3, 4], 5)", expected: "[1, 2]" },
      { name: "same value twice uses two elements", code: "twoSumIndices([3, 3], 6)", expected: "[0, 1]" },
      { name: "no pair returns null", code: "twoSumIndices([1, 2, 3], 100)", expected: "null" },
      { name: "negative numbers", code: "twoSumIndices([-1, 5, 2], 4)", expected: "[0, 1]" },
      { name: "smallest i for the same j", code: "twoSumIndices([1, 1, 2], 3)", expected: "[0, 2]" },
    ],
    hints: [
      "Scanning j from left to right and returning the first complete pair automatically gives the smallest j.",
      "For each numbers[j], the partner you need is target - numbers[j]; remember where earlier values were seen.",
      "Store each value's first index in a Map and never overwrite it, so the smallest i is kept.",
    ],
    solution: `function twoSumIndices(numbers, target) {
  const seen = new Map();
  for (let j = 0; j < numbers.length; j++) {
    const needed = target - numbers[j];
    if (seen.has(needed)) {
      return [seen.get(needed), j];
    }
    if (!seen.has(numbers[j])) {
      seen.set(numbers[j], j);
    }
  }
  return null;
}`,
    explanation: {
      keyIdea: "A left-to-right scan with a map of first-seen indices finds the earliest finishing pair and its earliest partner.",
      commonPitfall: "Overwriting a stored index with a later duplicate breaks the smallest-i rule, and checking the map after inserting lets an element pair with itself.",
    },
  },
  {
    number: 41,
    slug: "first-non-repeating-character",
    functionName: "firstNonRepeatingCharacter",
    difficulty: "Intermediate",
    topics: ["Strings", "Maps"],
    prompt: "In a stream of typed characters, find the first one that was typed exactly once.",
    contract: "firstNonRepeatingCharacter(text) returns the first character of text that occurs exactly once in the whole string, or null if every character repeats or the string is empty. Comparison is case-sensitive, so A and a are counted separately.",
    examples: [
      { input: 'firstNonRepeatingCharacter("aabbcdd")', output: '"c"' },
      { input: 'firstNonRepeatingCharacter("aabb")', output: "null" },
    ],
    starterCode: `function firstNonRepeatingCharacter(text) {
  // TODO: return the first character that occurs exactly once, or null
  return undefined;
}`,
    tests: [
      { name: "unique character in the middle", code: 'firstNonRepeatingCharacter("aabbcdd")', expected: '"c"' },
      { name: "everything repeats", code: 'firstNonRepeatingCharacter("aabb")', expected: "null" },
      { name: "empty string", code: 'firstNonRepeatingCharacter("")', expected: "null" },
      { name: "case-sensitive counting", code: 'firstNonRepeatingCharacter("Aa")', expected: '"A"' },
      { name: "first unique is not the first character", code: 'firstNonRepeatingCharacter("swiss")', expected: '"w"' },
      { name: "single character", code: 'firstNonRepeatingCharacter("z")', expected: '"z"' },
    ],
    hints: [
      "You cannot judge a character until you know its total count in the whole string.",
      "Count every character first, storing totals in a Map.",
      "Then walk the string again in order and return the first character whose count is 1.",
    ],
    solution: `function firstNonRepeatingCharacter(text) {
  const counts = new Map();
  for (const char of text) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }
  for (const char of text) {
    if (counts.get(char) === 1) return char;
  }
  return null;
}`,
    explanation: {
      keyIdea: "Two passes separate counting from choosing, so order is judged with complete information.",
      commonPitfall: "Returning the first character that has not been seen yet is wrong, because it might repeat later in the string.",
    },
  },
  {
    number: 42,
    slug: "is-anagram",
    functionName: "isAnagram",
    difficulty: "Intermediate",
    topics: ["Strings", "Maps"],
    prompt: "A puzzle game checks whether a player's answer is a rearrangement of the target phrase.",
    contract: "isAnagram(a, b) returns true if a and b contain exactly the same letters and digits with the same multiplicities, ignoring case, spaces, and punctuation. Only letters a-z and digits 0-9 count; every other character is ignored. If both strings contain no letters or digits at all, return true.",
    examples: [
      { input: 'isAnagram("Listen", "Silent")', output: "true" },
      { input: 'isAnagram("Dormitory", "Dirty room!")', output: "true", explanation: "Case, the space, and the exclamation mark are ignored." },
      { input: 'isAnagram("hello", "world")', output: "false" },
    ],
    starterCode: `function isAnagram(a, b) {
  // TODO: compare letter and digit counts, ignoring case and punctuation
  return undefined;
}`,
    tests: [
      { name: "classic anagram, different case", code: 'isAnagram("Listen", "Silent")', expected: "true" },
      { name: "spaces and punctuation ignored", code: 'isAnagram("Dormitory", "Dirty room!")', expected: "true" },
      { name: "different letters", code: 'isAnagram("hello", "world")', expected: "false" },
      { name: "digits count too", code: 'isAnagram("a1b2", "2b1a")', expected: "true" },
      { name: "different lengths after cleaning", code: 'isAnagram("abc", "ab")', expected: "false" },
      { name: "same letters, different counts", code: 'isAnagram("aab", "abb")', expected: "false" },
    ],
    hints: [
      "First reduce each string to just its lowercase letters and digits.",
      "If the cleaned strings have different lengths, they cannot be anagrams.",
      "Count characters in one string, then subtract counts for the other; any negative or leftover count means false.",
    ],
    solution: `function isAnagram(a, b) {
  const clean = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const first = clean(a);
  const second = clean(b);
  if (first.length !== second.length) return false;
  const counts = new Map();
  for (const char of first) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }
  for (const char of second) {
    const remaining = (counts.get(char) || 0) - 1;
    if (remaining < 0) return false;
    counts.set(char, remaining);
  }
  return true;
}`,
    explanation: {
      keyIdea: "Cleaning both strings the same way, then balancing character counts, captures exactly the same-multiset condition.",
      commonPitfall: "Comparing sorted raw strings fails on case and punctuation, and comparing sets ignores how many times each letter appears.",
    },
  },
  {
    number: 43,
    slug: "longest-unique-substring-length",
    functionName: "longestUniqueSubstringLength",
    difficulty: "Intermediate",
    topics: ["Strings", "Sliding Window"],
    prompt: "A password strength meter looks at the longest stretch with no repeated character.",
    contract: "longestUniqueSubstringLength(text) returns the length of the longest substring of text that contains no repeated character. Comparison is case-sensitive. An empty string returns 0, and a string of one repeated character returns 1.",
    examples: [
      { input: 'longestUniqueSubstringLength("abcabcbb")', output: "3", explanation: "The substring abc has length 3 and nothing longer works." },
      { input: 'longestUniqueSubstringLength("bbbbb")', output: "1" },
    ],
    starterCode: `function longestUniqueSubstringLength(text) {
  // TODO: find the longest substring with no repeated character
  return undefined;
}`,
    tests: [
      { name: "repeating pattern", code: 'longestUniqueSubstringLength("abcabcbb")', expected: "3" },
      { name: "all the same character", code: 'longestUniqueSubstringLength("bbbbb")', expected: "1" },
      { name: "empty string", code: 'longestUniqueSubstringLength("")', expected: "0" },
      { name: "best window is not at the start", code: 'longestUniqueSubstringLength("pwwkew")', expected: "3" },
      { name: "all characters distinct", code: 'longestUniqueSubstringLength("abcdef")', expected: "6" },
      { name: "window shrinks past a repeat", code: 'longestUniqueSubstringLength("abba")', expected: "2" },
    ],
    hints: [
      "Think of a window with a left and right edge that only ever move forward.",
      "Remember the most recent index of each character so you know when the window contains a repeat.",
      "When a character repeats inside the window, jump the left edge to just after its previous occurrence, then update the best length.",
    ],
    solution: `function longestUniqueSubstringLength(text) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < text.length; right++) {
    const char = text[right];
    if (lastSeen.has(char) && lastSeen.get(char) >= left) {
      left = lastSeen.get(char) + 1;
    }
    lastSeen.set(char, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    explanation: {
      keyIdea: "The sliding window always holds distinct characters, and each edge moves at most once across the string.",
      commonPitfall: "Moving the left edge backwards to a stale occurrence outside the window, as in abba, inflates the answer.",
    },
  },
  {
    number: 44,
    slug: "max-subarray-sum",
    functionName: "maxSubarraySum",
    difficulty: "Intermediate",
    topics: ["Arrays", "Dynamic Programming"],
    prompt: "Given daily profit and loss figures, find the most profitable unbroken stretch of days.",
    contract: "maxSubarraySum(numbers) takes a non-empty array of numbers and returns the largest sum of any contiguous subarray containing at least one element. If every number is negative, return the largest (least negative) single element, not 0.",
    examples: [
      { input: "maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])", output: "6", explanation: "The subarray [4, -1, 2, 1] sums to 6." },
      { input: "maxSubarraySum([-5, -2, -8])", output: "-2" },
    ],
    starterCode: `function maxSubarraySum(numbers) {
  // TODO: return the largest sum of any non-empty contiguous subarray
  return undefined;
}`,
    tests: [
      { name: "mixed positives and negatives", code: "maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])", expected: "6" },
      { name: "all negative returns the largest element", code: "maxSubarraySum([-5, -2, -8])", expected: "-2" },
      { name: "single element", code: "maxSubarraySum([7])", expected: "7" },
      { name: "all positive takes everything", code: "maxSubarraySum([1, 2, 3])", expected: "6" },
      { name: "worth keeping a small dip", code: "maxSubarraySum([5, -1, 5])", expected: "9" },
    ],
    hints: [
      "At each position, ask: is it better to extend the previous stretch or start fresh here?",
      "Keep two values: the best sum of a subarray ending at the current position, and the best seen anywhere.",
      "The ending-here sum is the larger of the current number alone and the previous ending sum plus the current number.",
    ],
    solution: `function maxSubarraySum(numbers) {
  let endingHere = numbers[0];
  let best = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    endingHere = Math.max(numbers[i], endingHere + numbers[i]);
    best = Math.max(best, endingHere);
  }
  return best;
}`,
    explanation: {
      keyIdea: "Kadane's algorithm decides at each element whether extending the current stretch helps or hurts, in a single pass.",
      commonPitfall: "Initialising the best sum to 0 wrongly returns 0 for all-negative arrays instead of the largest element.",
    },
  },
  {
    number: 45,
    slug: "product-except-self",
    functionName: "productExceptSelf",
    difficulty: "Intermediate",
    topics: ["Arrays", "Prefix Products"],
    prompt: "For each sensor reading, compute the product of all the other readings, without using division.",
    contract: "productExceptSelf(numbers) returns an array of the same length where element i is the product of every element of numbers except numbers[i]. Division must not be used, and zeros must be handled correctly: with one zero, only that position is non-zero; with two or more zeros, every result is 0. An empty array returns an empty array, and a single-element array returns [1]. The input is not modified.",
    examples: [
      { input: "productExceptSelf([1, 2, 3, 4])", output: "[24, 12, 8, 6]" },
      { input: "productExceptSelf([0, 1, 2])", output: "[2, 0, 0]" },
    ],
    starterCode: `function productExceptSelf(numbers) {
  // TODO: product of all other elements per position, without division
  return undefined;
}`,
    tests: [
      { name: "basic case", code: "productExceptSelf([1, 2, 3, 4])", expected: "[24, 12, 8, 6]" },
      { name: "one zero", code: "productExceptSelf([0, 1, 2])", expected: "[2, 0, 0]" },
      { name: "two zeros make everything zero", code: "productExceptSelf([0, 0, 3])", expected: "[0, 0, 0]" },
      { name: "negatives", code: "productExceptSelf([-1, 2, -3])", expected: "[-6, 3, -2]" },
      { name: "single element", code: "productExceptSelf([5])", expected: "[1]" },
      { name: "empty array", code: "productExceptSelf([])", expected: "[]" },
    ],
    hints: [
      "For each position, the answer is the product of everything to its left times everything to its right.",
      "One pass can fill in the left products; a second pass from the right can multiply in the right products.",
      "Keep a running product in each pass instead of recomputing, and zeros then need no special casing.",
    ],
    solution: `function productExceptSelf(numbers) {
  const result = new Array(numbers.length).fill(1);
  let leftProduct = 1;
  for (let i = 0; i < numbers.length; i++) {
    result[i] = leftProduct;
    leftProduct *= numbers[i];
  }
  let rightProduct = 1;
  for (let i = numbers.length - 1; i >= 0; i--) {
    result[i] *= rightProduct;
    rightProduct *= numbers[i];
  }
  return result;
}`,
    explanation: {
      keyIdea: "Prefix and suffix products combine to give each position the product of everything except itself, with no division.",
      commonPitfall: "Dividing the total product by each element breaks on zeros and is explicitly disallowed.",
    },
  },
  {
    number: 46,
    slug: "rotate-array-by-k",
    functionName: "rotateArrayByK",
    difficulty: "Intermediate",
    topics: ["Arrays"],
    prompt: "A carousel of featured items shifts so that the last few items move to the front.",
    contract: "rotateArrayByK(array, k) returns a new array rotated right by k positions: the last k elements move to the front, keeping their order. k may be larger than the array length (extra full turns have no effect) or negative (a negative k rotates left). Rotating an empty array returns an empty array. The input array must not be modified.",
    examples: [
      { input: "rotateArrayByK([1, 2, 3, 4, 5], 2)", output: "[4, 5, 1, 2, 3]" },
      { input: "rotateArrayByK([1, 2, 3, 4, 5], -1)", output: "[2, 3, 4, 5, 1]", explanation: "A negative k rotates left by one." },
    ],
    starterCode: `function rotateArrayByK(array, k) {
  // TODO: return a new array rotated right by k, without mutating the input
  return undefined;
}`,
    tests: [
      { name: "rotate right by two", code: "rotateArrayByK([1, 2, 3, 4, 5], 2)", expected: "[4, 5, 1, 2, 3]" },
      { name: "rotate by zero", code: "rotateArrayByK([1, 2, 3], 0)", expected: "[1, 2, 3]" },
      { name: "k larger than the length wraps", code: "rotateArrayByK([1, 2, 3, 4, 5], 7)", expected: "[4, 5, 1, 2, 3]" },
      { name: "negative k rotates left", code: "rotateArrayByK([1, 2, 3, 4, 5], -1)", expected: "[2, 3, 4, 5, 1]" },
      { name: "empty array", code: "rotateArrayByK([], 3)", expected: "[]" },
      { name: "input is not mutated", code: "(() => { const input = [1, 2, 3]; const out = rotateArrayByK(input, 1); return [input, out]; })()", expected: "[[1, 2, 3], [3, 1, 2]]" },
    ],
    hints: [
      "Rotating by the array's length brings it back to the start, so only k modulo the length matters.",
      "In JavaScript, a negative modulo stays negative, so normalise the shift into the range 0 to length - 1.",
      "Slice the array at length minus the shift and concatenate the two pieces in swapped order.",
    ],
    solution: `function rotateArrayByK(array, k) {
  const length = array.length;
  if (length === 0) return [];
  const shift = ((k % length) + length) % length;
  if (shift === 0) return array.slice();
  return array.slice(length - shift).concat(array.slice(0, length - shift));
}`,
    explanation: {
      keyIdea: "Normalising k with a double modulo turns any k, however large or negative, into an equivalent right rotation.",
      commonPitfall: "Using k % length directly leaves a negative shift for negative k, and slicing with it gives the wrong split.",
    },
  },
  {
    number: 47,
    slug: "move-zeroes-to-end",
    functionName: "moveZeroesToEnd",
    difficulty: "Intermediate",
    topics: ["Arrays"],
    prompt: "A results table pushes blank placeholder rows (marked 0) below the real entries.",
    contract: "moveZeroesToEnd(array) returns a new array with all zeroes moved to the end, keeping the relative order of the non-zero elements unchanged. The input array must not be modified. An empty array returns an empty array, and an array of only zeroes is returned as-is in content.",
    examples: [
      { input: "moveZeroesToEnd([0, 1, 0, 3, 12])", output: "[1, 3, 12, 0, 0]" },
      { input: "moveZeroesToEnd([1, 2, 3])", output: "[1, 2, 3]" },
    ],
    starterCode: `function moveZeroesToEnd(array) {
  // TODO: move zeroes to the end, stably, without mutating the input
  return undefined;
}`,
    tests: [
      { name: "zeroes scattered through", code: "moveZeroesToEnd([0, 1, 0, 3, 12])", expected: "[1, 3, 12, 0, 0]" },
      { name: "no zeroes", code: "moveZeroesToEnd([1, 2, 3])", expected: "[1, 2, 3]" },
      { name: "all zeroes", code: "moveZeroesToEnd([0, 0, 0])", expected: "[0, 0, 0]" },
      { name: "empty array", code: "moveZeroesToEnd([])", expected: "[]" },
      { name: "negative values keep their order", code: "moveZeroesToEnd([-1, 0, -2, 0, 5])", expected: "[-1, -2, 5, 0, 0]" },
      { name: "input is not mutated", code: "(() => { const input = [0, 1, 0, 2]; const out = moveZeroesToEnd(input); return [input, out]; })()", expected: "[[0, 1, 0, 2], [1, 2, 0, 0]]" },
    ],
    hints: [
      "Separate the array into two groups: non-zeroes in order, and a count of zeroes.",
      "Filtering preserves the relative order of the elements it keeps.",
      "Append as many zeroes as the original length minus the non-zero count.",
    ],
    solution: `function moveZeroesToEnd(array) {
  const nonZeroes = array.filter((value) => value !== 0);
  const zeroCount = array.length - nonZeroes.length;
  return nonZeroes.concat(new Array(zeroCount).fill(0));
}`,
    explanation: {
      keyIdea: "Filter keeps non-zeroes in their original order, and the zero count restores the original length.",
      commonPitfall: "Sorting with a comparator can reorder equal or non-zero elements and mutates the input array.",
    },
  },
  {
    number: 48,
    slug: "sort-people-by-age-then-name",
    functionName: "sortPeopleByAgeThenName",
    difficulty: "Intermediate",
    topics: ["Arrays", "Sorting"],
    prompt: "A class list is ordered youngest first, with classmates of the same age listed alphabetically.",
    contract: "sortPeopleByAgeThenName(people) takes an array of objects with name (string) and age (number) properties and returns a new array sorted by age ascending, breaking ties by name in A-Z alphabetical order. The input array and its objects must not be modified. An empty array returns an empty array.",
    examples: [
      { input: 'sortPeopleByAgeThenName([{ name: "Bob", age: 30 }, { name: "Alice", age: 30 }, { name: "Carol", age: 25 }])', output: '[{ name: "Carol", age: 25 }, { name: "Alice", age: 30 }, { name: "Bob", age: 30 }]' },
    ],
    starterCode: `function sortPeopleByAgeThenName(people) {
  // TODO: sort by age ascending, then name A-Z, without mutating the input
  return undefined;
}`,
    tests: [
      { name: "age first, name breaks the tie", code: 'sortPeopleByAgeThenName([{ name: "Bob", age: 30 }, { name: "Alice", age: 30 }, { name: "Carol", age: 25 }])', expected: '[{ name: "Carol", age: 25 }, { name: "Alice", age: 30 }, { name: "Bob", age: 30 }]' },
      { name: "empty array", code: "sortPeopleByAgeThenName([])", expected: "[]" },
      { name: "single person", code: 'sortPeopleByAgeThenName([{ name: "Ana", age: 40 }])', expected: '[{ name: "Ana", age: 40 }]' },
      { name: "same age, alphabetical", code: 'sortPeopleByAgeThenName([{ name: "Zoe", age: 20 }, { name: "Amy", age: 20 }, { name: "Mia", age: 20 }])', expected: '[{ name: "Amy", age: 20 }, { name: "Mia", age: 20 }, { name: "Zoe", age: 20 }]' },
      { name: "input order is not mutated", code: "(() => { const input = [{ name: 'Bob', age: 30 }, { name: 'Alice', age: 25 }]; const out = sortPeopleByAgeThenName(input); return [input.map((p) => p.name), out.map((p) => p.name)]; })()", expected: "[['Bob', 'Alice'], ['Alice', 'Bob']]" },
    ],
    hints: [
      "Array sort takes a comparator that returns a negative, zero, or positive number.",
      "Compare ages first; only when they are equal should the names decide.",
      "Copy the array before sorting, because sort works in place. localeCompare handles the name comparison.",
    ],
    solution: `function sortPeopleByAgeThenName(people) {
  return people.slice().sort((a, b) => {
    if (a.age !== b.age) return a.age - b.age;
    return a.name.localeCompare(b.name);
  });
}`,
    explanation: {
      keyIdea: "A two-level comparator falls through to the name comparison only when ages tie.",
      commonPitfall: "Calling sort directly on the input mutates the caller's array, and subtracting names gives NaN instead of an ordering.",
    },
  },
  {
    number: 49,
    slug: "binary-search-index",
    functionName: "binarySearchIndex",
    difficulty: "Intermediate",
    topics: ["Arrays", "Binary Search"],
    prompt: "A sorted catalogue of product codes is searched by repeatedly halving the range still in play.",
    contract: "binarySearchIndex(sortedArray, target) takes an array of numbers sorted in ascending order and returns the index of target, or -1 if target is not present. An empty array returns -1. Use a binary search rather than scanning every element.",
    examples: [
      { input: "binarySearchIndex([1, 3, 5, 7, 9], 7)", output: "3" },
      { input: "binarySearchIndex([1, 3, 5, 7, 9], 6)", output: "-1" },
    ],
    starterCode: `function binarySearchIndex(sortedArray, target) {
  // TODO: binary-search the sorted array for target, or return -1
  return undefined;
}`,
    tests: [
      { name: "found in the upper half", code: "binarySearchIndex([1, 3, 5, 7, 9], 7)", expected: "3" },
      { name: "first element", code: "binarySearchIndex([1, 3, 5, 7, 9], 1)", expected: "0" },
      { name: "last element", code: "binarySearchIndex([1, 3, 5, 7, 9], 9)", expected: "4" },
      { name: "absent value between elements", code: "binarySearchIndex([1, 3, 5, 7, 9], 6)", expected: "-1" },
      { name: "empty array", code: "binarySearchIndex([], 5)", expected: "-1" },
      { name: "single element, not a match", code: "binarySearchIndex([4], 9)", expected: "-1" },
    ],
    hints: [
      "Keep track of the lowest and highest index that could still contain the target.",
      "Look at the middle element: too small means search right, too big means search left.",
      "When the low bound passes the high bound, the target is not there; return -1.",
    ],
    solution: `function binarySearchIndex(sortedArray, target) {
  let low = 0;
  let high = sortedArray.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sortedArray[mid] === target) return mid;
    if (sortedArray[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}`,
    explanation: {
      keyIdea: "Each comparison discards half the remaining range, so the search finishes in logarithmic time.",
      commonPitfall: "Using low < high as the loop condition, or forgetting the +1 and -1 when moving bounds, can skip the last candidate or loop forever.",
    },
  },
  {
    number: 50,
    slug: "paginate-items",
    functionName: "paginateItems",
    difficulty: "Intermediate",
    topics: ["Arrays", "Objects"],
    prompt: "A product grid shows a fixed number of items per page and needs the slice for the requested page.",
    contract: "paginateItems(items, page, pageSize) returns an object { items, page, totalPages, totalItems }. Pages are 1-based. totalItems is items.length and totalPages is the number of pages needed at the given pageSize. The requested page is clamped into the valid range: below 1 becomes 1, and beyond the last page becomes the last page. The returned items are that page's slice, and the returned page is the clamped page actually used. For an empty list, return { items: [], page: 1, totalPages: 0, totalItems: 0 }. Assume pageSize is a positive integer. The input array is not modified.",
    examples: [
      { input: "paginateItems([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 3)", output: "{ items: [4, 5, 6], page: 2, totalPages: 4, totalItems: 10 }" },
      { input: "paginateItems([], 3, 5)", output: "{ items: [], page: 1, totalPages: 0, totalItems: 0 }" },
    ],
    starterCode: `function paginateItems(items, page, pageSize) {
  // TODO: clamp the page into range and return that page's slice with totals
  return undefined;
}`,
    tests: [
      { name: "middle page", code: "paginateItems([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 3)", expected: "{ items: [4, 5, 6], page: 2, totalPages: 4, totalItems: 10 }" },
      { name: "last page is partial", code: "paginateItems([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4, 3)", expected: "{ items: [10], page: 4, totalPages: 4, totalItems: 10 }" },
      { name: "page beyond the end clamps to the last page", code: "paginateItems([1, 2, 3, 4, 5], 99, 2)", expected: "{ items: [5], page: 3, totalPages: 3, totalItems: 5 }" },
      { name: "page below 1 clamps to the first page", code: "paginateItems([1, 2, 3, 4, 5], 0, 2)", expected: "{ items: [1, 2], page: 1, totalPages: 3, totalItems: 5 }" },
      { name: "empty list", code: "paginateItems([], 3, 5)", expected: "{ items: [], page: 1, totalPages: 0, totalItems: 0 }" },
      { name: "page size larger than the list", code: "paginateItems(['a', 'b'], 1, 10)", expected: "{ items: ['a', 'b'], page: 1, totalPages: 1, totalItems: 2 }" },
    ],
    hints: [
      "Work out totalPages first with Math.ceil, then clamp the requested page between 1 and totalPages.",
      "The empty list is special: totalPages is 0, but the returned page is still 1.",
      "The slice for a page starts at (page - 1) * pageSize and runs for pageSize items.",
    ],
    solution: `function paginateItems(items, page, pageSize) {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const clampedPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
  const start = (clampedPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: clampedPage,
    totalPages: totalPages,
    totalItems: totalItems,
  };
}`,
    explanation: {
      keyIdea: "Clamping the page before slicing means out-of-range requests land on the nearest real page instead of an empty slice.",
      commonPitfall: "Clamping against totalPages without guarding the empty case returns page 0, and using page * pageSize as the start skips the first page.",
    },
  },
];
