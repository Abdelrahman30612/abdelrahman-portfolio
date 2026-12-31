import ShifaCaseStudy from "@/components/ShifaCaseStudy";
import { shifaMetadata } from "@/lib/shifa-case-study";

export const metadata = shifaMetadata("ar");

export default function ShifaCaseStudyPage() {
  return <ShifaCaseStudy lang="ar" />;
}
