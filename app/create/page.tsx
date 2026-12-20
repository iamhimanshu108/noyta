import Editor from "@/components/Editor";
import { TEMPLATES } from "@/lib/templates";
import type { Occasion, Religion } from "@/lib/types";

export const metadata = { title: "Create an invitation | Nyota" };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ occasion?: string; template?: string; religion?: string }> }) {
  const { occasion, template, religion } = await searchParams;
  const occ = ["marriage", "reception", "birthday", "death"].includes(occasion ?? "") ? (occasion as Occasion) : undefined;
  const rel = ["hindu", "muslim", "buddhist", "jain"].includes(religion ?? "") ? (religion as Religion) : undefined;
  const tpl = TEMPLATES.find((t) => t.id === template);
  return <Editor initialOccasion={tpl?.occasion ?? occ} initialReligion={rel} initialTemplate={tpl?.id} />;
}
