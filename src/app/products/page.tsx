import { Suspense } from "react";
import ProductsContent from "./products-content";

export const metadata = {
  title: "Products",
  description:
    "Browse our comprehensive range of premium sports equipment for Pickleball, Ice Hockey, Beach Tennis and more.",
};

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
