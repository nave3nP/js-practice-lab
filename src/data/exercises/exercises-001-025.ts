import type { Exercise } from "./types";

export const exercises001To025: Exercise[] = [
  {
    number: 1,
    slug: "celsius-to-fahrenheit",
    functionName: "celsiusToFahrenheit",
    difficulty: "Beginner",
    topics: ["Numbers", "Arithmetic"],
    prompt:
      "A weather app stores temperatures in Celsius but some readers expect Fahrenheit. Write a function that converts a Celsius temperature to Fahrenheit.",
    contract:
      "celsiusToFahrenheit(celsius) takes a number and returns the equivalent Fahrenheit value using the formula F = C * 9 / 5 + 32. Do not round the result. Negative inputs are allowed.",
    examples: [
      { input: "celsiusToFahrenheit(0)", output: "32" },
      { input: "celsiusToFahrenheit(100)", output: "212", explanation: "Water boils at 100°C and 212°F." },
    ],
    starterCode: `function celsiusToFahrenheit(celsius) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "freezing point", code: "celsiusToFahrenheit(0)", expected: "32" },
      { name: "boiling point", code: "celsiusToFahrenheit(100)", expected: "212" },
      { name: "room temperature", code: "celsiusToFahrenheit(20)", expected: "68" },
      { name: "the scales meet at minus forty", code: "celsiusToFahrenheit(-40)", expected: "-40" },
      { name: "a mild day", code: "celsiusToFahrenheit(25)", expected: "77" },
    ],
    hints: [
      "The two scales do not start at the same zero point, so a plain multiplication is not enough.",
      "First scale the Celsius value by 9/5, then shift it.",
      "Apply the formula F = C * 9 / 5 + 32 and return the result without rounding.",
    ],
    solution: `function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}`,
    explanation: {
      keyIdea: "A temperature conversion is a scale plus an offset: multiply by 9/5, then add 32.",
      commonPitfall: "Adding 32 before multiplying, or rounding the result when the contract says not to.",
    },
  },
  {
    number: 2,
    slug: "split-bill-evenly",
    functionName: "splitBillEvenly",
    difficulty: "Beginner",
    topics: ["Numbers", "Rounding"],
    prompt:
      "Friends at a restaurant want to split the bill evenly, including a tip. Write a function that works out what each person pays.",
    contract:
      "splitBillEvenly(total, people, tipPercent = 0) adds tipPercent percent of total as a tip, divides the result evenly between people, and returns the per-person amount rounded to the nearest cent (two decimal places). If people is 0 or negative, return 0. total is assumed to be 0 or more.",
    examples: [
      { input: "splitBillEvenly(100, 4)", output: "25" },
      { input: "splitBillEvenly(100, 2, 10)", output: "55", explanation: "A 10% tip makes 110, split between 2 people." },
    ],
    starterCode: `function splitBillEvenly(total, people, tipPercent = 0) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "even split with no tip", code: "splitBillEvenly(100, 4)", expected: "25" },
      { name: "split with a tip", code: "splitBillEvenly(100, 2, 10)", expected: "55" },
      { name: "tip then split three ways", code: "splitBillEvenly(90, 3, 10)", expected: "33" },
      { name: "result is rounded to cents", code: "splitBillEvenly(10, 3)", expected: "3.33" },
      { name: "a free meal costs nothing", code: "splitBillEvenly(0, 5)", expected: "0" },
      { name: "no people returns zero", code: "splitBillEvenly(50, 0)", expected: "0" },
    ],
    hints: [
      "Work out the full amount to be paid, tip included, before dividing anything.",
      "A tip of tipPercent percent means the grand total is total * (1 + tipPercent / 100).",
      "Divide the grand total by people, then round to cents with Math.round(amount * 100) / 100. Guard against people being 0 or less first.",
    ],
    solution: `function splitBillEvenly(total, people, tipPercent = 0) {
  if (people <= 0) {
    return 0;
  }
  const grandTotal = total * (1 + tipPercent / 100);
  const perPerson = grandTotal / people;
  return Math.round(perPerson * 100) / 100;
}`,
    explanation: {
      keyIdea: "Add the tip to the whole bill first, then divide, then round once at the end.",
      commonPitfall: "Forgetting the people <= 0 guard, which would divide by zero and return Infinity or NaN.",
    },
  },
  {
    number: 3,
    slug: "is-multiple-of",
    functionName: "isMultipleOf",
    difficulty: "Beginner",
    topics: ["Numbers", "Conditionals"],
    prompt:
      "A shop gives a free sticker with every order whose item count is a multiple of a chosen number. Write a function that checks whether one number is a multiple of another.",
    contract:
      "isMultipleOf(value, divisor) returns true when value divides exactly by divisor with no remainder, and false otherwise. If divisor is 0, return false (nothing is a multiple of zero here). Zero counts as a multiple of any non-zero divisor. Negative numbers work as usual.",
    examples: [
      { input: "isMultipleOf(12, 4)", output: "true" },
      { input: "isMultipleOf(12, 5)", output: "false" },
    ],
    starterCode: `function isMultipleOf(value, divisor) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "exact multiple", code: "isMultipleOf(10, 5)", expected: "true" },
      { name: "not a multiple", code: "isMultipleOf(10, 3)", expected: "false" },
      { name: "zero is a multiple of a non-zero divisor", code: "isMultipleOf(0, 5)", expected: "true" },
      { name: "divisor of zero returns false", code: "isMultipleOf(10, 0)", expected: "false" },
      { name: "negative multiple", code: "isMultipleOf(-12, 4)", expected: "true" },
      { name: "decimal multiple", code: "isMultipleOf(7.5, 2.5)", expected: "true" },
    ],
    hints: [
      "Think about what is left over after dividing value by divisor.",
      "The remainder operator % tells you exactly that leftover.",
      "Return false straight away when divisor is 0, otherwise check whether value % divisor === 0.",
    ],
    solution: `function isMultipleOf(value, divisor) {
  if (divisor === 0) {
    return false;
  }
  return value % divisor === 0;
}`,
    explanation: {
      keyIdea: "A multiple leaves a remainder of exactly zero, which the % operator reveals.",
      commonPitfall: "Skipping the divisor === 0 check: value % 0 is NaN, and NaN === 0 is false, but relying on that hides the intended contract.",
    },
  },
  {
    number: 4,
    slug: "clamp-number",
    functionName: "clampNumber",
    difficulty: "Beginner",
    topics: ["Numbers", "Conditionals"],
    prompt:
      "A volume slider only allows values inside a fixed range. Write a function that pulls any number back inside a minimum and maximum bound.",
    contract:
      "clampNumber(value, min, max) returns min if value is below min, max if value is above max, and value itself otherwise. You may assume min is less than or equal to max. Values exactly on a bound are returned unchanged.",
    examples: [
      { input: "clampNumber(15, 0, 10)", output: "10" },
      { input: "clampNumber(7, 0, 10)", output: "7" },
    ],
    starterCode: `function clampNumber(value, min, max) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "value inside the range", code: "clampNumber(7, 0, 10)", expected: "7" },
      { name: "value above the maximum", code: "clampNumber(15, 0, 10)", expected: "10" },
      { name: "value below the minimum", code: "clampNumber(-3, 0, 10)", expected: "0" },
      { name: "value exactly on the maximum", code: "clampNumber(10, 0, 10)", expected: "10" },
      { name: "negative range", code: "clampNumber(-20, -10, -1)", expected: "-10" },
    ],
    hints: [
      "There are only three situations: too small, too big, or just right.",
      "Compare value against min first, then against max.",
      "Math.max and Math.min can express this in one line: raise value to at least min, then cap it at max.",
    ],
    solution: `function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}`,
    explanation: {
      keyIdea: "Clamping is a floor followed by a ceiling: Math.max enforces the minimum, Math.min enforces the maximum.",
      commonPitfall: "Swapping the order or the arguments, which pins every value to one of the bounds.",
    },
  },
  {
    number: 5,
    slug: "format-duration-clock",
    functionName: "formatDurationClock",
    difficulty: "Beginner",
    topics: ["Numbers", "Strings"],
    prompt:
      "A workout timer tracks elapsed time in seconds but displays it like a clock. Write a function that formats a number of seconds as hours, minutes and seconds.",
    contract:
      "formatDurationClock(totalSeconds) returns a string in H:MM:SS form: hours with no padding and no upper limit (it may exceed 23), then minutes and seconds each padded to two digits. Fractional seconds are floored (dropped). Negative input is treated as 0 and returns '0:00:00'.",
    examples: [
      { input: "formatDurationClock(3661)", output: "'1:01:01'" },
      { input: "formatDurationClock(65)", output: "'0:01:05'" },
    ],
    starterCode: `function formatDurationClock(totalSeconds) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "zero seconds", code: "formatDurationClock(0)", expected: "'0:00:00'" },
      { name: "just over a minute", code: "formatDurationClock(65)", expected: "'0:01:05'" },
      { name: "just over an hour", code: "formatDurationClock(3661)", expected: "'1:01:01'" },
      { name: "just under a day", code: "formatDurationClock(86399)", expected: "'23:59:59'" },
      { name: "hours may exceed 23", code: "formatDurationClock(90061)", expected: "'25:01:01'" },
      { name: "fractional seconds are floored and negatives clamp to zero", code: "[formatDurationClock(61.9), formatDurationClock(-10)]", expected: "['0:01:01', '0:00:00']" },
    ],
    hints: [
      "There are 3600 seconds in an hour and 60 in a minute; division and remainder separate the parts.",
      "Floor the input and clamp it at zero first, then peel off hours, then minutes, leaving seconds.",
      "Pad minutes and seconds to two characters with String(part).padStart(2, '0') and join the three parts with colons.",
    ],
    solution: `function formatDurationClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return hours + ':' + mm + ':' + ss;
}`,
    explanation: {
      keyIdea: "Repeated division and remainder by 3600 and 60 splits a duration into clock parts.",
      commonPitfall: "Padding the hours too, or letting minutes reach 60 by forgetting the remainder step.",
    },
  },
  {
    number: 6,
    slug: "count-vowels",
    functionName: "countVowels",
    difficulty: "Beginner",
    topics: ["Strings", "Loops"],
    prompt:
      "A word game scores a point for every vowel in a word. Write a function that counts the vowels in a piece of text.",
    contract:
      "countVowels(text) returns how many characters of text are vowels: a, e, i, o or u, in either upper or lower case. The letter y is never a vowel. Spaces, digits and punctuation are ignored. An empty string returns 0.",
    examples: [
      { input: "countVowels('hello')", output: "2" },
      { input: "countVowels('AEIOU')", output: "5" },
    ],
    starterCode: `function countVowels(text) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "lower-case vowels", code: "countVowels('hello')", expected: "2" },
      { name: "upper-case vowels", code: "countVowels('AEIOU')", expected: "5" },
      { name: "y is not a vowel", code: "countVowels('rhythm')", expected: "0" },
      { name: "empty string", code: "countVowels('')", expected: "0" },
      { name: "mixed word", code: "countVowels('Programming')", expected: "3" },
      { name: "spaces and punctuation are ignored", code: "countVowels('a b e!')", expected: "2" },
    ],
    hints: [
      "Look at the text one character at a time and keep a running total.",
      "Convert each character to lower case so you only have to check five letters.",
      "Keep the string 'aeiou' handy and add 1 whenever it includes the current lower-cased character.",
    ],
    solution: `function countVowels(text) {
  let count = 0;
  for (const char of text) {
    if ('aeiou'.includes(char.toLowerCase())) {
      count += 1;
    }
  }
  return count;
}`,
    explanation: {
      keyIdea: "Normalising case first means one small membership check covers both upper- and lower-case vowels.",
      commonPitfall: "Counting y as a vowel, or forgetting upper-case letters entirely.",
    },
  },
  {
    number: 7,
    slug: "reverse-word-order",
    functionName: "reverseWordOrder",
    difficulty: "Beginner",
    topics: ["Strings", "Arrays"],
    prompt:
      "A headline tool flips a sentence so the last word comes first. Write a function that reverses the order of the words in a sentence.",
    contract:
      "reverseWordOrder(sentence) returns the words of sentence in reverse order, joined by single spaces. Leading, trailing and repeated spaces in the input are removed. An empty or all-spaces sentence returns an empty string. The letters inside each word are not changed.",
    examples: [
      { input: "reverseWordOrder('the cat sat')", output: "'sat cat the'" },
      { input: "reverseWordOrder('  hello   brave  world ')", output: "'world brave hello'" },
    ],
    starterCode: `function reverseWordOrder(sentence) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "three words reversed", code: "reverseWordOrder('the cat sat')", expected: "'sat cat the'" },
      { name: "extra spaces are collapsed", code: "reverseWordOrder('  hello   brave  world ')", expected: "'world brave hello'" },
      { name: "single word is unchanged", code: "reverseWordOrder('single')", expected: "'single'" },
      { name: "empty string", code: "reverseWordOrder('')", expected: "''" },
      { name: "all spaces", code: "reverseWordOrder('   ')", expected: "''" },
      { name: "two words swap", code: "reverseWordOrder('one two')", expected: "'two one'" },
    ],
    hints: [
      "Turn the sentence into a list of words first; reversing a list is easy.",
      "Splitting on a single space creates empty strings when spaces repeat, so trim first and split on runs of whitespace.",
      "Trim the sentence, return '' if nothing remains, otherwise split on whitespace runs, reverse the array, and join with single spaces.",
    ],
    solution: `function reverseWordOrder(sentence) {
  const trimmed = sentence.trim();
  if (trimmed === '') {
    return '';
  }
  return trimmed.split(/\\s+/).reverse().join(' ');
}`,
    explanation: {
      keyIdea: "Split into words, reverse the array, join back: the string problem becomes an array problem.",
      commonPitfall: "Splitting on a single space character, which leaves empty strings from repeated spaces in the result.",
    },
  },
  {
    number: 8,
    slug: "to-title-case",
    functionName: "toTitleCase",
    difficulty: "Beginner",
    topics: ["Strings", "Arrays"],
    prompt:
      "Blog titles typed in a hurry arrive with random capitalisation. Write a function that tidies a title so every word starts with a capital letter.",
    contract:
      "toTitleCase(text) returns text with the first letter of each word in upper case and every other letter in lower case. Words are separated by spaces; leading, trailing and repeated spaces are collapsed to single spaces. An empty or all-spaces string returns an empty string. Punctuation inside a word is left where it is.",
    examples: [
      { input: "toTitleCase('hello world')", output: "'Hello World'" },
      { input: "toTitleCase('JAVASCRIPT IS FUN')", output: "'Javascript Is Fun'" },
    ],
    starterCode: `function toTitleCase(text) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "lower-case title", code: "toTitleCase('hello world')", expected: "'Hello World'" },
      { name: "shouted title is calmed down", code: "toTitleCase('JAVASCRIPT IS FUN')", expected: "'Javascript Is Fun'" },
      { name: "extra spaces are collapsed", code: "toTitleCase('  mixed   CASE  here ')", expected: "'Mixed Case Here'" },
      { name: "empty string", code: "toTitleCase('')", expected: "''" },
      { name: "single letter word", code: "toTitleCase('a')", expected: "'A'" },
      { name: "apostrophe stays inside the word", code: "toTitleCase('don\\'t stop')", expected: "'Don\\'t Stop'" },
    ],
    hints: [
      "Handle one word at a time: its first letter and the rest need opposite treatment.",
      "For each word, upper-case character 0 and lower-case everything from character 1 onwards.",
      "Trim and split the text into words, map each word to first-letter-upper plus rest-lower, then join with single spaces.",
    ],
    solution: `function toTitleCase(text) {
  const trimmed = text.trim();
  if (trimmed === '') {
    return '';
  }
  return trimmed
    .split(/\\s+/)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}`,
    explanation: {
      keyIdea: "Each word is rebuilt from two pieces: an upper-cased first character and a lower-cased remainder.",
      commonPitfall: "Only upper-casing the first letter and leaving the rest as typed, so 'hELLO' becomes 'HELLO' instead of 'Hello'.",
    },
  },
  {
    number: 9,
    slug: "truncate-text",
    functionName: "truncateText",
    difficulty: "Beginner",
    topics: ["Strings", "Conditionals"],
    prompt:
      "A product card only has room for a short preview of each description. Write a function that shortens text to fit a maximum length, marking the cut with an ellipsis.",
    contract:
      "truncateText(text, maxLength) returns text unchanged when its length is at most maxLength. Otherwise it returns the start of text followed by '...', with the three dots counted inside maxLength, so the result is never longer than maxLength. If maxLength is 0 or negative, return an empty string. If maxLength is 1, 2 or 3 and the text must be shortened, return that many dots.",
    examples: [
      { input: "truncateText('Hello world', 8)", output: "'Hello...'" },
      { input: "truncateText('Hi', 10)", output: "'Hi'" },
    ],
    starterCode: `function truncateText(text, maxLength) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "long text is cut with an ellipsis inside the limit", code: "truncateText('Hello world', 8)", expected: "'Hello...'" },
      { name: "short text is unchanged", code: "truncateText('Hi', 10)", expected: "'Hi'" },
      { name: "text exactly at the limit is unchanged", code: "truncateText('Hello', 5)", expected: "'Hello'" },
      { name: "limit of three leaves only the ellipsis", code: "truncateText('Hello world', 3)", expected: "'...'" },
      { name: "limit of zero returns empty string", code: "truncateText('Hello', 0)", expected: "''" },
      { name: "limit of two returns two dots", code: "truncateText('Hello', 2)", expected: "'..'" },
    ],
    hints: [
      "First decide whether the text even needs shortening.",
      "The ellipsis takes three of the allowed characters, so the visible text gets maxLength - 3 characters.",
      "Handle maxLength <= 0 and the tiny limits 1 to 3 as special cases, then slice the text to maxLength - 3 characters and add '...'.",
    ],
    solution: `function truncateText(text, maxLength) {
  if (maxLength <= 0) {
    return '';
  }
  if (text.length <= maxLength) {
    return text;
  }
  if (maxLength <= 3) {
    return '.'.repeat(maxLength);
  }
  return text.slice(0, maxLength - 3) + '...';
}`,
    explanation: {
      keyIdea: "Reserve room for the ellipsis before slicing, so the final string respects the length limit.",
      commonPitfall: "Slicing to maxLength and then adding '...', which makes the result three characters too long.",
    },
  },
  {
    number: 10,
    slug: "repeat-with-separator",
    functionName: "repeatWithSeparator",
    difficulty: "Beginner",
    topics: ["Strings", "Loops"],
    prompt:
      "A chant generator repeats a word several times with something between each repeat. Write a function that builds that repeated string.",
    contract:
      "repeatWithSeparator(text, count, separator) returns text repeated count times with separator placed between copies, never before the first or after the last. count is an integer; if count is 0 or negative, return an empty string. The separator may be an empty string.",
    examples: [
      { input: "repeatWithSeparator('ha', 3, '-')", output: "'ha-ha-ha'" },
      { input: "repeatWithSeparator('go', 1, ' ')", output: "'go'" },
    ],
    starterCode: `function repeatWithSeparator(text, count, separator) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "three copies with a dash between", code: "repeatWithSeparator('ha', 3, '-')", expected: "'ha-ha-ha'" },
      { name: "single copy has no separator", code: "repeatWithSeparator('x', 1, ', ')", expected: "'x'" },
      { name: "zero copies is empty", code: "repeatWithSeparator('x', 0, '-')", expected: "''" },
      { name: "empty separator joins copies directly", code: "repeatWithSeparator('ab', 3, '')", expected: "'ababab'" },
      { name: "space separator", code: "repeatWithSeparator('go', 2, ' ')", expected: "'go go'" },
      { name: "negative count is empty", code: "repeatWithSeparator('x', -2, '-')", expected: "''" },
    ],
    hints: [
      "Think of building a list of copies first, then gluing it together.",
      "An array of count copies joined by the separator puts separators only between copies.",
      "Return '' when count <= 0, otherwise return Array(count).fill(text).join(separator).",
    ],
    solution: `function repeatWithSeparator(text, count, separator) {
  if (count <= 0) {
    return '';
  }
  return Array(count).fill(text).join(separator);
}`,
    explanation: {
      keyIdea: "join places the separator between elements only, which is exactly the between-copies behaviour needed.",
      commonPitfall: "Appending text + separator in a loop, which leaves a trailing separator at the end.",
    },
  },
  {
    number: 11,
    slug: "sum-positive-numbers",
    functionName: "sumPositiveNumbers",
    difficulty: "Beginner",
    topics: ["Arrays", "Numbers"],
    prompt:
      "A budget app adds up only the income entries from a list that mixes income and spending. Write a function that sums just the positive numbers.",
    contract:
      "sumPositiveNumbers(numbers) returns the sum of every number in the array that is greater than 0. Zero and negative numbers contribute nothing. An empty array, or one with no positive numbers, returns 0.",
    examples: [
      { input: "sumPositiveNumbers([1, -2, 3])", output: "4" },
      { input: "sumPositiveNumbers([])", output: "0" },
    ],
    starterCode: `function sumPositiveNumbers(numbers) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "all positive", code: "sumPositiveNumbers([1, 2, 3])", expected: "6" },
      { name: "zero and negatives are ignored", code: "sumPositiveNumbers([-1, 0, 5])", expected: "5" },
      { name: "empty array", code: "sumPositiveNumbers([])", expected: "0" },
      { name: "no positive numbers", code: "sumPositiveNumbers([-5, -2])", expected: "0" },
      { name: "decimals add up", code: "sumPositiveNumbers([1.5, 2.5, -1])", expected: "4" },
    ],
    hints: [
      "Walk through the array keeping a running total that starts at 0.",
      "Only add a number to the total when it passes a greater-than-zero check.",
      "Loop over the numbers and add each one that is > 0 to the total, then return the total.",
    ],
    solution: `function sumPositiveNumbers(numbers) {
  let total = 0;
  for (const number of numbers) {
    if (number > 0) {
      total += number;
    }
  }
  return total;
}`,
    explanation: {
      keyIdea: "A filtered accumulation: start at 0 and only add values that meet the condition.",
      commonPitfall: "Summing everything and subtracting the negatives afterwards, which double-counts their effect.",
    },
  },
  {
    number: 12,
    slug: "count-occurrences",
    functionName: "countOccurrences",
    difficulty: "Beginner",
    topics: ["Arrays", "Equality"],
    prompt:
      "A survey tool needs to know how many times a particular answer was chosen. Write a function that counts how often a value appears in an array.",
    contract:
      "countOccurrences(array, value) returns how many elements of array equal value. Equality follows SameValueZero rules, the same as Array.prototype.includes: NaN counts as equal to NaN, and 0 and -0 count as equal. An empty array returns 0.",
    examples: [
      { input: "countOccurrences([1, 2, 2, 3], 2)", output: "2" },
      { input: "countOccurrences(['a', 'b'], 'c')", output: "0" },
    ],
    starterCode: `function countOccurrences(array, value) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "counts repeated numbers", code: "countOccurrences([1, 2, 2, 3], 2)", expected: "2" },
      { name: "counts repeated strings", code: "countOccurrences(['a', 'b', 'a'], 'a')", expected: "2" },
      { name: "NaN matches NaN", code: "countOccurrences([NaN, 1, NaN], NaN)", expected: "2" },
      { name: "empty array", code: "countOccurrences([], 1)", expected: "0" },
      { name: "value not present", code: "countOccurrences([1, 2], 5)", expected: "0" },
      { name: "zero and negative zero are equal", code: "countOccurrences([0, -0], 0)", expected: "2" },
    ],
    hints: [
      "Compare each element with the target value and tally the matches.",
      "Plain === never matches NaN, so NaN needs special handling.",
      "Count an element when item === value, or when both item and value are NaN (Number.isNaN checks each).",
    ],
    solution: `function countOccurrences(array, value) {
  let count = 0;
  for (const item of array) {
    if (item === value || (Number.isNaN(item) && Number.isNaN(value))) {
      count += 1;
    }
  }
  return count;
}`,
    explanation: {
      keyIdea: "SameValueZero is strict equality plus the rule that NaN equals NaN.",
      commonPitfall: "Using only ===, which silently reports zero occurrences for NaN.",
    },
  },
  {
    number: 13,
    slug: "second-largest-distinct",
    functionName: "secondLargestDistinct",
    difficulty: "Beginner",
    topics: ["Arrays", "Numbers"],
    prompt:
      "A leaderboard shows the runner-up score, but tied top scores should not count twice. Write a function that finds the second largest distinct number in a list.",
    contract:
      "secondLargestDistinct(numbers) returns the second largest value among the distinct numbers in the array, so duplicates of the largest value are ignored. If the array contains fewer than two distinct numbers, return null.",
    examples: [
      { input: "secondLargestDistinct([10, 5, 8])", output: "8" },
      { input: "secondLargestDistinct([5, 5, 5])", output: "null" },
    ],
    starterCode: `function secondLargestDistinct(numbers) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "plain runner-up", code: "secondLargestDistinct([10, 5, 8])", expected: "8" },
      { name: "all values identical", code: "secondLargestDistinct([5, 5, 5])", expected: "null" },
      { name: "single value", code: "secondLargestDistinct([7])", expected: "null" },
      { name: "empty array", code: "secondLargestDistinct([])", expected: "null" },
      { name: "negative numbers", code: "secondLargestDistinct([-1, -5, -3])", expected: "-3" },
      { name: "duplicates of both top values", code: "secondLargestDistinct([3, 3, 2, 2])", expected: "2" },
    ],
    hints: [
      "Duplicates are the tricky part; removing them first makes the rest simple.",
      "A Set keeps only distinct values, and sorting numbers needs a comparison function.",
      "Build an array from a Set of the numbers, sort it descending with (a, b) => b - a, then return index 1 or null if there is no index 1.",
    ],
    solution: `function secondLargestDistinct(numbers) {
  const distinct = [...new Set(numbers)];
  if (distinct.length < 2) {
    return null;
  }
  distinct.sort((a, b) => b - a);
  return distinct[1];
}`,
    explanation: {
      keyIdea: "Deduplicate first, then the runner-up is simply the second element of the descending sort.",
      commonPitfall: "Sorting the raw array and taking index 1, which returns a duplicate of the largest value when it appears twice.",
    },
  },
  {
    number: 14,
    slug: "remove-duplicates",
    functionName: "removeDuplicates",
    difficulty: "Beginner",
    topics: ["Arrays", "Sets"],
    prompt:
      "A mailing list has picked up repeated entries. Write a function that removes duplicates while keeping the list in its original order.",
    contract:
      "removeDuplicates(array) returns a new array containing each value of array once, in the order values first appear. NaN values are treated as duplicates of each other, so at most one NaN remains. The input array is not changed.",
    examples: [
      { input: "removeDuplicates([1, 2, 2, 3, 1])", output: "[1, 2, 3]" },
      { input: "removeDuplicates(['a', 'b', 'a'])", output: "['a', 'b']" },
    ],
    starterCode: `function removeDuplicates(array) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "numbers keep first-appearance order", code: "removeDuplicates([1, 2, 2, 3, 1])", expected: "[1, 2, 3]" },
      { name: "strings are deduplicated", code: "removeDuplicates(['a', 'b', 'a'])", expected: "['a', 'b']" },
      { name: "NaN is deduplicated", code: "removeDuplicates([NaN, NaN, 1])", expected: "[NaN, 1]" },
      { name: "empty array", code: "removeDuplicates([])", expected: "[]" },
      { name: "all identical values collapse to one", code: "removeDuplicates([5, 5, 5])", expected: "[5]" },
    ],
    hints: [
      "You need to remember which values you have already kept.",
      "JavaScript has a built-in collection that stores each value only once and remembers insertion order.",
      "Create a Set from the array and spread it back into a new array: [...new Set(array)].",
    ],
    solution: `function removeDuplicates(array) {
  return [...new Set(array)];
}`,
    explanation: {
      keyIdea: "A Set stores unique values in insertion order, and spreading it gives back a clean array.",
      commonPitfall: "Checking membership with indexOf, which never finds NaN and so keeps every NaN.",
    },
  },
  {
    number: 15,
    slug: "merge-sorted-arrays",
    functionName: "mergeSortedArrays",
    difficulty: "Beginner",
    topics: ["Arrays", "Sorting"],
    prompt:
      "Two playlists are each sorted by track length, and a DJ wants one combined sorted playlist. Write a function that merges two sorted arrays into one.",
    contract:
      "mergeSortedArrays(a, b) takes two arrays of numbers, each sorted in ascending order, and returns a new array containing all values from both, also in ascending order. Duplicate values are kept. Neither input array is modified.",
    examples: [
      { input: "mergeSortedArrays([1, 3, 5], [2, 4])", output: "[1, 2, 3, 4, 5]" },
      { input: "mergeSortedArrays([], [1, 2])", output: "[1, 2]" },
    ],
    starterCode: `function mergeSortedArrays(a, b) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "interleaving values merge in order", code: "mergeSortedArrays([1, 3, 5], [2, 4, 6])", expected: "[1, 2, 3, 4, 5, 6]" },
      { name: "empty first array", code: "mergeSortedArrays([], [1, 2])", expected: "[1, 2]" },
      { name: "empty second array", code: "mergeSortedArrays([1, 2], [])", expected: "[1, 2]" },
      { name: "duplicates are kept", code: "mergeSortedArrays([1, 2, 2], [2, 3])", expected: "[1, 2, 2, 2, 3]" },
      { name: "negative values", code: "mergeSortedArrays([-5, 0], [-3, 2])", expected: "[-5, -3, 0, 2]" },
      {
        name: "inputs are not modified",
        code: "(() => { const a = [1, 3]; const b = [2]; const result = mergeSortedArrays(a, b); return [result, a, b]; })()",
        expected: "[[1, 2, 3], [1, 3], [2]]",
      },
    ],
    hints: [
      "Both inputs are already sorted, so you never need to look backwards.",
      "Keep an index into each array and repeatedly take the smaller of the two front values.",
      "While both arrays have values left, push the smaller front value and advance that index; afterwards append whatever remains of either array.",
    ],
    solution: `function mergeSortedArrays(a, b) {
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i += 1;
    } else {
      result.push(b[j]);
      j += 1;
    }
  }
  return result.concat(a.slice(i), b.slice(j));
}`,
    explanation: {
      keyIdea: "The two-pointer merge always takes the smaller available front value, so the output stays sorted.",
      commonPitfall: "Using shift() to consume the inputs, which mutates the caller's arrays.",
    },
  },
  {
    number: 16,
    slug: "rotate-left-by-one",
    functionName: "rotateLeftByOne",
    difficulty: "Beginner",
    topics: ["Arrays"],
    prompt:
      "A photo carousel moves the first picture to the end each time the user advances. Write a function that rotates an array left by one position.",
    contract:
      "rotateLeftByOne(array) returns a new array where the first element has moved to the end and every other element has shifted one place left. The input array is not modified. An empty array returns a new empty array, and a single-element array returns a new array with that element.",
    examples: [
      { input: "rotateLeftByOne([1, 2, 3])", output: "[2, 3, 1]" },
      { input: "rotateLeftByOne([])", output: "[]" },
    ],
    starterCode: `function rotateLeftByOne(array) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "three elements rotate", code: "rotateLeftByOne([1, 2, 3])", expected: "[2, 3, 1]" },
      { name: "empty array", code: "rotateLeftByOne([])", expected: "[]" },
      { name: "single element", code: "rotateLeftByOne([7])", expected: "[7]" },
      { name: "two strings swap", code: "rotateLeftByOne(['a', 'b'])", expected: "['b', 'a']" },
      {
        name: "input array is not modified",
        code: "(() => { const input = [1, 2, 3]; const result = rotateLeftByOne(input); return [result, input]; })()",
        expected: "[[2, 3, 1], [1, 2, 3]]",
      },
    ],
    hints: [
      "The result is everything except the first element, with that first element tacked on at the end.",
      "slice can copy part of an array without touching the original.",
      "Return an empty array for empty input; otherwise combine array.slice(1) with array[0] in a new array.",
    ],
    solution: `function rotateLeftByOne(array) {
  if (array.length === 0) {
    return [];
  }
  return [...array.slice(1), array[0]];
}`,
    explanation: {
      keyIdea: "Slicing from index 1 and appending the first element builds the rotated copy in one expression.",
      commonPitfall: "Using shift() and push() on the input itself, which mutates the caller's array.",
    },
  },
  {
    number: 17,
    slug: "chunk-array",
    functionName: "chunkArray",
    difficulty: "Beginner",
    topics: ["Arrays", "Loops"],
    prompt:
      "A gallery page shows photos in rows of a fixed size. Write a function that splits an array into groups of a given size.",
    contract:
      "chunkArray(array, size) returns an array of smaller arrays, each holding up to size consecutive elements of array, in order. The last chunk may be shorter than size. An empty array returns an empty array. If size is not a positive integer, return an empty array.",
    examples: [
      { input: "chunkArray([1, 2, 3, 4, 5], 2)", output: "[[1, 2], [3, 4], [5]]" },
      { input: "chunkArray([1, 2, 3], 3)", output: "[[1, 2, 3]]" },
    ],
    starterCode: `function chunkArray(array, size) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "last chunk may be short", code: "chunkArray([1, 2, 3, 4, 5], 2)", expected: "[[1, 2], [3, 4], [5]]" },
      { name: "exact fit makes one chunk", code: "chunkArray([1, 2, 3], 3)", expected: "[[1, 2, 3]]" },
      { name: "empty array", code: "chunkArray([], 2)", expected: "[]" },
      { name: "size of zero returns empty array", code: "chunkArray([1, 2], 0)", expected: "[]" },
      { name: "size larger than the array", code: "chunkArray([1, 2, 3, 4], 10)", expected: "[[1, 2, 3, 4]]" },
      { name: "negative size returns empty array", code: "chunkArray([1, 2], -1)", expected: "[]" },
    ],
    hints: [
      "Step through the array in jumps of size rather than one element at a time.",
      "Each chunk is a slice starting at the current index and ending size elements later.",
      "Guard against a non-positive or non-integer size, then loop i from 0 in steps of size, pushing array.slice(i, i + size).",
    ],
    solution: `function chunkArray(array, size) {
  if (!Number.isInteger(size) || size <= 0) {
    return [];
  }
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}`,
    explanation: {
      keyIdea: "Stepping the index by size and slicing each window produces the chunks, with slice naturally shortening the last one.",
      commonPitfall: "Forgetting the size guard: a size of 0 makes the loop step never advance, looping forever.",
    },
  },
  {
    number: 18,
    slug: "flatten-once",
    functionName: "flattenOnce",
    difficulty: "Beginner",
    topics: ["Arrays"],
    prompt:
      "Search results arrive grouped by category, but the page needs one flat list. Write a function that flattens an array by exactly one level.",
    contract:
      "flattenOnce(array) returns a new array where each element that is itself an array is replaced by its elements, in order, and non-array elements are kept as they are. Arrays nested deeper than one level stay nested. An empty array returns an empty array, and empty inner arrays contribute nothing.",
    examples: [
      { input: "flattenOnce([[1, 2], [3]])", output: "[1, 2, 3]" },
      { input: "flattenOnce([1, [2, [3]], 4])", output: "[1, 2, [3], 4]" },
    ],
    starterCode: `function flattenOnce(array) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "nested arrays are spread out", code: "flattenOnce([[1, 2], [3]])", expected: "[1, 2, 3]" },
      { name: "deeper nesting stays nested", code: "flattenOnce([1, [2, [3]], 4])", expected: "[1, 2, [3], 4]" },
      { name: "empty array", code: "flattenOnce([])", expected: "[]" },
      { name: "empty inner arrays contribute nothing", code: "flattenOnce([[], [1]])", expected: "[1]" },
      { name: "already flat array is unchanged in content", code: "flattenOnce([1, 2, 3])", expected: "[1, 2, 3]" },
    ],
    hints: [
      "Go through the elements one by one and decide, for each, whether it needs unpacking.",
      "Array.isArray tells you whether an element is an array; spreading pushes its items individually.",
      "Build a result array: spread array elements into it with push(...item), and push non-array elements directly.",
    ],
    solution: `function flattenOnce(array) {
  const result = [];
  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Only the outer level is unpacked, so anything inside an inner array, including other arrays, is copied across untouched.",
      commonPitfall: "Flattening recursively (or with flat(Infinity)), which also unpacks the deeper levels the contract says to keep.",
    },
  },
  {
    number: 19,
    slug: "get-property-or-default",
    functionName: "getPropertyOrDefault",
    difficulty: "Beginner",
    topics: ["Objects", "Conditionals"],
    prompt:
      "User settings may be missing some options, so the app falls back to defaults. Write a function that reads a property or returns a fallback when it is not set.",
    contract:
      "getPropertyOrDefault(object, key, fallback) returns object[key] when that value is not undefined, and fallback otherwise, including when the key is missing entirely. Values such as 0, false, an empty string and null are real values and are returned as they are.",
    examples: [
      { input: "getPropertyOrDefault({ theme: 'dark' }, 'theme', 'light')", output: "'dark'" },
      { input: "getPropertyOrDefault({}, 'theme', 'light')", output: "'light'" },
    ],
    starterCode: `function getPropertyOrDefault(object, key, fallback) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "existing property is returned", code: "getPropertyOrDefault({ name: 'Ana' }, 'name', '?')", expected: "'Ana'" },
      { name: "missing key returns the fallback", code: "getPropertyOrDefault({}, 'name', '?')", expected: "'?'" },
      { name: "undefined value returns the fallback", code: "getPropertyOrDefault({ name: undefined }, 'name', '?')", expected: "'?'" },
      { name: "zero is a real value", code: "getPropertyOrDefault({ count: 0 }, 'count', 99)", expected: "0" },
      { name: "false is a real value", code: "getPropertyOrDefault({ active: false }, 'active', true)", expected: "false" },
      { name: "null is a real value", code: "getPropertyOrDefault({ note: null }, 'note', 'x')", expected: "null" },
    ],
    hints: [
      "Reading a missing property gives undefined, which is the signal to use the fallback.",
      "Be careful: some stored values are falsy but perfectly valid.",
      "Compare the looked-up value against undefined specifically, not general truthiness, and return the fallback only then.",
    ],
    solution: `function getPropertyOrDefault(object, key, fallback) {
  const value = object[key];
  return value === undefined ? fallback : value;
}`,
    explanation: {
      keyIdea: "Missing and explicitly undefined are indistinguishable on lookup, and both should trigger the fallback.",
      commonPitfall: "Using || for the fallback, which also replaces valid values like 0, false and ''.",
    },
  },
  {
    number: 20,
    slug: "pick-properties",
    functionName: "pickProperties",
    difficulty: "Beginner",
    topics: ["Objects"],
    prompt:
      "An API response contains more fields than the profile card needs. Write a function that picks just the wanted properties from an object.",
    contract:
      "pickProperties(object, keys) returns a new object containing only the properties named in keys that actually exist as own properties of object, with their values copied across. Keys that do not exist on object are skipped. An empty keys array returns an empty object. The input object is not modified.",
    examples: [
      { input: "pickProperties({ a: 1, b: 2, c: 3 }, ['a', 'c'])", output: "{ a: 1, c: 3 }" },
      { input: "pickProperties({ a: 1 }, ['b'])", output: "{}" },
    ],
    starterCode: `function pickProperties(object, keys) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "picks the requested keys", code: "pickProperties({ a: 1, b: 2, c: 3 }, ['a', 'c'])", expected: "{ a: 1, c: 3 }" },
      { name: "missing keys are skipped", code: "pickProperties({ a: 1 }, ['b'])", expected: "{}" },
      { name: "no keys requested", code: "pickProperties({ a: 1, b: 2 }, [])", expected: "{}" },
      { name: "mix of present and missing keys", code: "pickProperties({ name: 'Ana', age: 30 }, ['age', 'missing', 'name'])", expected: "{ age: 30, name: 'Ana' }" },
      { name: "falsy values are still picked", code: "pickProperties({ a: 0, b: false }, ['a', 'b'])", expected: "{ a: 0, b: false }" },
    ],
    hints: [
      "Start with an empty object and fill it one requested key at a time.",
      "Before copying a key, check that the object really has it as its own property.",
      "Loop over keys and copy object[key] into the result only when Object.prototype.hasOwnProperty.call(object, key) is true.",
    ],
    solution: `function pickProperties(object, keys) {
  const result = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(object, key)) {
      result[key] = object[key];
    }
  }
  return result;
}`,
    explanation: {
      keyIdea: "Iterating the requested keys and checking existence keeps missing keys out of the result entirely.",
      commonPitfall: "Copying every requested key unconditionally, which adds keys with undefined values for properties that never existed.",
    },
  },
  {
    number: 21,
    slug: "invert-object",
    functionName: "invertObject",
    difficulty: "Beginner",
    topics: ["Objects"],
    prompt:
      "A lookup table maps country codes to country names, but a new feature needs the reverse direction. Write a function that swaps an object's keys and values.",
    contract:
      "invertObject(object) returns a new object where each value of object becomes a key and the original key becomes its value. Values are strings or numbers; number values become string keys, as all object keys are strings. If two keys share the same value, the later key wins. An empty object returns an empty object.",
    examples: [
      { input: "invertObject({ a: 'x', b: 'y' })", output: "{ x: 'a', y: 'b' }" },
      { input: "invertObject({})", output: "{}" },
    ],
    starterCode: `function invertObject(object) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      { name: "string values become keys", code: "invertObject({ a: 'x', b: 'y' })", expected: "{ x: 'a', y: 'b' }" },
      { name: "number values become string keys", code: "invertObject({ a: 1, b: 2 })", expected: "{ '1': 'a', '2': 'b' }" },
      { name: "empty object", code: "invertObject({})", expected: "{}" },
      { name: "duplicate values keep the later key", code: "invertObject({ a: 'x', b: 'x' })", expected: "{ x: 'b' }" },
      { name: "single entry", code: "invertObject({ red: '#f00' })", expected: "{ '#f00': 'red' }" },
    ],
    hints: [
      "You need to visit every key-value pair and write it into a fresh object the other way round.",
      "Object.entries gives you the pairs as small two-element arrays.",
      "Loop over Object.entries(object) and set result[value] = key for each pair.",
    ],
    solution: `function invertObject(object) {
  const result = {};
  for (const [key, value] of Object.entries(object)) {
    result[value] = key;
  }
  return result;
}`,
    explanation: {
      keyIdea: "Inverting is just rebuilding the object with each pair written in reverse.",
      commonPitfall: "Expecting duplicate values to survive: object keys are unique, so the later pair overwrites the earlier one.",
    },
  },
  {
    number: 22,
    slug: "count-by-category",
    functionName: "countByCategory",
    difficulty: "Beginner",
    topics: ["Objects", "Arrays"],
    prompt:
      "A shop dashboard summarises stock by category. Write a function that counts how many items fall into each category.",
    contract:
      "countByCategory(items) takes an array of objects that each have a category property holding a string, and returns an object mapping each category to how many items have it. Other properties on the items are ignored. An empty array returns an empty object.",
    examples: [
      {
        input: "countByCategory([{ category: 'fruit' }, { category: 'veg' }, { category: 'fruit' }])",
        output: "{ fruit: 2, veg: 1 }",
      },
      { input: "countByCategory([])", output: "{}" },
    ],
    starterCode: `function countByCategory(items) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      {
        name: "counts repeated categories",
        code: "countByCategory([{ category: 'fruit' }, { category: 'veg' }, { category: 'fruit' }])",
        expected: "{ fruit: 2, veg: 1 }",
      },
      { name: "empty array", code: "countByCategory([])", expected: "{}" },
      { name: "single item", code: "countByCategory([{ category: 'book' }])", expected: "{ book: 1 }" },
      {
        name: "other properties are ignored",
        code: "countByCategory([{ name: 'Apple', category: 'fruit' }, { name: 'Pear', category: 'fruit' }, { name: 'Milk', category: 'dairy' }])",
        expected: "{ fruit: 2, dairy: 1 }",
      },
      {
        name: "every category distinct",
        code: "countByCategory([{ category: 'a' }, { category: 'b' }, { category: 'c' }])",
        expected: "{ a: 1, b: 1, c: 1 }",
      },
    ],
    hints: [
      "Keep a tally object and update it once per item.",
      "The first time a category appears its count starts from nothing, so treat a missing count as 0.",
      "For each item, set counts[item.category] to (counts[item.category] || 0) + 1.",
    ],
    solution: `function countByCategory(items) {
  const counts = {};
  for (const item of items) {
    counts[item.category] = (counts[item.category] || 0) + 1;
  }
  return counts;
}`,
    explanation: {
      keyIdea: "An object works as a tally sheet: each category is a key and its count is incremented per item.",
      commonPitfall: "Incrementing counts[category] before it exists, which produces NaN instead of 1.",
    },
  },
  {
    number: 23,
    slug: "calculate-order-total",
    functionName: "calculateOrderTotal",
    difficulty: "Beginner",
    topics: ["Objects", "Numbers", "Rounding"],
    prompt:
      "A checkout page totals the items in a cart and applies a promotional discount. Write a function that computes the final amount to pay.",
    contract:
      "calculateOrderTotal(items, discountPercent = 0) takes an array of items, each an object with numeric price and quantity properties. It sums price * quantity across all items, reduces the sum by discountPercent percent, and returns the result rounded to the nearest cent (two decimal places). An empty array returns 0. discountPercent is between 0 and 100.",
    examples: [
      { input: "calculateOrderTotal([{ price: 10, quantity: 2 }, { price: 5, quantity: 1 }])", output: "25" },
      { input: "calculateOrderTotal([{ price: 10, quantity: 2 }], 10)", output: "18" },
    ],
    starterCode: `function calculateOrderTotal(items, discountPercent = 0) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      {
        name: "sums price times quantity",
        code: "calculateOrderTotal([{ price: 10, quantity: 2 }, { price: 5, quantity: 1 }])",
        expected: "25",
      },
      {
        name: "discount is applied to the total",
        code: "calculateOrderTotal([{ price: 10, quantity: 2 }, { price: 5, quantity: 1 }], 10)",
        expected: "22.5",
      },
      { name: "empty cart", code: "calculateOrderTotal([])", expected: "0" },
      { name: "cent prices stay exact after rounding", code: "calculateOrderTotal([{ price: 9.99, quantity: 3 }])", expected: "29.97" },
      { name: "full discount makes it free", code: "calculateOrderTotal([{ price: 20, quantity: 1 }], 100)", expected: "0" },
      { name: "discounted result rounds to cents", code: "calculateOrderTotal([{ price: 19.99, quantity: 1 }], 15)", expected: "16.99" },
    ],
    hints: [
      "First find the undiscounted total: each item contributes price multiplied by quantity.",
      "A discount of discountPercent percent leaves (100 - discountPercent) percent of the total to pay.",
      "Sum price * quantity, multiply by (1 - discountPercent / 100), then round to cents with Math.round(amount * 100) / 100.",
    ],
    solution: `function calculateOrderTotal(items, discountPercent = 0) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  const total = subtotal * (1 - discountPercent / 100);
  return Math.round(total * 100) / 100;
}`,
    explanation: {
      keyIdea: "Aggregate first, discount once, round once: each step happens on the whole order, not per item.",
      commonPitfall: "Rounding or discounting each item separately, which drifts from the correctly rounded grand total by a cent or more.",
    },
  },
  {
    number: 24,
    slug: "find-cheapest-product",
    functionName: "findCheapestProduct",
    difficulty: "Beginner",
    topics: ["Objects", "Arrays"],
    prompt:
      "A comparison page highlights the cheapest option. Write a function that finds the product with the lowest price.",
    contract:
      "findCheapestProduct(products) takes an array of product objects, each with at least a name and a numeric price, and returns the product object with the lowest price. If several products tie for the lowest price, the first of them is returned. An empty array returns null.",
    examples: [
      {
        input: "findCheapestProduct([{ name: 'Pen', price: 3 }, { name: 'Pencil', price: 1 }])",
        output: "{ name: 'Pencil', price: 1 }",
      },
      { input: "findCheapestProduct([])", output: "null" },
    ],
    starterCode: `function findCheapestProduct(products) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      {
        name: "cheapest in the middle",
        code: "findCheapestProduct([{ name: 'Pen', price: 3 }, { name: 'Pencil', price: 1 }, { name: 'Ruler', price: 2 }])",
        expected: "{ name: 'Pencil', price: 1 }",
      },
      {
        name: "ties keep the first product",
        code: "findCheapestProduct([{ name: 'A', price: 5 }, { name: 'B', price: 5 }, { name: 'C', price: 9 }])",
        expected: "{ name: 'A', price: 5 }",
      },
      { name: "empty array returns null", code: "findCheapestProduct([])", expected: "null" },
      {
        name: "single product",
        code: "findCheapestProduct([{ name: 'Only', price: 12 }])",
        expected: "{ name: 'Only', price: 12 }",
      },
      {
        name: "cheapest at the end",
        code: "findCheapestProduct([{ name: 'X', price: 8 }, { name: 'Y', price: 6 }, { name: 'Z', price: 4 }])",
        expected: "{ name: 'Z', price: 4 }",
      },
    ],
    hints: [
      "Keep track of the best product seen so far as you scan the list.",
      "Start with the first product as the current champion, then challenge it with each remaining one.",
      "Replace the champion only when a product is strictly cheaper (price < champion.price); strictness is what keeps the first of a tie.",
    ],
    solution: `function findCheapestProduct(products) {
  if (products.length === 0) {
    return null;
  }
  let cheapest = products[0];
  for (const product of products) {
    if (product.price < cheapest.price) {
      cheapest = product;
    }
  }
  return cheapest;
}`,
    explanation: {
      keyIdea: "A single scan keeping the current minimum finds the cheapest product without sorting.",
      commonPitfall: "Using <= when challenging the champion, which makes the last of a tie win instead of the first.",
    },
  },
  {
    number: 25,
    slug: "group-names-by-first-letter",
    functionName: "groupNamesByFirstLetter",
    difficulty: "Beginner",
    topics: ["Objects", "Strings", "Arrays"],
    prompt:
      "A contacts app groups people under the first letter of their name. Write a function that builds those letter groups.",
    contract:
      "groupNamesByFirstLetter(names) takes an array of non-empty name strings and returns an object whose keys are upper-case first letters and whose values are arrays of the names starting with that letter, in their original order and original casing. Lower-case first letters group under their upper-case letter. An empty array returns an empty object.",
    examples: [
      {
        input: "groupNamesByFirstLetter(['Ana', 'Ben', 'aria'])",
        output: "{ A: ['Ana', 'aria'], B: ['Ben'] }",
      },
      { input: "groupNamesByFirstLetter([])", output: "{}" },
    ],
    starterCode: `function groupNamesByFirstLetter(names) {
  // TODO: implement this function.
  return undefined;
}`,
    tests: [
      {
        name: "groups by upper-case first letter",
        code: "groupNamesByFirstLetter(['Ana', 'Ben', 'aria', 'Bob'])",
        expected: "{ A: ['Ana', 'aria'], B: ['Ben', 'Bob'] }",
      },
      { name: "empty array", code: "groupNamesByFirstLetter([])", expected: "{}" },
      { name: "single lower-case name", code: "groupNamesByFirstLetter(['zoe'])", expected: "{ Z: ['zoe'] }" },
      {
        name: "order within each group is preserved",
        code: "groupNamesByFirstLetter(['Mia', 'Leo', 'Max', 'Liam'])",
        expected: "{ M: ['Mia', 'Max'], L: ['Leo', 'Liam'] }",
      },
      {
        name: "all names in one group",
        code: "groupNamesByFirstLetter(['Sam', 'sue', 'Sid'])",
        expected: "{ S: ['Sam', 'sue', 'Sid'] }",
      },
    ],
    hints: [
      "The result is an object where each key holds a list, so you will be appending to lists.",
      "The group key is the name's first character converted to upper case.",
      "For each name, create the group array if it does not exist yet, then push the name onto it.",
    ],
    solution: `function groupNamesByFirstLetter(names) {
  const groups = {};
  for (const name of names) {
    const letter = name[0].toUpperCase();
    if (!groups[letter]) {
      groups[letter] = [];
    }
    groups[letter].push(name);
  }
  return groups;
}`,
    explanation: {
      keyIdea: "Grouping is tallying with arrays instead of counts: ensure the bucket exists, then append.",
      commonPitfall: "Using the first letter as typed, which splits 'Ana' and 'aria' into separate 'A' and 'a' groups.",
    },
  },
];
