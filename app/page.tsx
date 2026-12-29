import { getContent } from "@/lib/store";
import Site from "@/components/Site";

export const dynamic = "force-dynamic";

export default async function Home() {
  const c = await getContent();
  return <Site c={c} />;
}
