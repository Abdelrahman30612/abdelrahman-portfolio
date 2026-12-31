import ShifaCaseStudy from "@/components/ShifaCaseStudy";
import { shifaMetadata } from "@/lib/shifa-case-study";

export const metadata = shifaMetadata("en");

export default function ShifaCaseStudyEnglishPage() {
  return <ShifaCaseStudy lang="en" />;
}
