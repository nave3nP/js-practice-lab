import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExerciseWorkspace from "@/components/ExerciseWorkspace";
import { exercises, getExerciseBySlug, toSummary } from "@/data/exercises";

interface ExercisePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return exercises.map((exercise) => ({ slug: exercise.slug }));
}

export async function generateMetadata({
  params,
}: ExercisePageProps): Promise<Metadata> {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) {
    return { title: "Exercise not found" };
  }
  const description =
    exercise.prompt.length > 160
      ? `${exercise.prompt.slice(0, 157)}…`
      : exercise.prompt;
  return {
    title: `${exercise.number}. ${exercise.functionName}`,
    description,
    openGraph: {
      title: `${exercise.number}. ${exercise.functionName} — JS Practice Lab`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${exercise.number}. ${exercise.functionName} — JS Practice Lab`,
      description,
    },
  };
}

export default async function ExercisePage({ params }: ExercisePageProps) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) {
    notFound();
  }

  const index = exercises.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? toSummary(exercises[index - 1]) : null;
  const next =
    index >= 0 && index < exercises.length - 1
      ? toSummary(exercises[index + 1])
      : null;

  return (
    <ExerciseWorkspace exercise={exercise} previous={previous} next={next} />
  );
}
