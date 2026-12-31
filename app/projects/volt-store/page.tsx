import type { Metadata } from "next";
import VoltStoreCaseStudy from "@/components/case-studies/VoltStoreCaseStudy";
import { voltStoreMetadata } from "@/lib/case-studies/volt-store";

export const metadata: Metadata = voltStoreMetadata("ar");

export default function VoltStoreCaseStudyPage() {
  return <VoltStoreCaseStudy lang="ar" />;
}
