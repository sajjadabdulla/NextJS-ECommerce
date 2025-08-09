import { productServices } from "@/app/services/productServices";
import Carousel from "@/components/ProductsPage/Carousel";
import SearchBar from "@/components/ProductsPage/SearchBar";

async function fetchProducts() {
  const res = await productServices.getProducts();
  return res.products;
}

export default async function ProductPage() {
  const prod = await fetchProducts();

  return (
    <section className="text-gray-600 bg-gray-900 body-font">
      <Carousel />
      <SearchBar prod={prod} />
    </section>
  );
}
