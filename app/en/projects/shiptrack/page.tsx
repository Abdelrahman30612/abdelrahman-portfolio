import ShipTrackCaseStudy from "@/components/ShipTrackCaseStudy";
import { shiptrackMetadata } from "@/lib/shiptrack-case-study";

export const metadata = shiptrackMetadata("en");

export default function ShipTrackCaseStudyEn() {
  return <ShipTrackCaseStudy lang="en" />;
}
