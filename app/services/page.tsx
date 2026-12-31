import ServicesPage from "@/components/ServicesPage";
import { servicesMetadata } from "@/lib/services-page";

export const metadata = servicesMetadata("ar");

export default function ServicesArPage() {
  return <ServicesPage lang="ar" />;
}
