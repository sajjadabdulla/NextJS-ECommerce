import { productServices } from "@/app/services/productServices";
import ProductCard from "@/components/ProductsPage/ProductCard";

async function fetchProducts() {
  const res = await productServices.getProducts();
  return res.products; 
}

export default async function ProductPage() {
  const prod = await fetchProducts();

  

  return (
    <section className="text-gray-600 bg-gray-900 body-font">
      <div className=" p-10 mx-auto">
        <div className="flex flex-wrap -m-4">
          {prod.map((p: any) => (
            <ProductCard key={p.id} prod={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
