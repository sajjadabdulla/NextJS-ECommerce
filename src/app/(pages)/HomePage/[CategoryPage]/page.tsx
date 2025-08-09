import React from "react";
import { productServices } from "@/app/services/productServices";
import { Props } from "@/typeScript/categoryPage";
import Link from "next/link";

export default async function CategoryPage(props: Props) {
  const params = await props.params;

  const Category_ = params.CategoryPage;
  const Category = Category_.toLowerCase().replace(/\s+/g, "-");

  const res = await productServices.getProductCategory(Category);
  const Cards = res?.products || [];

  return (
    <section className="text-gray-400 flex flex-col items-center bg-gray-900 body-font">
      <div className="container  px-5 py-24 mx-auto">
        <div className="flex flex-col">
          <div className="h-1 bg-gray-800 rounded overflow-hidden">
            <div className="w-24 h-full bg-indigo-500"></div>
          </div>
          <div className="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
            <h1 className="sm:w-2/5 text-white font-medium title-font text-2xl mb-2 sm:mb-0">
               {Category}
            </h1>
            <p className="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0">
             Discover quality products, great prices, and fast delivery—only at EC SHOP. Shop smart, live better
            </p>
          </div>
        </div>
        <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
          {Cards.map((prod: any) => (
            <div key={prod.id} className="p-4  md:w-1/3 sm:mb-0 mb-6">
              <div className="rounded-lg bg-sky-300 h-64 overflow-hidden">
                <img
                  alt="content"
                  className="object-cover object-center h-full w-full"
                  src={prod.thumbnail}
                />
              </div>
              <h2 className="text-xl font-medium title-font text-white mt-5">
                {prod.title}
              </h2>
              <p className="text-base w-70 leading-relaxed mt-2">
               {prod.description}
              </p>
              <Link href={`/products/${prod.id}`} className="text-indigo-400 inline-flex items-center mt-3">
                 More details...
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
