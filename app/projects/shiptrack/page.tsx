import ShipTrackCaseStudy from "@/components/ShipTrackCaseStudy";
import { shiptrackMetadata } from "@/lib/shiptrack-case-study";

export const metadata = shiptrackMetadata("ar");

export default function ShipTrackCaseStudyAr() {
  return <ShipTrackCaseStudy lang="ar" />;
}
