import { Suspense } from "react";
import HomeContent from "./homeContent";

export default function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent params={params} />
    </Suspense>
  );
}
