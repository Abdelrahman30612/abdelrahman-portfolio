import ServicesPage from "@/components/ServicesPage";
import { servicesMetadata } from "@/lib/services-page";

export const metadata = servicesMetadata("en");

export default function ServicesEnPage() {
  return <ServicesPage lang="en" />;
}
