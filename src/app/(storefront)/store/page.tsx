import { Suspense } from "react";
import { Store } from "@/features/books/store-page";
import Loading from "@/app/loading";
export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <Store />
    </Suspense>
  );
}
export const metadata = { title: "ร้านอีบุ๊ก | FLUKEBOOK" };
