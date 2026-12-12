import { Home } from "@/components/Home";
import { resolve } from "@/lib/locale";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  return <Home locale={await resolve(params)} />;
}
