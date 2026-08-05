import type { Metadata } from "next";
import ForgeClient from "@/components/forge/ForgeClient";
import { FEATURED_BUILDS } from "@/lib/content";
import { decodeDraft, type EmpireDraft } from "@/lib/stellaris";

export const metadata: Metadata = {
  title: "Empire Forge",
  description:
    "Baue Stellaris-Imperien mit echtem Regelwerk: Ethiken, Zivics, Ursprünge und Eigenschaften mit Live-Validierung, Meta-Score und teilbarem Link.",
};

export default async function ForgePage({
  searchParams,
}: {
  searchParams: Promise<{ build?: string; code?: string }>;
}) {
  const params = await searchParams;

  let initialDraft: EmpireDraft | null = null;
  if (params.code) initialDraft = decodeDraft(params.code);
  if (!initialDraft && params.build) {
    initialDraft = FEATURED_BUILDS.find((entry) => entry.id === params.build)?.draft ?? null;
  }

  return <ForgeClient initialDraft={initialDraft} />;
}
