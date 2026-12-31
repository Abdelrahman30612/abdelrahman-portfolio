import type { Metadata } from "next";
import VoltStoreCaseStudy from "@/components/case-studies/VoltStoreCaseStudy";
import { voltStoreMetadata } from "@/lib/case-studies/volt-store";

export const metadata: Metadata = voltStoreMetadata("en");

export default function VoltStoreCaseStudyPageEn() {
  return <VoltStoreCaseStudy lang="en" />;
}
