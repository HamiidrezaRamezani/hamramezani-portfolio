import { Page } from "@/components/Page";
import { resolve } from "@/lib/locale";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  return <Page locale={await resolve(params)} />;
}
