import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProgressTracker } from "@/lib/sheets";
import StudentJourneyView from "@/components/StudentJourneyView";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const records = await getProgressTracker();
  const record = records.find((r) => r.id === id);
  return {
    title: record ? `${record.studentName} — STAGE Swim Academy` : "Student not found — STAGE Swim Academy",
  };
}

export default async function StudentPage({ params }: PageProps) {
  const { id } = await params;
  const records = await getProgressTracker();
  const record = records.find((r) => r.id === id);

  if (!record) notFound();

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <StudentJourneyView record={record} />
    </main>
  );
}
