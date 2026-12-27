import OrderForm from "../components/OrderForm";
import type { Product } from "@/types/product";

export default async function NewOrderPage() {
  let products: Product[];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1_BASE_URL}/products`,
      {
        cache: "force-cache",
        next: { revalidate: 360 },
        signal: AbortSignal.timeout(12_000),
      }
    );
    if (!res.ok) throw new Error("Products request failed");

    const data: unknown = await res.json();
    if (
      !Array.isArray(data) ||
      !data.every(
        (product) =>
          product !== null &&
          typeof product === "object" &&
          typeof product.id === "number" &&
          typeof product.productName === "string" &&
          (product.productDescription == null ||
            typeof product.productDescription === "string")
      )
    ) {
      throw new Error("Invalid products response");
    }
    products = data;
  } catch {
    return (
      <div className="p-6 max-w-2xl mx-auto" role="alert">
        Products temporarily unavailable. Please try again later.
      </div>
    );
  }

  return <OrderForm mode="create" products={products} />;
}
