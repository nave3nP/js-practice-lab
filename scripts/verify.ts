/**
 * Content verification: run with `npm run verify`.
 *
 * Checks that there are exactly 100 exercises (35 Beginner / 35 Intermediate /
 * 30 Advanced), that every reference solution passes all of its tests, and
 * that no starter code accidentally passes. Exits non-zero on any failure.
 */
import { exercises } from "../src/data/exercises/index";
import { evaluateCode } from "../src/lib/evaluate";

// Starter/stub code may leave test-created rejected promises unhandled
// (e.g. a promiseAll exercise whose stub never attaches a handler).
// That is expected during verification and must not crash the run.
process.on("unhandledRejection", () => {});

async function main(): Promise<void> {
  const problems: string[] = [];

  const byDifficulty = { Beginner: 0, Intermediate: 0, Advanced: 0 };
  for (const exercise of exercises) {
    byDifficulty[exercise.difficulty] += 1;
  }

  if (exercises.length !== 100) {
    problems.push(`Expected 100 exercises, found ${exercises.length}.`);
  }
  if (byDifficulty.Beginner !== 35) {
    problems.push(`Expected 35 Beginner, found ${byDifficulty.Beginner}.`);
  }
  if (byDifficulty.Intermediate !== 35) {
    problems.push(
      `Expected 35 Intermediate, found ${byDifficulty.Intermediate}.`,
    );
  }
  if (byDifficulty.Advanced !== 30) {
    problems.push(`Expected 30 Advanced, found ${byDifficulty.Advanced}.`);
  }

  const numbers = new Set<number>();
  const slugs = new Set<string>();
  const names = new Set<string>();
  for (const exercise of exercises) {
    if (numbers.has(exercise.number)) {
      problems.push(`Duplicate exercise number ${exercise.number}.`);
    }
    numbers.add(exercise.number);
    if (slugs.has(exercise.slug)) {
      problems.push(`Duplicate slug ${exercise.slug}.`);
    }
    slugs.add(exercise.slug);
    if (names.has(exercise.functionName)) {
      problems.push(`Duplicate function name ${exercise.functionName}.`);
    }
    names.add(exercise.functionName);
    if (exercise.tests.length < 4) {
      problems.push(
        `#${exercise.number} ${exercise.functionName} has only ${exercise.tests.length} tests (need at least 4).`,
      );
    }
    if (exercise.hints.length < 2) {
      problems.push(
        `#${exercise.number} ${exercise.functionName} has fewer than 2 hints.`,
      );
    }
    if (exercise.examples.length < 1) {
      problems.push(
        `#${exercise.number} ${exercise.functionName} has no example.`,
      );
    }
    if (!exercise.starterCode.includes(exercise.functionName)) {
      problems.push(
        `#${exercise.number} starter code does not mention ${exercise.functionName}.`,
      );
    }
    if (!exercise.solution.includes(exercise.functionName)) {
      problems.push(
        `#${exercise.number} solution does not mention ${exercise.functionName}.`,
      );
    }
  }
  for (let n = 1; n <= 100; n += 1) {
    if (!numbers.has(n)) problems.push(`Missing exercise number ${n}.`);
  }

  let totalTests = 0;
  for (const exercise of exercises) {
    totalTests += exercise.tests.length;

    const solutionOutcome = await evaluateCode(
      exercise.solution,
      exercise.functionName,
      exercise.tests,
    );
    if (solutionOutcome.fatalError) {
      problems.push(
        `#${exercise.number} ${exercise.functionName} solution failed to run: ${solutionOutcome.fatalError}`,
      );
    } else {
      for (const result of solutionOutcome.results) {
        if (!result.passed) {
          problems.push(
            `#${exercise.number} ${exercise.functionName} solution failed test "${result.name}": expected ${result.expected}, received ${result.received}${result.error ? ` (${result.error})` : ""}`,
          );
        }
      }
    }

    const starterOutcome = await evaluateCode(
      exercise.starterCode,
      exercise.functionName,
      exercise.tests,
    );
    const starterPassedAll =
      !starterOutcome.fatalError &&
      starterOutcome.results.length === exercise.tests.length &&
      starterOutcome.results.every((result) => result.passed);
    if (starterPassedAll) {
      problems.push(
        `#${exercise.number} ${exercise.functionName} starter code already passes all tests.`,
      );
    }
  }

  console.log(
    `Exercises: ${exercises.length} (Beginner ${byDifficulty.Beginner}, Intermediate ${byDifficulty.Intermediate}, Advanced ${byDifficulty.Advanced})`,
  );
  console.log(`Total tests: ${totalTests}`);

  if (problems.length > 0) {
    console.error(`\nVerification FAILED with ${problems.length} problem(s):`);
    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }
    process.exit(1);
  }

  console.log(
    "Verification PASSED: every reference solution passes all of its tests and no starter code passes.",
  );
}

main().catch((error: unknown) => {
  console.error("Verification crashed:", error);
  process.exit(1);
});
