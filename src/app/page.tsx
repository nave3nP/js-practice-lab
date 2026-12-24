import Catalogue from "@/components/Catalogue";
import { allTopics, exercises, toSummary } from "@/data/exercises";

export default function HomePage() {
  const totalTests = exercises.reduce(
    (sum, exercise) => sum + exercise.tests.length,
    0,
  );
  return (
    <Catalogue
      summaries={exercises.map(toSummary)}
      topics={allTopics}
      totalTests={totalTests}
    />
  );
}
